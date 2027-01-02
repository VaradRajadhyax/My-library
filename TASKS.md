# Tasks

The working list for My Library, in order. `docs/courses.md` has the details of each course.

- Tick a task only when it is finished and, where it says so, approved by the owner.
- Whoever does a task ticks it, in the same commit or pull request as the work.
- Add new tasks to the phase they belong to. Do not renumber or delete finished ones.

## Phase 0: Set up

- [x] Create the repository and connect it to GitHub
- [x] Collect the video lists for all 20 courses
- [x] Check the lists for gaps, repeats and wrong order
- [x] Write the rules, notes guide, course order and coordinator instructions
- [x] Start with C Programming as the pilot
- [ ] **Owner:** decide whether notes need past-paper practice as well as week checks
- [x] **Owner:** approve the website's technologies
- [ ] **Owner:** choose the public name
- [ ] **Owner:** ask IIT Madras about publishing notes based on their lectures
- [x] **Owner:** put the MLOps notes and page on GitHub
- [x] **Owner:** push the setup commits to GitHub
- [x] **Owner:** create the coordinator project and paste in its instructions

- [x] Save everything needed to continue without Claude (`START-HERE.md`)
- [ ] Save the missing MLOps transcript, number 01 (`transcripts/README.md`)
- [ ] **Owner:** after each course, download its transcripts from the coordinator project and back up `transcripts/`

## Phase 1: Transcript test

- [x] Read one full C Programming transcript from a cloud thread. Tried: YouTube showed a robot check, so this does not work
- [x] If that fails, read it from a thread on the owner's computer. Works in the Claude desktop app's built-in browser
- [x] Check whether code on screen can be read. Yes
- [x] Record which method works in `docs/notes-guide.md`. Approved by Varad

## Phase 2: Pilot, C Programming

- [x] Write `course.json` with all 60 videos in order
- [x] Collect the transcripts, all 60
- [x] Write the notes for all 11 weeks and a quick reference, on branch `notes/c-programming`
- [x] Check coverage with a separate subagent, and compile and run the code samples
- [x] Rewrite the notes with the approved blocks, and check the new parts
- [ ] **Owner:** approve the notes
- [ ] Make the quizzes, flashcards, graphs and diagrams, and check them
- [ ] Propose a web page theme
- [ ] **Owner:** approve the theme
- [ ] Build the web page and compare it with the notes
- [ ] **Owner:** approve the web page
- [ ] Improve the guides with what the pilot taught us

## Phase 3: Notes and web pages for every course

Each box means finished and approved by the owner. Work on at most two courses at a time.

| # | Course | Videos | Notes | Theme | Web page |
|---|---|---|---|---|---|
| – | Machine Learning Operations | 55 | [x] | [x] | [x] first version |
| 1 | Introduction to C Programming | 60 | Phase 2 | Phase 2 | Phase 2 |
| 2 | Corporate Finance | 75 | [ ] | [ ] | [ ] |
| 3 | Managerial Economics | 54 | [ ] | [ ] | [ ] |
| 4 | Deep Learning | 68 | [ ] | [ ] | [ ] |
| 5 | Introduction to Large Language Models | 55 | [ ] | [ ] | [ ] |
| 6 | Introduction to Natural Language Processing | 61 | [ ] | [ ] | [ ] |
| 7 | Deep Learning Practice | 67 | [ ] | [ ] | [ ] |
| 8 | Speech Technology | 73 | [ ] | [ ] | [ ] |
| 9 | AI: Search Methods for Problem Solving | 75 | [ ] | [ ] | [ ] |
| 10 | Game Theory and Strategy | 95 | [ ] | [ ] | [ ] |
| 11 | Introduction to Big Data | 60 | [ ] | [ ] | [ ] |
| 12 | Data Science and AI Lab | 77 | [ ] | [ ] | [ ] |
| 13 | Introduction to Computer System Design | 63 | [ ] | [ ] | [ ] |
| 14 | Software Testing | 58 | [ ] | [ ] | [ ] |
| 15 | Strategies for Professional Growth | 87 | [ ] | [ ] | [ ] |
| 16 | Operating Systems (waiting for owner) | 50 | [ ] | [ ] | [ ] |
| 17 | Software Engineering (waiting for owner) | 55 | [ ] | [ ] | [ ] |
| 18 | Computer Networks (waiting for owner) | 34 | [ ] | [ ] | [ ] |
| 19 | Deep Learning for Computer Vision (waiting for owner) | 28 | [ ] | [ ] | [ ] |

Answers needed before these four can start:

- [ ] **Owner:** Operating Systems: find weeks 7, 8 and 9, or agree to go without them
- [ ] **Owner:** Software Engineering: find week 6, or agree to go without it
- [ ] **Owner:** Computer Networks: confirm whether the list is complete
- [ ] **Owner:** Deep Learning for Computer Vision: find the earlier lectures, or agree to cover only the later topics

## Phase 4: Main website

- [x] Agree what the site shows (`docs/website.md`)
- [x] **Owner:** approve the architecture (`docs/architecture.md`)
- [x] List the blocks that notes and pages can use, and make a sample of each (`design/note-blocks/`)
- [x] **Owner:** choose which of the 20 extra blocks to keep (all of them)
- [x] Add the 67 blocks to `docs/notes-guide.md`
- [ ] Before the first course page: agree file formats for the interactive blocks, and a folder for picture files
- [ ] Add a feedback form, for suggestions on how the content is presented (the owner's idea, for later)
- [ ] Propose the design
- [ ] **Owner:** approve the design and the name
- [ ] Set up the site in `site/`
- [ ] Build the page and PDF for each course from its `notes.md`
- [ ] Divide the MLOps notes into one section per lecture, without losing content
- [ ] Build the MLOps pages and study aids to match the shared structure
- [ ] Test on phone, laptop and print, with keyboard only, and for broken links
- [ ] Connect Vercel and check a preview
- [ ] **Owner:** approve the public launch

## Phase 5: Games (not planned in detail yet)

- [x] First version of the MLOps game: stations 1 to 3, covering weeks 1 to 3
- [ ] **Owner:** decide whether walking at stations stays
- [ ] Finish MLOps stations 4 to 12
- [ ] Decide how visitors play: in the browser, as a download, or both
- [ ] Plan a game for each other course
