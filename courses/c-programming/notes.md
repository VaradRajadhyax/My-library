# Introduction to C Programming: Complete Study Notes

**Course:** Introduction to C Programming, IIT Madras B.S. Degree Programme
**Instructor:** Prof. Nitin Chandrachoodan
**Source:** YouTube lectures of the [course playlist](https://www.youtube.com/playlist?list=PLUQpHm_JtukKo2fvS9d8hqc7n1dgAyXBN) (transcripts, with slides and code checked on screen)

## About this course

The course teaches C by first explaining the machine that C runs on. The lecturer's argument is that C sits so close to the hardware that you use it best when you know what the processor, the memory and the compiler are doing.

## How to use these notes

- **Exam Trap**: a point that is easy to mix up.
- **Key Insight / Critical Distinction**: the idea to remember.
- **Correction / Note**: the lecture's wording differs from standard usage, or has been overtaken by events. Both versions are given, so you can recognise the lecture's version in an exam.
- **Week check**: questions to answer from memory. The section numbers show where the answers are.
- Examples marked *(added)* are not from the lectures.

## Contents

| Week | Topic |
|---|---|
| 1 | How a computer works, and why C |

---

## Week 1: How a Computer Works, and Why C

*Lectures: [1.1 How a Computer works](https://www.youtube.com/watch?v=9wqvDPfjGvo) · [1.2 Generalized Memory and Computations](https://www.youtube.com/watch?v=hdtqc7-0l4U) · [1.3 Split Memory Architecture](https://www.youtube.com/watch?v=RLcZ_YHLw74) · [1.4 Loops, Conditions & Branches](https://www.youtube.com/watch?v=NMpHjyxbxPE) · [1.5 Communication between Computer Memory and Outside World](https://www.youtube.com/watch?v=CSbL-EQwUM8) · [1.6 What is Programming?](https://www.youtube.com/watch?v=1rF20ho8XaU) · [1.7 Introduction to C Language](https://www.youtube.com/watch?v=SpE0zpWZp2w)*

### 1.1 Starting point: a machine that adds

A computer is, first of all, a machine for **computation**. During the Second World War, large calculations (missile guidance, nuclear physics) were done by hand by people, and those people were called *computers*. The machines were built to do their job faster.

In this course "the computer" means one chip, the **CPU** (central processing unit). The box on your desk contains a CPU and much more, so calling the whole box "the CPU" is wrong.

The week builds a CPU up from the simplest task, adding two numbers. Two things are taken for granted, because they belong to a course on digital logic:

1. Numbers can be **represented** as electrical signals, in the form of **bits** (binary digits, 0 or 1).
2. A circuit exists that takes two such signals and outputs their sum.

| Term | Meaning | In S = A + B |
|---|---|---|
| **Operand** | An input value that is worked on | A and B |
| **Operation** | The function performed | Addition |
| **Result** | The output | S |

### 1.2 Memory

To add two whole sequences pair by pair ($S_1 = A_1 + B_1$, $S_2 = A_2 + B_2$, …), one adder is enough. What is missing is a place to keep the values and hand them out one at a time. That place is **memory**.

| Term | Meaning |
|---|---|
| **Write** | Put a value into memory |
| **Read** | Get a value back out |
| **Address** | Says *where* in memory a value is kept |
| **Word** | A group of bits stored together. It has nothing to do with English words |
| **Data width** | The number of bits in a word |
| **Capacity** | How much the memory holds. The number of addresses is finite |

**Three analogies, and where they fail**

- *A bag* you put things into: it does not tell you where an item is, it can stretch, and it takes any shape. Memory has a fixed capacity and fixed-width words.
- *A filing cabinet*: better, because "third row, fourth column" works like an address.
- *A shop's bag counter*: you hand over your bag, get a token, and the token gets the same bag back. The token is the address.

### 1.3 From an adder to a stored-program computer

**Step 1: make the operation changeable.** Replace the fixed "+" by a general operation, *Op*:

- arithmetic: add, subtract, multiply, divide
- logical: AND, OR, XOR, comparisons, shifts
- sometimes more: square root, sine, cosine, exponential

The unit that does this is the **arithmetic and logic unit (ALU)**. No fixed list is required. Some computers cannot even multiply, because repeated addition does the same job.

**Step 2: let the operation come from memory too.** Then each pair of inputs can get its own operation:

```text
S1 = A1 + B1
S2 = A2 * B2
S3 = A3 xor B3
S4 = sqrt(A4)      (whatever is in B4 is ignored)
```

Two inputs are enough for the ALU, since `a + b + c` can be done as two additions.

**Step 3: merge the memories.** A, B, Op and S do not need four separate memories. One big memory works, provided you know which addresses hold what. That plan is the **address map**. The person who builds or programs the machine chooses it.

- A, B and S are **data**: the values worked on.
- Op holds **instructions**: they tell the computer what to do.

Instructions can sit in the same memory because they are also just numbers. Give each operation a code (say 1 = add, 2 = subtract, 3 = multiply) and store the code as bits. This is why a program is called **code**.

> **Key Insight:** A **stored-program computer** keeps the program and its data in the same memory. When the hardware meets a certain bit pattern as an instruction, its circuits carry out the matching operation. It does not "understand" anything.

Mixing instructions and data at random would work, but it is hard to follow. In a typical layout the code is grouped together, the data is grouped together, and the remaining space is used by other programs and by peripherals (1.6).

Once A, B and S are all simply "data", a result can feed the next instruction: S1 can be an input to the next step, or can overwrite A1.

### 1.4 Registers, load and store

Physics now gets in the way.

| Memory | Consequence |
|---|---|
| Small | Few wires, a small address decoder, compact and **fast** |
| Large | More wiring, a bigger decoder and longer delays, so it is **slower than the ALU** |

Yet long programs and big data sets need a large memory. The answer is to **split the memory**:

```mermaid
flowchart LR
  M[Large main memory] -- load --> R
  R -- store --> M
  subgraph CPU
    R[Registers: small, fast] <--> A[ALU]
  end
```

- **Registers** are a small temporary memory next to the ALU. The ALU can use a register's value within about one **clock cycle** (one tick of the signal that paces the circuit).
- **CPU = ALU + registers**, plus control logic. A quad-core processor has four such units.
- **Load**: copy data from memory to a register. **Store**: copy data from a register to memory.

| | Registers | Main memory |
|---|---|---|
| How many values | Around 10 to 30 | Thousands to billions |
| Speed | About one cycle | Slower than the ALU |
| Role | Temporary; may be overwritten once saved | Holds the program and data |

A machine with 4 GB of memory can hold about 4 billion 8-bit values, against roughly 30 registers.

> **Exam Trap:** The direction is named from the CPU's side. **Load** brings data *into* the CPU, and **store** sends it *out* to memory.

C usually hides the difference between memory and registers, but it is close enough to the hardware that you may sometimes need to know it.

### 1.5 Control flow: loops, conditions and branches

A program is a sequence of steps. The CPU keeps its place with the **program counter (PC)**, which holds the position of the next instruction and normally moves on by one after each step.

**Why loops are needed.** Suppose you average the temperature readings of day 1, then day 2, then day 3. The work is the same and only the data changes. You could copy the instructions once per day, but:

- 50 copies make the program far too long, and
- if the number of repetitions K is known only while the program runs, copying is impossible.

**How a loop works**

1. Keep a **loop counter** in a register or in memory. No special hardware is needed.
2. Do the steps once, then add 1 to the counter (an ALU operation).
3. Compare it with K (also an ALU operation).
4. If the work is not finished, put the address of step 1 back into the program counter. Otherwise carry on.

Only step 4 is new. Setting the program counter to something other than "the next one" is a **branch** (or jump).

| Branch | When it happens |
|---|---|
| Unconditional | Always: "just jump" |
| Conditional | Only if a test is true |

A loop is one use of a branch. Any condition can trigger a jump to any instruction, and this is called changing the **control flow**.

**The three classes of CPU instruction**

| Class | Job | Examples |
|---|---|---|
| Operations | Process data | add, multiply, compare, AND |
| Memory | Move data | load, store |
| Control flow | Choose the next instruction | branches, loops |

> **Key Insight:** These three classes are enough to build a complete working computer. Real CPUs add more instructions mainly for speed.

A computer looks clever only because it does very simple things extremely fast, on a scale of nanoseconds, while human thought takes milliseconds or more.

### 1.6 Talking to the outside world

The CPU computes and memory stores. How do key presses get in, and pictures and sound get out?

**The trick: something that pretends to be memory.** A read is just "send an address, get a value back". The CPU cannot tell what produced the value, so the logic at the other end can fetch it from a device. A device reached this way is a **peripheral**. (The usual name for the technique is *memory-mapped I/O*.)

**The lecture's example.** The addresses are made up; each system chooses its own mapping.

| CPU action | What really happens |
|---|---|
| Read address 42 | A clock supplies the current time |
| Read address 56 | A thermometer supplies the temperature |
| Read address 80 | The keyboard supplies the number of the pressed key, or an invalid code if none is pressed |
| Read address 100 | A microphone supplies its next sample |
| Write to a screen address | One dot (pixel) is set, for example with red, green and blue values |
| Write to a printer or speaker address | A letter is printed, or a sound sample is played |

A steady stream such as a microphone would keep the CPU busy all the time. In practice other hardware can move that data into memory in the background.

| | Ordinary memory | Peripheral address |
|---|---|---|
| Write X, then read X | You get back what you wrote | You may get something quite different |
| Effect of a write | A value is stored | Something may happen outside |

> **Exam Trap:** The same address can be used for reading and writing with **unrelated** meanings. Reading 42 gives the time, but writing to 42 sets the clock only if the circuit was built to do so.

This is one way to connect the outside world, not the only way. The lecturer calls it the most widely used.

**Several programs in memory at once.** One CPU core runs one program at a time, but it can switch. At 1 GHz (1 ns per cycle), 10 ms is

$$\frac{10 \times 10^{-3}\ \text{s}}{1 \times 10^{-9}\ \text{s}} = 10^{7} \text{ cycles, about 10 million.}$$

Run each program for 10 ms in turn, and a person (whose blink takes about 100 ms) sees them all running together.

**On a real motherboard.** The board is a printed circuit board (PCB) whose traces join sockets and connectors. Most of what you see on an empty board is connectors, not working chips. It has a CPU socket, memory (DIMM) sockets, audio, keyboard, mouse and USB ports, and PCI slots for cards such as graphics cards. A graphics card does one kind of work faster than the CPU can.

### 1.7 What programming is

**Programming** is giving the processor a sequence of instructions that solves a problem.

**Five steps towards a computation**

1. Define the inputs and outputs.
2. Map them to a **memory model**: decide where each value lives.
3. Break the computation into steps the computer can perform (**primitives**).
4. Give temporary values (**variables**) a place in memory too.
5. Write down the sequence of operations.

> **Critical Distinction:** In algebra, *x* is an unknown to be found. In a program, a **variable** is a named place that holds a value.

#### Worked example 1: the quadratic equation

Solve $ax^2 + bx + c = 0$ using

$$x_1 = \frac{-b + \sqrt{b^2 - 4ac}}{2a}, \qquad x_2 = \frac{-b - \sqrt{b^2 - 4ac}}{2a}$$

The inputs are $a$, $b$, $c$ in `M[0]`, `M[1]`, `M[2]`. The outputs $x_1$, $x_2$ go to `M[3]` and `M[4]`. The hardware is assumed to have a square root. The last column is an *(added)* example with $a = 1$, $b = -3$, $c = 2$.

| Step | Instruction | Meaning | Value |
|---|---|---|---|
| 1 | `M[5] = M[1] * M[1]` | $b^2$ | 9 |
| 2 | `M[6] = M[0] * M[2]` | $ac$ | 2 |
| 3 | `M[7] = 4 * M[6]` | $4ac$ | 8 |
| 4 | `M[8] = M[5] - M[7]` | $b^2 - 4ac$ | 1 |
| 5 | `M[9] = sqrt(M[8])` | $\sqrt{b^2 - 4ac}$ | 1 |
| 6 | `M[10] = 2 * M[0]` | $2a$ | 2 |
| 7 | `M[11] = -M[1]` | $-b$ | 3 |
| 8 | `M[12] = M[11] + M[9]` | $-b + \sqrt{\dots}$ | 4 |
| 9 | `M[3] = M[12] / M[10]` | $x_1$ | **2** |
| 10 | `M[13] = M[11] - M[9]` | $-b - \sqrt{\dots}$ | 2 |
| 11 | `M[4] = M[13] / M[10]` | $x_2$ | **1** |

What this shows:

- **Every step is a primitive**, a single operation. If the machine had no square root, that step would become a small program of its own.
- **Obvious steps must be spelled out.** A person hardly notices $-b$ or $2a$, but for a computer each is an operation that takes time.
- **Order is partly free.** $b^2$ and $4ac$ do not depend on each other, so either can come first, or both could run in parallel.
- **Loads and stores were skipped.** Strictly, the values should move through registers.
- **Some storage could be reused.** `M[6]` is never needed after step 3, so $4ac$ could overwrite it. Check first that the old value is not needed again. Finding the smallest number of locations is a real computer science problem, and compilers handle most of it. Writing every result to a new place (*single assignment*) can even help a compiler to analyse the program.

*(Added)* The steps fail if $a = 0$ (division by zero) or if $b^2 < 4ac$ (no real square root). A finished program would test for both.

#### Worked example 2: the sum of N numbers

The numbers are in `M[0]` to `M[N-1]`. N may be a million and may not be known in advance, so a loop and registers are needed.

```text
1.  r[0] = 0                     counter, also the index
2.  r[1] = 0                     running sum
3.  r[2] = M[r[0]]               load the next value
4.  r[1] = r[1] + r[2]           add it
5.  r[0] = r[0] + 1              next index
6.  if r[0] < N go to step 3     conditional branch
7.  M[N] = r[1]                  store the sum (optional)
```

`M[r[0]]` means "the memory location whose number is in register 0". Following the first passes:

| After pass | r[0] | r[1] | r[0] < N? (N = 10) |
|---|---|---|---|
| 1 | 1 | M[0] | yes, back to 3 |
| 2 | 2 | M[0] + M[1] | yes |
| 3 | 3 | M[0] + M[1] + M[2] | yes |
| … | … | … | … |
| 10 | 10 | the full sum | **no**, go on to 7 |

> **Exam Trap:** Counting from 0, the last of N values is at index **N − 1**. The loop ends when the counter *equals* N.

*(Added)* The test comes at the end, so the body always runs at least once. With N = 0 this program would wrongly add `M[0]`. Also, `M[N]` lies just past the numbers, so it must be free to overwrite.

#### Algorithms and data structures

| Term | Simple meaning | Here |
|---|---|---|
| **Algorithm** | A sequence of steps | The numbered steps |
| **Data structure** | How data is organised in memory | The memory map; the N numbers form an **array** |

Niklaus Wirth, the creator of Pascal, called his 1976 book *Algorithms + Data Structures = Programs*. The lecturer's point is that clear steps and clear data organisation matter more than clever syntax.

### 1.8 Where C came from

- **The people:** Ken Thompson and Dennis Ritchie at Bell Labs created the **Unix** operating system. Ritchie is credited with inventing C.
- **The machine shown:** a PDP-7 minicomputer (PDP = Programmed Data Processor) made by Digital Equipment Corporation.
- **The problem:** operating systems were written in **assembly language**, which is tied to one processor. Fortran already existed, but it was built for mathematical formulas, not for controlling hardware.
- **The aim: portability.** Processors differ (some have hardware multiplication or square root, others do not), but most of an operating system's logic is the same everywhere. A higher-level language that stays close to the hardware lets one program run on many machines.

Linux and macOS both follow the Unix design. macOS descends from the BSD branch, and Windows offers Linux through WSL.

> **Correction:** The lecture dates the PDP-7 to the 1970s and links C to it. The PDP-7 is a 1960s machine. Thompson began Unix on it in 1969, and C took shape in about 1971 to 1973, mainly on the later PDP-11. (Source: D. Ritchie, [*The Development of the C Language*](https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html).) ALGOL, described in the lecture as late 1960s to early 1970s, dates from 1958 to 1960.

**The bootstrapped compiler.** **Compilation** turns a high-level description into **machine code**, the instructions a given processor runs. But if the C compiler is to be written in C, what compiles it?

1. Write a small first C compiler in assembly language.
2. Write a C compiler in C, and compile it with the first one.
3. From then on, everything, including new versions of the compiler, can be written in C.

> **Key Insight:** A new processor needs only a small amount of starting work before all existing C code can be compiled for it. That is why C is usually the first language, after assembly, on new hardware, and has been for about 50 years.

### 1.9 The character of C

| Property | Meaning | Consequence |
|---|---|---|
| **Imperative** (ALGOL family) | You write commands, step by step | Close to how a CPU works, but not always the best way to think about a problem |
| **Statically typed** | You declare each variable's type in advance (integer, floating point, character) | Unlike Python and JavaScript, which find the type while running |
| **Weakly typed** | Values convert easily from one type to another, often silently | Convenient, but it lets bugs in |
| **Structured** | Programs are built from functions and blocks | Each block solves one small problem |
| **Free-form text** | Few layout rules | Unlike Python's indentation or old Fortran's fixed columns |

> **Exam Trap:** *Static* and *weak* are answers to different questions. Static: *when* is the type known? Weak: *how easily* do types convert? C is both.

**How to learn C, according to the lecturer:** write programs, then write more programs. Watching lectures is not enough. You have to make mistakes and debug them.

**Reference material**

- B. Kernighan and D. Ritchie, *The C Programming Language* ("K&R"): the basic reference, short and simple.
- S. Oualline, *Practical C Programming*, O'Reilly (third edition, 1997).
- [Beej's Guide to C Programming](https://beej.us/guide/bgc/), free online.
- The official language reference is more useful to people who write compilers.

C keeps gaining features, so check online sources by writing a small test program. Do not optimise anything until you know why it is slow.

### Week 1 check

1. What makes a computer a *stored-program* computer, and why can instructions sit in the same memory as data? *(1.3)*
2. Why does a CPU have registers instead of working directly on a large memory? *(1.4)*
3. Name the three classes of instruction, with an example of each. *(1.5)*
4. How does a loop change the program counter? *(1.5)*
5. You write 7 to an address and read back 21. Give a possible reason. *(1.6)*
6. Write the steps that compute $(a + b)^2 / c$, using only two-input operations. *(1.7)*
7. In the sum program, what goes wrong if step 6 tests `r[0] < N - 1`? *(1.7)*
8. What is bootstrapping, and why did it help C to spread? *(1.8)*

---
