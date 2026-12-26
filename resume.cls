% Layout class for resume.tex: header, sections, jobs and projects.
\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{resume}[2026/12/27 CV layout]
\LoadClass[11pt,a4paper]{article}
\RequirePackage[T1]{fontenc}
\RequirePackage[default,semibold]{sourcesanspro}
\RequirePackage[left=0.62in,right=0.62in,top=0.55in,bottom=0.5in]{geometry}
\RequirePackage{xcolor,array,enumitem,microtype,needspace}
\RequirePackage[hidelinks]{hyperref}
\input{glyphtounicode}\pdfgentounicode=1
\definecolor{ink}{HTML}{16191A}
\definecolor{soft}{HTML}{565D60}
\definecolor{accent}{HTML}{1D4ED8}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\linespread{1.06}
\AddToHook{begindocument/end}{\color{ink}\raggedright}
\setlist[itemize]{leftmargin=1.1em,label={\color{soft}\textbullet},itemsep=2pt,parsep=0pt,topsep=3pt}
\newcommand{\weblink}[2]{\href{#1}{\textcolor{accent}{#2}}}
% \cvheader{name}{title}{contact line}{links line}
\newcommand{\cvheader}[4]{%
  \begin{minipage}[b]{0.56\linewidth}{\fontsize{25}{28}\selectfont\bfseries #1}\\[3pt]{\large\color{soft}#2}\end{minipage}%
  \hfill\begin{minipage}[b]{0.43\linewidth}\raggedleft\small #3\\[1pt]#4\end{minipage}\par\vspace{2pt}}
\newcommand{\cvsection}[1]{%
  \par\pagebreak[2]\vspace{11pt}{\large\bfseries\color{accent}#1}\par\nopagebreak
  \vspace{-7pt}{\color{accent}\rule{\linewidth}{0.7pt}}\par\nopagebreak\vspace{3pt}}
% \job{company}{role and place}{dates}
\newcommand{\job}[3]{%
  \par\needspace{9\baselineskip}\vspace{7pt}{\large\bfseries #1}\hfill{\color{soft}#3}\par\nopagebreak
  #2\par\nopagebreak}
% \product{name}{what it is}
\newcommand{\product}[2]{\par\vspace{4pt}{\bfseries #1}{\color{soft}, #2}\par\nopagebreak}
\newcommand{\tools}[1]{\par\nopagebreak\vspace{2pt}{\small\color{soft}\textbf{Tools:} #1}\par}
% \project{name}{what it is}{live link}{code link}
\newcommand{\project}[4]{%
  \par\needspace{3\baselineskip}\vspace{8pt}{\bfseries #1}{\color{soft}, #2}\hfill\weblink{#3}{Live}\enspace\weblink{#4}{Code}\par\nopagebreak}
