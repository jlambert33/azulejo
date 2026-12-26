# Settings for latexmk (Overleaf uses it too).
# biblatex marks its control file main.run.xml as "done" after the first run; latexmk took that as a change and
# compiled once more for nothing. Those lines are left out of its comparison.
$hash_calc_ignore_pattern{'xml'} = '^\s*<(?:internal|external) package="biblatex" priority="\d+" active="[01]">';
