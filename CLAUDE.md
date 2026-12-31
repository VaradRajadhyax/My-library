# My Library: rules for every thread

A library of degree course notes. Each course gets notes, a web page and, later, a game. One website shows them all.

Read before you start: `TASKS.md` (what is done and what is next), `docs/courses.md` (the course list and its known problems) and `docs/notes-guide.md` (how notes are written and checked). `courses/mlops/` is the finished example.

## Layout

```
TASKS.md                the task list
docs/course-lists/      the owner's original video lists; do not edit
courses/<slug>/
  course.json           video list in teaching order, and status
  notes.md              the master copy of the notes
  theme/                this course's own look (web page stage)
  game/                 later, not now
site/                   the main website (Astro)
transcripts/<slug>/     local only, ignored by Git
```

`course.json` holds `slug`, `title`, `instructor`, `playlistTitle`, `status` and `videos`. Each video has `order`, `week`, `label`, `title`, `url`, and `status`: `done`, `no-transcript`, `unavailable` or `duplicate`. Course status moves through `listed`, `transcripts`, `notes-draft`, `notes-approved`, `page-draft`, `page-approved`.

## Rules

1. `notes.md` is the only source of course content. The web page and PDF are built from it. Fix content there, never in the page.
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
- Shared by every course page: all of `notes.md`, week navigation, search, saved progress, readable tables, formulas and code, keyboard use, and phone, laptop and print layouts.
- Before you finish, compare the page with `notes.md` and confirm that no text is missing. Check for broken links and sideways scrolling at 1280, 720 and 390 pixels wide.
