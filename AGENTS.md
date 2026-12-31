# Rules for anyone who changes this project

These apply to every person and every AI tool. My Library is a set of degree course notes. Each course gets notes, web pages and, later, a game. One website shows them all.

Read first: `TASKS.md` (what is next), `DECISIONS.md` (what is settled) and the guide for your step:

- Notes: `docs/courses.md` and `docs/notes-guide.md`. `courses/mlops/notes.md` is the example for depth and style.
- Website and course pages: `docs/website.md` and `docs/architecture.md`
- Games: `courses/mlops/game/README.md`

`FOLDER-STRUCTURE.md` says where files go. "The owner" is Varad.

## Rules

1. `notes.md` is the only source of the notes. The web pages and PDF are built from it. Fix content there, never in the page. Study aids in `study/` must agree with it.
2. Never fill a gap with a guess. If a transcript, video or fact is missing, say so in the notes and in your report. Never write notes from titles or general knowledge.
3. **This repository is public.** Everything pushed can be read by anyone, including drafts, other branches and history. Never commit transcripts, video files, lecture screenshots, passwords, private keys or personal details.
4. Do not reopen a settled decision without saying why. Record every new one in `DECISIONS.md` on the day it is made, with who made it and the reason.
5. Files must make sense without any chat or AI memory. If something important exists only in a conversation, write it here.
6. The site and games must run without Claude or any other AI service.
7. Work on a course changes only `courses/<its slug>/`. Work on the website changes only `site/`. Ask the owner before changing anything in `docs/`. Anyone may update `TASKS.md`, `DECISIONS.md` and `CHANGELOG.md` for their own work.
8. Do not deploy the site, change the repository's visibility or start a new game without the owner's clear yes.

## Commits and pushes

- Work in small batches: one finished week of notes, or one finished part of a page. Say what each commit adds, such as `C Programming notes: add week 3`.
- **In the owner's folder on his computer:** commit each batch, then tell him it is ready. He pushes. If you cannot commit, give him the exact files and message.
- **In the cloud:** push each batch to your own branch, `notes/<slug>`, `page/<slug>` or `site/<topic>`, and open one draft pull request. The owner merges, then runs `git pull`.
- Never push to `main`, force-push or rewrite history.

## `course.json`

`slug`, `title`, `instructor`, `playlistTitle`, `status` and `videos`.

- Each video has `order`, `week`, `label`, `title`, `url`, `page` (the notes section that covers it, such as `3.1`) and `status`: `done`, `no-transcript`, `unavailable` or `duplicate`.
- Course status moves through `listed`, `transcripts`, `notes-draft`, `notes-approved`, `page-draft`, `page-approved`.

## Notes stage

Follow `docs/notes-guide.md`. Someone or something that did not write the notes checks them against the transcripts. Then stop and wait for the owner's approval.

## Web page stage (only after the notes are approved)

- Propose one theme first, in a few sentences plus one sample screen. It should come from the subject itself and look unlike the other courses. Wait for approval, then build.
- One page per lecture, built from the `###` sections, plus a course home and a quiz page for each week. All of `notes.md` must appear.
- Make the study aids at this stage, from the notes and the transcripts: 2 or 3 quick-check questions per lecture, a fuller week quiz with explanations, flashcards, adjustable graphs and step-by-step diagrams. Add a graph or diagram only where it explains something words do not.
- Someone or something that did not write them checks every quiz answer and flashcard against the notes.
- Every theme works in all four colour modes: light or dark, each in cool or warm.
- Before you finish, compare the pages with `notes.md` and confirm that no text is missing. Check for broken links and sideways scrolling at 1280, 720 and 390 pixels wide.

## Before you finish any session

Update `TASKS.md`, add new decisions to `DECISIONS.md` and finished work to `CHANGELOG.md`, and list anything left half done.
