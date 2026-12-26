# Settings for latexmk (Overleaf uses it too).

# biblatex marks its control file main.run.xml as "done" after the first run; latexmk took that as a change and
# compiled once more for nothing. Those lines are left out of its comparison.
$hash_calc_ignore_pattern{'xml'} = '^\s*<(?:internal|external) package="biblatex" priority="\d+" active="[01]">';

# Precompiled preamble: the packages of main.tex's preamble are loaded once and kept in azulejo-preamble.fmt, so each
# compile reads them in one go (about half the time of a compile). The same PDF.
# - It is made again by itself when anything it read changes (main.tex's preamble, config.tex, your preamble and
#   macro files, template/, the TeX packages), or the names in Images/ or template/.
# - If it cannot be made, or a compile with it fails badly, the compile is done the usual way and the precompiled
#   preamble is not tried again until one of those files changes.
# - To turn it off: delete this block, or set AZULEJO_NO_FORMAT=1.
use Digest::MD5;
use File::Find;
my $az_fmt = 'azulejo-preamble';
sub az_read { my ($f) = @_; open my $h, '<', $f or return ''; local $/; my $s = <$h>; close $h; $s =~ s/\s+$//; return $s }
sub az_write { my ($f, $s) = @_; open my $h, '>', $f or return; print $h "$s\n"; close $h }
sub az_hash {   # what the precompiled preamble depends on (the files it read are listed in azulejo-preamble.deps)
    my $md5 = Digest::MD5->new;
    if (open my $m, '<', 'main.tex') { while (<$m>) { last if /\\begin\{document\}/; $md5->add($_) } close $m }
    for my $f (split /\n/, az_read("$az_fmt.deps")) {
        next if $f eq '';
        if ($f =~ m{^(/|[A-Za-z]:)}) { my @st = stat $f; $md5->add($f, @st ? "$st[7] $st[9]" : 'missing') }   # TeX's own files
        elsif (open my $h, '<', $f) { binmode $h; $md5->add($f); $md5->addfile($h); close $h }      # the book's files
        else { $md5->add($f, 'missing') }
    }
    my @names;
    for my $d ('Images', 'template') { find(sub { push @names, $File::Find::name if -f }, $d) if -d $d }
    $md5->add(join("\0", sort @names));
    $md5->add(scalar `pdftex --version`);
    return $md5->hexdigest;
}
# Checked every time latexmk starts: a changed preamble makes a new .fmt file, which latexmk sees as a changed input
# of the compile (the files kept in it are not listed as inputs any more).
my $az_usar = 0;
if (!$ENV{AZULEJO_NO_FORMAT} && -f 'main.tex') {
    my $estado = az_read("$az_fmt.hash");
    my $h = -e "$az_fmt.deps" ? az_hash() : '';
    if ($h ne '' && $estado eq $h && -s "$az_fmt.fmt") { $az_usar = 1 }
    elsif ($h eq '' || $estado ne "off $h") {
        unlink "$az_fmt.fmt";
        system('pdftex', '-ini', '-recorder', '-interaction=batchmode', '-halt-on-error', '-shell-escape', "-jobname=$az_fmt",
               '&pdflatex', 'mylatexformat.ltx', 'main.tex');
        my %visto; my @deps;
        for (split /\n/, az_read("$az_fmt.fls")) {
            next unless /^INPUT (.+)$/; my $f = $1; $f =~ s{^\./}{};
            next if $f =~ /\.(fmt|aux|toc|bbl|ind|out)$/ || $visto{$f}++;
            push @deps, $f;
        }
        az_write("$az_fmt.deps", join("\n", @deps));
        $h = az_hash();
        if (-s "$az_fmt.fmt") { az_write("$az_fmt.hash", $h); $az_usar = 1 } else { az_write("$az_fmt.hash", "off $h") }
    }
}
sub az_pdflatex {
    my @args = @_;
    if ($az_usar && $args[-1] =~ /(^|[\/\\])main\.tex$/) {
        my $rc = system('pdflatex', "-fmt=$az_fmt", @args);
        return $rc >> 8 if !($rc & 127) && ($rc >> 8) <= 1;   # 0 = fine, 1 = errors in the text (shown as usual)
        my $h = az_read("$az_fmt.hash"); az_write("$az_fmt.hash", "off $h"); unlink "$az_fmt.fmt";   # crashed: the usual way from now on
        $az_usar = 0;
    }
    return system('pdflatex', @args) >> 8;
}
$pdflatex = 'internal az_pdflatex %O %S';
