# Extra note blocks for the other courses

The 47 blocks cover most of what the 20 courses need. The transcripts point to **21 new blocks** and **6 additions to blocks we already have**. Animation and sound are both on the list.

**Suggestion:** approve the first two groups below, and leave the third until a course asks for it.

## How this was checked

- I read every lecture title, and searched the full text of every transcript the notes will use, for what lecturers draw, play, run or demonstrate.
- I then read short passages from roughly 5 to 18 lectures in each of 18 courses, and the finished notes for C Programming. I did not read any lecture from start to finish for this list.
- For MLOps I used the headings and code blocks of the finished notes, because its transcripts are not here.
- I did not watch the videos. Something shown on screen but never mentioned aloud could be missing.
- The lecture counts are rough. They count lectures that use the matching words at least twice. Where no number is given, “often” and “sometimes” are my judgement.

## New blocks needed in several courses

All of these work in the PDF and on the web page.

| Block | What it is | Where it is needed | How often | In Markdown and PDF |
| --- | --- | --- | --- | --- |
| Practice problem | A question to try first, then hints, then the full solution | Corporate Finance 1.7 and 8.6, Game Theory W10\_L9 to L12, Computer System Design 3.5 | Very often. About 21 of 75 Corporate Finance lectures | The question in place, the solution at the end |
| Notebook cell | Code with the table, chart or picture it produces | Data Science and AI Lab W1 to W5, Deep Learning Practice, NLP demos, Big Data W4 | Very often. About 32 of 77 Data Science lectures | The same, with the result as a picture or table |
| Tree | Branches you can open one level at a time | AI Search 7.4 and 7.6 (game trees), Game Theory W4, NLP W4\_L1 (sentence trees), Corporate Finance 11.2 (option prices) | Often. About 18 of 75 AI Search lectures | The full tree |
| Time chart | Rows of bars or signals along one time line | Computer System Design 3.4 and 3.5 (signals), Operating Systems scheduling (NPTEL 19 to 23), Software Engineering W4\_L3 (project plan), Corporate Finance 3.1 (loan payments) | Often. About 19 of 64 Computer System Design lectures | The same |
| Heat map or marked grid | A grid whose colours or outlines carry the meaning | Attention in Large Language Models L3 and L9, confusion matrix in Deep Learning Practice L45, correlation in Data Science W2\_L3, K-maps in Computer System Design 5.2 to 5.5 | Often, in 7 courses | The same, with numbers printed in the cells |
| Network diagram with sizes | The layers of a model, with the size of the data at each one | Deep Learning, Computer Vision 4.4 and 5.1, Large Language Models, Speech Technology | Often, in 6 courses | The same |
| Algorithm box | Input, steps and output of a named algorithm, in plain words or pseudocode | AI Search 5.3 (A\*), Game Theory W7 (Gale-Shapley), Deep Learning L29, Large Language Models L27 | Often | The same |
| Theorem and proof | The claim, the proof in steps, and why it matters. The proof can be folded on the web page | Deep Learning L12, AI Search 5.6, Game Theory W8\_L10 | Sometimes. About 40 lectures in three courses | The same, unfolded |
| Before and after pictures | Two pictures with a slider between them | Computer Vision 2.1 and NPTEL 05, Deep Learning Practice L61 to L67 (noise, blur, sharpness) | Often in these two courses | The two pictures side by side |
| Prompt and reply | What was typed to a language model, and what came back | Large Language Models L31, NLP W10, Data Science W6L3, MLOps 11.3, Deep Learning Practice L15 | Sometimes, in 5 courses | The same |
| Case study | A real event or story: what happened, and what it teaches | Professional Growth W10\_L3 (wolves of Yellowstone), Corporate Finance 1.3 and 10.1, MLOps 8.1 | Sometimes, in many courses | The same |

## New blocks that one or two courses depend on

| Block | What it is | Where it is needed | How often | In Markdown and PDF |
| --- | --- | --- | --- | --- |
| Game table | Two players, their choices and payoffs. On the web page you click to find each best response | Game Theory W2 and W3, Managerial Economics W8\_L4 to W9\_L2 | About 24 of 95 Game Theory lectures | The table, with best responses underlined |
| Message exchange | Arrows going back and forth between two sides, in time order | Computer Networks (TCP connection, lost packets), Software Engineering W5\_L4, Big Data W8 (Kafka) | About 19 of 45 Computer Networks lectures | The same |
| Marked-up text | A sentence with its words coloured, labelled or split | NLP W3\_L3 (names of people and places) and W4\_L2, Large Language Models L26 to L30 (tokens) | About 14 of 61 NLP lectures | The same, with the labels printed |
| Circuit you can switch | Change the inputs, and watch the gates and the output change | Computer System Design 6.1 and 6.2 (the lectures use the CircuitVerse simulator), latches in 7.2 to 7.5 | Most weeks of that course | Web page only. The PDF gets the circuit drawing and its truth table |
| Listen and look | A recording you play while a marker moves over its waveform or spectrogram | Speech Technology W1\_L6 and the codec lectures, Deep Learning Practice L21 to L37 | Weekly in the speech parts | Web page only. The PDF gets the picture with labels |
| Screen walk-through | Numbered steps in a tool, beside a simple drawing of its screen | Data Science W11L2 (Google Cloud), Software Engineering W4\_L6 and W10\_L3, Big Data W4\_L6, MLOps 1.7 | One or two in each hands-on week | The same |
| Code change | Old and new code, with the changed lines marked | Software Testing W9\_L2 (one small change in a program), Software Engineering W7\_L7 (clean code) | Most of one week in each | The same |
| Reflection or activity | A question about yourself, or a game to play with others. Your answer is saved in your browser | Professional Growth W8\_L1 (write your own definition of creativity), W2\_L2.5 and W9\_L9 | Weekly in that course | The instructions, with blank lines |

## Nice to have

| Block | What it is | Where it would help | In Markdown and PDF |
| --- | --- | --- | --- |
| Random experiment | Run something with chance in it many times, and watch the pattern appear | AI Search 4.3 and 4.5 (genetic algorithms, ant colonies), Game Theory W8\_L2 (marbles in an urn), Large Language Models L17 (choosing the next word) | Web page only. The PDF gets a chart of one finished run |
| Run the code | Edit and run the code on the page itself | Data Science W1, Big Data (SQL), C Programming | Web page only. The PDF gets the code and its output |

**Run the code** is the heaviest block here. The reader’s browser must download a whole Python or C system first. The copy button may be enough.

## Additions to blocks we already have

| Existing block | What to add | Why |
| --- | --- | --- |
| Step-by-step diagram | **A Play button and a speed control.** This is the animation block | AI Search 3.3 and 6.3 and the Computer Networks Dijkstra demo run algorithms this way. It also suits gradient descent (Deep Learning L15) |
| Graph with sliders | A surface you can turn, with its contour map | Deep Learning L31 and L15 (error surfaces), Managerial Economics W3 and W4 |
| Code block and Output | A terminal style, with commands and replies together | Operating Systems, Computer Networks packet analysis, MLOps |
| Flowchart or diagram | Class, state and feedback-loop diagrams | Software Engineering W5\_L4, Software Testing W4\_L4, Professional Growth W10\_L4.3 |
| Memory drawing | Packet headers, page tables and instruction formats | Computer Networks (IPv4), Operating Systems W2\_L5, Computer System Design 10.8 |
| Lecture link | A video the lecturer recommends from elsewhere | Professional Growth W10\_L3 |

The **Short sound clip** we already have covers simple tones. Real speech needs the new **Listen and look** block.

## What each course mostly needs

| Course | Main blocks, beyond text, tables and callouts |
| --- | --- |
| MLOps | Terminal, screen walk-through, notebook cell, case study |
| C Programming | The 47 are enough |
| Corporate Finance | Practice problem, graph with sliders, time chart, calculator, tree |
| Managerial Economics | Graph with sliders, practice problem, game table |
| Deep Learning | Derivation, theorem and proof, network diagram, surface graph |
| Large Language Models | Network diagram, heat map, marked-up text, prompt and reply |
| NLP | Marked-up text, tree, notebook cell, prompt and reply |
| Deep Learning Practice | Notebook cell, before and after pictures, listen and look |
| Speech Technology | Listen and look, derivation, step-by-step diagram, network diagram |
| AI: Search Methods | Animation, tree, algorithm box, theorem and proof |
| Game Theory | Game table, tree, practice problem, theorem and proof |
| Big Data | Flowchart, screen walk-through, notebook cell, message exchange |
| Data Science and AI Lab | Notebook cell, screen walk-through, graph, prompt and reply |
| Computer System Design | Circuit you can switch, time chart, marked grid (K-maps), practice problem |
| Software Testing | Flowchart, code change, state diagram, truth tables |
| Professional Growth | Reflection or activity, case study, calculator |
| Operating Systems | Time chart, memory drawing, step-by-step diagram, terminal |
| Software Engineering | Class and message diagrams, screen walk-through, code change, case study |
| Computer Networks | Message exchange, packet headers, animation, terminal |
| Deep Learning for Computer Vision | Before and after pictures, network diagram, heat map, derivation |

## Two limits to know about

- **Pictures and recordings:** lecture screenshots can’t go into the public repository, and the same should apply to lecture sound. Before and after pictures and Listen and look need your own photos and recordings, or ones with a free licence.
- **File formats:** most of the interactive blocks here have no agreed file format yet, like the three from the first list.
