# Messages for any AI assistant

Copy the message for your step and replace the parts in `<angle brackets>`. If the assistant cannot open this folder, attach the files listed under "Attach".

Two habits make the biggest difference: give it **one week or one page at a time**, and check its work in a **new chat**, so that it does not mark its own work.

## 1. Get a transcript without an AI

1. Open the video on YouTube on a computer.
2. Under the video, open the description and choose **Show transcript**.
3. Select the whole transcript, copy it, and paste it into `transcripts/<slug>/<order>.txt`.
4. Put the title and the URL on the first two lines.
5. Check that the last line matches the end of the video.

If something important is on screen, such as code, a formula or a circuit, pause there and take a screenshot. Attach it with the transcript, but do not commit it.

## 2. Put the videos in order

Attach: `docs/courses.md`, `AGENTS.md`, `docs/course-lists/<file>`

> Read docs/courses.md for the known problems with this course's list. Put the videos in teaching order and write course.json in the format given in AGENTS.md. Include every video, including repeats and unavailable ones. Tell me about anything you are unsure of.

## 3. Write one week of notes

Attach: `docs/notes-guide.md`, that week's transcripts, any screenshots, and one week from `courses/mlops/notes.md` as an example of depth

> Write the notes for week <n> of <course>, following docs/notes-guide.md exactly. Use one ### section per lecture. The MLOps week shows the depth and style, but not the headings. Use only the transcripts and screenshots for what was taught. Leave nothing out to save space. If your answer gets too long, stop at the end of a section and I will say "continue". At the end, list anything you could not follow.

## 4. Check the notes (use a new chat)

Attach: that week's transcripts, that week's notes

> You did not write these notes. Compare them with the transcripts, lecture by lecture. List every concept, example, number, warning or exam hint that is missing or wrong, with the lecture and a short description. Recalculate every worked example. Do not rewrite the notes and do not praise them.

## 5. Make the study aids

Attach: `docs/architecture.md`, that week's notes, that week's transcripts

> Make the study aids for week <n> in the JSON formats in docs/architecture.md: 2 or 3 "check" questions per lecture, 8 to 10 "week" questions, and flashcards for the terms, formulas and distinctions worth remembering. Wrong options must be believable mistakes, not jokes. Every explanation says why the answer is right. Then suggest where an adjustable graph or step-by-step diagram would explain something words cannot.

Check them in a new chat:

> Answer each question using only these notes, before looking at the given answer. List every question where your answer differs, where two options could be right, or where the notes do not contain the answer.

## 6. Propose a course theme

Attach: `docs/website.md`, `docs/architecture.md`, the course's contents table

> Propose one theme for <course>. It must come from the subject itself and look unlike the themes of <finished courses>. Describe the idea in a few sentences, then give the colours for all four modes, the fonts, the book cover and one special feature that helps teach this subject. Make one sample lecture page as a single HTML file. Wait for my approval.

## 7. Build part of the website

Attach: `docs/website.md`, `docs/architecture.md`, `AGENTS.md`, and the code the step touches

> We are on step <n> of the build order in docs/architecture.md. Build only that step. Explain how to run it on my computer and how to check it. Do not add a server, a database or a login. If you want to use something that is not in docs/architecture.md, ask first and say why.

## 8. Continue the MLOps game

Attach: `courses/mlops/game/README.md`, `js/content.js`, `js/jobs.js`, and that week's notes

> Add station <n> to the game. Read the README first. Design a job where the player does what the week teaches, not a quiz with scenery. Describe the job and wait for my approval before writing code.

## 9. Finish a session

> List what we finished, what we decided and what is left. Give me the exact text to add to TASKS.md, DECISIONS.md and CHANGELOG.md, and a commit message.
