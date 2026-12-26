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
% A gap with one invisible space, so that software reading the file does not
% join the words on both sides.
\newcommand{\spaces}{\pdffakespace\hfill}
\definecolor{ink}{HTML}{16191A}
\definecolor{soft}{HTML}{565D60}
\definecolor{accent}{HTML}{1D4ED8}
\pagestyle{empty}
\setlength{\parindent}{0pt}
\linespread{1.08}
\AddToHook{begindocument/end}{\color{ink}\raggedright}
\setlist[itemize]{leftmargin=1.1em,label={\color{soft}\textbullet},itemsep=2.5pt,parsep=0pt,topsep=3pt}
\newcommand{\weblink}[2]{\href{#1}{\textcolor{accent}{#2}}}
% \cvheader{name}{title}{contact line}{links line}
% The text is in reading order in the file, so applicant tracking software reads it correctly.
\newcommand{\cvheader}[4]{%
  \begin{minipage}[b]{0.56\linewidth}\raggedright{\fontsize{27}{30}\selectfont\bfseries #1}\\[3pt]{\large\color{soft}#2}\end{minipage}%
  \spaces\begin{minipage}[b]{0.43\linewidth}\raggedleft\small #3\\[2pt]#4\end{minipage}\par\vspace{2pt}}
\newcommand{\skill}[2]{\par\hangindent=8.7em\hangafter=1\leavevmode\hbox to 8.7em{\bfseries #1\spaces}#2\par\vspace{2pt}}
\newcommand{\cvsection}[1]{%
  \par\pagebreak[2]\vspace{12pt}{\large\bfseries\color{accent}#1}\par\nopagebreak
  \vspace{-7pt}{\color{accent}\rule{\linewidth}{0.7pt}}\par\nopagebreak\vspace{3pt}}
% \job{company}{role and place}{dates}
\newcommand{\job}[3]{%
  \par\needspace{9\baselineskip}\vspace{7pt}{\large\bfseries #1}\spaces{\color{soft}#3}\par\nopagebreak
  #2\par\nopagebreak}
% \product{name}{what it is}
\newcommand{\product}[2]{\par\vspace{4pt}{\bfseries #1}, #2\par\nopagebreak}
% \project{name}{what it is}{live link}{code link}
\newcommand{\project}[4]{%
  \par\needspace{3\baselineskip}\vspace{8pt}\href{#3}{\textcolor{accent}{\bfseries #1}}, #2\spaces\weblink{#4}{Code}\par\nopagebreak}
