# My Library: start here

This folder holds everything needed to continue the project without Claude Pro or its coordinator project. You, or any other AI assistant, should be able to pick it up from these files alone.

## The project

- **Goal:** turn 20 degree courses into detailed study notes and themed web pages, shown on one public website that feels like an engaging library. A 3D game for each course comes later.
- **Owner:** Varad. He approves the notes, themes, pages and anything made public.
- **Method:** one course at a time through the same steps: transcripts, notes, study aids, web pages. C Programming goes first as the pilot.

| Part | Where it is | State on 1 January 2027 |
|---|---|---|
| Notes | `courses/<course>/notes.md` | MLOps done. C Programming being worked on in the coordinator project |
| Web pages | `courses/<course>/` and `site/` | MLOps has a first version. The website is not started |
| Games | `courses/<course>/game/` | MLOps stations 1 to 3 of 12 work |

`TASKS.md` always has the current state.

## What to read, in order

1. `TASKS.md`: what is done and what is next.
2. `DECISIONS.md`: every decision, who made it and why, plus what is still open.
3. `AGENTS.md`: the rules for anyone, person or AI, who changes files here.
4. The guide for the step you are on:
   - Notes: `docs/notes-guide.md` and `docs/courses.md`
   - Website and course pages: `docs/website.md` (what it does) and `docs/architecture.md` (how it is built)
   - Games: `courses/mlops/game/README.md`
5. `docs/prompts.md`: ready-made messages for each step.
6. `FOLDER-STRUCTURE.md`: where new files go.

## Continue with another AI assistant

**If it can open this folder** (such as Codex, Gemini CLI, GitHub Copilot or Cursor), open the folder in it and send:

> Read START-HERE.md, then follow its reading order. Tell me the next unfinished task in TASKS.md and what you need from me. Do not change anything yet.

`AGENTS.md`, `CLAUDE.md` and `GEMINI.md` are there because many of these tools read one of them by themselves.

**If it is only a chat** (such as a free plan):

1. Attach `START-HERE.md`, `TASKS.md`, `DECISIONS.md`, `AGENTS.md` and the guide for your step.
2. Add only the files for the task in hand. Work on one week or one page at a time, because free plans limit how much you can attach.
3. Send the message for that step from `docs/prompts.md`.
4. Save its answers into these files yourself, then commit them.

## Save and publish your work

```
git status
git add <the files you changed>
git commit -m "Say what this adds"
git push
```

Before pushing, check that `git status` lists nothing from `transcripts/`. The repository is public.

## What would stop if Claude Pro ended

| What stops | What to do instead |
|---|---|
| The planning chat and the coordinator project, with their memory | Everything decided is in `DECISIONS.md` and `docs/` |
| Threads that write notes and pages | Use the messages in `docs/prompts.md` with another assistant |
| Files saved only in the coordinator project, such as transcripts in its Context tab | **Download them into `transcripts/<course>/` while you still have access** |
| Work on unmerged branches | It stays on GitHub. Merge it, or continue from the branch |
| Possibly the claude.ai links to the MLOps web page and game | Use the copies in `courses/mlops/` |

GitHub, Vercel and the website do not depend on Claude and carry on as normal.

## Backups

- GitHub holds everything except `transcripts/`.
- `transcripts/` exists only on this computer. Copy it to another drive after each course.
