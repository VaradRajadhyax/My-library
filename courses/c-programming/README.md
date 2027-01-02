# C Programming: working notes

For whoever continues this course, with or without Claude. The rules are in `AGENTS.md`, and the notes standard is in `docs/notes-guide.md`.

## State

All 60 lectures are written. Three separate readers compared every section with its transcript, their findings were fixed, and a fourth reader checked the fixes. The notes now wait for the owner's approval. `TASKS.md`, Phase 2, has the remaining steps.

| Item | Where |
|---|---|
| Notes, the master copy | `notes.md` |
| Drawings in the notes | `figures/`, made by `tools/make_figures.py` |
| Transcripts | `transcripts/c-programming/01.txt` to `60.txt`, on the owner's computer only |
| Check that the sample programs compile and print what the notes say | `tools/check_code.py` |
| Read a transcript and on-screen code from YouTube | `tools/capture-lecture.js` |

## How the lectures were read

1. The cloud browser failed: YouTube showed a robot check.
2. The Claude desktop app's built-in browser on the owner's computer worked, signed out of YouTube. Any normal browser should do.
3. For each lecture: pause it, open "Show transcript", copy the text, and look at 12 frames spread over the video. Where code was too small, zoom in on chosen moments. `tools/capture-lecture.js` does this.
4. Automatic captions make mistakes, above all with numbers and code. Check them against the screen.

## How `notes.md` is laid out

- One `###` section per lecture, with the same number as the lecture, so section 3.2 is lecture 3.2. `page` in `course.json` holds this number.
- Links between sections use the heading, such as `[3.2](#32-structure-of-a-c-program)`. If you change a heading, change its links.
- The notes use the approved blocks from `design/note-blocks/`. Every lecture ends with **In short**.
- *(Added)* marks anything that is not from the lectures.
- `<!-- visual: … -->` comments are ideas for the web page stage.
- After each complete program comes `Output:` and its output, so that the checker can compare them.

## Where the notes differ from the lectures

Each one is marked in the notes as a Correction or Note.

| Section | Point |
|---|---|
| 1.7 | Dates of the PDP-7, Unix, C and ALGOL |
| 2.2 | Two's complement is required since C23. 4 billion does not fit a signed `int`, and signed overflow is undefined |
| 2.3 | The lecture rounds the range of `double` to 10^±300. It is about 10^±308 |
| 2.4 | Hindi and Chinese characters take 3 bytes in UTF-8 |
| 2.7 | UEFI has replaced the BIOS |
| 3.3 | Names starting with two underscores are reserved, not impossible. C has had `_Bool` since C99 |
| 3.4 | `2.0` is always a `double`. `i = i++` is undefined |
| 4.1 | The slide shows "+" in both root formulas |
| 4.3 | Commas in a declaration are not the comma operator. Changing the tested variable inside an `else if` chain does not trigger the next branch |
| 4.4 | Parts left out of a `for` header are not empty statements. The dummy-value version also prints the "Don't know" message on `q` |
| 5.2 | `f()` and `f(void)` differed until C17. The rounding error is in the stored value, not in printing |
| 5.5 | File-scope variables are guaranteed to start at 0. Why `for (int i=i; …)` gives an unknown value |
| 6.1 | `long` is 64 bits on 64-bit Linux |
| 6.4 | A cast to `int` cuts off the fraction. Global variables are in the data segment, not the heap |
| 6.5 | Compiler Explorer is by Matt Godbolt |
| 7.1 | Array elements always go up in address, also on big-endian machines |
| 7.2 | A `const int` size does not make a true constant in C |
| 7.4 | Which of two arrays comes first in memory does not depend on endianness |
| 7.5 | Changing a quoted string through a pointer is undefined. The slide's `char[100] s1` is not valid C |
| 8.2 | `(struct Fruit){…}` is a compound literal, not a cast. The first field always starts at the structure's address |
| 8.3 | `void (*speak)()` is a pointer to a function that returns nothing, not a "void star" |
| 9.1 | Global and `static` variables are not on the heap |
| 9.2 | The operating system does not move a block your program holds |
| 9.3 | C does not need the cast on `malloc`. A double free is undefined behaviour. The order of stack addresses has nothing to do with endianness |
| 9.4 | `i * i` overflows an `int`, so the notes store `i % 100` |
| 9.5 | `int *B = &A;` has the wrong type; `&A[0][0]` is right |
| 10.2 | `gets` and `puts` are not the same as `fgets` and `fputs`. `getc` does the same as `fgetc`. The result of `fgetc` must be stored in an `int` |
| 10.5 | The lecture's comments count bits from 1; the notes count from 0 |
| 11.1 | The slide replaces text inside quotation marks. C does not |
| 11.2 | ARM is normally little endian. `*` and `/` have equal precedence, and so have `+` and `-` |
| 11.3 | `__func__` is not strictly a macro |
| 11.6 | `sqrt` is in the C standard, but its code is in a separate library file on Linux |

## Not captured

Nothing. All 60 transcripts run to the end of the video, and the slides or code of every lecture were viewed in 12 or more frames.
