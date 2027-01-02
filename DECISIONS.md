# Decision log

Every decision about the project, with the reason. Add new ones at the bottom of the table and never delete a row. If a decision changes, mark the old row "Replaced by" and add a new one.

"Varad" means he decided it. "Claude" means Claude chose it while working, and Varad can change it at any time.

## Settled

| No. | Date | Decision | By | Why | Status |
|---|---|---|---|---|---|
| 1 | 31 Dec 2026 | Build a library of notes, web pages and games for every degree course | Varad | The MLOps notes, page and game made studying more interesting | Active |
| 2 | 31 Dec 2026 | Do notes and web pages first. Games come later | Varad | The notes are the base for everything else | Active |
| 3 | 31 Dec 2026 | Each course gets its own style, not the railway theme again | Varad | Courses should feel different from each other | Active |
| 4 | 31 Dec 2026 | Host the website on Vercel. Anyone can read it | Varad | Share the library | Active |
| 5 | 31 Dec 2026 | Keep the work in `D:\Workarea\Programs\My library` and on GitHub | Varad | One place for everything | Active |
| 6 | 31 Dec 2026 | Plan in one Claude chat and build in a separate coordinator project | Varad | Suits many courses over a long time | Active |
| 7 | 1 Jan 2027 | Write notes from lecture transcripts, never from titles or general knowledge | Claude | Notes must match what was taught and may be examined | Active |
| 8 | 1 Jan 2027 | `notes.md` is the master copy. Pages and PDFs are built from it | Claude | A correction is made once and appears everywhere | Active |
| 9 | 1 Jan 2027 | C Programming is the pilot | Claude | Its list is complete and in order, and it tests code shown on screen. Varad started the coordinator project with it | Active |
| 10 | 1 Jan 2027 | Keep the repository public for now | Varad | Reason not recorded | Active, see open question 1 |
| 11 | 1 Jan 2027 | Never commit transcripts or lecture screenshots | Claude | The lectures belong to IIT Madras and the repository is public | Active |
| 12 | 1 Jan 2027 | Add work in small batches, each with a clear commit message | Varad | Easy to follow and to undo | Active |
| 13 | 1 Jan 2027 | Build for Varad, IIT Madras BS students and anyone learning these subjects | Varad | | Active |
| 14 | 1 Jan 2027 | Home page: an engaging library, but quiet enough for the themes to stand out. Books on a shelf, a reading desk and a map of courses | Varad | | Active |
| 15 | 1 Jan 2027 | One page per lecture. Parts of the same topic share a page | Varad | Claude suggested one page per week. Varad preferred one lecture at a time | Active |
| 16 | 1 Jan 2027 | Cut nothing from the notes. Study aids are added on top | Varad | Full detail matters more than short pages | Active |
| 17 | 1 Jan 2027 | Study aids: quick checks, week quizzes, flashcards, adjustable graphs, step-by-step diagrams | Varad | | Active |
| 18 | 1 Jan 2027 | Make the study aids at the web page stage | Varad | Claude suggested writing quizzes with the notes. Transcripts are kept so they can be used again | Active |
| 19 | 1 Jan 2027 | Same page structure everywhere. Each course has its own look and one special feature | Varad | Distinct, but still possible to maintain for 20 courses | Active |
| 20 | 1 Jan 2027 | Search, Markdown and PDF downloads, offline reading and printing | Varad | | Active |
| 21 | 1 Jan 2027 | Save progress in the browser, with no login | Varad | Free and simple, with no personal data to protect | Active |
| 22 | 1 Jan 2027 | Four colour modes: light or dark, each in cool or warm | Varad | His idea, from the cool and warm colours taught in drawing class | Active |
| 23 | 1 Jan 2027 | Laptops first, phones comfortable to read on | Claude | Varad did not pick equal phone support for the first version | Active |
| 24 | 1 Jan 2027 | A short form for reporting mistakes | Varad | Readers do not need a GitHub account | Active |
| 25 | 1 Jan 2027 | Use a free vercel.app address for now | Varad | | Active |
| 26 | 1 Jan 2027 | The site may have ads or paid parts later | Varad | Vercel's free plan is for non-commercial use, so this would need a paid plan or another host | Active |
| 27 | 1 Jan 2027 | Build a static site with the technologies in `docs/architecture.md` | Varad | Suggested by Claude and approved by Varad. No server or database to run, and easy to move | Active |
| 31 | 2 Jan 2027 | Use the 67 blocks in `design/note-blocks/` for notes and web pages | Varad | They cover what the lectures of all 20 courses need. Random experiments and running code on the page can wait | Active |
| 28 | 1 Jan 2027 | Keep everything needed to continue without Claude in this folder | Varad | He may lose access to Claude Pro and the coordinator project | Active |
| 29 | 1 Jan 2027 | Do not use the Claude GitHub App. Threads commit in the folder on Varad's computer, and he pushes | Varad | The Claude desktop app uses a different login, so the app cannot be given access. Pushing from the cloud is refused | Active |
| 30 | 1 Jan 2027 | Read the C Programming lectures in the Claude desktop app's built-in browser, on Varad's computer | Varad | YouTube stopped the cloud browser with a robot check. Method: `courses/c-programming/README.md` | Active |
| 32 | 2 Jan 2027 | Rewrite the C Programming notes with the 67 blocks, before they are approved | Varad | The blocks were approved after those notes were written, and C Programming is the pilot for the other courses | Active |
| 33 | 2 Jan 2027 | Keep the drawings used in the notes in `courses/<slug>/figures/`, as SVG files made by a script | Claude | The approved block samples already point there. SVG is small, sharp in print and easy to change. Varad can change this | Active |

## Open

| No. | Question | Who decides |
|---|---|---|
| 1 | Does IIT Madras allow notes based on its lectures to be published, and would ads change that? The BS site terms limit course material to personal use. The MLOps notes are already public on GitHub | Varad, after asking IIT Madras |
| 2 | What is the public name? "My Library" is a working name | Varad |
| 3 | Do notes need past-paper practice as well as week checks? | Varad |
| 4 | What should happen with the four incomplete lists: Operating Systems, Software Engineering, Computer Networks, Deep Learning for Computer Vision? See `docs/courses.md` | Varad |
| 5 | Should the MLOps game keep walking at stations, or only the train and the jobs? | Varad, after playing |

## Considered and rejected

| Idea | Why not |
|---|---|
| Subagents alone, without a coordinator | They work inside one chat. Twenty courses need work that can be opened and corrected separately |
| Everything for a course on one page | MLOps is already about 130 screens long, and study aids would make it slower |
| One page per week | Varad preferred one lecture at a time |
| A login that syncs devices | Needs accounts, a database and care of personal data |
| Mistake reports through GitHub issues | Readers would need a GitHub account |
| Notes written by an AI from video titles alone | They would not match what was taught |
