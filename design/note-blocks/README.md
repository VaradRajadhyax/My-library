# Note blocks

Samples of the blocks that the notes and course pages can use, such as code, formulas, callouts, flashcards, quizzes and animations. There are 67: the 47 blocks accepted on 2 January 2027, and 20 more that the other courses need. The plain look is only for these samples. Each course gets its own theme later.

| File | What it is |
| --- | --- |
| `note-block-samples.html` | The samples page. Double-click to open it. It works without internet |
| `note-block-samples.pdf` | How each block looks in print |
| `extra-blocks.md` | The extra blocks that the other courses need, with lectures as examples. Samples of its first two groups, and the Play button, are on the page |
| `source/` | What the page is built from |

## The source

- `blocks.txt`: the words of every block, in its web page, PDF and Markdown form
- `page.css` and `page.js`: the look, and the interactive blocks
- `figures.js`: the drawings that appear both in print and in the interactive blocks
- `assets/`: the pictures and the sound. `cell.py` made the bar chart. `make.py` made the rest. If `make.py` is missing, it still has to be added by hand. The page builds without it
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

## Where the pictures and sound come from

All of them were made by the code here. Nothing is taken from a lecture video. The wine numbers were computed from the 1,599 red wines in the Wine Quality data by P. Cortez and others (UCI Machine Learning Repository, CC BY 4.0). That file is not kept here.
