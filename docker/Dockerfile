# Image used by the website workflow: LaTeX (a small TeX Live with the packages the template uses),
# LaTeXML, gnuplot and the browser of the smoke test, already installed. A package missing at build
# time is installed by latex-auto.
FROM ubuntu:24.04
# TeX Live year: the same as Overleaf, so both compile alike (change once a year)
ARG TLREPO=https://ftp.math.utah.edu/pub/tex/historic/systems/texlive/2025/tlnet-final
ENV DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8 PATH=/opt/texlive/bin/x86_64-linux:$PATH \
    PLAYWRIGHT_BROWSERS_PATH=/opt/ms-playwright
# (GitHub runs the image with another HOME: the browser must not live in ~/.cache)
RUN apt-get update && apt-get install -y --no-install-recommends \
      ca-certificates curl perl xz-utils make gnuplot-nox poppler-utils python3 python3-pip git zstd \
      libparse-recdescent-perl libxml-libxml-perl libxml-libxslt-perl libuuid-tiny-perl libarchive-zip-perl \
      libio-string-perl libjson-xs-perl libwww-perl liburi-perl libfile-which-perl libimage-size-perl \
      libimage-magick-perl imagemagick libtext-unidecode-perl libpod-parser-perl \
 # browser of the smoke test (fixed version: the test does not change by itself)
 && pip install --break-system-packages --no-cache-dir "playwright==1.63.0" \
 && python3 -m playwright install --with-deps chromium \
 # LaTeXML from Ubuntu, without Ubuntu's TeX Live (TeX comes from the TeX Live below);
 # last of the apt steps: apt no longer installs anything after this
 && printf "#!/bin/sh\nexit 0\n" > /usr/local/bin/update-texmf-config && chmod +x /usr/local/bin/update-texmf-config \
 && cd /tmp && apt-get download latexml && dpkg -i --ignore-depends=tex-common,texlive-latex-base latexml_*.deb && rm latexml_*.deb \
 && apt-get clean && rm -rf /var/lib/apt/lists/* /usr/share/doc/* /usr/share/man/*
COPY packages.txt /tmp/packages.txt
RUN cd /tmp && curl -sSL $TLREPO/install-tl-unx.tar.gz | tar xz && cd install-tl-* \
 && printf '%s\n' "selected_scheme scheme-infraonly" "TEXDIR /opt/texlive" "TEXMFLOCAL /opt/texlive/texmf-local" \
      "TEXMFSYSVAR /opt/texlive/texmf-var" "TEXMFSYSCONFIG /opt/texlive/texmf-config" "binary_x86_64-linux 1" \
      "instopt_adjustpath 0" "tlpdbopt_install_docfiles 0" "tlpdbopt_install_srcfiles 0" "tlpdbopt_autobackup 0" > p.profile \
 && ./install-tl --profile p.profile --repository $TLREPO \
 && tlmgr install $(cat /tmp/packages.txt) \
 && rm -rf /tmp/install-tl-* /opt/texlive/tlpkg/backups/* /opt/texlive/texmf-var/web2c/*.log
COPY latex-auto /usr/local/bin/latex-auto
