# How the website is built

Approved by Varad on 1 January 2027. `docs/website.md` says what the site does. This page says how. Nothing is built yet.

## In one paragraph

It is a **static site**. Every page is built in advance from the Markdown notes and served as a plain file. There is no server and no database. A push to GitHub rebuilds the site, and Vercel publishes it.

```
courses/*/notes.md ─┐
courses/*/study/   ─┼─► Astro build ─► plain pages ─► Pagefind index ─► Vercel
courses/*/theme/   ─┘                      │
                                           └─► Playwright (GitHub Actions) ─► PDFs
```

## Technologies

| Need | Technology | Why | If it stops working |
|---|---|---|---|
| Site and pages | Astro, TypeScript | Turns Markdown into fast pages, and sends scripts only where needed | The notes are plain Markdown, so any static site tool can replace it |
| Formulas | KaTeX | Ready when the page opens | MathJax |
| Code | Shiki | Colours code during the build | Any highlighter |
| Diagrams | Mermaid, drawn during the build | Diagrams stay as text in the notes | Export them as SVG |
| Quizzes, flashcards, step-by-step diagrams | Small TypeScript components | Loaded only on pages that use them | – |
| Adjustable graphs | D3 | Flexible and well documented | Any chart library |
| Search | Pagefind | Runs in the browser and downloads only part of its index | Lunr or FlexSearch |
| Offline reading | A service worker | Keeps the pages a reader has opened | The site still works online |
| Progress, bookmarks, colour mode | `localStorage` | No login | – |
| PDFs | Playwright in GitHub Actions | Prints the real pages, so the PDFs match | Print to PDF from a browser |
| Mistake reports | Web3Forms | Free for 250 reports a month | Formspree, or an email link |
| Hosting | Vercel, free plan | Rebuilds on every push | Cloudflare or GitHub Pages |

Use the current stable versions when `site/` is created. Write the Node.js version in `site/.nvmrc`, commit the lock file, and list the main versions at the end of this page.

## Pages and addresses

| Page | Address |
|---|---|
| Library home | `/` |
| Course home | `/<slug>/` |
| Lecture | `/<slug>/week-3/<lecture-name>/` |
| Week quiz | `/<slug>/week-3/quiz/` |
| Flashcards | `/<slug>/flashcards/` |
| Print a week | `/<slug>/week-3/print/` |
| Search | `/search/` |

Courses without weeks use `topic-3` in place of `week-3`. Do not change an address after launch without a redirect.

## From notes to pages

1. Read `course.json` and `notes.md`.
2. Split the notes at each `##` (week) and `###` (lecture page).
3. Match each `###` number to the videos whose `page` has that number.
4. Turn links between sections into links between pages.
5. **Stop the build** if a used video has no page, a section has no video, two pages get the same address or a link goes nowhere.
6. Compare the words in the built pages with `notes.md`. They must all be there.

`<!-- visual: ... -->` comments are hints for whoever makes the study aids. They never appear on a page.

## Study aid files

Plain JSON in `courses/<slug>/study/`, so any tool can read or write them.

`quizzes.json`
```json
[{ "id": "3.1-q1", "page": "3.1", "use": "check", "question": "…", "options": ["…", "…", "…"], "answer": 1, "explanation": "…" }]
```
`use` is `check` for a lecture page or `week` for the week quiz. `answer` counts from 0.

`flashcards.json`
```json
[{ "id": "3.1-c1", "page": "3.1", "front": "…", "back": "…" }]
```

Graphs and step-by-step diagrams are components in `study/visuals/`. Each needs a text description, works with a keyboard and has a still version for print.

## Themes and colour modes

A reader makes two choices: light or dark, and cool or warm. They are set on the page as `data-light="light|dark"` and `data-temp="cool|warm"`.

- Shared components use only named colours, such as `--page`, `--text`, `--muted`, `--line`, `--accent` and `--accent-text`. They never contain a colour value.
- `courses/<slug>/theme/theme.css` gives those names a value in all four modes, and sets the fonts.
- `theme/` also holds the book cover, the artwork and the special feature.
- Body text needs a contrast of at least 4.5 to 1 in every mode. Check it with a script.
- On a first visit, light or dark follows the reader's device. The course chooses cool or warm until the reader does.
- Set the mode before the page is drawn, so that it does not flash.

## What is saved in the browser

One `localStorage` entry, `library-v1`: lectures read, last place, bookmarks, quiz scores, flashcard progress and colour mode. Everything must still work if storage is blocked. A button exports it to a file and imports it again, because it does not follow the reader to another device.

## Offline

Pages and their fonts are saved when opened. When the site is updated, a reader who is online gets the new version. Search may miss results offline, because only the parts of its index already used are saved. Say so on the search page.

## Accounts and settings

| Account | Used for | Setting |
|---|---|---|
| GitHub, `VaradRajadhyax/My-library` | Code, notes, PDF builds | – |
| Vercel (not connected yet) | Hosting | Root folder `site`. The build must be able to read `../courses` |
| Web3Forms (not created yet) | Mistake reports | An access key, as `PUBLIC_WEB3FORMS_KEY` in Vercel. This key is visible to visitors by design |

Never write a password or a private key in this repository.

## Build order

1. Create `site/`, with the four colour modes and one plain course theme.
2. Turn notes into pages, with the checks above. Use C Programming, the first course in the new format.
3. Course home, lecture page and week navigation.
4. Quizzes, flashcards, and one graph and one diagram.
5. Search, saved progress, printing and offline reading.
6. The home page: shelf, desk and map.
7. PDFs, the mistake form and the Vercel preview.
8. Full check, then the owner approves the launch.

## Checks before every launch

- The build passes with no missing pages, links or words.
- Every page works with a keyboard and with reduced motion.
- All four colour modes are readable.
- There is no sideways scrolling at 1280, 720 and 390 pixels wide.
- A lecture and a whole week print cleanly.
- An opened page still opens with the internet off.

## Cost and limits

- The Vercel free plan is for non-commercial use, with 100 GB of transfer a month. Ads or paid parts need its paid plan or another host.
- Everything else here is free at this size. Prices and limits were checked on 1 January 2027 and can change.

## Versions in use

None yet.
