# Folder structure

Read this before adding files.

```
My library/
├── START-HERE.md           what the project is and how to continue it with any assistant
├── TASKS.md                every task and its state
├── DECISIONS.md            every decision and the reason for it
├── CHANGELOG.md            what changed and when, newest first
├── AGENTS.md               the rules for every person or AI that changes files
├── CLAUDE.md, GEMINI.md    point those tools to AGENTS.md
├── FOLDER-STRUCTURE.md     this page
├── docs/
│   ├── courses.md          course order and known problems in the video lists
│   ├── course-lists/       the original video lists. Do not edit
│   ├── notes-guide.md      how notes are written and checked
│   ├── website.md          what the website does
│   ├── architecture.md     how the website is built
│   ├── prompts.md          ready-made messages for any AI assistant
│   └── coordinator-setup.md   settings for the Claude coordinator project
├── courses/<slug>/         one folder per course
├── design/note-blocks/    samples of every block the notes and pages can use
├── site/                   the website's code (not created yet)
└── transcripts/<slug>/     lecture transcripts, on this computer only
```

## Inside a course

| Item | What goes in it | Made at |
|---|---|---|
| `course.json` | Videos in teaching order, with links and status | Notes stage |
| `notes.md` | The master copy of the notes | Notes stage |
| `README.md` | State, method, corrections and gaps, for whoever continues | Notes stage |
| `tools/` | Small scripts used to make or check the notes | Notes stage |
| `figures/` | Drawings shown in the notes, as SVG files named by week, such as `w6-pointer.svg` | Notes stage |
| `study/` | Quizzes, flashcards, graphs and diagrams | Web page stage |
| `theme/` | Colours, type, artwork and the special feature | Web page stage |
| `game/` | The course's game, with its own `README.md` | Later |

`courses/mlops/` was made first, so it differs: `page-v1.html` is its first web page, in one file that opens with a double-click. It has no `course.json` yet.

## Rules

1. Use the slugs in `docs/courses.md` for folder names.
2. Save every document here as plain text. A link to a chat or an online document is not enough.
3. Files must make sense without any chat or AI memory.
4. Nothing private goes in this repository. Passwords and keys go in Vercel, GitHub or Web3Forms settings, never in a file.
5. If a new kind of file or folder is needed, add it to this page.
