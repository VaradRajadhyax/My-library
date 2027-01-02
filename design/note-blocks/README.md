# Note blocks

Samples of the blocks that the notes and course pages can use, such as code, formulas, callouts, flashcards and quizzes. The plain look is only for these samples. Each course gets its own theme later.

| File | What it is |
| --- | --- |
| `note-block-samples.html` | The samples page. Double-click to open it. It works without internet |
| `note-block-samples.pdf` | How each block looks in print |
| `extra-blocks.md` | The extra blocks that the other courses need, with lectures as examples |
| `source/` | What the page is built from |

## The source

- `blocks.txt`: the words of every block, in its web page, PDF and Markdown form
- `page.css` and `page.js`: the look, and the interactive blocks
- `build.mjs`: joins them into the page
- `hot.html`: only for the copy on claude.ai. The page here does not use it

## To rebuild after a change

You need [Node.js](https://nodejs.org). In the `source` folder, run:

```
npm install
node build.mjs
```

This writes `note-block-samples.html` into `source/`. Move it up one folder to replace the old one. It also writes `index.html`, a smaller copy that needs internet. You can delete that one.

To remake the PDF, open the page in Chrome or Edge, choose Print, then Save as PDF. Keep background graphics on.
