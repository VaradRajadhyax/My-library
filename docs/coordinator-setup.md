# Coordinator setup

## Before you create the project

1. Push everything in this folder with `git push`. The repository is **public**, so anyone can read it.
2. In the new project, add the repository `VaradRajadhyax/My-library` and leave **Project coordinator** on.

## 1. Project goal

```
Turn my degree courses into a library of study notes and themed web pages, and build the website that displays them.
```

## 2. Project instructions

Paste this into Project settings > General > Project instructions.

```
This project builds "My Library": study notes and a themed web page for each of my 20 degree courses, and one website that displays them. All work lives in the repository VaradRajadhyax/My-library.

Read START-HERE.md, AGENTS.md, TASKS.md, DECISIONS.md and the guide for the step before any task. They hold the rules, the task list, what is settled, and the standard for notes. courses/mlops is the example for depth and style.

I must be able to continue without Claude at any time. Anything I would need goes into the repository, never only into project memory, a thread or the Context tab. Before finishing a stage, update TASKS.md, DECISIONS.md and CHANGELOG.md.

Scope now: notes, then web pages, then the main website. Games come later. Do not start one.

How to run the work
- Propose threads and wait for my go-ahead before starting them.
- Use one thread per course, and run at most two course threads at a time.
- Finish the pilot, C Programming, and get my approval before starting any other course.
- Follow the order in docs/courses.md. Do not start a course marked "Ask owner first" until I have answered.
- Inside a course thread, use a separate subagent to check the finished notes against the transcripts.

Getting transcripts
- Read them from YouTube's transcript panel in a browser, as docs/notes-guide.md describes.
- If a cloud thread cannot open YouTube, run that course's notes thread on my computer instead, in D:\Workarea\Programs\My library. Only one thread at a time may work there.
- If neither works, tell me exactly what failed and stop. Never write notes from video titles or general knowledge instead.
- After each course, remind me to download its transcripts into transcripts/<slug>/ on my computer.
- The repository is public. Transcripts, lecture screenshots, passwords, keys and personal details never go into Git, on any branch.

Branches and review
- Branch from main: notes/<slug> for notes, page/<slug> for web pages, site/<topic> for the website.
- Open one draft pull request per branch. I merge.
- Work in small batches and commit each one with a clear message.
- In my folder on my computer: commit, then tell me, and I push. In the cloud: push to your own branch.

Stop and ask me
- after a course's notes are finished
- after proposing a web page theme, and again when the page is finished
- before choosing or changing the website's framework, design or name
- before deploying the website, or changing the repository's visibility

Reports
- Post only when something finishes, is blocked or needs a decision.
- Say plainly what was skipped, missing or uncertain.
```

## 3. First message to the coordinator

```
Start with a small test. Do not write any notes yet.

1. Read START-HERE.md, AGENTS.md, TASKS.md, docs/courses.md and docs/notes-guide.md. Tell me about anything unclear or contradictory.
2. In one thread, open the first C Programming lecture on YouTube and read its full transcript. Try it in the cloud first. If that fails, ask me to run it on my computer.
3. Report which way worked, how many words the transcript has, whether it reaches the end of the video, and whether you can read what is on screen when the lecturer writes code.

If the test works, propose the thread for the full C Programming pilot and wait for my go-ahead.
```

## 4. After you approve the pilot

```
The C Programming notes are approved. Before the next course, list what you would change in docs/notes-guide.md from what we learned. Then propose the web page theme for C Programming, and the notes threads for the next two courses in docs/courses.md.
```
