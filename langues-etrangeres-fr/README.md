# Langues Étrangères FR Companion (site #5)

Semester 5 French module companion for the boss. Simple French lesson
content with Arabic/English glosses for hard words and rules.

## Source
Prof. Youssef YJJOU, Module Langue française, S5, Filière Anglais —
11 Drive files downloaded to `~/workspace/documents/langues-fr-drive/`
(folder "French new year 2026_2027", ~3.7 MB total, 22 pages).
Course = 4 themes: Se présenter, Parler de sa famille, Parler de ses
habitudes quotidiennes, Parler de son logement. The site splits them
into 13 revision topics (compréhension / langue / production per theme
+ bilan examen) to match his 13-lesson list. No logement production
file was in Drive; topic 12 is built from the theme's vocabulary.
Asking-directions case is marked as an extension.

## Contents
- 13 topics, 5 lecture-note blocks each, copy-paste templates with blanks
- 6 Moroccan cases with model-template reveals
- 130 topic MCQs (10/topic) + 12 case MCQs, explanations with glosses
- 68 glossary terms (French + Arabic/English meaning + example)

## Build / deploy
Content lives in `data.js` (assembled by
`../langues-etrangeres-fr-src/assemble.py` from part1–3.json).
Preview: `python3 -m http.server` in this folder.
Deploy: Netlify Drop the folder/zip, or GitHub repo with publish
directory = this folder. No build command.
