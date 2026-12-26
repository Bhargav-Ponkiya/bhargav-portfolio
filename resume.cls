% Small layout class for resume.tex. Defines \name, \address and rSection.
\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{resume}[2026/12/26 CV layout]
\LoadClassWithOptions{article}
\RequirePackage{array}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\def\@name{}\def\@address{}
\newcommand{\name}[1]{\def\@name{#1}}
\newcommand{\address}[1]{\def\@address{#1}}
\AddToHook{begindocument/end}{%
  \begin{center}{\LARGE\bfseries\MakeUppercase{\@name}}\end{center}
  \vspace{-0.4em}\@address\par\vspace{0.4em}}
\newenvironment{rSection}[1]{%
  \par\vspace{0.95em}\MakeUppercase{#1}\par
  \vspace{-0.55em}\rule{\linewidth}{0.4pt}\par\vspace{0.3em}}{\par}
