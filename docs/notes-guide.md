# How to write a course's notes

This works for a person or any AI assistant. Where it says "subagent", a new chat with another assistant does the same job. `docs/prompts.md` has ready-made messages.

The reader is a degree student who may not have watched the lectures and will revise from these notes alone. Match the depth and style of `courses/mlops/notes.md`, but not its headings: it was written before each lecture had its own page. Never shorten a lecture to fit a page.

## 1. Prepare the list

1. Read the course's file in `docs/course-lists/` and its row in `docs/courses.md`.
2. Some titles wrap onto a second line. Read everything between `VIDEO n:` and the URL as the title.
3. Put the videos in teaching order, using the labels and the content. The order in the file is not always right.
4. Write `course.json`. List every video, including duplicates and unavailable ones, so that none disappears silently.

## 2. Get the transcripts

1. Open each video in the browser, open YouTube's transcript panel and read the whole transcript.
   - **What works:** an ordinary browser on the owner's computer, or the Claude desktop app's built-in browser. You do not need to be signed in to YouTube. Pause the video, click "Show transcript" under the description, and copy the text.
   - **What does not work:** a browser on a cloud server. YouTube shows it a robot check.
   - `courses/c-programming/tools/capture-lecture.js` is a script that reads the transcript and shows the on-screen code.
2. Save it to `transcripts/<slug>/<order>.txt`, with the title and URL on the first two lines. In a Claude cloud thread, also save each finished week's transcripts to the project's Context tab, because the thread's own files can be lost between turns, and remind the owner to download them into this folder. Keep all transcripts until the course's web page is approved, because the quizzes and flashcards need them again.
3. Check that it runs to the end of the video. Reload and retry once if it is empty or cut short.
4. Go one video at a time, at a normal pace. If YouTube shows a sign-in, a CAPTCHA or a block, stop and tell the owner. Do not work around it.
5. If a video has no transcript, mark it `no-transcript`, carry on and list it in the report.
6. If the transcript is not in English, tell the owner before writing notes from it.

**Do not trust the captions blindly.** They are made automatically and contain mistakes, above all in numbers, symbols, names and code. One lecture's captions say "2 plus 2 is equal to 3". Check anything exact against the screen, or by calculating it or running it.

**Look at the screen when the words are not enough.** Transcripts carry speech only. When a lecturer says "this equation", "this curve" or "as you can see here", pause there and read the slide or board. This matters most for maths, circuits, graphs and code. If you cannot make it out, say so in the notes.

## 3. Write, one week at a time

Read all of a week's transcripts, write that week, check it, commit it, then move on. If the course has no week labels, group the lectures into 8 to 12 topics and call them topics, not weeks.

The file has:

1. Title, course, instructor, source and number of lectures used.
2. "About this course", "How to use these notes" and a contents table.
3. One `##` section per week, and inside it **one `###` section per lecture**, numbered `3.1`, `3.2`. On the website each `###` section becomes its own page.
   - Under the heading, link the lecture or lectures it covers: `Lectures: [W3_L1 Title](url)`.
   - Join lectures only when they are parts of the same topic, such as "Present value i, ii and iii". List every video that was joined.
   - Each section must make sense on its own. Say in a sentence what it builds on, and link to that section instead of assuming it was just read.
   - Use `####` for headings inside a lecture. Never use `###` for anything else inside a week, except the week check.
4. A "Week check" at the end of each week: 5 to 8 questions, with the section that holds each answer.
5. A quick reference at the end: key terms, formulas, commands and comparisons.

Within a week:

- Explain why something matters, then how it works, then where it fails.
- Keep the lecturer's own examples. Work through them step by step, with the numbers.
- Use tables for comparisons, numbered steps for procedures and prose for reasoning.
- Mark points as **Exam Trap**, **Key Insight** or **Correction / Note**, as the MLOps notes do.
- Write formulas in LaTeX (`$...$` and `$$...$$`) and define every symbol. Redraw diagrams in Mermaid, or describe them clearly.
- Use complete code that runs, and say so if you filled in part of it.
- If the lecturer is wrong or out of date, give the lecture's version and the correct one, with a source. The exam may use the lecture's version.
- If another course covers a topic in more depth, link to it, but still explain it fully here.

**Choose from the approved blocks.** `design/note-blocks/note-block-samples.html` shows all 67, each as a web page, in the PDF and as Markdown. Copy the Markdown form from there. Use a block only where it explains something better than plain text. No lecture needs them all.

- **In the notes, for every course:** explanation, what this builds on, definition, analogy, code, output, line-by-line explanation, mistake and fix, formula, derivation, worked example, comparison table, procedure, trace table, flowchart, graph, timeline, redrawn figure, memory drawing, circuit drawing, the six callouts, week check, lecture summary, key terms, formula or command sheet.
- **In the notes, where the subject needs them:** practice problem, notebook cell, tree, time chart, heat map or marked grid, network diagram with sizes, algorithm box, theorem and proof, before and after pictures, prompt and reply, case study, game table, message exchange, marked-up text, screen walk-through, code change, reflection or activity. `design/note-blocks/extra-blocks.md` says which courses need which.
- **Made at the web page stage:** flashcards, quizzes and other self-tests, step-by-step diagrams and animations, graphs with sliders, code tracers, calculators, circuits you can switch, listen and look, sound clips and reading help. In the notes, write the still version and leave a `visual:` comment.

Pictures and sounds must be made by us or have a free licence. Label a model's reply as real or as the lecturer's example. Say when a number is ours and not the lecturer's.

**Use your own words.** Do not paste stretches of transcript or copy slides. Credit the instructor and link each lecture.

**Leave hints for the web page stage.** Quizzes, flashcards, adjustable graphs and step-by-step diagrams are made later. Where one would help, leave a comment that says what it should show:

`<!-- visual: a pointer and the variable it points to, before and after *p = 5 -->`

## 4. Check before you report

1. **Coverage:** a separate subagent that did not write the notes compares every transcript with them and lists missing concepts, examples and exam hints. Fix them, then check again.
2. **Accuracy:** recompute every worked example and run every code sample that can run. Check doubtful facts against a reliable source.
3. **Format:** tables, code fences, formulas, links and contents all work.
4. **List:** every video in `course.json` has a final status, and every video used has a `page` value, such as `3.1`, that matches a `###` section.

## 5. Report

Keep it short: lectures used out of the total, videos skipped and why, gaps in the course, corrections made, anything you could not read on screen, and the word count. Then stop and wait for approval.
