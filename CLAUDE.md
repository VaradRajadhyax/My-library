# My Library: rules for every thread

A library of degree course notes. Each course gets notes, a web page and, later, a game. One website shows them all.

Read before you start: `TASKS.md` (what is done and what is next), `docs/courses.md` (the course list and its known problems) and `docs/notes-guide.md` (how notes are written and checked). `docs/website.md` holds the decisions about the website. `courses/mlops/` is the example for depth and style.

## Layout

```
TASKS.md                the task list
docs/course-lists/      the owner's original video lists; do not edit
courses/<slug>/
  course.json           video list in teaching order, and status
  notes.md              the master copy of the notes
  study/                quizzes, flashcards, graphs and diagrams (web page stage)
  theme/                this course's own look (web page stage)
  game/                 later, not now
site/                   the main website (Astro)
transcripts/<slug>/     local only, ignored by Git
```

`course.json` holds `slug`, `title`, `instructor`, `playlistTitle`, `status` and `videos`. Each video has `order`, `week`, `label`, `title`, `url`, `page` (the notes section that covers it, such as `3.1`), and `status`: `done`, `no-transcript`, `unavailable` or `duplicate`. Course status moves through `listed`, `transcripts`, `notes-draft`, `notes-approved`, `page-draft`, `page-approved`.

## Rules

1. `notes.md` is the only source of the notes. The web pages and PDF are built from it. Fix content there, never in the page. Study aids in `study/` must agree with it.
2. A course thread changes only `courses/<its slug>/`. Only the site thread changes `site/`. Only the owner changes `docs/`; suggest changes in your report. Any thread may tick its own tasks in `TASKS.md`.
3. One branch and one draft pull request per course stage: `notes/<slug>`, then `page/<slug>`. The owner merges.
4. Work in small batches: one finished week, or one finished part of a page. Commit each batch with a message that says what it adds, such as `C Programming notes: add week 3`. See "Commits and pushes".
5. **This repository is public.** Everything pushed can be read by anyone, including drafts, other branches and history. Never commit transcripts, video files, lecture screenshots, passwords, keys or personal details.
6. Never fill a gap with a guess. If a transcript, video or fact is missing, say so in the notes and in your report.
7. Do not deploy the site, change the repository's visibility or start a game without the owner's clear yes.

## Commits and pushes

- **Working in the owner's folder on their computer:** commit each batch there, then tell the owner it is ready. The owner pushes. If you cannot commit, give the owner the exact files and message.
- **Working in the cloud:** you cannot reach that folder, so push each batch to your own branch. After the owner merges, `git pull` brings it into the folder.
- Never push to `main`, force-push or rewrite history.

## Web page stage (only after the notes are approved)

- Propose one theme first, in a few sentences plus one sample screen. It should come from the subject itself and look unlike the other courses. Wait for approval, then build.
- One page per lecture, built from the `###` sections, plus a course home and a quiz page for each week. All of `notes.md` must appear.
- Make the study aids at this stage, from the notes and the transcripts: 2 or 3 quick-check questions per lecture, a fuller week quiz with explanations, flashcards, adjustable graphs and step-by-step diagrams. Add a graph or diagram only where it explains something words do not.
- A separate subagent checks every quiz answer and flashcard against the notes.
- Every theme works in all four colour modes: light or dark, each in cool or warm. See `docs/website.md`.
- Before you finish, compare the page with `notes.md` and confirm that no text is missing. Check for broken links and sideways scrolling at 1280, 720 and 390 pixels wide.
