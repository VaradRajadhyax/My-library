# Introduction to C Programming: Complete Study Notes

**Course:** Introduction to C Programming, IIT Madras B.S. Degree Programme
**Instructor:** Prof. Nitin Chandrachoodan
**Source:** YouTube lectures of the [course playlist](https://www.youtube.com/playlist?list=PLUQpHm_JtukKo2fvS9d8hqc7n1dgAyXBN) (transcripts, with slides and code checked on screen)

## About this course

The course teaches C by first explaining the machine that C runs on. The lecturer's argument is that C sits so close to the hardware that you use it best when you know what the processor, the memory and the compiler are doing.

## How to use these notes

- **One section per lecture.** Section 3.2 covers lecture 3.2. Each can be read on its own; its first lines say what it builds on.
- **Exam Trap**: a point that is easy to mix up.
- **Definition**: a term the exam may ask you to define.
- **Key Insight / Critical Distinction**: the idea to remember.
- **Best Practice**: what experienced programmers do.
- **Mistake** and **Fix**: an error that is easy to make, next to the right version.
- **In short**: three or four points at the end of each lecture, for quick revision.
- **Correction / Note**: the lecture's wording differs from standard usage, or has been overtaken by events. Both versions are given, so you can recognise the lecture's version in an exam.
- **Week check**: questions to answer from memory. The section numbers show where the answers are.
- Material marked *(added)* is not from the lectures.

## Contents

| Week | Topic |
|---|---|
| 1 | [How a Computer Works, and Why C](#week-1-how-a-computer-works-and-why-c) |
| 2 | [Representing Data and Programs](#week-2-representing-data-and-programs) |
| 3 | [First C Programs, Variables and Operators](#week-3-first-c-programs-variables-and-operators) |
| 4 | [Structured Programming and Control Flow](#week-4-structured-programming-and-control-flow) |
| 5 | [Functions, Recursion and Scope](#week-5-functions-recursion-and-scope) |
| 6 | [Pointers and Memory](#week-6-pointers-and-memory) |
| 7 | [Arrays, Pointer Arithmetic and Strings](#week-7-arrays-pointer-arithmetic-and-strings) |
| 8 | [Structures and Other Custom Types](#week-8-structures-and-other-custom-types) |
| 9 | [Dynamic Memory and Multidimensional Arrays](#week-9-dynamic-memory-and-multidimensional-arrays) |
| 10 | [Files and Bit Manipulation](#week-10-files-and-bit-manipulation) |
| 11 | [The Preprocessor and Multi-file Projects](#week-11-the-preprocessor-and-multi-file-projects) |
| – | [Quick reference](#quick-reference) |

---

## Week 1: How a Computer Works, and Why C

*Lectures: [1.1 How a Computer works](https://www.youtube.com/watch?v=9wqvDPfjGvo) · [1.2 Generalized Memory and Computations](https://www.youtube.com/watch?v=hdtqc7-0l4U) · [1.3 Split Memory Architecture](https://www.youtube.com/watch?v=RLcZ_YHLw74) · [1.4 Loops, Conditions & Branches](https://www.youtube.com/watch?v=NMpHjyxbxPE) · [1.5 Communication between Computer Memory and Outside World](https://www.youtube.com/watch?v=CSbL-EQwUM8) · [1.6 What is Programming?](https://www.youtube.com/watch?v=1rF20ho8XaU) · [1.7 Introduction to C Language](https://www.youtube.com/watch?v=SpE0zpWZp2w)*

### 1.1 How a Computer works

Lectures: [1.1 How a Computer works](https://www.youtube.com/watch?v=9wqvDPfjGvo)

This is the starting point of the course, so nothing is assumed except school arithmetic.

#### A machine that adds

A computer is, first of all, a machine for **computation**. During the Second World War, large calculations (missile guidance, nuclear physics) were done by hand by people, and those people were called *computers*. The machines were built to do their job faster.

In this course "the computer" means one chip, the **CPU** (central processing unit). The box on your desk contains a CPU and much more, so calling the whole box "the CPU" is wrong.

The week builds a CPU up from the simplest task, adding two numbers. Two things are taken for granted, because they belong to a course on digital logic:

1. Numbers can be **represented** as electrical signals, in the form of **bits** (binary digits, 0 or 1).
2. A circuit exists that takes two such signals and outputs their sum.

The circuit also needs wires to the outside world, to bring numbers in, take results out and choose what it should do ([1.5](#15-communication-between-computer-memory-and-outside-world)).

| Term | Meaning | In S = A + B |
|---|---|---|
| **Operand** | An input value that is worked on | A and B |
| **Operation** | The function performed | Addition |
| **Result** | The output | S |

#### Memory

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

<!-- visual: a memory drawn as numbered rows; choose an address, then read or write its word -->

**In short**

- A computer is a machine for computation. In this course the word means one chip, the **CPU**.
- A computation takes **operands**, performs an **operation** and gives a **result**.
- **Memory** keeps values until they are needed. An **address** says where, and a **word** is the group of bits kept there.
- Memory has a fixed capacity and a fixed word size.

### 1.2 Generalized Memory and Computations

Lectures: [1.2 Generalized Memory and Computations](https://www.youtube.com/watch?v=hdtqc7-0l4U)

This builds on the adder and the memory of [1.1](#11-how-a-computer-works). The aim is to turn them into a machine that can follow a program.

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

Two inputs are enough for the ALU, since `a + b + c` can be done as two additions. ALUs with three or more inputs exist, but two inputs lose nothing.

**Step 3: merge the memories.** A, B, Op and S do not need four separate memories. One big memory works, provided you know which addresses hold what. That plan is the **address map**. The person who builds the machine chooses it. If you program someone else's computer, it comes with an address map that you must follow.

- A, B and S are **data**: the values worked on.
- Op holds **instructions**: they tell the computer what to do.

Instructions can sit in the same memory because they are also just numbers. Give each operation a code (say 1 = add, 2 = subtract, 3 = multiply) and store the code as bits. This is why a program is called **code**.

> **Key Insight:** A **stored-program computer** keeps the program and its data in the same memory. When the hardware meets a certain bit pattern as an instruction, its circuits carry out the matching operation. It does not "understand" anything.

Mixing instructions and data at random would work, but it is hard to follow. In a typical layout the code is grouped together, the data is grouped together, and the remaining space is used by other programs and by peripherals ([1.5](#15-communication-between-computer-memory-and-outside-world)).

![One memory with regions for code, data, other programs and peripherals. The CPU fetches instructions from the code and reads and writes the data.](figures/w1-address-map.svg)

*A typical address map. Only the plan separates the regions, not the hardware.*

Once A, B and S are all simply "data", a result can feed the next instruction: S1 can be an input to the next step, or can overwrite A1.

<!-- visual: one memory holding code, data and free space; an instruction is fetched, its operands are read, and the result is written back -->

**In short**

- The **ALU** performs a choice of operations, not just one.
- Operations are stored in memory as numbers, next to the data. That makes a **stored-program computer**.
- The **address map** is the plan that says which addresses hold code and which hold data.

### 1.3 Split Memory Architecture

Lectures: [1.3 Split Memory Architecture](https://www.youtube.com/watch?v=RLcZ_YHLw74)

The stored-program computer of [1.2](#12-generalized-memory-and-computations) needs one large memory. This section explains why that is too slow on its own, and how registers solve the problem.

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

<!-- visual: load A, load B, add, store S, moving values between memory, registers and the ALU -->

**In short**

- Small memories are fast and large ones are slow, so the memory is split.
- **Registers** are a few fast places beside the ALU. Main memory is large and slower.
- **Load** brings a value into the CPU. **Store** sends one out to memory.

### 1.4 Loops, Conditions & Branches

Lectures: [1.4 Loops, Conditions & Branches](https://www.youtube.com/watch?v=NMpHjyxbxPE)

So far the ALU, registers and memory ([1.3](#13-split-memory-architecture)) carry out instructions in order. This section lets the machine repeat steps and make choices.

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

> **Key Insight:** These three classes are enough to build a complete working computer. (They are not the strict minimum: machines with even fewer kinds of instruction are possible.) Real CPUs add more instructions mainly for speed.

A computer looks clever only because it does very simple things extremely fast, on a scale of nanoseconds, while human thought takes milliseconds or more.

<!-- visual: the program counter stepping down a short program and jumping back until the loop counter reaches K -->

**In short**

- The **program counter** holds the place of the next instruction.
- A **branch** changes the program counter, either always or only if a test is true.
- A loop is a counter, a test and a branch back.
- Operations, memory instructions and control flow are enough for a complete computer.

### 1.5 Communication between Computer Memory and Outside World

Lectures: [1.5 Communication between Computer Memory and Outside World](https://www.youtube.com/watch?v=CSbL-EQwUM8)

The machine built in [1.1](#11-how-a-computer-works) to [1.4](#14-loops-conditions--branches) can compute, but it has no way to hear from us or to answer.

The CPU computes and memory stores. How do key presses get in, and pictures and sound get out?

**The trick: something that pretends to be memory.** A read is just "send an address, get a value back". *Data in* and *data out* are named from the CPU's side and are logically separate. The CPU cannot tell what produced the value, so the logic at the other end can fetch it from a device. (The usual name for the technique is *memory-mapped I/O*.)

> **Definition: peripheral.** A device that the CPU reaches through memory addresses, as if it were memory.

**The lecture's example.** The addresses are made up; each system chooses its own mapping.

| CPU action | What really happens |
|---|---|
| Read address 42 | A clock supplies the current time |
| Read address 56 | A thermometer supplies the temperature |
| Read address 80 | The keyboard supplies the number of the pressed key (a keyboard has about 104 keys, each with its own number), or an invalid code if none is pressed |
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

Run each program for 10 ms in turn, and a person (whose blink takes about 100 ms) sees them all running together. The simpler alternative is to run the programs one after another.

**On a real motherboard.** The board is a printed circuit board (PCB) whose traces join sockets and connectors. Most of what you see on an empty board is connectors, not working chips. It has a CPU socket, memory (DIMM) sockets, audio, keyboard, mouse and USB ports, and PCI slots for cards such as graphics cards. A graphics card does one kind of work faster than the CPU can.

**In short**

- A **peripheral** answers at memory addresses, so the CPU reads and writes it like memory.
- Reading back may not give what you wrote, and a write may make something happen outside.
- One CPU core seems to run many programs at once by switching every few milliseconds.

### 1.6 What is Programming?

Lectures: [1.6 What is Programming?](https://www.youtube.com/watch?v=1rF20ho8XaU)

This puts the pieces together: memory ([1.1](#11-how-a-computer-works)), registers ([1.3](#13-split-memory-architecture)) and branches ([1.4](#14-loops-conditions--branches)) are used to write two complete programs, before any C.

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

| Symbol | Meaning |
|---|---|
| $x_1, x_2$ | The two roots: the values of $x$ that solve the equation |
| $a, b, c$ | The coefficients, which are the inputs |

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
- **Loads and stores were skipped.** Strictly, the values should move through registers. Even a constant such as 4 may first have to be put into one.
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

> **Exam Trap:** Counting from 0, the last of N values is at index **N − 1**. The loop ends when the counter *equals* N. Counting from 0 is convenient because the index is then the *offset*: how far to move from the first value.

On some processors step 6 takes two instructions, a comparison and then a branch. Something must also follow step 7, such as an instruction to halt. Otherwise the processor would go on into whatever lies next in memory.

*(Added)* The test comes at the end, so the body always runs at least once. With N = 0 this program would wrongly add `M[0]`. Also, `M[N]` lies just past the numbers, so it must be free to overwrite.

#### Algorithms and data structures

| Term | Simple meaning | Here |
|---|---|---|
| **Algorithm** | A sequence of steps | The numbered steps |
| **Data structure** | How data is organised in memory | The memory map; the N numbers form an **array** |

Niklaus Wirth, the creator of Pascal, called his 1976 book *Algorithms + Data Structures = Programs*. The lecturer's point is that clear steps and clear data organisation matter more than clever syntax.

<!-- visual: step through the sum program with the values of r[0], r[1], r[2] and the current memory cell -->

**In short**

- Programming means giving the processor a sequence of simple steps that solves a problem.
- Every value, also a temporary one, needs a place, in memory or in a register.
- For N values counted from 0, the last index is **N − 1**.
- An **algorithm** is the sequence of steps. A **data structure** is how the data is organised.

### 1.7 Introduction to C Language

Lectures: [1.7 Introduction to C Language](https://www.youtube.com/watch?v=SpE0zpWZp2w)

Writing programs step by step for one machine, as in [1.6](#16-what-is-programming), is tedious and ties them to that machine. C was made to solve this.

#### Where C came from

- **The people:** Ken Thompson and Dennis Ritchie at Bell Labs created the **Unix** operating system. They wanted it to be simple, clean and close to the hardware. Ritchie is credited with inventing C.
- **The machine shown:** a PDP-7 minicomputer (PDP = Programmed Data Processor) made by Digital Equipment Corporation.
- **The problem:** operating systems were written in **assembly language**, which is tied to one processor. Fortran already existed, but it was built for mathematical formulas, not for controlling hardware.
- **The aim: portability.** Processors differ (some have hardware multiplication or square root, others do not), but most of an operating system's logic is the same everywhere. A higher-level language that stays close to the hardware lets one program run on many machines.

Linux and macOS both follow the Unix design. macOS descends from the BSD branch, and Windows offers Linux through WSL.

**Timeline** *(Dates added; see the Correction below.)*

| Year | Event |
|---|---|
| 1958 to 1960 | ALGOL, the family C belongs to |
| 1969 | Thompson begins Unix on a PDP-7 |
| 1971 to 1973 | C takes shape, mainly on the PDP-11 |
| 1999, 2024 | The C99 and C23 standards are published. These notes mention both in several places |

> **Correction:** The lecture dates the PDP-7 to the 1970s and links C to it. The PDP-7 is a 1960s machine. Thompson began Unix on it in 1969, and C took shape in about 1971 to 1973, mainly on the later PDP-11. (Source: D. Ritchie, [*The Development of the C Language*](https://www.nokia.com/bell-labs/about/dennis-m-ritchie/chist.html).) ALGOL, described in the lecture as late 1960s to early 1970s, dates from 1958 to 1960.

**The bootstrapped compiler.** **Compilation** turns a high-level description into **machine code**, the instructions a given processor runs. But if the C compiler is to be written in C, what compiles it?

1. Write a small first C compiler in assembly language.
2. Write a C compiler in C, and compile it with the first one.
3. From then on, everything, including new versions of the compiler, can be written in C.

> **Key Insight:** A new processor needs only a small amount of starting work before all existing C code can be compiled for it. That is why C is usually the first language, after assembly, on new hardware, and has been for about 50 years.

#### The character of C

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

**In short**

- C was made for Unix, so that one operating system could run on different processors.
- A small first compiler was enough to compile a C compiler written in C. This is **bootstrapping**.
- C is imperative, **statically** typed (types are known in advance) and **weakly** typed (values convert easily).
- You learn C by writing programs, not only by watching lectures.

### Week 1 check

1. What makes a computer a *stored-program* computer, and why can instructions sit in the same memory as data? *([1.2](#12-generalized-memory-and-computations))*
2. Why does a CPU have registers instead of working directly on a large memory? *([1.3](#13-split-memory-architecture))*
3. Name the three classes of instruction, with an example of each. *([1.4](#14-loops-conditions--branches))*
4. How does a loop change the program counter? *([1.4](#14-loops-conditions--branches))*
5. You write 7 to an address and read back 21. Give a possible reason. *([1.5](#15-communication-between-computer-memory-and-outside-world))*
6. Write the steps that compute $(a + b)^2 / c$, using only two-input operations. *([1.6](#16-what-is-programming))*
7. In the sum program, what goes wrong if step 6 tests `r[0] < N - 1`? *([1.6](#16-what-is-programming))*
8. What is bootstrapping, and why did it help C to spread? *([1.7](#17-introduction-to-c-language))*

---

## Week 2: Representing Data and Programs

*Lectures: [2.1 Number Representation in a Computer](https://www.youtube.com/watch?v=tDPXMnXrq-c) · [2.2 Negative Number and Hexadecimal Representation](https://www.youtube.com/watch?v=93WWfR_9zJs) · [2.3 Floating Point Representation](https://www.youtube.com/watch?v=ubaynZnDMA8) · [2.4 Character Representation and Encoding](https://www.youtube.com/watch?v=w2MiuRz960E) · [2.5 Instructions Encoding](https://www.youtube.com/watch?v=dbSztDmtCEQ) · [2.6 Program Compilation](https://www.youtube.com/watch?v=kXRAgDAvQOk) · [2.7 Role of Operating System in a Computer](https://www.youtube.com/watch?v=uWRDJjtKsnA)*

### 2.1 Number Representation in a Computer

Lectures: [2.1 Number Representation in a Computer](https://www.youtube.com/watch?v=tDPXMnXrq-c)

Week 1 assumed that numbers can be held as bits ([1.1](#11-how-a-computer-works)). This section shows how.

#### Bits mean nothing without a convention

People use many symbols; a computer has two, 0 and 1. So `0110101110110001` could be one number, two numbers, some text or an instruction. The bits do not say which, and memory has no spaces or commas to show where one value ends.

The answer is a **convention**: an agreement about where a value starts, how many bits it has, and how to read them. It works like language. "I ate an apple" makes sense because both people agree on what *apple* means.

> **Key Insight:** The lecturer's phrase for the whole week is **interpretation through convention**. Memory holds only bits, and an agreed context turns them into numbers, text or programs.

#### Whole numbers in binary

Fractions, real numbers and complex numbers go beyond counting. Integers come first, because everything else is built from them. The lecturer quotes the saying that God made the integers, and all else is the work of man.

Decimal uses **place values** that are powers of 10:

$$956 = 9 \times 10^2 + 5 \times 10^1 + 6 \times 10^0$$

Binary does the same with powers of 2. Each digit is a **bit**, 0 or 1. A subscript shows the base, because $(101)_2$ is five while $(101)_{10}$ is a hundred and one.

**Converting decimal to binary**

1. Find the largest power of 2 that is not greater than the number. Write 1 in that place.
2. Subtract it.
3. Move to the next lower power. If it fits in the remainder, write 1 and subtract; if not, write 0.
4. Repeat down to $2^0$.

**Worked example: 27**

| Power | Fits in the remainder? | Bit | New remainder |
|---|---|---|---|
| 16 | 27 ≥ 16, yes | 1 | 11 |
| 8 | 11 ≥ 8, yes | 1 | 3 |
| 4 | 3 < 4, no | 0 | 3 |
| 2 | 3 ≥ 2, yes | 1 | 1 |
| 1 | 1 ≥ 1, yes | 1 | 0 |

So $(27)_{10} = (11011)_2$. Apart from leading zeros, every number has exactly one binary form. In the same way:

- $5 = 4 + 1 = (101)_2$, which is 3 bits
- $956 = 512+256+128+32+16+8+4 = (1110111100)_2$, which is 10 bits

**How many bits?** 27 needs *at least* 5 bits, since $2^4 \le 27 < 2^5$. There is no maximum, because leading zeros do not change the value: `00011011` is also 27.

**Ranges.** With $N$ bits, the values run from

$$0 \text{ to } 2^N - 1$$

For 8 bits that is 0 to 255. Adding 1 to `11111111` gives `1 00000000` (256), which needs a ninth bit. The leftmost bit is the **most significant bit (MSB)** and the rightmost is the **least significant bit (LSB)**.

<!-- visual: eight switches, one per bit, showing the place values and the decimal total -->

#### Choosing a width

If 5 used 3 bits, 27 used 5 and 956 used 10, nobody could tell where one number ends. So all numbers get the **same fixed width**. Which width is an **engineering trade-off**:

| Width | Gain | Cost |
|---|---|---|
| 8 bits | Small, fast circuits | Only 256 values |
| 32 bits | About 4 billion values | Larger and slower than 8 bits |
| 1024 bits | Huge range | Wasteful and slow for ordinary numbers |

**Why this matters in C.** C offers a basic number type, `int`, so programs do not depend on the register size of one processor. Today an `int` is usually **32 bits**. On older systems it was 16.

> **Exam Trap:** "An `int` is 32 bits" is a common convention, not a rule. *(Added)* The C standard only guarantees at least 16 bits. When the size matters, use exact-width types such as `int32_t` ([6.1](#61-introduction-to-pointers)).

**In short**

- Bits have no meaning until an agreed **convention** gives them one.
- In binary, each place is worth a power of 2.
- $N$ bits hold the values from 0 to $2^N - 1$.
- An `int` is usually 32 bits today, but C does not promise that.

### 2.2 Negative Number and Hexadecimal Representation

Lectures: [2.2 Negative Number and Hexadecimal Representation](https://www.youtube.com/watch?v=93WWfR_9zJs)

This extends the binary numbers of [2.1](#21-number-representation-in-a-computer) to values below zero, then gives a shorter way to write any bit pattern.

#### Negative numbers

There is no minus sign in binary, so another convention is needed.

**Signed magnitude.** Use the MSB as a sign: 0 = positive, 1 = negative. In 4 bits, `0011` = 3 and `1011` = −3. The width must be known: `11011` is −11 as a 5-bit signed-magnitude number, but 27 as an unsigned one.

Changing the sign is easy: flip one bit. But it has two problems:

- Zero appears twice (`00000000` and `10000000`), so 8 bits cover only −127 to +127.
- Subtraction needs a separate circuit.

**Two's complement** is used by practically all computers.

> **Definition: two's complement.** A way to store positive and negative whole numbers in $N$ bits. A number $x \ge 0$ is stored in ordinary binary. A negative number $x$ is stored as $2^N - |x|$.

**Worked example, N = 8**

$$+17 = 00010001 \qquad\qquad -17 \to 2^8 - 17 = 239 = 11101111$$

In other words, the patterns that mean 128 to 255 as unsigned numbers are used for −128 to −1.

**Quick method:** invert every bit, then add 1.

```text
+17        0001 0001
invert     1110 1110
add 1      1110 1111   = -17
```

> **Correction:** The slide first writes the complement as $2^{N-1} - x$. The lecturer corrects this aloud: it is $2^N$, not $2^{N-1}$.

| | Signed magnitude | Two's complement |
|---|---|---|
| 8-bit range | −127 to +127 | **−128 to +127** |
| Zeros | Two | One |
| Subtraction | Needs its own circuit | Add the complement: $a - b = a + (-b)$ |
| MSB = 1 means | Negative | Negative |

In general, $N$ bits of two's complement cover $-2^{N-1}$ to $2^{N-1} - 1$.

> **Exam Trap:** If you are *told* that `00010001` is in two's complement format, its value is simply +17. "Two's complement" names the format. It does not ask you to complement the number. Only when the MSB is 1 do you need the complement, to find the size of the negative number.

> **Note:** The lecture says two's complement is not part of the C specification. That was true up to C17. The C23 standard now requires it for signed integers.

**Overflow.** A result that does not fit "rolls over", so adding two large positive numbers can give a negative one. The lecturer's example is "4 billion plus 100 turns negative".

![The sixteen 4-bit patterns in a circle. 0000 to 0111 are 0 to 7, and 1000 to 1111 are −8 to −1. Adding 1 moves one place clockwise, so 7 is followed by −8.](figures/w2-number-circle.svg)

*Our own example: the same idea with only 4 bits. Going past the largest number lands on the most negative one.*

> **Note:** A signed 32-bit `int` stops at 2,147,483,647, so 4 billion would not fit in one at all. An unsigned 32-bit value goes up to 4,294,967,295. In C, unsigned arithmetic wraps around in a defined way, while signed overflow is *undefined behaviour*: the language promises nothing about the result.

<!-- visual: a number circle for 4-bit two's complement, showing where adding 1 rolls over from +7 to -8 -->

#### Hexadecimal

Binary is hard for people to read, and converting it to decimal hides the bit pattern. **Hexadecimal** (base 16) solves this because $16 = 2^4$, so **one hex digit is exactly four bits**.

| Hex | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Binary | 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 |

| Hex | 8 | 9 | A (10) | B (11) | C (12) | D (13) | E (14) | F (15) |
|---|---|---|---|---|---|---|---|---|
| Binary | 1000 | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 |

To convert, group the bits in fours **from the right**:

- `0001 0001` = `0x11` = 17
- `0101 1011` = `0x5B` = 91

The prefix **`0x`** marks a hex number in C. F plays the part that 9 plays in decimal: all F's means "the largest value".

| Width | Unsigned range |
|---|---|
| 8 bits | `0x00` to `0xFF` (255) |
| 16 bits | `0x0000` to `0xFFFF` (65,535) |
| 32 bits | `0x00000000` to `0xFFFFFFFF` |

As 32-bit two's complement:

| Pattern | Value |
|---|---|
| `0x7FFFFFFF` | Largest positive number (7 = `0111`, so the MSB is 0) |
| `0x80000000` | Most negative number |
| `0xFFFFFFFF` | −1 |

**In short**

- To negate a number in **two's complement**, invert every bit and add 1.
- $N$ bits cover $-2^{N-1}$ to $2^{N-1} - 1$, so 8 bits cover −128 to 127.
- A result that does not fit usually rolls over. C promises this only for unsigned numbers.
- One **hex digit** is exactly four bits.

### 2.3 Floating Point Representation

Lectures: [2.3 Floating Point Representation](https://www.youtube.com/watch?v=ubaynZnDMA8)

Whole numbers are covered by [2.1](#21-number-representation-in-a-computer) and [2.2](#22-negative-number-and-hexadecimal-representation). Real numbers such as π = 3.1415…, the speed of light ($3 \times 10^8$ m/s) and Boltzmann's constant ($1.38 \times 10^{-23}$ J/K) need a further convention.

One idea is to store the whole part and the fraction separately, but arithmetic then becomes awkward.

**Fixed point: one scale factor for all numbers.** Store an integer and agree that the real value is that integer times, say, $2^{-8}$.

| Stored 16-bit integer | Real value |
|---|---|
| 1 | 1/256 |
| 35 | 35/256 ≈ 0.137 |
| 10,000 | 10,000/256 ≈ 39.06 |

The computer sees only integers. The programmer must remember the scale. It is purely a convention in the software.

**Floating point: each number carries its own scale**, as in scientific notation. In $3 \times 10^8$, the 3 gives the significant digits and the $10^8$ gives the size. The usual convention is the IEEE standard (IEEE 754). A 32-bit number is split like this:

| Sign | Exponent | Mantissa (value) |
|---|---|---|
| 1 bit | 8 bits | 23 bits |

![The 32 bits of 3.14: sign bit 0, exponent field 128, mantissa about 1.57.](figures/w2-float-bits.svg)

*Our own example, 3.14. (Added) 127 is always subtracted from the exponent field, and the 1 before the point of 1.57 is not stored. Section [6.4](#64-pointers--variables) looks at the same bits again.*

The scale is a power of 2, not of 10.

| Name | Bits | C type | Approximate range | Typical use |
|---|---|---|---|---|
| Half precision | 16 | – | Small | Machine learning |
| Single precision | 32 | `float` | $10^{-38}$ to $10^{38}$ | General |
| Double precision | 64 | `double` | $10^{-308}$ to $10^{308}$ | Scientific computing |
| Quad precision | 128 | – | Larger still | Rare |

`double` has more mantissa bits as well as more exponent bits, so its values are also **more accurate** and rounding errors are smaller.

> **Note:** The lecture gives the range of `double` in round figures, as $10^{-300}$ to $10^{300}$.

> **Definition: dynamic range.** The ratio of the largest to the smallest positive value that a format can hold. For single precision it is about $10^{76}$.

> **Exam Trap:** Floating point gives a huge *range*, not perfect *accuracy*. Mathematics has infinitely many values between any two numbers; a computer has only a finite set. Results are **rounded**, and the errors can build up over many steps.

Machine learning tolerates rough values, so it often uses half precision: fewer bits mean smaller and faster circuits.

<!-- visual: the 32 bits of a float with the sign, exponent and mantissa coloured; change the bits and see the value -->

**In short**

- **Fixed point** uses one scale for all numbers. **Floating point** stores a scale with each number.
- A `float` has 1 sign bit, 8 exponent bits and 23 mantissa bits.
- Floating point has a huge range, but its results are rounded.
- `double` has a larger range and is more accurate.

### 2.4 Character Representation and Encoding

Lectures: [2.4 Character Representation and Encoding](https://www.youtube.com/watch?v=w2MiuRz960E)

Numbers are encoded as bits by agreement ([2.1](#21-number-representation-in-a-computer)). Text works the same way.

Text is stored by giving each character a number.

> **Definition: character encoding.** An agreed map that gives every character a number.

Capital letters and digits make 36 symbols, small letters add 26, and punctuation brings the total to somewhere between 100 and 200, so 8 bits (256 values) are enough for English.

- **ASCII** (American Standard Code for Information Interchange) began as a **7-bit** code and was later extended to 8 bits. C's `char` type comes from this idea of one 8-bit value per character.
- **Other scripts** do not fit. Chinese has thousands of characters. In Hindi a letter combines with vowel signs, so is हि one character or two? In Unicode it is two codes, ह and the vowel sign ि.
- **Unicode** answers this by giving every character a number called a **code point**.
- **UTF-8** is the most common way to turn code points into bytes. It uses 8, 16, 24 or 32 bits per character, and plain ASCII text is already valid UTF-8.

> **Critical Distinction:** Unicode decides *which number* a character has. UTF-8 decides *which bytes* store that number.

> **Correction:** The lecture suggests that most characters fit in 16 bits. That is true of their code points (the Basic Multilingual Plane), but not of their UTF-8 form. Hindi and Chinese characters normally take **24 bits (3 bytes)** each in UTF-8, and Russian letters take 16.

In UTF-8 a byte may be a whole character or only part of one, so use the standard libraries instead of writing your own decoder, and save your files as UTF-8.

**In short**

- A character encoding gives every character a number.
- **ASCII** covers English. **Unicode** gives a number to the characters of every script.
- **UTF-8** stores those numbers in 1 to 4 bytes, and plain ASCII text is already valid UTF-8.

### 2.5 Instructions Encoding

Lectures: [2.5 Instructions Encoding](https://www.youtube.com/watch?v=dbSztDmtCEQ)

This returns to the idea that instructions are stored in memory as numbers ([1.2](#12-generalized-memory-and-computations)) and shows real encodings. It uses hexadecimal ([2.2](#22-negative-number-and-hexadecimal-representation)).

Instructions can also be encoded as bits, which is what makes a stored program possible.

> **Definition: instruction set architecture (ISA).** The set of instructions shared by a family of processors.

Examples are x86 (Intel laptops), Arm (almost all phones, and Apple's M1) and RISC-V (used in this lecture). Not every processor has every instruction. Many small microcontrollers have no multiply, so multiplication is built from other steps.

**Five ways to set a register to zero**

| Instruction | Idea |
|---|---|
| `mov r1, 0` | Put 0 there directly |
| `add r1, 0, 0` | Add two immediates (rare: the compiler could have done the sum) |
| `sub r1, r1, r1` | Anything minus itself |
| `xor r1, r1, r1` | Anything XORed with itself |
| `addi r1, r0, 0` | RISC-V way: `r0` is fixed at 0, so 0 + 0 |

An **immediate** operand is a value written inside the instruction itself.

> **Exam Trap:** In RISC-V, `r0` is **hardwired to zero** and can never change. That is why the counter in the sum program of Week 1 moves from `r[0]` to `r[7]` here.

**Worked example 1: encoding `addi r7, r0, 0`** (r7 = r0 + 0). A short name such as `addi` is a **mnemonic**. The RISC-V manual fixes where each part goes in the 32 bits:

| Field | Immediate | rs1 (source) | Fixed code | rd (destination) | Opcode |
|---|---|---|---|---|---|
| Width | 12 bits | 5 bits | 3 bits | 5 bits | 7 bits |
| Value | 0 | 0 | – | 7 | – |
| Bits | `000000000000` | `00000` | `000` | `00111` | `0010011` |

Joined and grouped in fours: `0000 0000 0000 0000 0000 0011 1001 0011` = **`0x00000393`**.

Register fields have 5 bits because there are 32 registers ($2^5 = 32$). The fixed code and the opcode take 10 bits and say *which* instruction this is, so only the other 22 of the 32 bits carry its data.

**Worked example 2: encoding `lw r2, 0(r7)`**, "load word": r2 = the memory word at address r7 + 0.

| Immediate | rs1 = 7 | Fixed code | rd = 2 | Opcode |
|---|---|---|---|---|
| `000000000000` | `00111` | `010` | `00010` | `0000011` |

Result: `0000 0000 0000 0011 1010 0001 0000 0011` = **`0x0003A103`**.

The immediate is an **offset** that is added to the address in `rs1`. It lets one register serve several nearby addresses.

> **Key Insight:** Other encodings, including shorter ones, are possible. What matters is that an encoding exists *at all*. Then a program is data that can be stored, copied and even produced by another program.

**Code and data in one memory.** Take a memory of 1 M locations, each 32 bits (4 bytes; 1 **byte** = 8 bits):

| Region | Locations | Size |
|---|---|---|
| Whole memory | 1 M | 4 MB |
| Code | 200 K | 800 KB |
| Data | 300 K | 1,200 KB |

Nothing physical separates code from data. The boundary is a convention, and you can move it to suit the program.

**In short**

- Instructions are stored as bits, in fields that the processor's manual defines.
- An **ISA** is the set of instructions that a family of processors shares.
- In RISC-V, `addi r7, r0, 0` is the 32-bit number `0x00000393`.
- Only a convention separates code from data in memory.

### 2.6 Program Compilation

Lectures: [2.6 Program Compilation](https://www.youtube.com/watch?v=kXRAgDAvQOk)

A processor runs only encoded instructions ([2.5](#25-instructions-encoding)), but people write text. A compiler connects the two.

The lecture's example program:

```c
int main()
{
    int i;
    int sum;
    sum = 0;

    for (i=0; i<10; i++) {
        sum = sum + i;
    }

    return sum;
}
```

It adds 0 to 9. *(Added)* So `main` returns 45. As text:

- It is written for **people**. The computer cannot run it in this form.
- The **colours** come from the editor and are not part of the program.
- **Indentation** does not matter to C (braces mark the blocks), but in Python it does.
- It is saved in a **file** as encoded text. A photo of the code would be useless to a compiler.

**Compilation** transforms this text into machine code. The compiler is itself a program sitting in memory:

```mermaid
flowchart LR
  A[Your program as text: data] --> B[Compiler: running code]
  B --> C[Machine code: data for the compiler, a new program for the CPU]
```

> **Key Insight:** The compiler's output is **data and code at the same time**. It is data while the compiler writes it, and becomes a running program when the program counter is pointed at it.

Who compiles the first compiler? In the worst case, a person translates it by hand (see bootstrapping, [1.7](#17-introduction-to-c-language)).

**Reading a disassembly.** The lecture shows the compiled program for RISC-V, with the C source beside it. The registers are written `x0`, `x1`, and so on. The part for `sum = sum + i`:

```text
offset  code       instruction          meaning
18:     fe842703   lw   x14, -24(x8)    load sum into x14
1c:     fec42783   lw   x15, -20(x8)    load i into x15
20:     00f707b3   add  x15, x14, x15   x15 = sum + i
24:     fef42423   sw   x15, -24(x8)    store x15 back into sum
```

- The left column is the **address offset**. It rises by 4 because each instruction is 4 bytes and memory is addressed **by byte**.
- Each variable has a memory location: `sum` is at `x8 − 24` and `i` at `x8 − 20`.
- `sum = 0` becomes a single store of `x0`.
- The test `i < 10` becomes "put 9 in `x15`, and jump back to `.L3` if `x15` ≥ `x14`" (where `x14` holds `i`). The compiler turned *i < 10* into *i ≤ 9*.

You will rarely write assembly, but it is worth being able to read it, above all in embedded systems. Much of a listing is housekeeping you can skip.

**What a compiler does**

1. **Syntax check**: is the program well formed?
2. **Mapping**: match each statement to equivalent operations.
3. **Code generation**: write the machine code.
4. **Optimisation** (most compilers): make it faster or smaller, for example by using two instructions in place of three. This often depends on the CPU.

**In short**

- A program is written for people. A **compiler** turns it into machine code.
- The compiler's output is data while it is written, and code when it runs.
- A compiler checks the syntax, maps statements to operations, generates code and usually improves it.

### 2.7 Role of Operating System in a Computer

Lectures: [2.7 Role of Operating System in a Computer](https://www.youtube.com/watch?v=uWRDJjtKsnA)

A compiled program ([2.6](#26-program-compilation)) still has to get into memory and be started. That is one of the jobs of the operating system.

Writing and running one program already needs many others: a file manager, a browser, a **code editor** and a compiler. (App, application and program all mean the same kind of thing. The lecturer advises against Windows Notepad for code, and the course uses Replit.)

The **operating system (OS)** is the coordinator. It:

- shares the processor, switching every few milliseconds so that even one core seems to do many things at once,
- decides which program gets which memory, and protects programs from each other,
- loads programs, starts them and handles their end,
- gives programs access to the screen, keyboard, files and network.

The OS is itself a program, made of ordinary instructions. Its core is called the **kernel**. You seldom talk to it directly: your program calls functions that ask the kernel for a service.

**Booting: a chicken-and-egg problem.** A program must be loaded into memory by another program. So who loads the first one?

1. **Power on.** The hardware sets the program counter to a known value (often not 0).
2. **BIOS** (Basic Input/Output System). That address leads to a small program in **read-only memory (ROM)**. It can show something on the screen, read keys and read a disk. It is simple and slow, but enough.
3. **Kernel.** The BIOS copies the OS kernel from storage into RAM and jumps to it.
4. **Applications.** The kernel, with better drivers, loads the graphical interface and other programs as needed.

**Why not put everything in ROM?** It would be inflexible, because read-only memory is not meant to change. A ROM large enough for a whole operating system would also be big and costly. So only the small first program is in ROM, and it loads the rest.

The name comes from "pulling yourself up by your own bootstraps". Phones, laptops, servers and an Arduino all start in much the same way. A simple embedded system may stop at step 2: its single program sits in ROM and runs at every power-on.

> **Exam Trap:** ROM and RAM are not opposites. RAM means *random access*: any address can be reached directly. ROM can be random access too. The true opposite of read-only is *read–write*.

> **Note:** The lecture describes the BIOS as something that never changes. On current PCs, UEFI firmware has replaced the old BIOS. It is kept in flash memory and can be updated.

**In short**

- The **operating system** shares the processor and memory, and gives programs access to devices and files.
- At power-on, a small program in ROM loads the **kernel**, and the kernel loads the rest.
- ROM and RAM are not opposites: ROM can be random access too.

### Week 2 check

1. Why does the same pattern of bits have no meaning on its own? *([2.1](#21-number-representation-in-a-computer))*
2. Convert 100 to 8-bit binary and to hex. *([2.1](#21-number-representation-in-a-computer), [2.2](#22-negative-number-and-hexadecimal-representation))*
3. Write −5 in 8-bit two's complement, and give the range of 8 bits. What is `0xFFFFFFFF` as an unsigned number, and as a 32-bit two's complement number? *([2.2](#22-negative-number-and-hexadecimal-representation))*
4. How do fixed point and floating point differ? Name the three parts of a `float`. *([2.3](#23-floating-point-representation))*
5. What is the difference between Unicode and UTF-8? *([2.4](#24-character-representation-and-encoding))*
6. Encode `addi r1, r0, 0` in 32 bits and give its hex value. *([2.5](#25-instructions-encoding))*
7. In what sense is a compiler's output both data and code? *([2.6](#26-program-compilation))*
8. List the steps from power-on to a running application. *([2.7](#27-role-of-operating-system-in-a-computer))*

---

## Week 3: First C Programs, Variables and Operators

*Lectures: [3.1 Writing First C Program](https://www.youtube.com/watch?v=m7d2z6FJ2tk) · [3.2 Structure of a C program](https://www.youtube.com/watch?v=7sXNH0lZsMU) · [3.3 Variables in C](https://www.youtube.com/watch?v=2MCz0tuGtpI) · [3.4 Operators in C](https://www.youtube.com/watch?v=uC-LSJnjt7g)*

### 3.1 Writing First C Program

Lectures: [3.1 Writing First C Program](https://www.youtube.com/watch?v=m7d2z6FJ2tk)

Weeks 1 and 2 explained the machine. This section goes from an idea to a first C program that runs. Compilation itself is explained in [2.6](#26-program-compilation).

#### The steps, from idea to working program

| Step | Question it answers | Tools |
|---|---|---|
| **Idea** | What problem are we solving? What are the inputs and outputs? | A **specification**, often on paper |
| **Architecture** | What is the memory layout? Which data structures and flow? | Paper design, flowcharts |
| **Coding** | How do we say it in C? | An editor or IDE |
| **Running and debugging** | Does it work? If not, what is happening inside? | Compiler, shell, debugger |

The lecturer's example is the first web browser. Its rough specification might be "take HTML and draw it in a window". Architecture then asks how the HTML is read, how it is broken up and how it is held in memory. The border between the two steps is not sharp, and arguing about it does not help. No computer is needed until the coding step.

Any problem that can be solved in one general language can be solved in another. They differ in how *easy* a given job is.

**The tools**

| Tool | Job |
|---|---|
| **Editor** | Type and change the program text |
| **Compiler** | Turn the text into machine code |
| **Console** | Gives input to the running program and shows its output |
| **Shell** | A text interface where you type commands, such as running a program |
| **Debugger** | Stops a running program at a chosen point so you can look inside it |
| **IDE** (integrated development environment) | All of these in one application, plus help with finding functions and writing documentation |

Know the separate parts even if you use an IDE. You can then switch to another one, or work without any.

The course uses **Replit**, a website that gives you a small virtual computer with an editor, compiler and console. The name comes from REPL (read–evaluate–print loop), the style of interactive languages such as Python. C does not work that way: you write, compile, then run.

> **Note:** The lecturer asks students not to use AI helpers (such as Ghostwriter, Copilot or ChatGPT) for this course's work, because they do not teach you to write code. He suggests them only after you can write the program yourself. Replit's screens have also changed since the recording.

#### Hello World

```c
#include <stdio.h>

int main(void) {
  printf("Hello World\n");
  return 0;
}
```

Output:

```text
Hello World
```

The program is tiny, but if it works then the editor, the compiler, the run command and the output all work.

| Line | What it does |
|---|---|
| `#include <stdio.h>` | Tells the compiler about `printf`. [3.2](#32-structure-of-a-c-program) explains this line |
| `int main(void) {` | Begins `main`, the **entry point**. A program has exactly one `main`, and it starts there |
| `printf("Hello World\n");` | Prints formatted text on the console |
| `return 0;` | Hands a value back at the end of `main` |
| `}` | Ends `main` |

**What Run does**

1. `make -s` compiles `main.c`, following instructions in a file called `Makefile`. (`make` is a separate tool, not a part of C.)
2. Your machine code is combined with code supplied by the system to give an **executable** named `main`.
3. `./main` runs it. The `.` means "the current folder".

In the shell, `ls` lists the files in a folder, `~` is your home folder, and `/` separates folder names.

*(Added)* On your own computer with GCC installed, `gcc main.c -o main` followed by `./main` does the same.

**In short**

- Work goes from idea to architecture, then coding, then running and debugging.
- An IDE combines an editor, a compiler, a console, a shell and a debugger.
- Every C program starts at `main`.
- C code must be compiled before it runs.

### 3.2 Structure of a C program

Lectures: [3.2 Structure of a C program](https://www.youtube.com/watch?v=7sXNH0lZsMU)

Hello World ([3.1](#31-writing-first-c-program)) used only a few parts of C. This section names all the parts of a slightly larger program.

#### The parts of a program, one by one

```c
#include <stdio.h>
#define N 10

/**
 * addNums is a function that adds values stored
 * in an array.  It returns a single value which
 * is the sum.
 */
int addNums(int* a, int numvals)
{
  // A variable to use as a counter
  int i;
  // A variable to hold the sum being computed
  int sum;
  sum = 0;
  // A loop - repeat the block many times
  for (i=0; i<numvals; i++) {
    sum = sum + a[i];
  }
  return sum;
}

int main(void) {
  int a[N] = {3,2,5,7,1,4,2,3,6,9};

  printf("Sum = %d\n", addNums(a, N));

  return 0;
}
```

Output:

```text
Sum = 42
```

> **Key Insight:** To understand an unfamiliar program, start at **`main`**, not at the top of the file. The C runtime, the supporting code around your program, starts your code there. Everything else matters only if `main` leads to it.

| Part | In this program | What it does |
|---|---|---|
| **Header** | `#include <stdio.h>` | Tells the compiler about functions in the standard input/output library, here `printf` |
| **Macro** | `#define N 10` | Every later `N` that stands alone is replaced by `10` |
| **Function definition** | `int addNums(int* a, int numvals)` and the `{ }` after it | Output type, name and inputs, then the **body** |
| **Prototype** (declaration) | The same first line used alone, ending in `;` | Announces a function that is defined elsewhere |
| **Comments** | `/* ... */` and `// ...` | Notes for people, ignored by the compiler |
| **Statements** | `int i;` · `sum = 0;` · `return sum;` | Commands, each ending in a semicolon |
| **Expressions** | `sum + a[i]` | Something that has a *value* |
| **Variables** | `i`, `sum` | Named storage |
| **Parameters** | `a`, `numvals` | Like variables, but their values come from the caller |
| **Operators** | `=`, `+`, `<`, `++` | Compute or update |

`%d` inside the `printf` text is a placeholder: the next value is printed there as a decimal whole number.

> **Exam Trap:** `N` is **not a variable**. The *preprocessor* replaces it with 10 before the compiler proper runs, so it cannot be changed while the program runs.

**Statement or expression?** A statement *does* something and an expression *has a value*. In C the line is blurred. `sum = 0` is an expression with the value 0, and adding `;` makes it a statement. This fact causes a famous bug ([3.3](#33-variables-in-c)).

**Syntax and semantics**

| | **Syntax** | **Semantics** |
|---|---|---|
| Concerns | Grammar: is it well-formed C? | Meaning: does it do what you want? |
| Checked by | The compiler, first | You, by running and debugging |
| Difficulty | Usually easy to fix | Usually the hard part |

C compilers sometimes give confusing messages. If the reported line looks fine, look for the mistake **earlier** in the file.

#### Comments and style

**Comments** explain a program to other people, including you in six months.

| Weak | Better |
|---|---|
| "A loop" above a `for` (anyone can see that) | "Add up all the values in the list" |
| "Takes `a` and `numvals`, returns an `int`" | "Adds the values in an array and returns the sum" |

*(Added)* The `//` style became official C with the C99 standard. `/* */` is older and can cover several lines.

**Style** changes nothing for the compiler, but a great deal for the reader. The lecturer compares code to poetry rather than prose: where a line breaks matters. He shows the same program with ragged indentation and stray blank lines. It gives the same result and is much harder to read.

- **Indent** what is inside a function, and again what is inside a loop. Line up each closing brace. Choose one style and keep to it.
- **Name** things so that they explain themselves: `addNums`, `numvals`, `sum`.
- Long names explain more, and the editor can complete them for you, but they make lines long and harder to read. Short names such as `i` and `j` are fine for loop counters.
- **Split** the work into functions with clear boundaries.

**In short**

- Read an unfamiliar program from `main`.
- A **statement** does something and an **expression** has a value.
- `#define N 10` is a text replacement. `N` is not a variable.
- The compiler checks **syntax**. Checking the **meaning** is your job.

### 3.3 Variables in C

Lectures: [3.3 Variables in C](https://www.youtube.com/watch?v=2MCz0tuGtpI)

The machine-level programs of [1.6](#16-what-is-programming) used numbered registers. C uses names. The sizes and number formats come from [2.1](#21-number-representation-in-a-computer) to [2.4](#24-character-representation-and-encoding).

#### Names, types and storage

In Week 1 we wrote `r[0]` for the counter and `r[1]` for the sum, and had to remember which was which.

> **Definition: variable.** A readable name for a place in memory that holds a value of one type.

> **Key Insight:** The name belongs to the **address**, not to the data. The value may change from 5 to 36, but the name still refers to the same place.

**Rules for names**

- Allowed: letters `a`–`z` and `A`–`Z`, digits, and the underscore `_`.
- A name cannot begin with a digit.
- **No spaces.** A space ends the name.
- Capital and small letters are different *(added)*: `sum` and `Sum` are two names.

> **Correction:** The lecture says a name may start with one underscore but not two. A name with two would actually compile, but such names are *reserved* for the compiler and its libraries, as are names starting with an underscore and a capital letter. Do not use them.

**Conventions**

| Style | Example |
|---|---|
| Camel case | `addNums` |
| Snake case | `add_nums` |

In a shared project, follow the project's style. Newer compilers accept some Unicode letters in names, but plain English letters are safer, because other people's systems may not handle the rest.

**Types.** Every variable must be **declared** with a type before use. The type says how many bytes to read at the address and how to interpret them.

| Type | Usual size | Holds |
|---|---|---|
| `char` | 1 byte | One ASCII character, or a small number |
| `short` | 2 bytes | Whole number |
| `int` | 4 bytes | Whole number |
| `float` | 4 bytes | Real number |
| `double` | 8 bytes | Real number, more accurate |

- A variable's type cannot change once it is declared. (The same name can be declared again in a different *scope*: see [5.5](#55-scopes-in-c).)
- **Assignment** (`sum = 0`) stores a value in the variable's location.
- C **converts** between number types automatically. This is convenient, but it can quietly lose information.

**Who chooses the address?** The compiler and the operating system together, not the programmer. You ask for "space for an `int` called `sum`". This is what makes the program portable. A variable may even be in a register and in memory at the same time, and the compiler keeps track of that.

<!-- visual: memory cells with name labels; an assignment changes the value and leaves the label where it is -->

#### True and false

C treats numbers as conditions:

- **0 is false.**
- **Any other value is true.**

This leads to a famous bug.

**Mistake**

```c
#include <stdio.h>

int main(void) {
  int a = 7;
  if ((a = 3)) {          /* a single = : assignment, not comparison */
    printf("a is %d\n", a);
  }
  return 0;
}
```

Output:

```text
a is 3
```

`a = 3` stores 3 in `a`, and the expression has the value 3, which is not zero. So the test is **always true**, and `a` has been changed as well. The lecturer calls this a *footgun*: a tool for shooting yourself in the foot.

**Fix**

```c
if (a == 3) {           /* two = : comparison */
  printf("a is %d\n", a);
}
```

Now nothing is printed, because `a` is 7, and `a` keeps its value.

*(Added)* Most compilers warn about this if you turn warnings on with `gcc -Wall`. The extra brackets above tell the compiler that it was done on purpose.

> **Correction:** The lecture says C has no separate Boolean type, though it mentions that including a header gives you `bool`. The first part was true of early C. Since C99 there is a type `_Bool`, usually written `bool` after `#include <stdbool.h>`, and in C23 `bool`, `true` and `false` are part of the language itself. It behaves as a small integer holding 0 or 1, as the lecture says.

#### Input and output

- `printf` sends text to the console.
- `scanf` does the opposite: it reads what the user types into variables.

Both use a **format string**, in which codes beginning with `%` describe the values. There are many codes, and the lecturer refers you to the documentation for them.

**In short**

- A variable is a name for a place in memory, and its **type** says how to read that place.
- In a condition, 0 is false and every other value is true.
- `=` assigns and `==` compares. Mixing them up compiles, and is a famous bug.
- `printf` writes output and `scanf` reads input, both with a format string.

### 3.4 Operators in C

Lectures: [3.4 Operators in C](https://www.youtube.com/watch?v=uC-LSJnjt7g)

Variables ([3.3](#33-variables-in-c)) hold values. Operators combine and change them.

#### Arithmetic operators and assignment

An **operator** performs a computation and builds expressions. Most are symbols, and a few are words (`sizeof`). They behave much like functions, but their meaning in C is fixed: you cannot redefine `+`, as you could in C++ (*operator overloading*).

| Operator | Meaning | Example |
|---|---|---|
| `+` `-` `*` | Add, subtract, multiply | `i + 3` |
| `/` | Divide | see below |
| `%` | Remainder (modulo) | `5 % 2` is 1 |
| `=` | **Assign**: store the right side in the left | `i = i + 3` |
| `+=` | Add and store | `i += 3` is the same as `i = i + 3` |

> **Exam Trap: `+=` and `=+`.** `i += 3` adds 3 to `i`. `i =+ 3` compiles too, but means `i = (+3)`: it *replaces* `i` with 3.

> **Exam Trap: integer division.** `5/2` is **2**, because both numbers are integers and the fraction is thrown away. `5/2.0` is **2.5**: the 5 is first converted to a real number (**type promotion**).

> **Note:** The lecture says `2.0` may be a `float` or a `double`, depending on the compiler. The C standard is definite: `2.0` is a `double`, and `2.0f` is a `float`.

If a processor has no multiply or divide instruction, the compiler's library supplies the operation as code, or on a very small system the compiler may report that it is not supported. Square root, sine and cosine are **functions** in the maths library, not operators.

#### Increment, conditional and comma operators

**Increment and decrement.** `i++` and `++i` both add 1 to `i`; `i--` and `--i` subtract 1. They differ only when the value is used at the same time:

- **Post**-increment `i++`: use the old value, then add.
- **Pre**-increment `++i`: add first, then use the new value.

```c
#include <stdio.h>

int main(void) {
  int i;
  int j;

  i = 3;
  printf("i = %d\n", i);

  j = i++;
  printf("i = %d, j = %d\n", i, j);

  j = ++i;
  printf("i = %d, j = %d\n", i, j);

  return 0;
}
```

Output:

```text
i = 3
i = 4, j = 3
i = 5, j = 5
```

| Statement | i after | j after | Why |
|---|---|---|---|
| `i = 3;` | 3 | no value yet | |
| `j = i++;` | 4 | 3 | `j` gets the old value, then `i` goes up |
| `j = ++i;` | 5 | 5 | `i` goes up first, then `j` gets the new value |

**Do not change a variable twice in one statement.** The lecturer tries `i = ++i` and `i = i++`. On his screen the first one counts up and the second leaves `i` unchanged, with the warning *multiple unsequenced modifications*. His advice is never to write such code.

> **Note:** In C this is *undefined behaviour*: the standard does not say what must happen, so another compiler may give another result. Write `i++;` on its own.

**The conditional (ternary) operator** has three parts:

```c
(x > 10) ? -3 : +5
```

If the condition is true the value is −3, otherwise +5. It is a short form of `if … else`. Use it for simple choices only, and do not nest it. C makes it easy to write **obfuscated** (deliberately unreadable) code, and there is even a contest for it, the IOCCC.

**The comma operator** joins two expressions. Its value is the **rightmost** one.

| Statement | a | x | y | Why |
|---|---|---|---|---|
| `a = x = 10; y = 20;` | 10 | 10 | 20 | Two statements. `x = 10` has the value 10 |
| `a = x = 10, y = 20;` | 10 | 10 | 20 | `=` binds more tightly than the comma |
| `a = (x = 10, y = 20);` | **20** | 10 | 20 | The brackets hold a comma expression, whose value is 20 |

Avoid it, except when setting up several variables at the start of a `for` loop.

<!-- visual: j = i++ and j = ++i side by side, one step at a time -->

#### Comparisons, logic and sizeof

| Operator | Meaning |
|---|---|
| `==` `!=` | Equal, not equal |
| `<` `>` `<=` `>=` | Less, greater, and "or equal" |
| `&&` | AND: true if both sides are true |
| `\|\|` | OR: true if at least one side is true |
| `!` | NOT: reverses true and false |

**Precedence** decides what is evaluated first. In

```c
x > 10 && y < 30
```

the comparisons come first and `&&` last, so it means `(x > 10) && (y < 30)`. It does *not* mean `x > (10 && y) < 30`, even though C would accept `10 && y` as an expression. Add brackets whenever a reader might hesitate.

**`sizeof`** gives the number of **bytes** a type or variable occupies.

- It is an **operator**, not a function. The compiler works out the answer, so `sizeof(int)` is simply replaced by 4 on a typical machine.
- Its result has the type **`size_t`**, an unsigned integer type, because a size is never negative. *(Added)* Print it with `%zu`.
- It lets a program manage memory without assuming how big things are on a given machine.

*(Added)* The one exception to "worked out by the compiler" is an array whose length is set while the program runs.

**In short**

- `5/2` is 2, because both numbers are integers. `5/2.0` is 2.5.
- `i++` gives the old value and `++i` gives the new one.
- Never change a variable twice in one statement.
- `sizeof` gives a size in bytes and is an operator, not a function.

### Week 3 check

1. List the steps from an idea to a working program. *([3.1](#31-writing-first-c-program))*
2. What do `#include <stdio.h>` and `#define N 10` each do, and why is `N` not a variable? Give an example of a syntax error and of a semantic error. *([3.2](#32-structure-of-a-c-program))*
3. Which are valid names: `2sum`, `sum_2`, `total sum`, `addNums`? *([3.3](#33-variables-in-c))*
4. What does `if (a = 0)` do? *([3.3](#33-variables-in-c))*
5. Give the values of `7/2`, `7/2.0` and `7 % 2`. *([3.4](#34-operators-in-c))*
6. If `i` is 5, what are `i` and `j` after `j = i++;`? And after `j = ++i;`, starting again from 5? *([3.4](#34-operators-in-c))*
7. What is `a` after `a = (x = 1, y = 2);`? *([3.4](#34-operators-in-c))*
8. Why is `sizeof` not a function, and what type does it give? *([3.4](#34-operators-in-c))*

---

## Week 4: Structured Programming and Control Flow

*Lectures: [4.1 Structured Programming](https://www.youtube.com/watch?v=7JG8FHBsfvs) · [4.2 Introduction to Control Flow in C](https://www.youtube.com/watch?v=Le3kXqlKG0o) · [4.3 Control Flow in C - Examples](https://www.youtube.com/watch?v=FYhBZ2D7_FI) · [4.4 Loops in C](https://www.youtube.com/watch?v=aMdnav33Jns)*

### 4.1 Structured Programming

Lectures: [4.1 Structured Programming](https://www.youtube.com/watch?v=7JG8FHBsfvs)

Branches ([1.4](#14-loops-conditions--branches)) let a program jump anywhere. This section shows how to draw the flow of a program, and why modern languages allow only a few kinds of jump.

#### Flowcharts

> **Definition: control flow.** The order in which a program's operations are performed.

A **flowchart** draws the control flow.

The lecture's example is a quadratic solver (compare [1.6](#16-what-is-programming)) that returns only *one* root, chosen by an extra input `sel`: 1 for the "+" root, 2 for the "−" root.

```mermaid
flowchart TD
  S([Start]) --> R[/Read a, b, c, sel/]
  R --> C["Compute d = b² − 4ac"]
  C --> D{d < 0?}
  D -- yes --> E[/Print error message/]
  D -- no --> S1{sel = 1?}
  S1 -- yes --> P1[/Print root 1/]
  S1 -- no --> S2{sel = 2?}
  S2 -- yes --> P2[/Print root 2/]
  S2 -- no --> E
  E --> S
  P1 --> S
  P2 --> S
```

| Shape | Meaning |
|---|---|
| Oval | Start or stop |
| Parallelogram | Input or output |
| Rectangle | Computation |
| Diamond | A yes/no condition with two branches |

- `d` is tested first because a negative value has no real square root.
- The shapes are a convention that helps other readers. The thinking matters more than the shapes.
- As drawn, the chart **never stops**. That suits a program that waits for input for ever. Otherwise the last arrows should lead to a Stop oval.
- Diamonds have only two exits by convention, because a hardware branch tests one condition: jump, or carry on. A choice between many options becomes a chain of yes/no tests.

> **Note:** The slide writes "+" in both root formulas. The lecturer corrects this aloud: the second root has "−".

Flowcharts suit beginners and small problems but grow too large for bigger ones. The alternative is **pseudocode**: steps in a form between English and a programming language, without worrying about exact syntax.

#### The three structures

A flowchart is one kind of **control flow graph**. In 1966 Böhm and Jacopini proved that any computation can be built from just three structures:

| Structure | Meaning | In C |
|---|---|---|
| **Sequence** | One statement or sub-program after another | Blocks `{ }`, functions |
| **Selection** | Choose a sub-program by a condition | `if`/`else`, `switch` |
| **Iteration** | Repeat a sub-program while a condition holds | `while`, `do … while`, `for` |

Iteration could even be built from a selection and a jump back, but it is so common that it counts as a structure of its own.

("Any computation" means anything a *Turing machine*, the standard theoretical model of a computer, can do.)

**Why this mattered.** Early programs jumped about with **`goto`**, which puts any address in the program counter. The result was often impossible to follow. Edsger Dijkstra's well-known 1968 letter, *Go To Statement Considered Harmful*, argued against it.

> **Definition: structured programming.** Building a program only from sequences, selections and iterations, without free jumps.

The jumps are still there, but each belongs to a known structure. Almost all later languages follow this, which is why knowing one makes the next easier.

> **Key Insight:** Structure also lets a *compiler* reason about a program, for example by proving that a line can never run and leaving it out (**dead code**).

**In short**

- A **flowchart** draws the order of steps, and **pseudocode** writes it in words.
- Sequence, selection and iteration are enough for any computation.
- Structured programming replaced `goto`, which made programs hard to follow.

### 4.2 Introduction to Control Flow in C

Lectures: [4.2 Introduction to Control Flow in C](https://www.youtube.com/watch?v=Le3kXqlKG0o)

The three structures of [4.1](#41-structured-programming) each have their own keywords in C. This section introduces them all. Worked programs follow in [4.3](#43-control-flow-in-c---examples) and [4.4](#44-loops-in-c).

#### Selection: `if` and `else`

```c
if (condition)
  statement
else
  statement
```

- The brackets around the condition are required. Zero is false and anything else is true ([3.3](#33-variables-in-c)).
- "Statement" may be a single statement or a **block** in `{ }`.
- `else` is optional, and cannot appear without an `if`.
- The statement after `else` may be another `if`, which gives an **`else if` chain**. A final `else` handles everything left over.

**Conditions and types.** Because any number can serve as a condition, the first C compilers were simple to write. The price is that some mistakes a stricter language would reject while compiling show up only when the program runs.

#### Iteration: `while` and `for` in outline

```c
while (condition)
  statement

for (initialisation; condition; update)
  statement
```

Both repeat a statement as long as a condition is true. `for` adds two parts: one that sets the starting state and one that changes it after each pass. Any `for` can be rewritten as a `while`: put the initialisation before the loop and the update at the end of the body.

> **Exam Trap:** If the condition is true at the start and nothing in the loop ever changes it, the loop never ends. The update step is the part people forget.

#### Many options: `switch` in outline

A long `else if` chain that compares one value with a list of constants works like a lookup table. C has a tidier form for it, `switch`. The lecturer does not count it as a fourth structure, since it is only another way to write a selection. [4.4](#44-loops-in-c) has the details of all three.

#### Choosing a structure

1. A known number of passes: `for`.
2. A condition that depends on what happens: `while`.
3. The body must run at least once: `do … while`.
4. A choice between exact values of one variable: `switch`.
5. Any other choice: `if`/`else`.

The lecturer's rule throughout is **clarity before brevity**. The program may behave the same either way, but someone has to read it six months later.

**In short**

- `if`, `else` and `switch` select. `while`, `do … while` and `for` repeat.
- `if` and the loops control one statement, or a block in `{ }`.
- A loop must change something that its condition tests, or have another planned way out.
- Prefer clear code to short code.

### 4.3 Control Flow in C - Examples

Lectures: [4.3 Control Flow in C - Examples](https://www.youtube.com/watch?v=FYhBZ2D7_FI)

This section uses the `if` and `while` of [4.2](#42-introduction-to-control-flow-in-c) in complete programs, and shows two mistakes that nearly everyone makes. Reading input with `scanf` was introduced in [3.3](#33-variables-in-c).

#### The quadratic solver in C

The lecture places each demo in its own function. Here it is a complete program:

```c
#include <stdio.h>
#include <math.h>

int main(void) {
  float a, b, c;
  printf("Enter value of a: "); scanf(" %f", &a);
  printf("Enter value of b: "); scanf(" %f", &b);
  printf("Enter value of c: "); scanf(" %f", &c);

  float disc = b * b - 4 * a * c;
  if (disc < 0) {
    printf("This equation has complex solutions - not handled!\n");
  } else {
    float sd = sqrtf(disc);
    float r1 = (-b + sd) / (2 * a);
    float r2 = (-b - sd) / (2 * a);
    printf("The roots are: %f and %f\n", r1, r2);
  }
  return 0;
}
```

Output, typing `1 2 1`:

```text
Enter value of a: 1
Enter value of b: 2
Enter value of c: 1
The roots are: -1.000000 and -1.000000
```

With 1, 2, 3 it prints the "complex solutions" message instead, because $2^2 - 4 \times 1 \times 3 = -8$.

- `\n` starts a new line. The prompts leave it out, so your typing stays on the same line.
- The space at the start of `" %f"` makes `scanf` skip spaces and line ends before the number.
- *(Added)* The `&` in `&a` means "the address of `a`", so that `scanf` knows where to store the number ([6.1](#61-introduction-to-pointers)). Leaving it out is a serious mistake: the program may crash. `printf` needs no `&`, because it only needs the value.
- *(Added)* With GCC on Linux, add `-lm` when compiling, to link the maths library.

**Leaving early.** The lecturer's first version uses `return` inside the `if` instead of an `else`. It works, but he prefers one exit at the end of a function, because returns in the middle make code harder to follow.

**A chain is tested from top to bottom.** In an `else if` chain only the first true condition counts, and the rest are skipped. Do not change the tested variable inside the chain, because that makes very confusing code.

> **Correction:** The lecture says that changing `ch` inside one branch could trigger the next `else if`. It cannot: once a branch has run, the rest of the chain is skipped.

**Code that never runs.** If both the `if` part and the `else` part return, a line after them can never run. The compiler may leave it out altogether. This is the **dead code** of [4.1](#41-structured-programming).

#### Two mistakes with `if`

**Mistake 1: forgetting that `if` controls only one statement**

```c
#include <stdio.h>

int main(void) {
  int a = 3;

  if (a < 2)
    printf("First statement\n");
    printf("Second statement\n");   /* NOT part of the if */

  return 0;
}
```

Output:

```text
Second statement
```

The second line *looks* as if it belongs to the `if`, but C ignores indentation. Only the first statement is controlled.

**Fix**

```c
if (a < 2) {
  printf("First statement\n");
  printf("Second statement\n");
}
```

Now nothing is printed, because `a` is 3.

> **Best Practice:** Always use braces, even for one statement. Let your editor's formatter fix the indentation, since it will show the true structure.

> **Exam Trap:** In Python, indentation defines the block. In C, only `{ }` does.

**Mistake 2: not initialising variables**

The lecture's next program, the "fruit counter", asks for letters: `a` adds an apple, `b` a banana, `m` a mango, and `q` quits. In the first version the counters were declared as

```c
int apples, bananas, mangoes;
```

After one `a` and one `b`, the program reported 1 apple, 2 bananas and about 32,000 mangoes. A local variable that is not given a value holds whatever was in that memory before. C does **not** set it to 0.

**Fix**

```c
int apples = 0, bananas = 0, mangoes = 0;
```

> **Correction:** The lecture calls the commas in this line the comma *operator*. They are only separators in a declaration. The comma operator ([3.4](#34-operators-in-c)) joins two expressions, as in the two-variable `for` loop ([4.4](#44-loops-in-c)).

That version used `while (1)`, an **infinite loop**: 1 is always true. This is acceptable when there is a planned way out, here a `return` when `q` is typed.

**In short**

- Without braces, `if` controls one statement only. Indentation means nothing to C.
- A local variable without a starting value holds whatever was in memory before.
- `scanf` needs the address of a variable, so write `&`.
- In an `else if` chain, only the first true branch runs.

### 4.4 Loops in C

Lectures: [4.4 Loops in C](https://www.youtube.com/watch?v=aMdnav33Jns)

The outline of the loops is in [4.2](#42-introduction-to-control-flow-in-c), and the fruit counter comes from [4.3](#43-control-flow-in-c---examples). This section compares all the loops by writing the same programs with each, and then does the same for `switch`.

#### `while` and `do … while`

```c
while (condition)
  statement
```

The condition is tested **before** each pass, so the body may run zero times.

**The fruit counter with `while`**

```c
#include <stdio.h>

int main(void) {
  int apples = 0, bananas = 0, mangoes = 0;
  char ch;

  printf("Enter a fruit code: ");
  scanf(" %c", &ch);
  while (ch != 'q') {
    if (ch == 'a') {
      apples++;
    } else if (ch == 'b') {
      bananas++;
    } else if (ch == 'm') {
      mangoes++;
    } else {
      printf("Don't know how to handle that fruit\n");
    }
    printf("Enter a fruit code: ");
    scanf(" %c", &ch);
  }
  printf("Done: You have %d apples, %d bananas and %d mangoes\n", apples,
         bananas, mangoes);
  return 0;
}
```

Output, typing `a b c m q`:

```text
Enter a fruit code: a
Enter a fruit code: b
Enter a fruit code: c
Don't know how to handle that fruit
Enter a fruit code: m
Enter a fruit code: q
Done: You have 1 apples, 1 bananas and 1 mangoes
```

A single letter in C is written in **single quotes**: `'a'`.

The prompt appears twice because `ch` needs a value *before* the first test. The lecture tries two ways round this:

1. **Start with a dummy value**, such as `ch = 'x'`, and read at the top of the body. This removes the repeated prompt.
2. **Use `do … while`**, which tests at the end:

```c
do {
  printf("Enter a fruit code: ");
  scanf(" %c", &ch);
  /* ... the same if / else if chain ... */
} while (ch != 'q');
```

With both of these, typing `q` first runs through the chain and prints "Don't know how to handle that fruit" before the loop ends. Testing for `q` inside the body as well would remove the message, but then the same test is written twice, so nothing is gained.

> **Note:** The lecture points out this extra message only for `do … while`, and says that the dummy-value version performs as wanted. As written there, that version prints it too.

(The output "1 apples" is not good English. The conditional operator of [3.4](#34-operators-in-c) can fix it: `apples == 1 ? "apple" : "apples"`.)

> **Critical Distinction:** `while` may run **zero** times. `do … while` always runs **at least once**. Note the semicolon after its condition. In practice `do … while` is the less common of the two.

**Where `while` is the natural choice:** you do not know in advance how many passes are needed. Printing the powers of 2 below a limit:

```c
#include <stdio.h>

int main(void) {
  int N;
  printf("Enter upper limit for powers of 2: ");
  scanf(" %d", &N);

  int i = 1;
  while (i < N) {
    printf("%d is a power of 2 less than %d\n", i, N);
    i *= 2;
  }
  return 0;
}
```

Output, typing `100`:

```text
Enter upper limit for powers of 2: 100
1 is a power of 2 less than 100
2 is a power of 2 less than 100
4 is a power of 2 less than 100
8 is a power of 2 less than 100
16 is a power of 2 less than 100
32 is a power of 2 less than 100
64 is a power of 2 less than 100
```

The values, pass by pass. The body runs once for each "yes".

| Test | i | i < 100? | What happens |
|---|---|---|---|
| 1st | 1 | yes | prints 1, `i` becomes 2 |
| 2nd | 2 | yes | prints 2, `i` becomes 4 |
| … | … | … | … |
| 7th | 64 | yes | prints 64, `i` becomes 128 |
| 8th | 128 | **no** | the loop ends |

Listing the primes below N is a stronger example, since no simple formula tells you how many there are.

<!-- visual: while and do ... while side by side, with the test before or after the body -->

#### `for`

```c
for (initialisation; condition; update)
  statement
```

1. **Initialisation** runs once, before anything else.
2. **Condition** is tested before every pass. If it is false, the loop ends.
3. The **body** runs.
4. **Update** runs after the body. Then go back to step 2.

```mermaid
flowchart TD
  I["Initialisation: i = 0"] --> C{"Condition: i < N ?"}
  C -- yes --> B["Body: sum += i"]
  B --> U["Update: i++"]
  U --> C
  C -- no --> E([Carry on after the loop])
```

The variable that counts, usually `i`, is called the **index variable**. Because the test comes first, a `for` body can also run zero times, for example when N is 0.

```c
#include <stdio.h>

int main(void) {
  int N;
  printf("Enter the number of values to add: ");
  scanf(" %d", &N);

  int i;
  int sum = 0;
  for (i = 0; i < N; i++) {
    sum += i;
  }
  printf("Sum of first %d numbers is %d\n", N, sum);
  return 0;
}
```

Output, typing `10`:

```text
Enter the number of values to add: 10
Sum of first 10 numbers is 45
```

It adds 0 to 9. For 1 to 10 (total 55), write `for (i = 1; i <= N; i++)`. Both run 10 times. C programmers prefer `i = 0; i < N`, because arrays are numbered from 0 ([7.1](#71-introduction-to-arrays---part-i)).

**Trace for N = 3** *(our own example)*

| Pass | i | sum after | i after the update | Next test |
|---|---|---|---|---|
| 1 | 0 | 0 | 1 | 1 < 3, yes |
| 2 | 1 | 1 | 2 | 2 < 3, yes |
| 3 | 2 | **3** | 3 | 3 < 3, **no** |

> **Exam Trap:** `<=` is one symbol. `i < = N`, with a space, is a syntax error.

**`for` and `while` can do the same work.** The loop above equals:

```c
i = 0;
while (i < N) {
  sum += i;
  i++;
}
```

| | `for` | `while` |
|---|---|---|
| Best when | The number of passes is known or predictable | The stopping condition is more complex |
| Set-up and update | Together on one line | Spread through the code |

You could even write `for (; ch != 'q'; )`, with two of the three parts left out. It is legal, but the lecturer advises against it because it confuses the reader.

> **Correction:** The lecture calls the missing parts "empty statements". The parts of a `for` header are *expressions*, and each may be left out. An empty statement is a lone `;`.

**Two variables in one `for`**, using the comma operator:

```c
#include <stdio.h>

int main(void) {
  int N = 1000;
  int i, j;
  for (i = 0, j = 1; j < N; i++, j *= 2)
    printf("2 to the power %d is %d\n", i, j);
  return 0;
}
```

Output:

```text
2 to the power 0 is 1
2 to the power 1 is 2
2 to the power 2 is 4
2 to the power 3 is 8
2 to the power 4 is 16
2 to the power 5 is 32
2 to the power 6 is 64
2 to the power 7 is 128
2 to the power 8 is 256
2 to the power 9 is 512
```

It is compact, but no faster, and harder to read.

> **Exam Trap: overflow.** With N = 12345 the sum program correctly prints 76,193,340. With N at about 12 million it prints a **negative** number. The total no longer fits in a 32-bit `int`, so the top bit is set and the value reads as negative ([2.2](#22-negative-number-and-hexadecimal-representation)). C gives no warning, so a program that may meet such large values must check the range itself. *(Added)* For this program the trouble starts at N = 65,537.

<!-- visual: the order of initialisation, condition, body and update in a for loop, for N = 3 -->

#### `switch`

When one value is compared with several constants, `switch` is tidier than an `else if` chain:

```c
switch (ch) {
case 'a':
  apples++;
  break;
case 'b':
  bananas++;
  break;
case 'm':
  mangoes++;
  break;
default:
  printf("Don't know how to handle that fruit\n");
}
```

- `case 'a':` means "if `ch == 'a'`, start here".
- `default:` handles all other values.
- **`break`** leaves the `switch`.

> **Exam Trap: fall-through.** Without `break`, execution runs straight on into the next cases **without testing them**. If all the breaks are removed, typing `a a b m q` gives:

| Typed | What runs | apples | bananas | mangoes |
|---|---|---|---|---|
| `a` | everything from case `'a'` down | 1 | 1 | 1 |
| `a` | the same | 2 | 2 | 2 |
| `b` | from case `'b'` down | 2 | 3 | 3 |
| `m` | from case `'m'` down | 2 | 3 | 4 |

The program reports 2 apples, 3 bananas and 4 mangoes, and prints "Don't know how to handle that fruit" each time, because `default` runs too.

Fall-through can be used on purpose, to let several cases share code, but it is rarely worth the confusion.

| | `if … else if` | `switch` |
|---|---|---|
| Conditions | Anything, including ranges and different variables | One whole-number or character value against constants |
| Use | General | Many exact values of one variable |

*(Added)* Inside a `switch`, `break` leaves only the `switch`, not a loop around it.

<!-- visual: a switch with and without break; choose a letter and see which lines run -->

**In short**

- `while` may run zero times. `do … while` runs at least once.
- `for` keeps the starting value, the test and the update on one line.
- `switch` compares one value with constants. Without `break`, it runs on into the next case.
- Large sums can overflow an `int` without any warning.

### Week 4 check

1. Name the three structures of structured programming, with a C keyword for each. *([4.1](#41-structured-programming))*
2. What was wrong with `goto`? *([4.1](#41-structured-programming))*
3. What does this print if `x` is 5? `if (x > 10) printf("A"); printf("B");` *([4.3](#43-control-flow-in-c---examples))*
4. Why did the fruit counter report 32,000 mangoes? *([4.3](#43-control-flow-in-c---examples))*
5. When does `do … while` behave differently from `while`? *([4.4](#44-loops-in-c))*
6. In what order do the parts of a `for` loop run? How many times does each run for N = 5? *([4.4](#44-loops-in-c))*
7. Rewrite the powers-of-2 `while` loop as a `for` loop. *([4.4](#44-loops-in-c))*
8. A `switch` has no `break` in `case 1`. What happens when the value is 1? *([4.4](#44-loops-in-c))*

---

## Week 5: Functions, Recursion and Scope

*Lectures: [5.1 Why Functions?](https://www.youtube.com/watch?v=oDQ_DJku0iU) · [5.2 Functions in C](https://www.youtube.com/watch?v=tkNOz7RY81w) · [5.3 What is a Runtime](https://www.youtube.com/watch?v=_F60bmId1RA) · [5.4 Recursion](https://www.youtube.com/watch?v=zijXoNIQbpY) · [5.5 Scopes in C](https://www.youtube.com/watch?v=D9JiFNNNSMg)*

### 5.1 Why Functions?

Lectures: [5.1 Why Functions?](https://www.youtube.com/watch?v=oDQ_DJku0iU)

Structured programming ([4.1](#41-structured-programming)) limits how a program may jump. The next step is to divide the program into named parts that can be used again. In C those parts are **functions**.

#### Structure is for people

The compiled program of [2.6](#26-program-compilation) is one unbroken run of instructions. The processor needs nothing more. A person looking at it could not say which part does what, or take one part out for use elsewhere. The C version means exactly the same, but its structure can be seen.

| Idea | Meaning |
|---|---|
| **Modularity** | Build the program from self-contained parts, each with one kind of work |
| **Reusability** | Use the same part in several places |
| **Generalisation** | Give the part **arguments**, so one part covers many cases |

The lecturer sums these up as **DRY: Don't Repeat Yourself**. If two parts of a program look much the same, move the common code to one place and call it from both. This is one kind of *refactoring*. DRY can also be overdone, so treat it as advice, not as a law.

A **module** collects data and functions around one idea. C has no built-in modules, unlike Python. It uses header files ([5.2](#52-functions-in-c)) for a similar purpose.

#### From repeated code to a function

**Step 1: repeated code.** The sum of the first $n$ numbers is $n(n+1)/2$. Someone wants it for five values:

```c
int main() {
  printf("Sum of the first 5 numbers is %d\n", 5 * (5+1)/2);
  printf("Sum of the first 8 numbers is %d\n", 8 * (8+1)/2);
  printf("Sum of the first 15 numbers is %d\n", 15 * (15+1)/2);
  printf("Sum of the first 135 numbers is %d\n", 135 * (135+1)/2);
  printf("Sum of the first 455 numbers is %d\n", 455 * (45+1)/2);
}
```

The last line has a mistake: `45` where `455` was meant. Copying and editing invites such slips, and nothing warns you about them. *(Added)* It prints 10,465. The right answer is 103,740.

**Step 2: a block.** Statements inside `{ }` form a **block**. Variables declared inside it do not disturb those outside ([5.5](#55-scopes-in-c)). On its own, a block gains little.

**Step 3: a named block.** Give the block a name and it can be called:

```c
void print_sum_of_5()
{
  printf("Sum of the first 5 numbers is %d\n", 5 * (5+1)/2);
}
```

This makes the program longer, but `main` now reads like a list of what the program does.

**Step 4: a general function.** One **parameter** replaces all the copies:

```c
#include <stdio.h>

void print_sum(int N)
{
  printf("Sum of the first %d numbers is %d\n", N, N * (N+1)/2);
}

int main()
{
  print_sum(5);
  print_sum(8);
  print_sum(15);
  print_sum(135);
  print_sum(455);
  return 0;
}
```

Output:

```text
Sum of the first 5 numbers is 15
Sum of the first 8 numbers is 36
Sum of the first 15 numbers is 120
Sum of the first 135 numbers is 9180
Sum of the first 455 numbers is 103740
```

The formula is written once, so it can be wrong in only one place, and fixed in one place.

- **`void`** before the name means that the function returns no value.
- Empty brackets `()` mean that it takes no parameters. ([5.2](#52-functions-in-c) explains why `(void)` is safer.)
- `main` is a function too. It returns an `int`.
- Some languages, such as Pascal, call a function without a return value a *procedure*. C calls both kinds functions.
- Names follow the rules for variables ([3.3](#33-variables-in-c)), so `print sum` and `print-sum` are not allowed. Name a function after what it does.

#### Side effects and pure functions

`print_sum` does more than compute: it changes what is on the screen.

> **Definition: side effect.** Anything a function does besides computing and returning its value, such as changing the screen.

Reading input is a side effect as well. (The usual places are called **standard output**, the screen, and **standard input**, the keyboard.)

> **Definition: pure function.** A function that only takes its arguments, computes, and returns a value. It has no side effects.

For example:

```c
int sum_to(int n)
{
  return n * (n+1) / 2;
}
```

Pure functions are easier to reason about, because nothing outside them can change as a result of the call.

**In short**

- Functions divide a program into named parts that can be used again.
- **DRY** means "Don't Repeat Yourself": one copy has only one place to go wrong.
- A parameter turns many similar pieces of code into one function.
- A **pure function** has no side effects, so it is easier to reason about.

### 5.2 Functions in C

Lectures: [5.2 Functions in C](https://www.youtube.com/watch?v=tkNOz7RY81w)

A function is a named block that can take arguments ([5.1](#51-why-functions)). This section gives C's exact rules for writing one, and shows what does and does not pass between a function and its caller.

#### Declaration and definition

| | **Declaration** (prototype) | **Definition** |
|---|---|---|
| Says | Name, input types and output type | How the work is done |
| Looks like | `int square(int x);` | `int square(int x) { return x*x; }` |
| Ends with | A semicolon | A block |
| Needed by | The **compiler**, to check a call | The **linker**, to build the executable |

**This explains `#include <stdio.h>`.** The header holds only *declarations* of `printf`, `scanf` and others. Their code was compiled long ago and is kept in the C standard library. The linker joins it to your program. `math.h` does the same for functions such as sine, cosine, powers and logarithms.

```c
#include <stdio.h>

/* Declaration of a function used in other demos */
int square(int x);

/* Definition of the function declared above */
int square(int x)
{
  return x*x;
}

/* Function without parameters: void argument, void return */
void demo_fun_1(void)
{
  int x = 0;
  printf("Enter a number: ");
  scanf(" %d", &x);
  printf("The square of %d is %d\n", x, square(x));
}

int main(void) {
  demo_fun_1();
  return 0;
}
```

Output, typing `25`:

```text
Enter a number: 25
The square of 25 is 625
```

- If a function is defined **before** it is used, the definition also serves as the declaration. The lecturer's advice is to define first and use later.
- A separate declaration is needed when the call comes before the definition, or when the definition is in another file. In the second case the declaration goes in a header.
- A very large input gives a **negative** square, because the result does not fit in 32 bits ([2.2](#22-negative-number-and-hexadecimal-representation)). Python would switch to a bigger number by itself. C does not, and gives no warning.

> **Note:** The lecture says that in most compilers `f()` and `f(void)` mean the same. In a declaration they differed up to and including C17: `f()` said nothing about the parameters, so wrong calls were not caught. C23 makes them the same. Writing `void` is always safe.

#### Four properties of a function

| Property | Rule |
|---|---|
| **Name** | The same rules as for variables |
| **Storage** | Its variables are its own, separate from those of other functions |
| **Visibility** | It must be declared before the point where it is called |
| **Return value** | One value of the stated type. More than one needs a trick |

GCC allows a function to be defined *inside* another function. This is not standard C and other compilers (such as Clang) reject it, so avoid it.

#### Arguments are matched by position

An object starts with velocity $u$ and accelerates at $a$. After time $t$ it has covered

$$s = ut + \tfrac{1}{2}at^2$$

| Symbol | Meaning |
|---|---|
| $s$ | The distance covered |
| $u$ | The velocity at the start |
| $a$ | The acceleration, which stays the same |
| $t$ | The time that has passed |

```c
#include <stdio.h>

float dist(float u, float a, float t)
{
  return u * t + 1.0/2.0 * a * t * t;
}

int main(void) {
  float u = 2.0;
  float a = 3.6;
  float t;
  for (t=0.0; t<2.0; t += 0.5) {
    printf("Distance traveled till %f is %f\n", t, dist(u, a, t));
  }
  return 0;
}
```

Output:

```text
Distance traveled till 0.000000 is 0.000000
Distance traveled till 0.500000 is 1.450000
Distance traveled till 1.000000 is 3.800000
Distance traveled till 1.500000 is 7.050000
```

Checking the third line: $2 \times 1 + \frac{1}{2} \times 3.6 \times 1^2 = 3.8$.

*(Added)* The lecture writes `1.0/2.0` for a reason. `1/2` would be integer division and give 0 ([3.4](#34-operators-in-c)).

Now write the call as `dist(a, u, t)`, or even `dist(t, u, a)`. The program still compiles and runs, and prints **wrong** answers. C matches arguments to parameters **by position**. It does not look at the names in the calling code, and it knows nothing about units. Three `float`s were expected and three were given.

Follow `dist(t, u, a)`: inside the function, `u` receives the time, `a` receives 2.0 and `t` receives 3.6. In the first pass the function therefore works with u = 0, and in the next with u = 0.5. Some other languages let you give each quantity a type or unit of its own, so that such a mix-up is caught. C's basic types do not.

> **Exam Trap:** The names in the call do not have to match the names in the definition, and matching names do not protect you. Only order and type count.

**Why 22.199999?** The lecturer's run goes on to t = 9.5. At t = 3 it shows 22.199999, where 22.2 is exact. Most decimal fractions cannot be stored exactly in binary, so small rounding errors show up ([2.3](#23-floating-point-representation)). `double` makes them much smaller.

> **Correction:** The lecture places the error in the conversion for printing. The conversion is accurate. It is the *stored* value that is slightly off, and printing reveals it.

#### Arguments are copies

```c
#include <stdio.h>

/* Broken increment function */
void increment(int x)
{
  x = x+1;
  printf("Inside: x = %d\n", x);
}

int main(void) {
  int x = 3;
  printf("Initial value = %d\n", x);
  increment(x);
  printf("Final value = %d\n", x);
  return 0;
}
```

Output:

```text
Initial value = 3
Inside: x = 4
Final value = 3
```

`increment` receives only the *number* 3, stored in a new variable that is also called `x`. It changes that copy, and the copy is lost when the function ends.

> **Definition: pass by value.** A function receives **copies** of its arguments. Changing a copy does not change the caller's variable.

![The value 3 is copied from x in main to x in increment. The copy becomes 4 and is lost at the return. The x in main is still 3.](figures/w5-pass-by-value.svg)

<!-- visual: two boxes named x, one in main and one in increment; the 3 is copied across, and only the copy becomes 4 -->

> **Key Insight:** In C, a function cannot change its caller's variables just because they were passed to it. Pointers ([6.1](#61-introduction-to-pointers)) are the way to do that. C++ has *references* (`int &x`) for the same purpose, but C does not.

#### Returning more than one value

Python can return `x, y` together. C returns one value. A better answer is a `struct` ([8.1](#81-introduction-to-struct-in-c)). Here the lecture shows a workaround: an extra argument says which value is wanted.

```c
#include <stdio.h>
#include <math.h>

float quadroot(float a, float b, float c, int root)
{
  if ((root != 1) && (root != 2)) {
    printf("Which root do you want??\n");
    return -1;   // NOT A GOOD VALUE TO RETURN!!!
  }

  float d = b*b - 4*a*c;
  if (d < 0) {
    printf("Roots are complex!\n");
    return -1;   // NOT A GOOD VALUE TO RETURN!!!
  }
  if (root == 1) {
    return (-b + sqrt(d)) / (2*a);
  } else if (root == 2) {
    return (-b - sqrt(d)) / (2*a);
  } else {
    printf("How can it ever reach here?\n");
    return -1;
  }
}

int main(void) {
  float a = 1.0;
  float b = 3.0;
  float c = 2.0;
  printf("The 1st root is %f\n", quadroot(a, b, c, 1));
  printf("The 2nd root is %f\n", quadroot(a, b, c, 2));
  printf("The ??? root is %f\n", quadroot(a, b, c, 3));
  return 0;
}
```

Output:

```text
The 1st root is -1.000000
The 2nd root is -2.000000
Which root do you want??
The ??? root is -1.000000
```

- **The flaw is deliberate.** −1 is used to signal an error, but here −1 is also a genuine root. The caller cannot tell the two apart. An error value must be one that can never be a real answer.
- C has no exceptions to raise, as Python has, so errors must be reported in other ways.
- The last `else` can never run, because `root` was already checked. It is **dead code**, and a compiler may remove it.

**In short**

- A **declaration** tells the compiler how to check a call. The **definition** holds the code.
- Arguments are matched by position, not by name.
- A function gets copies, so it cannot change its caller's variables unless it is given their addresses.
- C returns one value. Never use a possible real answer to signal an error.

### 5.3 What is a Runtime

Lectures: [5.3 What is a Runtime](https://www.youtube.com/watch?v=_F60bmId1RA)

The rules for functions are in [5.2](#52-functions-in-c). This section explains what happens in memory when one is called. It relies on registers and branches ([1.3](#13-split-memory-architecture), [1.4](#14-loops-conditions--branches)).

#### What a call has to do

While a program runs, memory holds its code, its data and also other programs. A function should see only what belongs to it. Otherwise one function could damage another's values, or private information could leak.

To **call** (or *invoke*) a function, five things are needed:

1. **Find the code.** The linker joins the object files into one executable. A lookup table in it says at which address each function starts. The operating system updates these addresses when it loads the program.
2. **Pass the arguments**, in registers or in memory.
3. **Jump** to the function's first instruction. This is a branch.
4. **Give it storage** for its own variables.
5. **Pass back the return value**, in a register or in memory, and jump back.

The function that calls is the **caller**. The function being called is the **callee**.

**Who decides which register holds what?** Both sides must agree. Compilers follow a shared convention called a **binary interface**, so code from different compilers can work together. (Its usual name is *application binary interface*, ABI.)

#### The stack

The **runtime** is the supporting code that sets up memory and handles function calls. One of its jobs is to give every function call its own memory.

> **Definition: stack frame.** The memory for one function call. It holds the arguments and local variables, and it is gone when the function returns.

On many systems the space is handed out in chunks of a fixed size, so a frame may be larger than its variables need.

The lecture shows this with [Python Tutor](https://pythontutor.com/c.html), a website that runs C programs one line at a time and draws the memory:

```c
#include <stdio.h>

int square(int x)
{
  int y = x * x;
  return y;
}

int main() {

  int x = 10;
  int y = square(x);
  printf("Square of %d is %d\n", x, y);
  return 0;
}
```

Output:

```text
Square of 10 is 100
```

| Moment | Frame of `main` | Frame of `square` |
|---|---|---|
| `main` starts | x = ?, y = ? | – |
| After `int x = 10` | x = 10, y = ? | – |
| `square(x)` is called | x = 10, y = ? | x = 10, y = ? |
| After `y = x * x` | x = 10, y = ? | x = 10, y = 100 |
| `square` has returned | x = 10, y = 100 | gone |

![Three moments. First only the frame of main exists. During the call, the frame of square is added below it. After the return it is free again, and y in main is 100.](figures/w5-call-stack.svg)

A `?` means the variable has space but no value yet. (`square` could return `x * x` directly. The extra `y` is there so that something can be seen.)

<!-- visual: step through this program line by line, showing the frame of square appear on top of main and disappear again -->

> **Key Insight:** `x` in `main` and `x` in `square` have the same name but are two variables at two addresses. A frame is created when the function is **called**, not when the program starts, and it disappears when the function returns.

This is also why [5.2](#52-functions-in-c)'s `increment` could not change its caller's variable.

**Saving registers.** A new function has its own frame, so values in memory are safe. Registers are shared, however, and the callee may overwrite them. The convention says who must save which ones:

1. Save the registers you still need.
2. Jump to the function and let it run.
3. When it returns, restore the saved registers and carry on.

Python Tutor also shows an area called the **heap**. [6.4](#64-pointers--variables) and [9.1](#91-heap-and-stack-frames) explain it.

**In short**

- Every call gets its own **stack frame** for its arguments and variables.
- The frame appears at the call and disappears at the return.
- Two functions can both have an `x`, and these are different variables.
- Shared conventions say where arguments and results go and who saves the registers.

### 5.4 Recursion

Lectures: [5.4 Recursion](https://www.youtube.com/watch?v=zijXoNIQbpY)

Each call creates a fresh stack frame ([5.3](#53-what-is-a-runtime)). Because of that, a function can even call *itself*.

#### The idea

> **Definition: recursion.** A function calls itself with different arguments.

Recursion needs two parts:

| Part | Meaning | For the factorial |
|---|---|---|
| **Base case** | An input whose answer is known without another call | $n \le 1$: the answer is 1 |
| **Recurrence** | The answer in terms of the same function on a simpler input | $n! = n \times (n-1)!$ |

It resembles proof by **induction** in mathematics: show that something holds for n = 1, then that if it holds for n it holds for n + 1. The formula $n(n+1)/2$ for the sum of the first $n$ numbers can be proved in this way.

The Fibonacci series is another example. Each number is the sum of the two before it, so the first two must be given.

#### The factorial, step by step

```c
#include <stdio.h>

int factorial(int n)
{
  int x;
  if (n <= 1) {
    x = 1;
  } else {
    x = n * factorial(n-1);
  }
  return x;
}

int main() {

  int n = 6;
  int y = factorial(n);
  printf("Factorial of %d is %d\n", n, y);
  return 0;
}
```

Output:

```text
Factorial of 6 is 720
```

`x` is there only so that a visualiser has something to show. You could write `return n * factorial(n-1);` directly.

**Going down.** Every call waits for the next one, so the frames pile up:

| Frame | n | x |
|---|---|---|
| 1st call | 6 | ? |
| 2nd call | 5 | ? |
| 3rd call | 4 | ? |
| 4th call | 3 | ? |
| 5th call | 2 | ? |
| 6th call | 1 | **1** (base case) |

**Coming back.** The frames disappear in the reverse order, and each passes its result up:

| Returning from n = | Computation | Value returned |
|---|---|---|
| 1 | base case | 1 |
| 2 | 2 × 1 | 2 |
| 3 | 3 × 2 | 6 |
| 4 | 4 × 6 | 24 |
| 5 | 5 × 24 | 120 |
| 6 | 6 × 120 | **720** |

![factorial(4) calls factorial(3), which calls factorial(2), which calls factorial(1). That returns 1, and the results 2, 6 and 24 come back up.](figures/w5-recursion.svg)

*The same with the smaller input 4, so that it fits in one picture.*

<!-- visual: stack of factorial frames growing from n = 6 to n = 1, then unwinding with the value passed up at each step -->

The function gives 1 for negative numbers, although their factorial is not defined. A careful version would report an error. *(Added)* With a 32-bit `int` the largest correct result is 12!, because 13! does not fit.

**Why it works in C**

1. A function may be called once its declaration has been seen, and inside its own body it has been.
2. Every call has its own frame, so the calls do not disturb each other.

Recursion suits many mathematical definitions, and some data structures, such as **trees** and **graphs**. Not every language has allowed it. In assembly language you would have to manage the frames by hand.

#### When there is no base case

```c
void demo_fun_5(int n)
{
  if (n % 1000 == 0)
    printf("Enter %d\n", n);
  demo_fun_5(n+1);
  printf("Exit %d\n", n);
}
```

Printing is slow, so only every 1000th call is shown. The program runs for a moment, prints numbers up to about 520,000 and dies with

```text
Segmentation fault (core dumped)
```

No "Exit" line ever appears, because no call ever finishes. In Replit's own console the lecturer saw only an exit status of −1, which means that the program ended abnormally. The message above appears in the shell.

| | `while (1)` | Endless recursion |
|---|---|---|
| Memory | No more is used | A new frame for every call |
| Ends? | Never by itself | Yes: the stack runs out and the program is killed |

- The limit depends on the compiler and the operating system. *(Added)* Running out of stack space is called a **stack overflow**.
- A **segmentation fault** means that the program touched memory it was not allowed to use. The name comes from the *segments* into which a program's memory is divided. You will meet it often with pointers.
- A **core dump** is a copy of the program's memory saved for debugging. The name comes from the magnetic *core memory* of early computers. Most systems now have it turned off.

> **Exam Trap:** A base case is not enough. Each call must also move *towards* it. Here `n+1` would move away from a test such as `n <= 1`.

**In short**

- A recursive function calls itself on a simpler input.
- It needs a **base case**, and every call must move towards it.
- Each call has its own frame, so the calls do not disturb each other.
- Without a base case the stack runs out and the program crashes.

### 5.5 Scopes in C

Lectures: [5.5 Scopes in C](https://www.youtube.com/watch?v=D9JiFNNNSMg)

Functions have private variables ([5.2](#52-functions-in-c), [5.3](#53-what-is-a-runtime)). This section gives the general rule for where a name can be used.

#### The questions

If several people write one program, can they all use a variable called `i`? They can, because of **scope**.

| Term | Question it answers |
|---|---|
| **Scope** | In which part of the *code* can this name be seen? |
| **Lifetime** | During which part of the *run* does the variable exist? For an ordinary local variable, it begins when the running program reaches its block or declaration |

C uses mostly **block scope**: a variable can be used from its declaration to the closing `}` of the block it is in. Unlike Python, C requires every variable to be declared before use. Scope decides only whether a name can be *seen*. It does not offer "may read but not change".

#### Blocks inside blocks

```c
#include <stdio.h>

void demo_scope_1()
{
  int a = 10;
  int b = 15;
  {
    printf("Before: b = %d\n", b);
    int b = 20;
    printf("a = %d\n", a);
    printf("b = %d\n", b);
  }
  printf("a = %d\n", a);
  printf("b = %d\n", b);
}

int main(void) {
  demo_scope_1();
  return 0;
}
```

Output:

```text
Before: b = 15
a = 10
b = 20
a = 10
b = 15
```

- A block does not need an `if` or a loop in front of it. An empty block `{ }` and a lone `;` are valid too.
- The inner block can see the outer `a`, and the outer `b` until its own `b` is declared.
- The inner `b` is a **new variable** that hides the outer one. When the block ends, the outer `b` is visible again, unchanged.
- Without the inner braces, `int b = 20;` would be an error: *redefinition of 'b'*.
- A variable declared in the inner block, such as `int c = 30;`, cannot be used after it. The compiler says *use of undeclared identifier 'c'*.

> **Definition: shadowing.** A variable in an inner block hides an outer variable with the same name until the block ends.

Shadowing is legal but confusing, so avoid it unless you have a clear reason.

<!-- visual: the program above with coloured bars beside the lines showing where a, the outer b and the inner b are visible -->

#### File scope

A variable declared outside all functions has **file scope**. Every function *below* it in the file can read and change it. (The common name is *global variable*.)

```c
#include <stdio.h>

int fsvar;

void demo_scope_3_1()
{
  printf("D1: Value of 'fsvar' = %d\n", fsvar);
  fsvar = 100;
}

void demo_scope_3_2()
{
  printf("D2: Value of 'fsvar' = %d\n", fsvar);
  fsvar = 200;
}

int main(void) {
  demo_scope_3_1();
  demo_scope_3_2();
  demo_scope_3_1();
  demo_scope_3_2();
  return 0;
}
```

Output:

```text
D1: Value of 'fsvar' = 0
D2: Value of 'fsvar' = 100
D1: Value of 'fsvar' = 200
D2: Value of 'fsvar' = 100
```

A function placed *above* the line `int fsvar;` cannot use it. "Declare before use" applies here too.

> **Correction:** The lecture says the starting value 0 happens in practice but should not be relied on. For file-scope variables the C standard *guarantees* it. For variables inside a function there is no such promise, as the 32,000 mangoes of [4.3](#43-control-flow-in-c---examples) showed.

| | Inside a function or block | At file scope |
|---|---|---|
| Seen | From its declaration to the end of the block | From its declaration to the end of the file |
| Lives | While the block runs | While the program runs |
| Value if none is given | Unknown | 0 |

#### `for` loops

```c
#include <stdio.h>

int main(void) {
  int i = 25;
  for (int i=0; i<4; i++)
    printf("First i: %d\n", i);
  printf("Back to original 'i' here: %d\n", i);
  return 0;
}
```

Output:

```text
First i: 0
First i: 1
First i: 2
First i: 3
Back to original 'i' here: 25
```

`int i=0` in the `for` creates a new `i` that exists only for the loop. Without the word `int`, the loop would use the outer `i`, and the last line would print **4**: the first value for which `i<4` is false.

> **Best Practice:** Declare the counter in the loop, as the lecturer recommends. It cannot then interfere with anything else.

The price is that the outer `i` cannot be seen inside the loop.

> **Exam Trap:** `for (int i=i, j=0; j<5; i++, j++)` does *not* start from the outer `i`. The program compiles, and prints an unknown number.

> **Note:** The lecture says it is not clear why. The rule in C is that a name's scope begins as soon as it has been declared, *before* its starting value is worked out. So the `i` on the right is already the new, empty `i`. Never write this.

**In short**

- **Scope** is where a name can be used. **Lifetime** is when the variable exists.
- An inner variable with the same name hides the outer one until its block ends.
- A file-scope variable can be used by every function below it, and starts at 0 if you give no value.
- Declare a loop counter inside the `for`.

### Week 5 check

1. What do the letters DRY stand for, and what kind of mistake does it help to prevent? What is a side effect, and is `print_sum` a pure function? *([5.1](#51-why-functions))*
2. Which does the compiler need in order to check a call: the declaration or the definition? What needs the other one? *([5.2](#52-functions-in-c))*
3. `dist(a, u, t)` is called in place of `dist(u, a, t)`. What does C do? *([5.2](#52-functions-in-c))*
4. Why does `increment(x)` leave the caller's `x` unchanged? *([5.2](#52-functions-in-c), [5.3](#53-what-is-a-runtime))*
5. When is a stack frame created, and when does it disappear? *([5.3](#53-what-is-a-runtime))*
6. Trace `factorial(5)`, listing the frames going down and the values coming back. *([5.4](#54-recursion))*
7. Why does endless recursion crash when `while (1)` does not? *([5.4](#54-recursion))*
8. What does the last `printf` print if `int` is removed from `for (int i=0; i<4; i++)` in the example, and why? *([5.5](#55-scopes-in-c))*

---

## Week 6: Pointers and Memory

*Lectures: [6.1 Introduction to Pointers](https://www.youtube.com/watch?v=XZXJfnwQi30) · [6.2 Endianness](https://www.youtube.com/watch?v=ZWI4ha4JqTw) · [6.3 Alignment](https://www.youtube.com/watch?v=95tBsqFTZys) · [6.4 Pointers & Variables](https://www.youtube.com/watch?v=wqAkkwLRy80) · [6.5 Compiler Optimizations](https://www.youtube.com/watch?v=SLyTtM7rEDA)*

### 6.1 Introduction to Pointers

Lectures: [6.1 Introduction to Pointers](https://www.youtube.com/watch?v=XZXJfnwQi30)

Every value in memory has an address ([1.1](#11-how-a-computer-works)), and a variable is a name for one ([3.3](#33-variables-in-c)). The lecturer's advice is to think of pointers simply as another way to look into memory, and to avoid clever tricks with them.

> **Definition: pointer.** A variable that holds an address.

#### Why pointers matter

C is widely used for **embedded systems**, where a program must control the hardware directly. Pointers give it access to exact places in memory. To use them well you need to know about word sizes (this section), byte order ([6.2](#62-endianness)) and alignment ([6.3](#63-alignment)).

#### RAM and its place among the memories

**RAM** (random access memory) is the working memory of a computer. It is **volatile**: its contents are lost when the power goes off.

| | Registers | RAM | SSD or hard disk |
|---|---|---|---|
| Typical size | A few tens of values | A few gigabytes | Hundreds of gigabytes or more |
| Speed | Fastest | In between | Slowest |
| Kept without power? | No | No | Yes (non-volatile) |

Programs are loaded from the disk into RAM, and the values being worked on are loaded from RAM into registers.

**Two conventions**

1. **Every byte has an address.** A single bit does not. This is a choice, and some older computers gave addresses to words of 4, 16 or other numbers of bits.
2. **Sizes are powers of 2**, because that suits address circuits.

| Prefix | Power of 2 | Roughly | Exact binary name |
|---|---|---|---|
| Kilo (K) | $2^{10} = 1024$ | $10^3$ | kibi (Ki) |
| Mega (M) | $2^{20}$ | $10^6$ | mebi (Mi) |
| Giga (G) | $2^{30}$ | $10^9$ | gibi (Gi) |

The course uses K, M and G for either meaning, because the difference is small.

#### Pointers in C

```c
int x;          // an integer variable
int* p;         // a pointer to an integer
p = &x;         // put the address of x into p
int y = *p;     // de-reference: get the value at that address
*p = 10;        // write directly to that address
```

| Symbol | Read it as | Gives |
|---|---|---|
| `&x` | "address of x" | Where `x` is kept |
| `int *p` (in a declaration) | "p is a pointer to an int" | – |
| `*p` (in an expression) | "what p points to" | The value at the address in `p` |

Using `*p` is called **dereferencing** the pointer.

![p holds 1000, the address of x. After *p = 10, p is unchanged and x is 10.](figures/w6-pointer.svg)

*The address 1000 and the first value 5 are made up. Writing to `*p` changes `x`, not `p`.*

<!-- visual: a pointer p and the variable x it points to, before and after *p = 10 -->

While `p` holds the address of `x`, `*p` and `x` are **the same storage**. After `*p = 10`, `x` is 10. If `p` is later made to point elsewhere, `x` keeps its value, and `*p` means something else.

| | Ordinary variable | Pointer |
|---|---|---|
| Holds | Data | An address |
| Reaches the data by | Name | Address |
| Not initialised | Reading it gives an unknown value | **Dereferencing it may crash the program** |

> **Exam Trap:** `int *p;` creates a place for an address, but no address. `*p` then follows whatever was there, probably to memory you may not touch, and the program dies. Set `p` first, as in `p = &x;`.

**Mistake**

```c
int *p;
*p = 10;        /* p points to an unknown place */
```

This compiles. It writes 10 to an unknown address, or the program crashes.

**Fix**

```c
int x;
int *p = &x;
*p = 10;        /* x is now 10 */
```

#### Words and data sizes

A **bit** is the smallest unit of storage and a **byte** is the unit of addressing. A **word** is the amount a processor handles at once. It usually matches the registers, so a "32-bit" or "64-bit" processor is named after its register width. Because the meaning of *word* depends on hardware and operating system, always say which size you mean. C has no keyword `word`. In this course a word is 32 bits.

The C standard fixes only minimum sizes and their order:

$$1 = \text{sizeof(char)} \le \text{short} \le \text{int} \le \text{long} \le \text{long long}$$

| Type | At least | Today |
|---|---|---|
| `char` | 8 bits | 8 bits |
| `short` | 16 bits | 16 bits |
| `int` | 16 bits | 32 bits, also on 64-bit processors |
| `long` | 32 bits | **32 or 64 bits** |
| `long long` | 64 bits | 64 bits |

In theory a compiler could make all of them 64 bits wide. The word **octet** means exactly 8 bits, for cases where *byte* might be unclear: on some early machines a byte had 6 or 7 bits.

**Data models** describe which sizes a system uses:

| Model | `int` | `long` | Pointer | Used by |
|---|---|---|---|---|
| ILP32 | 4 bytes | 4 bytes | 4 bytes | 32-bit Windows, Linux and macOS |
| LP64 | 4 bytes | **8 bytes** | 8 bytes | 64-bit Linux and macOS |
| LLP64 | 4 bytes | **4 bytes** | 8 bytes | 64-bit Windows |

> **Exam Trap:** `long` has 64 bits on 64-bit Linux and 32 bits on 64-bit Windows. For an exact size, include `<stdint.h>` and use types such as `int32_t`, `uint32_t` or `int64_t`.

> **Note:** At one point the lecture says that `long` is 32 bits on Linux. That fits 32-bit Linux only. Its own table of data models, as above, gives 64 bits for 64-bit Linux.

**Why the size matters**

| Type | Range |
|---|---|
| `char`, signed, 8 bits | −128 to +127 |
| `unsigned char` | 0 to 255 |
| `int`, 32 bits | −2,147,483,648 to +2,147,483,647 ($-2^{31}$ to $2^{31}-1$) |
| `unsigned int`, 32 bits | 0 to 4,294,967,295 |
| 64-bit signed | $-2^{63}$ to $2^{63}-1$, about $\pm 9.2 \times 10^{18}$ |

A 32-bit address can name only $2^{32}$ bytes, which is 4 GB. That limit was a main reason for moving to 64-bit processors.

**In short**

- A pointer holds an address. `&x` gives the address of `x`, and `*p` gives what `p` points to.
- While `p = &x` holds, `*p` and `x` are the same storage.
- Never dereference a pointer that has not been set.
- C's types have minimum sizes only. For an exact size, use types such as `int32_t`.

### 6.2 Endianness

Lectures: [6.2 Endianness](https://www.youtube.com/watch?v=ZWI4ha4JqTw)

An `int` takes four bytes, and each byte has its own address ([6.1](#61-introduction-to-pointers)). In which order are the four stored?

#### The question

$1234 = $ `0x04D2`, which needs 11 bits and so takes two bytes: `04` and `D2`. (To turn binary into hex, group the bits in fours, as in [2.2](#22-negative-number-and-hexadecimal-representation): `0000 0100 1101 0010`.) If they are stored from address 0, which one goes first?

- **Think of a tape**, read from left to right: `04` at address 0, then `D2` at address 1.
- **Think of a stack of boxes**, with low addresses at the bottom, filled in from the top: `04` goes at address 1 and `D2` at address 0.

Both are reasonable, and both have been used.

> **Definition: endianness.** The order in which the bytes of one value are stored in memory.

| | **Big endian** | **Little endian** |
|---|---|---|
| Lowest address holds | The **most** significant byte | The **least** significant byte |
| `0x12345678` at addresses 0, 1, 2, 3 | `12` `34` `56` `78` | `78` `56` `34` `12` |
| Used by | Older machines such as Sun SPARC; **network byte order** | x86 (Intel and AMD) |

Arm and RISC-V can support both. Because x86 is so widespread, little endian is the more common of the two.

![The bytes of 0x12345678 at addresses 0 to 3. Big endian: 12 34 56 78. Little endian: 78 56 34 12.](figures/w6-endianness.svg)

<!-- visual: the four bytes of 0x12345678 dropping into addresses 0 to 3, with a switch for big or little endian -->

> **Key Insight:** Neither is better. But the same bytes mean different numbers in the two systems, so both sides must agree. Data sent over a network is normally big endian, and little-endian computers convert it. Hardware makes the conversion quick.

The names come from *Gulliver's Travels*, in which people argue about which end of a boiled egg to open. Computer scientists borrowed them as a joke about their own long argument.

> **Exam Trap:** Endianness is about the order of **bytes**. *(Added)* The bits inside a byte are not reversed: `0x12` stays `0x12`.

#### Checking sizes with `sizeof`

```c
#include <stdio.h>
#include <stdint.h>

int main(void) {
  void *p;
  printf("Size of void ptr: %lu\n", sizeof(p));
  printf("Size of int = %lu\n", sizeof(int));
  printf("Size of long = %lu\n", sizeof(long));
  printf("uint32: %lu\n", sizeof(uint32_t));
  printf("int64: %lu\n", sizeof(int64_t));
  return 0;
}
```

Output:

```text
Size of void ptr: 8
Size of int = 4
Size of long = 8
uint32: 4
int64: 8
```

This is from a 64-bit Linux system. The last two would be the same everywhere.

**`void *`** is a pointer to a place whose type is not stated. An `int *` tells the compiler to read 4 bytes and a `char *` tells it to read 1. With `void *` it does not know, so you must convert the pointer to another type before dereferencing it.

> **Note:** In the lecture `sizeof(*p)` gives 1 for a `void *`, and the lecturer warns that this is not guaranteed. It is an extension of GCC and Clang. Standard C does not allow it.

#### Seeing the byte order

```c
#include <stdio.h>

int main(void) {
  int a = 0x12345678;
  char *c = (char *)(&a);
  for (int i = 0; i < 4; i++) {
    printf("Char[%d] = %02X\n", i, c[i]);
  }
  return 0;
}
```

Output:

```text
Char[0] = 78
Char[1] = 56
Char[2] = 34
Char[3] = 12
```

| Line | What it does |
|---|---|
| `int a = 0x12345678;` | Four bytes that are easy to recognise: 12, 34, 56 and 78 |
| `char *c = (char *)(&a);` | `&a` is the address of `a`. `(char *)` tells the compiler to treat it as the address of a character. This is **type casting** ([6.4](#64-pointers--variables)) |
| `for (int i = 0; i < 4; i++)` | Visits the four bytes in the order of their addresses |
| `printf("Char[%d] = %02X\n", i, c[i]);` | `c[i]` is the byte `i` places after that address (see arrays, [7.1](#71-introduction-to-arrays---part-i)). `%02X` prints it in hex with at least two digits |

Byte 0 is `78`, the least significant one, so this machine is little endian.

The lecture also prints the addresses. They were four consecutive long numbers, in the run he explains ending in …92, …93, …94 and …95, and the address of `a` was the same as that of `c[0]`.

*(Added)* `char` may be signed, so a byte of `80` or more would print as `FFFFFF80`. Use `unsigned char` when looking at raw bytes.

> **Key Insight:** A pointer only says *where*. What is there is a set of bits, and the pointer's **type** decides how they are read: as one character, one integer or one real number.

**In short**

- Endianness is the order of the **bytes** of one value in memory.
- Little endian puts the least significant byte at the lowest address. Big endian puts the most significant one there.
- x86 is little endian. Data sent over a network is normally big endian.
- A `char *` lets you look at a value byte by byte.

### 6.3 Alignment

Lectures: [6.3 Alignment](https://www.youtube.com/watch?v=95tBsqFTZys)

The last section was about the order of bytes ([6.2](#62-endianness)). This one is about which addresses are good places for a value to *start*.

#### The problem

A 32-bit processor reads memory in chunks of 4 bytes: 0 to 3, 4 to 7, and so on.

| An `int` stored at | What the processor reads | Work |
|---|---|---|
| Bytes 0 to 3 | One chunk | Easy |
| Bytes 4 to 7 | One chunk | Easy |
| Bytes **2 to 5** | Chunks 0–3 **and** 4–7, then takes two bytes from each | Harder, and usually slower |

Reading 8 bytes at a time does not remove the problem. A value in bytes 6 to 9 still lies across two chunks.

> **Definition: alignment.** A value is **aligned** when its address is a multiple of its size.

| Size of the data | Aligned addresses |
|---|---|
| 4 bytes | 0, 4, 8, 12, … |
| 8 bytes | 0, 8, 16, … |
| 16 bytes | 0, 16, 32, … |

Only powers of 2 matter in practice. Large blocks may also be aligned to a **page**, a unit such as 1024 bytes. *(Added)* 4096 bytes is the most common page size.

![An int at addresses 4 to 7 lies in one chunk and needs one read. An int at addresses 2 to 5 lies across two chunks and needs two.](figures/w6-alignment.svg)

<!-- visual: memory in rows of four bytes; slide an int along it and see how many rows must be read -->

*(Added)* The compiler normally aligns variables for you.

The language does not enforce alignment, and a pointer can break the rule. Some systems then work slowly, and others read the wrong data. *(Added)* Some stop the program.

#### The lecture's experiment

```c
#include <stdio.h>

int main(void) {
  int a = 0x12345678;
  int b = 0xabcdef01;

  printf("Addresses: %08lX %08lX\n", (unsigned long)&a, (unsigned long)&b);

  char *c = (char *)(&b);
  char *d = c + 2;

  int *p = (int *)(d);
  printf("p (%08lX) = %08X\n", (unsigned long)p, *p);
  return 0;
}
```

One run in the lecture printed:

```text
Addresses: 7FFFFC7A590C 7FFFFC7A5908
p (7FFFFC7A590A) = 5678ABCD
```

**Step by step**

1. `a` is at …0C and `b` at …08, four bytes lower. Variables in a stack frame were placed from high addresses to low.
2. `c` treats the address of `b` as the address of a character, so `c + 2` moves **2 bytes** on, to …0A. (Adding 2 to an `int *` would move two whole integers. Pointer arithmetic is explained in [7.3](#73-pointer-arithmetic).)
3. `p` treats …0A as the address of an `int`, and `*p` reads four bytes from there.

| Address | …08 | …09 | **…0A** | **…0B** | **…0C** | **…0D** | …0E | …0F |
|---|---|---|---|---|---|---|---|---|
| Belongs to | b | b | b | b | a | a | a | a |
| Byte | 01 | EF | **CD** | **AB** | **78** | **56** | 34 | 12 |

In little-endian order the bytes `CD AB 78 56` are the number `0x5678ABCD`: half of `b` and half of `a`.

- The addresses change on every run. They are **virtual addresses**, chosen by the operating system. Never rely on a fixed one in an ordinary program. Embedded systems sometimes need to, and there are special ways to do it.
- Nothing guarantees that `a` and `b` are neighbours. The demonstration only happens to work.
- A big-endian machine would give a different number.

> **Note:** *(Added)* In standard C, using a misaligned `int *` is *undefined behaviour*. The program is a demonstration, not a technique to copy.

**In short**

- A value is aligned when its address is a multiple of its size.
- An unaligned value can lie across two memory chunks and need two reads.
- The compiler aligns variables for you, but a pointer can break the rule.

### 6.4 Pointers & Variables

Lectures: [6.4 Pointers & Variables](https://www.youtube.com/watch?v=wqAkkwLRy80)

This section joins two ideas: a variable is a name for an address ([3.3](#33-variables-in-c)) and a pointer holds an address ([6.1](#61-introduction-to-pointers)). It then asks where in memory variables are placed.

#### Names and addresses

```c
int a = 10;
```

| Part | What it is |
|---|---|
| `int` | The data type |
| `a` | The name, an alias for an address chosen by the compiler and the system |
| `10` | The initial value, stored at that address |

`&a` is the address, and `*(&a)` is the value stored there. By definition, `*(&a)` is just `a`.

**Printing an address**

```c
printf("Address of a = %lu\n", (unsigned long)p);
```

The cast treats the pointer as a whole number so that it can be printed. `unsigned` is used because an address is never negative, and `long` because it is as wide as a pointer on 64-bit Linux.

> **Note:** *(Added)* On 64-bit Windows `long` is too small for a pointer ([6.1](#61-introduction-to-pointers)). The portable way is `printf("%p\n", (void *)p);`.

#### Two very different casts

A **type cast** is a type in brackets placed before a value.

```c
#include <stdio.h>

int main(void) {
  float x = 3.14;
  printf("Float: %f, cast to int: %d\n", x, (int)x);
  printf("Float: %f, cast through int*: %08X\n", x, *(int *)&x);
  return 0;
}
```

Output:

```text
Float: 3.140000, cast to int: 3
Float: 3.140000, cast through int*: 4048F5C3
```

| | `(int)x` | `*(int *)&x` |
|---|---|---|
| What it does | **Converts** the value: a new integer is computed | **Reinterprets** the bits: the same 32 bits are read as an integer |
| Result for 3.14 | 3 | `0x4048F5C3` |

**Checking the second result** with the float layout of [2.3](#23-floating-point-representation). `0x4048F5C3` in binary is

| Sign | Exponent | Mantissa |
|---|---|---|
| `0` | `10000000` | `10010001111010111000011` |

The sign is positive. *(Added)* The exponent field is 128, and 127 is subtracted from it, so the scale is $2^1$. The mantissa stands for about 1.57, and $1.57 \times 2 = 3.14$.

> **Correction:** The lecture says the cast "rounds" 3.14 to 3. Converting to `int` **cuts off** the fraction, so `(int)3.99` is also 3, and `(int)-3.99` is −3.

> **Note:** *(Added)* Reading a `float` through an `int *` works on common compilers, but the C standard does not allow it, and optimisation can break it. The safe way is to copy the bytes with `memcpy`.

**The same with characters.** The lecture declares

```c
char a = 'H', b = 'i', c = '!', d = 0;
```

Their codes in hex are `48`, `69`, `21` and `00`. In the lecture's run `a` had the highest address and `d` the lowest, one byte apart. So `*(int *)&d` read all four at once and gave `0x48692100`: the letters "Hi!" seen as one integer. (As with [6.3](#63-alignment), nothing guarantees that the four are neighbours.)

<!-- visual: the same four bytes in memory shown as characters, as an integer and as a float, with the pointer type as the switch -->

#### Stack and heap

A running program gets part of the computer's memory. It is used for:

| Area | Holds | Created | Removed |
|---|---|---|---|
| **Stack** | One frame per function call, with its local variables ([5.3](#53-what-is-a-runtime)) | When the function is called | When it returns |
| **Heap** | Memory requested while running with `malloc` ([9.2](#92-dynamic-memory-allocation-in-c)) | On request | When it is released |
| Global data | Global and static variables | When the program starts | When it ends |
| Code | The instructions | When the program starts | When it ends |

The stack starts at high addresses and grows down. The heap is at low addresses and grows up. If they met, the program would fail.

![From high to low addresses: the stack, free space, the heap, global and static data, then code and constants. The stack grows down and the heap grows up.](figures/w6-memory-areas.svg)

*Simplified. On a real system there may be gaps, and the order of the lower areas can differ.*

Data that several functions need cannot live in one function's stack frame, because that disappears. That is why the other areas exist.

> **Correction:** The lecture puts global and static variables in the *heap*. In standard usage the heap is only for memory requested while running. Global and static variables have their own area, usually called the **data segment**, which also lies at low addresses. In an exam based on the lecture, expect "heap: global variables, static variables, dynamic memory".

#### Where variables really go

```c
#include <stdio.h>

int a;

void func(int n) {
  if (n <= 0)
    return;
  int a;
  printf("n = %d\t Address inside function: %08lx\n", n, (unsigned long)&a);
  func(n - 1);
  return;
}

int main(void) {
  printf("Global inside top: %08lx\n", (unsigned long)&a);
  int a;
  printf("Address inside top: %08lx\n", (unsigned long)&a);
  func(3);
  return 0;
}
```

*(Added)* One run gave the output below. The lecture's run shows the same pattern with other numbers.

```text
Global inside top: 00404024
Address inside top: 7ffd5a09e734
n = 3    Address inside function: 7ffd5a09e714
n = 2    Address inside function: 7ffd5a09e6e4
n = 1    Address inside function: 7ffd5a09e6b4
```

- **The global `a` is far from the others**, at a much lower address.
- **Each local `a` is a different variable.** After `int a;` in `main`, the name `a` no longer means the global one there. It is shadowed ([5.5](#55-scopes-in-c)). A pointer that was set to `&a` before that line would still reach the global one. Better not to reuse the name of a global variable at all.
- **Each recursive call has its own `a`**, at a lower address than the one before, because the stack grows down.
- If the line `int a;` in `func` is removed, `func` prints the *global* address every time. A function can see global variables, but never its caller's local ones.

Do not subtract two such addresses to find how much memory the program has. They are virtual addresses, and the areas need not be next to each other.

**In short**

- `(int)x` converts a value. `*(int *)&x` reads the same bits as another type.
- Local variables are on the stack, and memory requested while running is on the heap.
- Each recursive call has its own local variables, at different addresses.
- The addresses you see are virtual, and they change from run to run.

### 6.5 Compiler Optimizations

Lectures: [6.5 Compiler Optimizations](https://www.youtube.com/watch?v=SLyTtM7rEDA)

Compilers were introduced in [2.6](#26-program-compilation). This section looks at how a compiler's improvements affect variables and pointers.

#### What the compiler tries to do

1. **Correctness.** The program must keep its meaning. This always comes first.
2. **Speed**: run faster.
3. **Size**: use less memory.
4. Other aims, such as fewer memory accesses or less power.

One way is to remove unnecessary work, above all unnecessary reads and writes. For example, does the counter `i` of a `for` loop need a place in memory at all, or can it stay in a register?

#### Looking at the compiler's output

[Compiler Explorer](https://godbolt.org), made by Matt Godbolt, shows the assembly code for a program as you type. The lecture compiles this for RISC-V:

```c
#include <stdio.h>
int forloop(int num) {
  for (int i=0; i<10; i++) {
    printf("Address of %d is %lu\n", i, (unsigned long)(&i));
  }
}
```

The lines that deal with `i`:

```text
        sw    zero,-20(s0)     i = 0
        j     .L2
.L3:    lw    a5,-20(s0)       load i, to be printed
        addi  a4,s0,-20        a4 = address of i, which is &i
        ...                    (call printf)
        lw    a5,-20(s0)       load i
        addi  a5,a5,1          add 1
        sw    a5,-20(s0)       store i
.L2:    lw    a4,-20(s0)       load i again
        li    a5,9
        ble   a4,a5,.L3        repeat if i <= 9
```

- `s0` points to the function's stack frame. `i` lives 20 bytes below it, so `&i` is simply `s0 − 20`. The real number is known only when the program runs.
- **The waste:** `sw a5` stores `i`, and the very next instruction loads the same value back. The compiler turned each C statement into its own piece of code without looking at the neighbours. This is *unoptimised* code.
- With optimisation turned on, it would drop the extra load. If the program did not use `&i`, it could keep `i` only in a register. *(Added)* With GCC, use an option such as `-O2`.

> **Correction:** The lecture gives the author's first name as Michael. It is Matt Godbolt.

#### What this means for pointers

If nothing asks for the address of `i`, an optimising compiler may keep it **only in a register**. Then `i` has no address at all.

> **Key Insight:** Writing `&i` forces the compiler to give `i` a real place in memory. Taking addresses without need can make a program slower.

#### When optimisation is dangerous

Some addresses belong to **peripherals**, such as a temperature sensor or a motor ([1.5](#15-communication-between-computer-memory-and-outside-world)). Pointers are the way to reach them.

| | Ordinary data | Peripheral address |
|---|---|---|
| Changes when | The program writes to it | Something happens outside |
| Safe to keep a copy in a register? | Yes | **No**: the copy may be out of date |

If the compiler decides that it need not read the address again, the program never sees the new temperature. This matters in embedded programming, and the lecture only mentions it here.

*(Added)* C's keyword for this is **`volatile`**. After `volatile int *sensor`, every `*sensor` in the program must really read memory.

**In short**

- A compiler must keep the meaning of the program first, and then make it faster or smaller.
- An optimising compiler may keep a variable only in a register.
- Writing `&i` forces `i` into memory.
- A value that changes outside the program must really be read each time.

### Week 6 check

1. What do `&x` and `*p` mean? If `p = &x`, what does `*p = 7` change? *([6.1](#61-introduction-to-pointers))*
2. Why can using an uninitialised pointer crash a program, when printing an uninitialised `int` does not? *([6.1](#61-introduction-to-pointers))*
3. How many bytes has a `long` on 64-bit Linux, and on 64-bit Windows? What should you use for exactly 32 bits? *([6.1](#61-introduction-to-pointers))*
4. `0xCAFE1234` is stored from address 100. Give the byte at each address in both byte orders. *([6.2](#62-endianness))*
5. Which are aligned addresses for a 4-byte `int`: 8, 10, 12, 15? Why does it matter? *([6.3](#63-alignment))*
6. What is the difference between `(int)x` and `*(int *)&x` when `x` is a `float`? *([6.4](#64-pointers--variables))*
7. Where do a local variable, a global variable and memory from `malloc` live? Why does the recursive `func` print a different address each time? *([6.4](#64-pointers--variables))*
8. How can taking the address of a variable slow a program down? *([6.5](#65-compiler-optimizations))*

---

## Week 7: Arrays, Pointer Arithmetic and Strings

*Lectures: [7.1 Introduction to Arrays - Part I](https://www.youtube.com/watch?v=QeEHp8Xe8vI) · [7.2 Introduction to Arrays - Part II](https://www.youtube.com/watch?v=89JZIMiGkE0) · [7.3 Pointer Arithmetic](https://www.youtube.com/watch?v=gTw8n8VARU0) · [7.4 Examples of Pointer Arithmetic](https://www.youtube.com/watch?v=VOAnRvqHXuw) · [7.5 Strings in C](https://www.youtube.com/watch?v=cWRpV52eDw8) · [7.6 String Functions](https://www.youtube.com/watch?v=omXPrhA9CQI)*

### 7.1 Introduction to Arrays - Part I

Lectures: [7.1 Introduction to Arrays - Part I](https://www.youtube.com/watch?v=QeEHp8Xe8vI)

A variable is one named place in memory, and a pointer holds its address ([6.1](#61-introduction-to-pointers), [6.4](#64-pointers--variables)).

> **Definition: array.** A row of elements of the same type, stored next to each other in memory under one name.

#### Why arrays

Many tasks work on lists: the prices on a bill, a student's marks, the names in a class. You *could* declare `iApple`, `iOrange`, `iBanana` and so on, but this soon becomes impossible to manage, and no loop can go through such names. With one array `I`, the counts are `I[0]`, `I[1]`, `I[2]`, and a `for` loop handles any number of them.

The data must be **homogeneous**, which means all of the same type.

To use a list, the program must know where it starts, how many entries it has, and how to get from one entry to the next.

#### What an array is

```c
int A[10];
```

This reserves space for 10 integers, $10 \times 4 = 40$ bytes. Two things are guaranteed:

1. The elements are in **consecutive** memory locations.
2. Every element has the **same size**.

So the place of any element can be calculated. If `A[0]` is at address 60:

| Element | A[0] | A[1] | A[2] | … | A[8] | A[9] | (past the end) |
|---|---|---|---|---|---|---|---|
| Address | 60 | 64 | 68 | … | 92 | 96 | 100 |

$$\text{address of } A[i] = \text{address of } A[0] + i \times \text{size of one element}$$

**Example.** `A[3]` is at $60 + 3 \times 4 = 72$.

![Ten elements at addresses 60, 64, and so on to 96. Three elements of 4 bytes lead to A[3] at 72. Address 100 is past the end.](figures/w7-array.svg)

<!-- visual: a row of ten boxes with addresses 60 to 96; choose i and see the address calculation -->

> **Key Insight:** Reaching element 9 takes no longer than reaching element 0: one multiplication and one addition. This is called **constant time**. Lists in some other languages do not promise this, though they have other advantages.

**Counting starts at 0.** The first element is `A[0]` because its distance from the start is 0. With 10 elements the last is `A[9]`.

> **Exam Trap:** `int A[10];` has no element `A[10]`. That address lies just past the end.

An array of strings also needs equal-sized entries, so each string gets the same *maximum* length.

**Where arrays are kept.** An array declared inside a function lives in that function's stack frame ([5.3](#53-what-is-a-runtime)), just like a single variable. `int A[1000];` takes 4,000 bytes there. The compiler only says how much space is needed. The address is settled when the program runs.

> **Correction:** The lecture says that on a big-endian machine an array might run the other way, with `A[0]` at the highest address. It never does. In C, `A[1]` always has a higher address than `A[0]`, on every machine. Endianness ([6.2](#62-endianness)) concerns only the bytes *inside* one element.

#### Declaring and initialising

```c
int A[10];                                    // 10 integers, values unknown
const int N = 1000;
int B[N];                                     // 1000 integers
short C[4] = {0};                             // 4 short values, all 0
float D[20] = {1, 2, [5]=3.14, 7, 8.2};       // some values given
```

**Rule:** if at least one value is given, all elements without a value become **0**.

For `D`, `[5]=3.14` jumps to element 5, and the following values continue from there:

| Element | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 to 19 |
|---|---|---|---|---|---|---|---|---|---|
| Value | 1.0 | 2.0 | 0 | 0 | 0 | 3.14 | 7.0 | 8.2 | 0 |

The original C did not accept a `const int` as a size, as for `B` here. Newer compilers do, though standard C still does not treat it as a true constant ([7.2](#72-introduction-to-arrays---part-ii)).

If you are unsure about the notation, declare the array first and fill it with a `for` loop. That takes one more step and leaves no doubt.

> **Exam Trap:** `int A[5] = {10};` does **not** fill the array with 10. It sets `A[0]` to 10 and the rest to 0.

**In short**

- An array is a row of elements of one type, next to each other in memory.
- The address of an element is the start plus index × element size, so every element is equally quick to reach.
- Counting starts at 0, so `int A[10];` ends at `A[9]`.
- If you give some starting values, the rest become 0.

### 7.2 Introduction to Arrays - Part II

Lectures: [7.2 Introduction to Arrays - Part II](https://www.youtube.com/watch?v=89JZIMiGkE0)

This section tests the claims of [7.1](#71-introduction-to-arrays---part-i) by running programs: where elements lie, how `sizeof` works on arrays, and what limits their size.

#### Consecutive addresses

```c
#include <stdio.h>

int main(void) {
  int A[10];
  printf("Starting location of A: %lX\n", (unsigned long)A);
  for (int i = 0; i < 10; i++) {
    printf("Address of A[%d] = %lu\n", i, (unsigned long)&A[i]);
  }
  return 0;
}
```

In the lecture's run, the addresses of the first elements ended in …776, …780 and …784. Three things to see:

- The name **`A` by itself gives the address of `A[0]`**.
- The addresses go up by 4, the size of an `int`.
- The numbers change on every run. They are virtual addresses made up by the operating system, partly so that one program cannot guess where another keeps its data.

Changing the element type changes the step:

| Type | `char` | `short` | `int`, `unsigned int` | `float` | `double` | `long double` |
|---|---|---|---|---|---|---|
| Step in bytes | 1 | 2 | 4 | 4 | 8 | 16 |

`long double` is meant for very precise scientific work and is usually slow. *(Added)* Its size differs between systems.

> **Exam Trap:** `%X` prints only 32 bits, so an address looks cut short. Use `%lX` with a value of type `unsigned long`.

#### Counting elements with `sizeof`

```c
#include <stdio.h>

int main(void) {
  const int Nmax = 1000;
  int A[Nmax];
  printf("Size of int: %zu\n", sizeof(int));
  printf("Size of int array: %zu\n", sizeof(A));
  printf("Num elements in A: %zu\n", sizeof(A) / sizeof(int));
  return 0;
}
```

Output:

```text
Size of int: 4
Size of int array: 4000
Num elements in A: 1000
```

$$\text{number of elements} = \frac{\texttt{sizeof(A)}}{\texttt{sizeof(int)}}$$

*(Added)* `sizeof(A) / sizeof(A[0])` is safer, because it stays right if the type of `A` changes.

**Changing `Nmax` afterwards.** Without `const`, a line `Nmax = 10;` after the declaration is accepted, but the array keeps its 1000 elements. Its size was fixed when it was declared. With `const`, the compiler rejects the change: *cannot assign to variable 'Nmax' with const-qualified type*.

#### Uninitialised arrays

Adding up an array that was never filled gives nonsense. In the lecture, 1,000 elements happened to add up to 0, 10,000 gave a very strange number and 100,000 a negative one, although nothing had been stored. (The negative sum was probably overflow, as in [2.2](#22-negative-number-and-hexadecimal-representation).) The array holds whatever was in that memory before, and C does not clear it, in order to save time.

With `int A[Nmax] = {0};` the sum is 0. With `{10}` it is 10. With `{10, 20, [5]=100}` it is 130.

> **Note:** The lecture's compiler (Clang) accepts `const int Nmax = 10000; int A[Nmax] = {0};` but rejects it without `const`: *variable-sized object may not be initialized*. In standard C, a `const int` does not count as a true constant, and **GCC rejects both forms**. The version that works everywhere is `#define NMAX 10000`.

#### How big can an array be?

The language sets no limit. With 10 million elements (40 MB) the lecture's program **compiles** but stops at once when run. 40 MB is small for a computer, but the array is a local variable, so it must fit on the **stack**, and the operating system limits the stack's size.

*(Added)* On Linux the usual limit is 8 MB. Large arrays should be global, or created with `malloc` ([9.4](#94-examples-of-dynamic-memory-allocation---ii)).

#### Giving only some values

```c
#include <stdio.h>

int main(void) {
  int A[4] = {1, 2, 3, 4};
  int B[4] = {[2]=7, 8};
  for (int i = 0; i < 4; i++) {
    printf("A[%d] = %d, B[%d] = %d\n", i, A[i], i, B[i]);
  }
  return 0;
}
```

Output:

```text
A[0] = 1, B[0] = 0
A[1] = 2, B[1] = 0
A[2] = 3, B[2] = 7
A[3] = 4, B[3] = 8
```

**In short**

- The name `A` gives the address of `A[0]`.
- The number of elements is `sizeof(A) / sizeof(A[0])`.
- An array that is not initialised holds unknown values.
- A very large local array does not fit on the stack.

### 7.3 Pointer Arithmetic

Lectures: [7.3 Pointer Arithmetic](https://www.youtube.com/watch?v=gTw8n8VARU0)

An address is a number ([6.1](#61-introduction-to-pointers)), and array elements lie at regular distances ([7.1](#71-introduction-to-arrays---part-i)). So it makes sense to calculate with addresses.

> **Definition: pointer arithmetic.** Adding a whole number to an address, or subtracting it, to reach another element. The number counts elements, not bytes.

#### Base and offset

Every element is found from a **base** (the address of the first element) and an **offset** (how far to go).

$$\texttt{A[i]} \equiv \texttt{*(A + i)}$$

Read it as: start at `A`, move forward `i` elements, and take what is there. The two forms mean exactly the same.

> **Critical Distinction:** The offset counts **elements, not bytes**. The compiler knows the type and multiplies by its size.

| Declaration | `p++` or `p + 1` moves by |
|---|---|
| `int *p` | 4 bytes |
| `short *p` | 2 bytes |
| `char *p` | 1 byte |

The step depends on what the pointer points to. The type of `i` does not matter.

<!-- visual: an int pointer and a char pointer at the same address; press p++ and see how far each one moves -->

**Zero-based addressing.** Because `i` is a distance from the start, the first element is number 0. Python also counts from 0. Matlab and Julia count from 1. In speech, "first element" can be unclear, so say `A[0]`.

You can add to a pointer and subtract from it. Multiplying pointers has no meaning. `A[-1]` is legal to write and goes *backwards*, usually to memory that is not yours.

*(Added)* Subtracting two pointers into the same array gives the number of elements between them.

#### One piece of memory, two types

```c
int A[10];
short *B = (short *)A;
```

`B` points to the same address as `A`, but now the compiler reads 2 bytes at a time:

| Bytes | 0–1 | 2–3 | 4–5 | 6–7 |
|---|---|---|---|---|
| As `int` | A[0] | A[0] | A[1] | A[1] |
| As `short` | B[0] | B[1] | B[2] | B[3] |

This splits each integer into two halves. The reverse is possible too: fill memory through a `char *` and read it as integers.

> **Key Insight:** A pointer only marks a place. The *type* of the pointer decides how many bytes are taken from there and how they are read.

#### Array bounds

For `int A[10];`, what happens with `A[10]`, `A[11]` or `A[25]`?

`A[11]` means `*(A + 11)`: go 44 bytes past the start and read an `int`. That is outside the array, but **C does not check**.

| Possible result | How bad is it? |
|---|---|
| The program crashes: *segmentation fault*, *segmentation violation* or *bus error* | The better case, because you notice |
| It continues with wrong data | Worse: the bug is hidden |
| It reveals data that should stay private, such as a password | Worst: a **security hole** |

Declaring more space than you use is fine. If you do not know how many numbers a user will enter, choose a maximum such as 100, and make sure the program never goes past it.

Ideally the compiler would refuse an index it can see is too large, or the program would raise an error that can be handled. C does neither.

**Arrays next to each other.** After

```c
int A[10];
int B[10];
```

the two are often neighbours in memory. Then `A[10]` may really be `B[0]`. There is no crash, because the memory belongs to your program, but the result depends on the other array. Such bugs come and go in a confusing way. The order and the position of the arrays are **not guaranteed**.

**How to stay safe**

- Use as little pointer arithmetic as you can.
- Be systematic about where arrays are declared and how long they are.
- Some languages check every access. Where safety matters more than closeness to the hardware, they may be the better choice.

**In short**

- `A[i]` and `*(A + i)` mean exactly the same.
- Adding 1 to a pointer moves it by one **element**, not by one byte.
- C does not check array bounds. Going past the end may crash, give wrong data or reveal secrets.

### 7.4 Examples of Pointer Arithmetic

Lectures: [7.4 Examples of Pointer Arithmetic](https://www.youtube.com/watch?v=VOAnRvqHXuw)

This section runs the ideas of [7.3](#73-pointer-arithmetic) and shows what really happens at the edges of an array.

#### `A[i]` and `*(A + i)` are the same

```c
#include <stdio.h>

int main(void) {
  int A[10] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
  for (int i = 0; i < 3; i++) {
    printf("A[%d] = %d\n", i, A[i]);
    printf("*(A+%d) = %d\n", i, *(A + i));
  }
  return 0;
}
```

Output:

```text
A[0] = 1
*(A+0) = 1
A[1] = 2
*(A+1) = 2
A[2] = 3
*(A+2) = 3
```

(The lecture prints all ten.) In the same way, `&A[i]` and `A + i` are the same address. The compiler will most likely produce identical machine code for both forms.

**Why did an address come out negative?** When the lecture prints these addresses with `%d`, some runs show numbers such as −1614277584. Addresses are never negative. `%d` takes only the lower 32 of the 64 bits and reads them as a signed number, and if the top one of those bits is 1, the result is negative ([2.2](#22-negative-number-and-hexadecimal-representation)).

**Warnings.** The compiler warns about this use of `%d`. The lecturer's advice: an *error* stops you, but a *warning* lets the program run and may well mean that the result is wrong. Do not get used to ignoring warnings. Understand each one and remove its cause.

#### Reading integers one byte at a time

```c
#include <stdio.h>

int main(void) {
  int A[10] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};
  char *B = (char *)A;
  for (int i = 0; i < 12; i++) {
    printf("B[%d] = %d\n", i, B[i]);
  }
  return 0;
}
```

Output:

```text
B[0] = 1
B[1] = 0
B[2] = 0
B[3] = 0
B[4] = 2
B[5] = 0
B[6] = 0
B[7] = 0
B[8] = 3
B[9] = 0
B[10] = 0
B[11] = 0
```

(The lecture prints all 40 bytes.) `A[0]` is 1, which is `0x00000001`. On a little-endian machine the least significant byte, `01`, comes first ([6.2](#62-endianness)). `B[4]` is the first byte of `A[1]`, and so on.

#### Going past the ends

The lecture declares

```c
int A[4] = {1, 2, 3, 4};
int B[4] = {5, 6, 7, 8};
```

and prints the addresses. The last four digits in one run were:

| Address | 2080 | 2084 | 2088 | 2092 | 2096 | 2100 | 2104 | 2108 |
|---|---|---|---|---|---|---|---|---|
| Element | B[0] | B[1] | B[2] | B[3] | A[0] | A[1] | A[2] | A[3] |
| Value | 5 | 6 | 7 | 8 | 1 | 2 | 3 | 4 |

`A` was declared first and was placed higher. `B` was placed 16 bytes below it. Inside each array the addresses still go **up**.

> **Correction:** The previous lecture ([7.3](#73-pointer-arithmetic)) says that this order depends partly on endianness. It does not. Endianness ([6.2](#62-endianness)) concerns only the bytes inside one value. Which of two arrays comes first is the compiler's choice.

Then the program reads outside both arrays:

| Expression | Goes to | Result in the lecture |
|---|---|---|
| `B[4]` to `B[7]` | A[0] to A[3] | 1, 2, 3, 4 |
| `A[-4]` to `A[-1]` | B[0] to B[3] | 5, 6, 7, 8 |
| `A[4]`, `A[5]` | Unknown memory above `A` | 0, 0 |
| `A[6]`, `A[7]` | Unknown memory | Strange numbers, different on each run |
| `B[-4]` to `B[-1]` | Unknown memory below `B` | Junk values |

<!-- visual: the eight boxes of B and A in a row; move an index from -4 to 7 and see which box B[i] or A[i] reads -->

No error message appears. The 0 in `A[4]` looks harmless, but nothing guarantees it.

> **Exam Trap:** `B[4]` giving 1 is an accident of this compiler and machine. Another one may place the arrays differently. *(Added)* Reading outside an array is *undefined behaviour* in C, so even a crash is allowed.

**In short**

- `&A[i]` and `A + i` are the same address.
- Reading past the end of an array usually gives whatever is there, without an error message. It may also crash.
- Take every compiler warning seriously and remove its cause.

### 7.5 Strings in C

Lectures: [7.5 Strings in C](https://www.youtube.com/watch?v=cWRpV52eDw8)

C has no special type for text. It uses arrays of characters ([7.1](#71-introduction-to-arrays---part-i)), usually one byte each ([2.4](#24-character-representation-and-encoding)).

> **Definition: string.** An array of characters that ends with a byte of value 0.

#### Where does a string end?

Strings have different lengths, so the end must be marked. C puts a byte with the value **0**, the **null character** `'\0'`, after the last character. Such strings are called **null-terminated**.

`"Hello"` therefore takes 6 bytes:

| H | e | l | l | o | \0 |
|---|---|---|---|---|---|
| `48` | `65` | `6C` | `6C` | `6F` | `00` |

> **Exam Trap:** The null character is the *number* 0. The character `'0'` is something else, with the code 48 (`0x30`).

**Escape codes.** Some characters cannot be typed or seen, so C writes them with a backslash. Each of these is **one** character:

| Code | Meaning |
|---|---|
| `\n` | New line |
| `\t` | Tab. Its width on the screen varies between programs |
| `\0` | Null character |

The names *line feed* (LF) and *carriage return* (CR) come from typewriters: one moves the paper up a line, and the other returns to the start of the line. Files made on different systems end their lines with LF or with CR LF.

#### Three ways to declare a string

```c
char s1[100];                 // 100 bytes, no value yet
char *s2 = "Hello";           // a pointer to text stored elsewhere
char s3[] = "Goodbye C!";     // an array, just long enough
```

(The slide writes the first as `char[100] s1`. That is not valid C; the brackets go after the name.)

The lecture's program compares three strings:

```c
#include <stdio.h>

int main(void) {
  char *s1 = "Hello world 1\n";
  char s2[] = "Hello world 2\n";
  char s3[10] = "Hello world 3\n";    // too long: compiler warning
  printf("%zu %zu %zu\n", sizeof(s1), sizeof(s2), sizeof(s3));
  return 0;
}
```

Output:

```text
8 15 10
```

| String | What `sizeof` measures | Result |
|---|---|---|
| `s1` | A **pointer** | 8 bytes on a 64-bit machine, however long the text is |
| `s2` | An array sized by the compiler | 11 letters and space + a space + `2` + `\n` + `\0` = 15 |
| `s3` | An array of the stated size | 10 |

> **Critical Distinction:** A pointer and an array can be used in much the same way. `s1[0]` and `s2[0]` both work. But `sizeof` shows that `s1` is only an address, while `s2` is the storage itself.

*(Added)* The compiler copies only the first 10 characters into `s3`, with no room for the `\0`.

#### A string without an end

`printf` with **`%s`** prints characters until it meets a 0 byte. Printing `s3`:

- One run showed `Hello worl` followed by strange characters. `printf` had gone past the array and printed whatever came next.
- Later runs showed a clean `Hello worl`. By luck, the next byte in memory was 0.

`s3` holds `H e l l o (space) w o r l`, exactly 10 characters. If no 0 byte were nearby, `printf` would carry on for a long time.

Printing each byte in hex and as a character shows this clearly. For `s1`, byte 13 is `0A` (the new line) and byte 14 is `00`.

#### Changing a string

```c
#include <stdio.h>

int main(void) {
  char s2[] = "Hello world 2";
  s2[0] = 'Y';
  printf("S2: %s\n", s2);
  return 0;
}
```

Output:

```text
S2: Yello world 2
```

This works because `s2` is an array and holds its own copy. In the lecture, the same change through the pointer `s1` had no effect, and there was no error message.

> **Correction:** The lecture calls this a quirk of the compiler. The C standard is clear that a string written in quotes must not be changed through a pointer. The result is *undefined behaviour*. On many systems the program stops with a segmentation fault. If text must change, declare an **array**. If it must not, write `const char *s1 = "…";` and the compiler will catch mistakes.

#### Why this is a security problem

Most programs are used by people who did not write them. Someone may enter a text that is far too long on purpose, to crash the program or to make it reveal secrets. C's strings make this possible because bounds are not checked and a missing 0 byte is not noticed. Many well-known security holes have this cause, and newer languages were designed to avoid it.

**In short**

- A string is an array of `char` that ends with the byte `\0`.
- Leave room for it: `"Hello"` takes 6 bytes.
- `char s[] = "…"` is your own copy. `char *s = "…"` points to text that you must not change.
- A missing `\0` makes `printf` run on, and has caused many security holes.

### 7.6 String Functions

Lectures: [7.6 String Functions](https://www.youtube.com/watch?v=omXPrhA9CQI)

Strings are arrays that end in a 0 byte ([7.5](#75-strings-in-c)). C cannot copy or compare arrays with `=` and `==`, so the standard library has functions for it. They are declared in `<string.h>`.

| Function | What it does |
|---|---|
| `strlen(s)` | Counts the characters before the `\0` |
| `strcpy(to, from)` | Copies `from` over the start of `to`, with the `\0` |
| `strcat(to, from)` | Adds `from` at the end of `to` (**concatenates**) |
| `strcmp(a, b)` | Compares. **0 means equal** |

All of them trust the `\0`. If it is missing, they run past the end of the array. Most have a safer version that also takes a maximum length, such as `strnlen`, `strncpy`, `strncat` and `strncmp`.

> **Note:** *(Added)* The "n" versions need care. `strncpy` does not add a `\0` if the text fills the space. None of the copying functions checks whether the destination is large enough, so you must.

#### Length

```c
#include <stdio.h>
#include <string.h>

int main(void) {
  char s[50] = "Hello world";
  printf("String: '%s' - Size: %zu, length: %zu\n", s, sizeof(s), strlen(s));

  s[5] = 0;
  printf("String: '%s' - Size: %zu, length: %zu\n", s, sizeof(s), strlen(s));

  printf("Remaining: '%s' - len: %zu\n", &s[6], strlen(&s[6]));
  return 0;
}
```

Output:

```text
String: 'Hello world' - Size: 50, length: 11
String: 'Hello' - Size: 50, length: 5
Remaining: 'world' - len: 5
```

- **Size** is the space reserved. **Length** is the text now in it. "Hello world" has length 11 but *uses* 12 bytes, because of the `\0`.
- Writing 0 over the space at `s[5]` cuts the string short. "world" is still in memory.
- `&s[6]` is the address of the `w`. Any address of a character can be treated as the start of a string.

![Hello world with its zero byte at index 11. After a zero is written at index 5, the string is Hello, and world is still in memory.](figures/w7-string-end.svg)

<!-- visual: the boxes of "Hello world" with the end marker; put a 0 in any box and see what strlen and %s give -->

#### Copying, comparing and joining

```c
#include <stdio.h>
#include <string.h>

int main(void) {
  char s1[100], s2[100];

  strcpy(s1, "Hello there");
  printf("S1 = '%s'\n", s1);

  strcpy(s2, s1);
  printf("Equality check: %d\n", strcmp(s1, s2));

  s2[0] = 'Y';
  printf("Equal now? %s\n", strcmp(s1, s2) == 0 ? "yes" : "no");

  strcat(s2, "This is something new. ");
  printf("S2 = '%s' - len %zu\n", s2, strlen(s2));

  strcpy(s2, "This is something new. ");
  printf("S2 = '%s' - len %zu\n", s2, strlen(s2));
  return 0;
}
```

Output:

```text
S1 = 'Hello there'
Equality check: 0
Equal now? no
S2 = 'Yello thereThis is something new. ' - len 34
S2 = 'This is something new. ' - len 23
```

- `s1 = "Hello there";` is an **error** after the declaration: *array type 'char[100]' is not assignable*. Use `strcpy`.
- `strcat` starts writing on the old `\0`. It adds no space between the two texts.
- `strcpy` starts again from the beginning and replaces what was there.

> **Exam Trap:** `strcmp` returns 0 when the strings are **equal**, and 0 counts as *false*. *(Added)* So `if (strcmp(a, b))` is true when they **differ**.

**Mistake**

```c
if (strcmp(a, b)) {
  printf("Equal\n");
}
```

This prints `Equal` when the strings are different. *(Added)*

**Fix**

```c
if (strcmp(a, b) == 0) {
  printf("Equal\n");
}
```

*(Added)* If the strings differ, the result is negative when `a` comes first in character-code order and positive when `b` does. The lecture's second comparison gave −17, which is `'H'` (72) − `'Y'` (89). Do not rely on the exact number.

#### Beyond ASCII

8 bits are not enough for the world's scripts, so **Unicode** gives every character a number, which may take several bytes to store ([2.4](#24-character-representation-and-encoding)).

**As an ordinary string**

```c
char cs[] = "नमस्ते India";
printf("String = '%s'\n", cs);
```

This prints correctly. C just passes the bytes on, and the console draws them. The editor and the console may draw joined letters slightly differently. But `strlen` now counts **bytes**, not characters, because each Hindi letter takes several bytes. That is one reason for the wide strings below and their own function, `wcslen`.

**As a wide string.** A **wide character** (`wchar_t`) uses the same number of bytes for every character. The `L` before the quotes marks a wide string:

```c
#include <stdio.h>
#include <string.h>
#include <wchar.h>

int main(void) {
  wchar_t s[] = L"नमस्ते India";
  char *ss = (char *)s;
  printf("strlen of string: %zu\n", strlen(ss));
  printf("wcslen of string: %zu\n", wcslen(s));
  printf("Size of string: %zu\n", sizeof(s));
  return 0;
}
```

Output:

```text
strlen of string: 2
wcslen of string: 12
Size of string: 52
```

| Result | Why |
|---|---|
| `strlen` gives **2** (wrong) | The first character is stored as the bytes `28 09 00 00`. `strlen` stops at the first 0 byte |
| `wcslen` gives **12** | 6 codes for नमस्ते, 1 space and 5 letters |
| `sizeof` gives **52** | 12 characters + 1 wide null character = 13, times 4 bytes |

The six codes are `0928` (न), `092E` (म), `0938` (स), `094D` (the sign that joins स to त), `0924` (त) and `0947` (the vowel sign े). So what looks like four letters is six codes.

ASCII letters take 4 bytes here as well: `I` is `49 00 00 00`.

A character can also be written by its code: `"\U00000928"` prints न. After `\U` come eight hex digits. *(Added)* `\u` takes four.

> **Note:** *(Added)* `wchar_t` has 4 bytes on Linux and macOS, but only 2 on Windows.

Full Unicode handling depends on the operating system and on libraries, and is beyond this course.

**In short**

- Use `strcpy` to copy strings and `strcmp` to compare them, not `=` and `==`.
- `strcmp` returns **0** when the strings are equal.
- `strlen` counts the bytes before `\0`. `sizeof` gives the whole array.
- Text beyond ASCII needs several bytes for each character.

### Week 7 check

1. `double D[8];` starts at address 1000. What is the address of `D[5]`, and which is the last valid element? List all elements of `int A[6] = {4, [3]=9, 1};`. *([7.1](#71-introduction-to-arrays---part-i))*
2. How do you find the number of elements in an array with `sizeof`? *([7.2](#72-introduction-to-arrays---part-ii))*
3. Why does a local array of 10 million integers compile but crash when run? *([7.2](#72-introduction-to-arrays---part-ii))*
4. Rewrite `A[3]` with pointer arithmetic. How many bytes does the pointer move if `A` is an array of `short`? *([7.3](#73-pointer-arithmetic))*
5. Why is reading `A[25]` in an array of 10 dangerous, even if the program does not crash? *([7.3](#73-pointer-arithmetic), [7.4](#74-examples-of-pointer-arithmetic))*
6. What are `sizeof` and `strlen` for `char s[20] = "cat";`? How many bytes does the text use? *([7.5](#75-strings-in-c), [7.6](#76-string-functions))*
7. What is the difference between `char *s = "Hi";` and `char s[] = "Hi";`? *([7.5](#75-strings-in-c))*
8. Why does `strlen` give 2 for the wide string? *([7.6](#76-string-functions))*

---

## Week 8: Structures and Other Custom Types

*Lectures: [8.1 Introduction to Struct in C](https://www.youtube.com/watch?v=iC3-KAzHdcA) · [8.2 Examples of Struct - I](https://www.youtube.com/watch?v=5pUSWyZwk3k) · [8.3 Examples of Struct - II](https://www.youtube.com/watch?v=ftPM3sMTsio) · [8.4 Typedef in C](https://www.youtube.com/watch?v=OUqwsQxciFk) · [8.5 Union in C](https://www.youtube.com/watch?v=ezY1rQph94I) · [8.6 Enum in C](https://www.youtube.com/watch?v=t0PNLfaQOw8)*

### 8.1 Introduction to Struct in C

Lectures: [8.1 Introduction to Struct in C](https://www.youtube.com/watch?v=iC3-KAzHdcA)

The built-in types ([3.3](#33-variables-in-c)) hold one value, and an array ([7.1](#71-introduction-to-arrays---part-i)) holds many values of the *same* type.

> **Definition: structure.** A type that groups values of *different* types that belong together. Each part is called a **field**.

#### Four keywords

| Keyword | Purpose | Section |
|---|---|---|
| `struct` | Keep related data together | This section, [8.2](#82-examples-of-struct---i) and [8.3](#83-examples-of-struct---ii) |
| `typedef` | Give a type a new name | [8.4](#84-typedef-in-c) |
| `union` | See the same memory in different ways | [8.5](#85-union-in-c) |
| `enum` | Give names to whole numbers | [8.6](#86-enum-in-c) |

The last three are largely **syntactic sugar**: they add no new power, but make programs easier to write and read. That is worth a lot. Programming languages exist to spare us machine code.

#### The problem: a fruit shop

A fruit seller's stock list has three facts about each fruit:

| Name | Quantity | Unit price |
|---|---|---|
| Apple | 10 | 12.5 |
| Banana | 20 | 35 |
| Mango | 5 | 17.3 |

"Apple", 10 and 12.5 belong together. How can a program say so?

**Way 1: separate arrays with a shared index**

```c
char* name[10];
int quantity[10];
float price[10];
```

`name[0]`, `quantity[0]` and `price[0]` all describe apples. Only the index connects them. This works, and some languages do it no other way. It can even suit the memory better. But a reader has to know that the three arrays belong together.

**Way 2: a structure**

```c
struct Fruit {
  char* name;
  int quantity;
  float price;
};
```

This creates a **new type**, `struct Fruit`. An array of such structures then keeps each fruit's facts side by side:

| | name | quantity | price |
|---|---|---|---|
| Record 0 | address of "Apple" | 10 | 12.5 |
| Record 1 | address of "Banana" | 20 | 35.0 |
| Record 2 | address of "Mango" | 5 | 17.3 |

`name` is only a pointer. The texts themselves, each with its `\0`, are kept in another part of memory with the program's constant data.

> **Key Insight:** Structures are there mainly for the *programmer*: related data stays together and the code says what it means. They are not a promise of faster access.

<!-- visual: the three separate arrays on the left and an array of structs on the right, with the same fruit highlighted in both -->

#### Structures inside structures

- **Nested.** A field may be another structure. A student record can hold a `struct Address` with house number, street, city, state and PIN code.
- **Recursive.** A field may be a *pointer* to the same kind of structure. **Linked lists** and **trees** are built this way. They belong to a course on data structures and are only mentioned here.

*(Added)* A nested structure is part of the outer one, so it is copied with it. Only data behind a *pointer* is shared.

#### Three rules to know before you start

1. **Size.** The size of a structure is *not* always the sum of its fields. The compiler may add unused bytes so that each field is aligned ([6.3](#63-alignment)). Always ask `sizeof`. [8.2](#82-examples-of-struct---i) shows an example.
2. **Copying.** `a = b;` is allowed for two structures of the same type. It copies every field.
3. **Comparing.** `a == b` is **not** allowed. Write a function that compares field by field.

> **Definition: padding.** Unused bytes inside a structure that keep its fields aligned.

**Shallow and deep copies.** If a field is a pointer, `a = b;` copies the *address*. Both structures then point to the same data, and a change made through one is seen through the other. A **deep copy** would also copy the data that is pointed to, and C does not do this for you. *(Added)* Copying only the address is called a **shallow copy**. [8.3](#83-examples-of-struct---ii) returns to this point.

**In short**

- A structure groups values of different types that belong together.
- `a = b;` copies every field, but `a == b` is not allowed.
- If a field is a pointer, only the address is copied, and the data is shared.
- A structure can be larger than the sum of its fields.

### 8.2 Examples of Struct - I

Lectures: [8.2 Examples of Struct - I](https://www.youtube.com/watch?v=5pUSWyZwk3k)

This section uses the `struct Fruit` of [8.1](#81-introduction-to-struct-in-c) in real programs: creating, filling and measuring structures.

#### Filling a structure

```c
#include <stdio.h>

struct Fruit {
  char *name;
  int quantity;
  float price;
};

int main(void) {
  // 1. Field by field
  struct Fruit apples;
  apples.name = "Apple";
  apples.quantity = 10;
  apples.price = 25.9;
  printf("There are %d of type %s costing %f each\n", apples.quantity,
         apples.name, apples.price);

  // 2. By position
  struct Fruit bananas = {"Banana", 15, 30.0};
  printf("There are %d of type %s costing %f each\n", bananas.quantity,
         bananas.name, bananas.price);

  // 3. By name, in any order
  struct Fruit mangoes = {.price = 12.5, .name = "Mango", .quantity = 5};
  printf("There are %d of type %s costing %f each\n", mangoes.quantity,
         mangoes.name, mangoes.price);

  // Later: new values for all fields
  bananas = (struct Fruit){"B", 20, 15.0};
  printf("There are %d of type %s costing %f each\n", bananas.quantity,
         bananas.name, bananas.price);
  return 0;
}
```

Output:

```text
There are 10 of type Apple costing 25.900000 each
There are 15 of type Banana costing 30.000000 each
There are 5 of type Mango costing 12.500000 each
There are 20 of type B costing 15.000000 each
```

- The **dot** picks a field: `variable.field`.
- Each field is an ordinary variable with its own address, so `&apples.quantity` works.
- The structure is declared *outside* all functions, so it has file scope ([5.5](#55-scopes-in-c)) and every function below can use it. The declaration ends with `;` and creates a type, not a variable.
- Changing one field, such as `bananas.name = "B";`, leaves the others as they were.

> **Exam Trap:** After the declaration, a list in braces alone is an **error** (*expected expression*).

**Mistake**

```c
bananas = {"B", 20, 15.0};                  /* does not compile */
```

A list in braces on its own can only give a new variable its first values, in the declaration itself.

**Fix**

```c
bananas = (struct Fruit){"B", 20, 15.0};
```

> **Note:** The lecture calls this a type cast, and the error a decision of the compiler's authors. It is a rule of the language: a list in braces may only initialise a new variable. A type in brackets followed by braces is called a *compound literal*. It looks like a cast, but it creates a new, unnamed structure, which is then copied.

#### How big is a structure?

`struct Fruit` has a pointer (8 bytes), an `int` (4) and a `float` (4). `sizeof` gives 16, the exact sum. That does not always happen:

```c
#include <stdio.h>

int main(void) {
  struct Dummy {
    char a;
    short b;
    int c;
    float d;
    double e;
  } x;
  struct Reordered {
    char a;
    int c;
    short b;
    double e;
    float d;
  } y;
  printf("Size of Dummy: %zu\n", sizeof(x));
  printf("Size of Reordered: %zu\n", sizeof(y));
  return 0;
}
```

Output:

```text
Size of Dummy: 24
Size of Reordered: 32
```

The fields add up to $1 + 2 + 4 + 4 + 8 = 19$ bytes. Each field must start at a multiple of its own size, so the compiler leaves gaps. Nothing guarantees what the gap bytes contain. The second order takes a third more memory than the first (32 bytes against 24), for the same 19 bytes of data.

**First order** (addresses counted from the start of the structure):

| Field | Size | Starts at | Gap before it |
|---|---|---|---|
| `char a` | 1 | 0 | – |
| `short b` | 2 | 2 | 1 |
| `int c` | 4 | 4 | 0 |
| `float d` | 4 | 8 | 0 |
| `double e` | 8 | **16** | **4** (12 is not a multiple of 8) |
| End | | 24 | |

**Second order**

| Field | Size | Starts at | Gap before it |
|---|---|---|---|
| `char a` | 1 | 0 | – |
| `int c` | 4 | 4 | 3 |
| `short b` | 2 | 8 | 0 |
| `double e` | 8 | 16 | 6 |
| `float d` | 4 | 24 | 0 |
| End | | 28, filled up to **32** | 4 at the end |

*(Added)* The 4 bytes at the end are needed because the structure's own size must be a multiple of 8. Otherwise the `double` in the next element of an array would be out of place.

![Byte layout of both structures. The first has gaps of 1 and 4 bytes and takes 24 bytes. The second has gaps of 3, 6 and 4 bytes and takes 32.](figures/w8-struct-gaps.svg)

<!-- visual: drag the five fields into a different order and watch the gaps and the total size change -->

> **Key Insight:** The order of the fields does not change what a program does, but it can change how much memory it uses. *(Added)* Putting the largest fields first usually wastes least.

Think about readability first, and about field order only when memory or speed really matters. Never rely on exact positions, because another compiler or machine may choose differently.

**The first field has the same address as the structure.** Here `&x` and `&x.a` are equal. Some programs use this to imitate object-oriented programming.

> **Note:** The lecture advises against relying on it, since a compiler could store extra information first. In fact the C standard guarantees that there is no gap before the first field. The advice still holds for readability.

**In short**

- A dot picks a field: `apples.price`.
- Fields can be filled one by one, by position or by name.
- Padding keeps each field aligned, so the order of the fields can change the size.
- Use `sizeof`. Never add up the fields yourself.

### 8.3 Examples of Struct - II

Lectures: [8.3 Examples of Struct - II](https://www.youtube.com/watch?v=ftPM3sMTsio)

This section passes structures to functions, copies and compares them, and stores a function in one. It uses `struct Fruit` from [8.2](#82-examples-of-struct---i) and pass by value from [5.2](#52-functions-in-c).

#### By value or by pointer

```c
#include <stdio.h>

struct Fruit {
  char *name;
  int quantity;
  float price;
};

void print_info(struct Fruit x) {
  printf("There are %d of type %s costing %f each\n", x.quantity, x.name,
         x.price);
}

void print_ptr_info(struct Fruit *x) {
  printf("There are %d of type %s costing %f each\n", (*x).quantity, x->name,
         x->price);
}

int main(void) {
  struct Fruit apples = (struct Fruit){"Apples", 10, 25.9};
  print_info(apples);
  struct Fruit bananas = (struct Fruit){"Bananas", 20, 30.0};
  print_ptr_info(&bananas);
  return 0;
}
```

Output:

```text
There are 10 of type Apples costing 25.900000 each
There are 20 of type Bananas costing 30.000000 each
```

| | `print_info(apples)` | `print_ptr_info(&bananas)` |
|---|---|---|
| What is copied into the new stack frame | The **whole structure** | One **address** (8 bytes) |
| Cost for a large structure | High: perhaps hundreds of bytes | Always small |
| Can the function change the original? | No | Yes |

A structure that contains an array can easily be hundreds of bytes long. Copying it only to print it is wasteful.

**The arrow.** `(*x).quantity` means: follow the pointer, then take the field. The brackets are needed, because `*x.quantity` would be read as `*(x.quantity)`. This is so common that C has a shorter form:

$$\texttt{x->quantity} \equiv \texttt{(*x).quantity}$$

> **Exam Trap:** Use `.` with a structure and `->` with a *pointer* to a structure.

> **Best Practice:** *(Added)* If the function should only read, write `const struct Fruit *x`, so that the compiler rejects changes.

Functions may also return structures. That is the clean way to return several values, which [5.2](#52-functions-in-c) lacked.

#### Two types with one name

If a function declares its own `struct Fruit` with exactly the same fields and passes one to `print_info`, the compiler reports:

```text
error: passing 'struct Fruit' to parameter of incompatible type 'struct Fruit'
```

The two have the same name but are **different types**. The inner declaration hides the outer one ([5.5](#55-scopes-in-c)), and `print_info` knows only the outer one. Declare each structure once, at file scope.

#### Copying

```c
struct Fruit bananas = apples;    // copies all fields
bananas.name = "Banana";
bananas.quantity = 30;            // price stays as it was in apples
```

This is a handy way to start from one record and change a few fields. `apples` does not change.

**An array inside a structure is copied too.** The lecture calls this a deep copy:

```c
#include <stdio.h>

int main(void) {
  struct Dummy {
    char a;
    int b[4];
  } x = {'A', {1, 2, 3, 4}};

  struct Dummy y = x;
  for (int i = 0; i < 4; i++) {
    y.b[i] = i * i;
  }
  for (int i = 0; i < 4; i++) {
    printf("x.b[%d] = %d, y.b[%d] = %d\n", i, x.b[i], i, y.b[i]);
  }
  return 0;
}
```

Output:

```text
x.b[0] = 1, y.b[0] = 0
x.b[1] = 2, y.b[1] = 1
x.b[2] = 3, y.b[2] = 4
x.b[3] = 4, y.b[3] = 9
```

| Field declared as | What `y = x` copies | Is the data shared afterwards? |
|---|---|---|
| `int b[4];` | All four numbers | No |
| `int *b;` | Only the address | **Yes** |

The second case becomes important once memory is requested with `malloc`.

![With an array field, x and y each have their own four numbers. With a pointer field, both hold an address that leads to the same four numbers.](figures/w8-copies.svg)

<!-- visual: copy a struct whose field is an array, then one whose field is a pointer; change y and see whether x changes -->

#### Comparing

`if (apples == bananas)` does not compile. Write a function that takes two structures, compares each field and returns 1 or 0.

*(Added)* For `struct Fruit` it could be:

```c
int same_fruit(struct Fruit p, struct Fruit q) {
  return strcmp(p.name, q.name) == 0 && p.quantity == q.quantity
         && p.price == q.price;
}
```

The names need `strcmp` ([7.6](#76-string-functions)), because `p.name == q.name` compares only addresses.

#### Pointers to functions

A function is a set of instructions stored in memory ([5.3](#53-what-is-a-runtime)), so it has an address too, and a pointer can hold it.

```c
#include <stdio.h>

void meow() { printf("Meow\n"); }
void bark() { printf("Bark\n"); }

int main(void) {
  struct animal {
    char *name;
    void (*speak)();
  } cat, dog;

  cat.name = "Cat";
  dog.name = "Dog";
  cat.speak = meow;
  dog.speak = bark;

  cat.speak();
  dog.speak();
  return 0;
}
```

Output:

```text
Meow
Bark
```

| Line | What it does |
|---|---|
| `void meow() { printf("Meow\n"); }` | An ordinary function. Its instructions have an address |
| `void (*speak)();` | Declares the field `speak` as a pointer to a function |
| `cat.speak = meow;` | Stores the address of `meow`. There are **no** brackets after `meow`, because `meow()` would *call* it |
| `cat.speak();` | Calls whichever function is stored there |

> **Correction:** The lecture describes `speak` as a "void star" pointer that says nothing about the return value. Its type does say something: `void (*speak)()` points to a function that **returns nothing**. `void *` is a different type.

The same call, `speak()`, now behaves differently for each animal. This is the basic idea of **object-oriented programming**, where each object has a table of its functions, called *methods*. The lecturer advises against building C programs this way, since readers do not expect it. If you need objects, use a language made for them.

**In short**

- Passing a structure copies all of it. Passing a pointer copies only an address.
- `x->quantity` is short for `(*x).quantity`.
- An array inside a structure is copied with it, but data behind a pointer is not.
- A pointer can also hold the address of a function.

### 8.4 Typedef in C

Lectures: [8.4 Typedef in C](https://www.youtube.com/watch?v=OUqwsQxciFk)

Writing `struct Fruit` every time ([8.2](#82-examples-of-struct---i)) is long. **`typedef`** gives a type a new name.

#### Three ways to write it

```c
#include <stdio.h>

int main(void) {
  // In two steps
  struct D1 {
    int x;
  };
  typedef struct D1 D1;
  D1 x = (D1){10};
  printf("inside x: %d\n", x.x);

  // In one step
  typedef struct D2 {
    int x;
  } D2;
  D2 y = {20};
  printf("inside y: %d\n", y.x);

  // Without a structure name: an anonymous struct
  typedef struct {
    int x;
  } D3;
  D3 z = (D3){30};
  printf("inside z: %d\n", z.x);
  return 0;
}
```

Output:

```text
inside x: 10
inside y: 20
inside z: 30
```

**The pattern:** `typedef` *existing type* *new name* `;`. For simple types and structures the new name comes last. *(Added)* This is not true of every type: in `typedef int Row[5];` the new name is `Row`, in the middle.

- `D1 x` now replaces `struct D1 x`.
- `x.x` is allowed. The variable `x` and its field `x` are different things.
- `D2 y = 20;` is an error. `y` is a structure, so its value needs braces, even with only one field.

*(Added)* The anonymous form cannot contain a pointer to its own type, because it has no name to refer to. Linked lists need a named structure.

#### Where to put it

Inside a function, only that function can use the new name. Usually a `typedef` belongs at file scope or in a header, so that the whole program shares one definition. This also avoids the "two types with one name" problem of [8.3](#83-examples-of-struct---ii).

`typedef` can be used well or badly:

- `Fruit x;` tells the reader something. `D1 x;` tells nothing.
- Document your types and follow one naming style.

#### Renaming a basic type

```c
typedef int my_number;
my_number a = 10;
```

This works, and `a` behaves like an `int`. But it makes the program *harder* to read. Is `my_number` whole or fractional? Can it be negative? How large may it get? The reader has to look it up.

It helps in one case: when the type may have to change later. If a program uses `typedef double my_number;` throughout, one edited line switches everything to `float`, or to the 16-bit floats of some graphics processors.

> **Exam Trap:** `typedef` creates a new *name*, not a new kind of data, although the lecture speaks of a "new type". The compiler treats `my_number` and `int` as the same type.

*(Added)* Changing the type does not change format codes such as `%d`, so check those too.

**In short**

- `typedef` gives an existing type a new name.
- `typedef struct { … } Fruit;` lets you write `Fruit x;`.
- It is a new name, not a new kind of data.
- Choose names that tell the reader something.

### 8.5 Union in C

Lectures: [8.5 Union in C](https://www.youtube.com/watch?v=ezY1rQph94I)

A structure ([8.1](#81-introduction-to-struct-in-c)) gives each field its own place.

> **Definition: union.** A type whose fields all share the **same** place in memory.

#### The idea

Four bytes in memory could be an `int`, a `float`, four characters or two `short` values. Nothing in memory says which. [6.4](#64-pointers--variables) switched between such views with pointer casts. A union does it more neatly.

```c
union foo2 {
  int x;
  short y;
} b;
```

| | `struct` | `union` |
|---|---|---|
| Fields | One after another | On top of each other |
| Size | At least the sum of the fields | *(Added)* That of the largest field, plus any padding |
| Writing one field | Leaves the others alone | Changes the others |

(`foo` and `bar` are old in-jokes among programmers: names used when the name does not matter.)

With `union { int x; int y; } a;`, setting `a.x` also sets `a.y`. The addresses `&a.x` and `&a.y` are equal: it is one place with two names.

<!-- visual: four bytes shown as int, short, char[4] and float at once; edit one view and see the others change -->

#### An `int` and a `short`

```c
#include <stdio.h>

int main(void) {
  union foo2 {
    int x;
    short y;
  } b;
  b.x = 0x12345678;
  printf("b.x = %#x and b.y = %#x\n", b.x, b.y);
  b.y = 0xabcd;
  printf("b.x = %#x and b.y = %#x\n", b.x, b.y);
  return 0;
}
```

Output:

```text
b.x = 0x12345678 and b.y = 0x5678
b.x = 0x1234abcd and b.y = 0xffffabcd
```

- **First line.** The machine is little endian ([6.2](#62-endianness)), so the lowest two bytes hold `78` and `56`. As a `short` they are `0x5678`.
- **Second line.** Writing `y` replaced those two bytes. The top half of `x` is untouched.
- **Why `0xffffabcd`?** `0xabcd` as a signed 16-bit number starts with a 1 bit, so it is negative. When `printf` receives it, it is widened to 32 bits, and the sign bit is copied into the new places (**sign extension**).
- `%#x` prints hex with `0x` in front.

![Bytes 78 56 34 12 at addresses 0 to 3. The int x uses all four. The short y uses the first two, so it is 0x5678.](figures/w8-union.svg)

*The memory after the first assignment.*

#### Text and an integer

```c
#include <stdio.h>
#include <string.h>

int main(void) {
  union foo3 {
    int x;
    char c[4];
  } c;
  strcpy(c.c, "Hol");
  printf("c = %s and x = %#x\n", c.c, c.x);
  return 0;
}
```

Output:

```text
c = Hol and x = 0x6c6f48
```

Read the number from the right: `48` = H, `6f` = o, `6c` = l, and the `\0` is the top byte, 00.

> **Exam Trap:** The lecture first copies `"Hola"`, and the compiler warns that this always overflows. The text has 4 letters **plus** the `\0`, which is 5 bytes, and the array has 4. The run still printed `Hola` and `0x616c6f48`, which is luck. A second warning came from the missing `#include <string.h>`.

#### Looking inside a `float`

```c
#include <stdio.h>

int main(void) {
  union foo4 {
    int x;
    float y;
  } d;
  d.y = 3.14159;
  printf("y = %f and x = %#x\n", d.y, d.x);
  return 0;
}
```

Output:

```text
y = 3.141590 and x = 0x40490fd0
```

`x` shows the sign, exponent and mantissa bits of [2.3](#23-floating-point-representation) directly. *(Added)* C allows this use of a union, while the pointer cast in [6.4](#64-pointers--variables) is not guaranteed to work.

> **Key Insight:** A union does not convert anything. It lets you read the same bits under another type.

**In short**

- All fields of a union share the same memory.
- Writing one field changes the others.
- A union converts nothing. It reads the same bits as another type.

### 8.6 Enum in C

Lectures: [8.6 Enum in C](https://www.youtube.com/watch?v=t0PNLfaQOw8)

> **Definition: enumerated type.** A type that gives names to a set of whole numbers.

Its purpose is readable code.

#### Names for numbers

```c
#include <stdio.h>

int main(void) {
  typedef enum { MON, TUE, WED, THU, FRI, SAT, SUN } DaysOfWeek;
  DaysOfWeek x, y;
  x = MON;
  y = FRI;
  printf("x is %d, y is %d\n", x, y);
  return 0;
}
```

Output:

```text
x is 0, y is 4
```

- The compiler numbers the names from 0: `MON` = 0, `TUE` = 1, and so on to `SUN` = 6.
- `MON` is a **token**, which means one piece of the source code. The compiler treats it as a number. It is **not a string**. It has no quotes, and capitals matter.
- `printf` can show only the number. The word is not in the finished program, though a *debugger* can usually show it.
- `typedef` ([8.4](#84-typedef-in-c)) is optional here.

#### Choosing the numbers

| Declaration | MON | TUE | WED | THU | FRI | SAT | SUN |
|---|---|---|---|---|---|---|---|
| `{ MON, TUE, WED, THU, FRI, SAT, SUN }` | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| `{ MON, TUE, WED=20, THU, FRI, … }` | 0 | 1 | 20 | 21 | 22 | 23 | 24 |
| `{ MON, TUE, WED=20, THU, FRI=0, … }` | 0 | 1 | 20 | 21 | **0** | 1 | 2 |

Counting continues from the last number given. In the third row `FRI == MON` is true, which is legal and surely a mistake.

**Nothing is checked.** `x = 200;` is accepted, although no day has that number.

#### Where it helps: `switch`

```c
switch (x) {
case MON:
  printf("Back to work...\n");
  break;
case TUE:
  printf("Only 4 days to the weekend\n");
  break;
case FRI:
  printf("Party time!\n");
  break;
}
```

`case FRI:` is far clearer than `case 4:`, and simpler than comparing strings. The compiler also warns that `WED`, `THU`, `SAT` and `SUN` are not handled, which can show that you forgot a case.

> **Exam Trap:** An `enum` improves readability. It does not protect you from wrong values.

#### The four custom types compared

| | Use it when |
|---|---|
| `struct` | Several facts belong to one thing |
| `typedef` | A type needs a shorter or clearer name |
| `union` | The same memory must be read in different ways |
| `enum` | A value is one of a small set of named options |

**In short**

- An `enum` gives names to whole numbers, counting from 0 unless you say otherwise.
- It makes code readable, above all in a `switch`.
- The names are not strings, and wrong values are not rejected.

### Week 8 check

1. What advantage has an array of structures over three separate arrays? *([8.1](#81-introduction-to-struct-in-c))*
2. Give the size of `struct { char p; double q; char r; }` on a typical 64-bit machine, explain the gaps and make it smaller. Why is `apples = {"Apple", 5, 20.0};` an error after the declaration, and what are two ways to do it? *([8.2](#82-examples-of-struct---i))*
3. When is it better to pass a structure by pointer? What does `->` mean? *([8.3](#83-examples-of-struct---ii))*
4. After `y = x;`, when does changing `y` also affect data seen through `x`? *([8.3](#83-examples-of-struct---ii))*
5. What is the difference between `cat.speak = meow;` and `cat.speak();`? *([8.3](#83-examples-of-struct---ii))*
6. Write a `typedef` for an anonymous structure `Point` with two `float` fields. *([8.4](#84-typedef-in-c))*
7. A union has an `int` and a `char[4]`. What happens to the `int` when the text changes? *([8.5](#85-union-in-c))*
8. What are the values of `C` and `D` in `enum { A, B=5, C, D=2, E }`? And of `E`? *([8.6](#86-enum-in-c))*

---

## Week 9: Dynamic Memory and Multidimensional Arrays

*Lectures: [9.1 Heap and Stack Frames](https://www.youtube.com/watch?v=ruHSOURbGiM) · [9.2 Dynamic Memory Allocation in C](https://www.youtube.com/watch?v=eUSzDTn3dVw) · [9.3 Examples of Dynamic Memory Allocation - I](https://www.youtube.com/watch?v=tSxaHyukmIU) · [9.4 Examples of Dynamic Memory Allocation - II](https://www.youtube.com/watch?v=9COFiApM42U) · [9.5 Multidimensional Arrays in C](https://www.youtube.com/watch?v=C19W3F-p6YY)*

### 9.1 Heap and Stack Frames

Lectures: [9.1 Heap and Stack Frames](https://www.youtube.com/watch?v=ruHSOURbGiM)

So far the compiler decided how much memory each variable needs. This week a program asks for memory while it is running. This section reviews the memory areas from [5.3](#53-what-is-a-runtime) and [6.4](#64-pointers--variables) that make this possible.

#### The areas of memory

Addresses run from low (starting near 0) to high. A running program uses several separate areas:

| Area | Contents | Lifetime |
|---|---|---|
| **Code** | Machine instructions, one copy per function | Whole program |
| **Constant data** | Strings such as `"Hello world"`, other fixed values | Whole program |
| **Stack** | One stack frame per running function call: its local variables | Until the function returns |
| **Global and `static` variables** | Values that must survive between calls | Whole program |
| **Heap** | Memory requested while the program runs | Until it is released |

**Why are strings kept away from the code?** The letters of "Hello world" are binary numbers too. If the program counter ran into them, the processor would try to execute them as instructions, with useless results or a crash.

**Who chooses the addresses?**

1. The **linker** joins the compiled parts into one executable and says what belongs in which area.
2. The **operating system** loads it and sets up each area.

So the final addresses are unknown while you write or compile. Programs are often compiled as **position-independent code**, which works anywhere in memory. The addresses a program sees are also only **virtual addresses**, which the operating system maps to real memory. This keeps programs apart: one program cannot reach another's memory. *Inside* one program, C gives little protection.

<!-- visual: a memory column with the five areas; stepping through a small program shows frames appear and vanish while globals stay -->

#### Local and `static` variables compared

```c
void func() {
  int a;
  static int b;
}

int main(void) {
  func();
  func();
}
```

| | `int a` | `static int b` |
|---|---|---|
| Where | In the stack frame | In the area for persistent data |
| Second call | A new `a`, perhaps at another address, with no link to the old value | The **same** `b`, with its last value |
| After the function returns | Gone | Still there |
| Usable from other functions | No | No: only its *lifetime* is long, not its scope ([5.5](#55-scopes-in-c)) |

`a` may happen to get the same address twice, because a released frame is reused by later calls. Nothing guarantees it. The code of `func` exists only once, however often it is called.

> **Correction:** The lecture says that global and `static` variables are stored in the *heap*. As explained in [6.4](#64-pointers--variables), they normally have an area of their own, the data segment. The heap is for memory requested while the program runs. The lecture's point is still right: both lie outside the stack and survive function calls.

#### Compile time and run time

| | Static (compile time) | Dynamic (run time) |
|---|---|---|
| Decided | Once, when the program is compiled | Each time the program runs |
| Examples | Global variables, `static` variables | Memory requested with `malloc` |
| You reach it through | A variable name | A **pointer** |

"Runtime" has two meanings:

- **When:** the time during which the program is running.
- **What:** the **C runtime** ([5.3](#53-what-is-a-runtime)), the ready-made library code, such as `printf`, that works with your program.

To get dynamic memory, a program calls a function of the C runtime and receives a pointer to a piece of the heap. There is no variable name for that memory, so pointers are the only way to use it.

**In short**

- A program's memory has areas for code, constants, the stack, global variables and the heap.
- A `static` local variable keeps its value between calls, but only its function can use it.
- Heap memory has no variable name. You reach it through a pointer.

### 9.2 Dynamic Memory Allocation in C

Lectures: [9.2 Dynamic Memory Allocation in C](https://www.youtube.com/watch?v=eUSzDTn3dVw)

This section explains the functions that request and release heap memory, which [9.1](#91-heap-and-stack-frames) introduced. Using them is called **dynamic** or **manual memory allocation**, because your program must do the releasing itself.

#### Requesting memory: `malloc`

`malloc` (*memory allocate*) is a library function. You tell it **how many bytes** you need:

- One `int`: 4 bytes.
- A million `int` values: 4 million bytes, about 4 MB.

The runtime obtains the memory from the operating system, reserves it and returns a **pointer** to its first byte. If it cannot, for example because you asked for 40 terabytes, it returns **`NULL`**.

`NULL` is a pointer value that means "points to nothing". By convention it is written as 0. Following it is an error, and usually ends the program at once with a memory violation.

> **Exam Trap:** Always check the result of `malloc` against `NULL` before using it.

#### Owning memory

A successful request makes that block yours until you release it or the program ends.

- **Asking again and again without releasing** slowly uses up the system's memory. *(Added)* This is called a **memory leak**. The operating system will finally end the program to protect itself.
- **Using memory you never requested** is possible. A pointer may happen to point into the heap, and C does not stop you. It is very unsafe. It is like sitting in a reserved train compartment without a ticket: all is well until the owner of the seat arrives.

#### Releasing memory: `free`

`free(p);` gives the block back for later use. You pass only the pointer. The runtime has recorded how many bytes belong to it.

#### Fragmentation

1. Request blocks A, B and C. They usually end up next to each other.
2. Release B. A and C stay where they are, because moving them would make your pointers wrong. A hole remains.
3. Request another block:

| Size of the new block | What happens |
|---|---|
| Exactly as large as B | It fits the hole perfectly |
| Smaller | It fits, but a smaller, less useful hole remains |
| Larger | It does not fit and must go elsewhere. The hole stays |

After many such steps there are many holes.

> **Definition: fragmentation.** Free memory is broken into pieces that are too small to be useful.

![Blocks A, B and C lie next to each other. B is released and leaves a hole of 50 bytes. A new block D of 60 bytes does not fit there and goes after C.](figures/w9-fragmentation.svg)

*Our own numbers.*

There may be enough free memory in total, but no single piece that is large enough.

<!-- visual: request and free blocks of chosen sizes in a memory bar and watch holes form -->

> **Correction:** The lecture suggests that the operating system might move a block to close the holes. It can rearrange *physical* memory unseen, but it does not change the addresses your program uses, because your pointers would then be wrong. In C, a block you received stays at its address until you release or resize it.

#### Two related functions

| Function | What it does | Remember |
|---|---|---|
| `malloc(bytes)` | Reserves memory | Contents are unknown |
| `calloc(count, size)` | Reserves `count` elements of `size` bytes and sets them all to **0** | Setting a billion elements to 0 takes about a second, which is wasted if you do not need it |
| `realloc(p, bytes)` | Changes the size of an existing block | May have to **copy** the data to a new place and return a new address |

`realloc` is useful when an array or string must grow. If the memory just behind the block is free, it can simply be extended. The course does not use `calloc` and `realloc` further.

*(Added)* After a successful `realloc`, use only the pointer it returns. The old one may no longer be valid. If it fails, it returns `NULL` and the old block stays valid, so do not overwrite your only pointer: store the result in a second one and check it first.

#### The size is your job

The runtime knows the size of a block, but only so that `free` works. Your program cannot ask for it:

- `sizeof(p)` gives the size of the *pointer*, 8 bytes, not of the array ([7.5](#75-strings-in-c) shows the same effect with strings).
- No index is checked.

> **Best Practice:** Keep the number of elements in a variable of your own, next to the pointer.

**In short**

- `malloc` takes a number of **bytes** and returns a pointer, or `NULL` if it fails.
- Every block you request should be released once with `free`.
- Many requests and releases leave small holes. This is fragmentation.
- Your program must remember how many elements a block holds.

### 9.3 Examples of Dynamic Memory Allocation - I

Lectures: [9.3 Examples of Dynamic Memory Allocation - I](https://www.youtube.com/watch?v=tSxaHyukmIU)

This section uses `malloc` and `free` from [9.2](#92-dynamic-memory-allocation-in-c) and prints addresses to show where everything lies.

#### An uninitialised pointer

`int *p;` creates a pointer with an **unknown** value, just as `int a;` creates an unknown number. In the lecture, printing it showed a large meaningless address. The uninitialised `b` in the same program happened to be 0, so you cannot even rely on seeing nonsense. Checking tools (*linters*) may warn you.

This is worse than `NULL`. Following `NULL` stops the program at once, so you notice the mistake. A random address may be valid by accident, and then the bug stays hidden until some other day. Give every variable a value when you declare it. *(Added)* For a pointer without a target yet, write `int *p = NULL;`.

#### Request, use, release

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
  int *p = (int *)malloc(20 * sizeof(int));
  if (p == NULL) {
    printf("Not enough memory\n");
    return 1;
  }
  for (int i = 0; i < 20; i++) {
    p[i] = 0;
  }
  p[0] = 20;
  p[5] = 50;
  for (int i = 0; i < 7; i++) {
    printf("%d: %d\n", i, p[i]);   // p[i] is the same as *(p+i)
  }
  free(p);
  return 0;
}
```

Output:

```text
0: 20
1: 0
2: 0
3: 0
4: 0
5: 50
6: 0
```

| Line | What it does |
|---|---|
| `#include <stdlib.h>` | Declares `malloc` and `free` |
| `int *p = (int *)malloc(20 * sizeof(int));` | Requests $20 \times 4 = 80$ bytes. `malloc` counts bytes, not elements. It returns a `void *`, an address without a type, and `(int *)` turns that into a pointer to `int`. Pointer arithmetic ([7.3](#73-pointer-arithmetic)) needs the type to know the step size |
| `if (p == NULL)` | Checks that the request was accepted |
| `p[i] = 0;` | Uses the block like an array |
| `free(p);` | Gives the block back |

(The lecture's version does not set the elements to 0. Its other elements printed as 0, but that was luck. `malloc` promises nothing about the contents.)

> **Correction:** The lecture says that the compiler complains without the cast. In C, a `void *` is converted automatically, so `int *p = malloc(80);` is correct too. The cast is needed in C++.

#### Three mistakes the compiler does not catch

| Mistake | In the lecture | In general |
|---|---|---|
| **Reading past the end:** printing 30 elements of 20 | Garbage values after the 20th | May also crash |
| **Use after free:** `free(p); p[1] = 30;` | It worked, but other elements had changed. The lecturer's guess: `free` or another function had written into the block | Data is silently overwritten |
| **Double free:** `free(p); free(p);` | The *runtime* stopped with "double free detected" | Can damage other data and open security holes |

After `free(p)`, the pointer still holds the **old address**. The memory is just no longer yours.

> **Note:** The lecture says that a double free is "not technically an error". The C standard calls it undefined behaviour, so treat it as an error always.

**Mistake**

```c
free(p);
p[1] = 30;      /* this memory is no longer yours */
```

It compiles, and may even seem to work.

**Fix**

```c
p[1] = 30;      /* use it first */
free(p);
p = NULL;
```

*(Added)* Setting `p` to `NULL` straight after `free(p);` helps. A later use then fails at once, and `free(NULL)` does nothing.

> **Best Practice:** Keep it simple: request memory, use it, release it once when you are finished.

#### Where does everything live?

The lecture declares these inside one function and prints the addresses:

```c
int a[5];
int *b;
b = (int *)malloc(20);        // 20 bytes: room for 5 ints, not 20
short c;
char d;
int e;
char *s = "Hello";
short *ss = malloc(10);
```

| Printed | What it is | Area | Address in the lecture |
|---|---|---|---|
| `a`, `&c`, `&d`, `&e` | Local variables | Stack | Close together: ends in …300, …2fe, …2fd, …2f8 |
| `&b` | The pointer variable *itself* | Stack | 8 bytes below `a` |
| `b`, `ss` | Memory from `malloc` | Heap | Both close together, far from the stack |
| `s` | The text `"Hello"` | Constant data | Different from all the others |

> **Critical Distinction:** `b` and `&b` are different addresses. `&b` is where the pointer is stored (stack). `b` is where it *points* (heap). Calling `malloc` changes `b`, but never `&b`.

![On the stack, the variable b holds an address. It leads to a block of five ints on the heap.](figures/w9-pointer-to-heap.svg)

For the array, `a` and `&a` give the same address ([7.2](#72-introduction-to-arrays---part-ii)).

`e` lies at …2f8, not directly below `d` at …2fd, because an `int` must start at a multiple of 4 ([6.3](#63-alignment)).

> **Correction:** The lecture explains the falling order of the stack addresses by the little-endian system. Endianness ([6.2](#62-endianness)) only concerns the bytes *inside* one value. The order of variables is the compiler's choice, and it can change with other settings.

<!-- visual: the table above as a memory map; clicking a variable shows its area and an arrow from b to the heap -->

**In short**

- Request memory, check for `NULL`, use it, and release it once.
- After `free(p)`, `p` still holds the old address, but the memory is no longer yours.
- The pointer itself is on the stack, and the block it points to is on the heap.
- The compiler does not catch heap mistakes.

### 9.4 Examples of Dynamic Memory Allocation - II

Lectures: [9.4 Examples of Dynamic Memory Allocation - II](https://www.youtube.com/watch?v=9COFiApM42U)

The stack is limited in size. This section shows what happens when an array is too large for it, and what the heap of [9.2](#92-dynamic-memory-allocation-in-c) can do instead.

#### Large arrays on the stack

```c
int A[1000000] = {0};
int B[1000000];
```

Each array needs $10^6 \times 4 = 4$ million bytes. The lecture's program works, and the addresses of `A` and `B` differ by exactly 4,000,000.

With **10 million** elements each, it prints nothing at all. Run in the shell with `./main`, it says:

```text
Segmentation fault (core dumped)
```

The stack was too small, and the program failed as soon as it entered the function, before the first `printf`. The stack can grow a little on demand, but only up to a limit, which depends on the operating system and its settings. *(Added)* On Linux it is usually 8 MB, which fits this result.

#### The same array on the heap

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
  const int Nmax = 10000000;
  int *C = (int *)malloc(sizeof(int) * Nmax);
  if (C == NULL) {
    printf("Not enough memory\n");
    return 1;
  }
  for (int i = 0; i < Nmax; i++) {
    C[i] = i % 100;
  }
  printf("C[%d] = %d\n", Nmax - 1, C[Nmax - 1]);
  free(C);
  return 0;
}
```

Output:

```text
C[9999999] = 99
```

> **Note:** The lecture stores `i * i`, which is too large for an `int` from $i = 46341$ on, so it prints strange values such as -729379967. These notes store `i % 100` to avoid that overflow ([2.2](#22-negative-number-and-hexadecimal-representation)). The memory result is the same.

What the lecture found:

| Elements | Memory | Stack | Heap |
|---|---|---|---|
| 1 million | 4 MB | Works | Works |
| 10 million | 40 MB | Segmentation fault | Works |
| 100 million | 400 MB | – | Works, with a noticeable pause for the calculation |
| 1 billion | 4 GB | – | `malloc` succeeds, then the program is **Killed** while filling the array |

#### Why did `malloc` succeed and the program still fail?

Many operating systems **overcommit**: they promise more memory than they have. Programs often request large arrays and use only part, and other programs may finish in the meantime. The real memory is handed over only when you *use* it. If there is none left at that moment, the operating system ends the program, and the shell shows `Killed`.

> **Key Insight:** A pointer that is not `NULL` means that the request was accepted. It does not guarantee that all of the memory can be used.

<!-- visual: a slider for the number of elements with a stack bar and a heap bar, showing which one overflows -->

**In short**

- A local array of 40 MB overflows the stack. The same array fits on the heap.
- The system may promise more memory than it has.
- So a successful `malloc` is no guarantee that all the memory can be used.

### 9.5 Multidimensional Arrays in C

Lectures: [9.5 Multidimensional Arrays in C](https://www.youtube.com/watch?v=C19W3F-p6YY)

Memory is one long line of addresses, but a matrix has rows *and* columns. This section fits one into the other, using the pointer arithmetic of [7.3](#73-pointer-arithmetic).

#### Row by row or column by column

A matrix with 3 rows and 3 columns must be flattened:

| Order | Sequence in memory | Used by |
|---|---|---|
| **Row-major** | $a_{00}\,a_{01}\,a_{02}\;\;a_{10}\,a_{11}\,a_{12}\;\;a_{20}\,a_{21}\,a_{22}$ | **C** |
| **Column-major** | $a_{00}\,a_{10}\,a_{20}\;\;a_{01}\,a_{11}\,a_{21}\;\;a_{02}\,a_{12}\,a_{22}$ | Fortran |

Neither is more correct. Problems come only when data or functions from one language are used with the other.

#### The index formula

To find an element from its row and column:

$$\texttt{A[i][j]} \;=\; \texttt{*(A + i*C + j)}$$

| Symbol | Meaning |
|---|---|
| $i$, $j$ | The row and the column, both counted from 0 |
| $C$ | The number of columns |
| $A$ | The address of the first element |

To reach row `i`, skip `i` full rows of `C` elements. Then move `j` further.

**Example.** With 5 columns, element `[1][3]` is at position $1 \times 5 + 3 = 8$.

![Two rows of five elements and the same ten elements in one line of memory, row 0 first. Element 1,3 is at position 8.](figures/w9-row-major.svg)

The compiler needs `C` for this, so it must know the number of *columns*. The number of rows does not appear in the formula.

<!-- visual: a grid beside a flat strip of memory; choosing i and j highlights the cell in both and shows i*C + j -->

#### A two-dimensional array

```c
#include <stdio.h>

int main(void) {
  int A[2][5] = {{1, 2, 3, 4, 5}, {6, 7, 8, 9, 10}};
  int *B = &A[0][0];
  for (int i = 0; i < 2; i++) {
    for (int j = 0; j < 5; j++) {
      printf("[%d][%d]: %d %d\n", i, j, A[i][j], *(B + i * 5 + j));
    }
  }
  return 0;
}
```

Output:

```text
[0][0]: 1 1
[0][1]: 2 2
[0][2]: 3 3
[0][3]: 4 4
[0][4]: 5 5
[1][0]: 6 6
[1][1]: 7 7
[1][2]: 8 8
[1][3]: 9 9
[1][4]: 10 10
```

Each row has its own braces inside the outer ones. Both ways of reading give the same values, so the formula is what C really uses.

**The addresses in the lecture** end in 1552, 1556, 1560, 1564, 1568 for row 0, and row 1 starts at 1572. That is $1552 + 5 \times 4$, directly after row 0. The array is one continuous block.

> **Note:** The lecture writes `int *B = &A;`, which gives a type warning, because `&A` is a pointer to the whole array. `&A[0][0]` has the right type and the same address.

#### Three and more dimensions

`int A[2][5][10];` can be seen as 2 planes, each with 5 rows ($R$) and 10 columns ($C$):

$$\texttt{A[i][j][k]} \;=\; \texttt{*(A + i*R*C + j*C + k)}$$

Skip `i` planes of $R \times C$ elements, then `j` rows of $C$ elements, then `k` elements.

The lecture prints the addresses of `short s[3][3][3]`. They rise by 2 each time: …8752, …8754, …8756, then …8758 for `s[0][1][0]`. The **rightmost** index changes fastest, the leftmost slowest.

#### When the size is not known in advance

**Way 1: one block and your own formula.** Request `R*C` elements with one `malloc`, then use `A[i*C + j]`. This is the most efficient way for a normal matrix.

**Way 2: an array of pointers.** `int **A` points to a list of pointers, and each of those points to one row.

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
  int R = 2, C = 5;
  int **A = (int **)malloc(R * sizeof(int *));   // R pointers
  for (int i = 0; i < R; i++) {
    A[i] = (int *)malloc(C * sizeof(int));       // one row of C ints
    for (int j = 0; j < C; j++) {
      A[i][j] = i * C + j;
    }
  }
  printf("Size of A[0]: %zu\n", sizeof(A[0]));
  printf("A[1][3] = %d\n", A[1][3]);

  for (int i = 0; i < R; i++) {
    free(A[i]);
  }
  free(A);
  return 0;
}
```

Output:

```text
Size of A[0]: 8
A[1][3] = 8
```

- The first `malloc` uses `sizeof(int *)`, because it stores pointers. The second uses `sizeof(int)`.
- `sizeof(A[0])` is 8: it is a pointer, not a row.
- *(Added)* Release the rows first and then the list of pointers. The other way round, the row addresses would be lost. A finished program would also check each `malloc`.

> **Critical Distinction:** `A[i][j]` looks the same in both cases but works differently. For `int A[2][5]` the compiler calculates `i*C + j`. For `int **A` it first reads the pointer `A[i]` and then moves `j` elements from there.

| | One block | Array of pointers |
|---|---|---|
| Rows in memory | Directly one after another | Anywhere. In the lecture, row 1 did not follow row 0 |
| Requests to `malloc` | 1 | R + 1 |
| Rows of different lengths | No | Yes |
| Best for | Ordinary matrices | Rows of varying size |

![Top: one block holds all ten numbers. Bottom: A points to a list of two pointers, and each leads to a separate row of five numbers.](figures/w9-two-layouts.svg)

*Both hold the values `i*C + j` of the program above, 0 to 9.*

<!-- visual: the two layouts side by side; following A[1][3] shows one calculation in the first and two jumps in the second -->

**In short**

- C stores a matrix row by row.
- Element `[i][j]` is at position `i*C + j`, where `C` is the number of columns.
- One block with your own formula is best for an ordinary matrix.
- An array of pointers allows rows of different lengths.

### Week 9 check

1. Which memory area holds a local variable, a `static` variable, the text `"Hi"` and memory from `malloc`? *([9.1](#91-heap-and-stack-frames))*
2. What does `malloc` return when it fails, and what must a program do about it? *([9.2](#92-dynamic-memory-allocation-in-c))*
3. Blocks of 200, 80 and 200 bytes lie next to each other. The middle one is released. Why might a request for 90 bytes not use the hole? What is this effect called? *([9.2](#92-dynamic-memory-allocation-in-c))*
4. How many bytes does `malloc(20)` reserve, and how many `int` values fit? *([9.3](#93-examples-of-dynamic-memory-allocation---i))*
5. What is the difference between `b` and `&b` after `b = malloc(20);`? Name three heap mistakes that the compiler does not report. *([9.3](#93-examples-of-dynamic-memory-allocation---i))*
6. A local array of 10 million `int` values crashes the program. Why, and what is the solution? *([9.4](#94-examples-of-dynamic-memory-allocation---ii))*
7. `int A[4][6]` starts at address 1000. What is the address of `A[2][3]`? *([9.5](#95-multidimensional-arrays-in-c))*
8. When would you choose `int **A` instead of one block? *([9.5](#95-multidimensional-arrays-in-c))*

---

## Week 10: Files and Bit Manipulation

*Lectures: [10.1 Introduction to File Handling in C](https://www.youtube.com/watch?v=irn29Wp1-I4) · [10.2 File Handling in Text Mode - I](https://www.youtube.com/watch?v=Amxdt5PX0DM) · [10.3 File Handling in Text Mode - II](https://www.youtube.com/watch?v=Ml9CmSF75Rk) · [10.4 File Handling in Binary Mode](https://www.youtube.com/watch?v=duMTAG3dj88) · [10.5 Bit Manipulation](https://www.youtube.com/watch?v=L04QHh3o92A)*

### 10.1 Introduction to File Handling in C

Lectures: [10.1 Introduction to File Handling in C](https://www.youtube.com/watch?v=irn29Wp1-I4)

Variables, the stack and the heap ([9.1](#91-heap-and-stack-frames)) all disappear when a program ends. **Files** keep data for longer. This section explains what a file is and how a C program opens one.

#### Why files are needed: the storage hierarchy

| Storage | Typical size | Speed | Keeps data without power? |
|---|---|---|---|
| Registers in the CPU | Hundreds of bytes | Fastest: one clock cycle | No |
| Cache (L1) | Kilobytes | Very fast | No |
| Dynamic RAM (DRAM) | Gigabytes | Slower | No: **volatile** |
| External storage: HDD, SSD, flash | Terabytes | Slowest | Yes: **non-volatile** or **persistent** |

An ideal CPU would reach any data in one clock cycle, and none of these levels would be needed. In reality, large storage is slow. So data travels from external storage to RAM and from RAM to the registers. Photos, videos and documents must survive a restart, so they belong on external storage.

(RAM means *random access memory*. DDR means *double data rate*. "Dynamic" describes how the memory works electrically.)

<!-- visual: the storage pyramid with size, speed and "survives power off?" for each level -->

#### The file system

External storage is far too large and too slow to manage by address. Programs may not touch it directly either. The **operating system** controls all access and offers a tidier view, the **file system**. The name comes from office filing: papers go into files, files into folders, folders into cabinets.

> **Definition: file.** A named collection of bytes on external storage. It can hold any data.

- **Folders** (directories) group files and can contain other folders, which makes a tree.
- The **path** is the full route from the starting point, the **root**, to a file.
- Files are found by **name**, not by content. "All files about dogs" needs a separate search index.
- The system limits names, for example their length and characters.

(Services such as Amazon S3 use *object storage*, which has no real folders but follows a similar idea.)

A program asks for access through **system calls**: functions of the operating system's kernel ([2.7](#27-role-of-operating-system-in-a-computer)). The system checks permissions, handles the hardware and deals with several programs wanting the same device.

#### Files in C

C describes an open file with a structure called **`FILE`**, defined in `stdio.h`. (It is one of the few names in C written in capitals.) It holds information *about* the file, such as whether it may be written and how far you have read. It is not the file's content. Such data about data is called **metadata**.

You never handle a `FILE` directly. You use a pointer to it, a **file pointer**:

```c
FILE *fp;
```

C also uses the word **stream**: a file seen as bytes that arrive one after another, with no meaning attached. Whether four bytes are an `int` or four letters is for your program to decide.

#### Opening and closing

```c
#include <stdio.h>

int main(void) {
  FILE *fp;
  if ((fp = fopen("no_test.txt", "r")) == NULL) {
    printf("Failed to open file\n");
    return 1;
  }
  printf("Opened the file\n");
  fclose(fp);
  return 0;
}
```

Output:

```text
Failed to open file
```

There is no file called `no_test.txt`. With the name of an existing file, it prints `Opened the file`.

- **`fopen(name, mode)`** opens the file. Mode `"r"` means *read*, in text mode.
- It returns a file pointer, or **`NULL`** if anything went wrong.
- **`fclose(fp)`** ends the access.

**The compact `if`.** An assignment is an expression with a value ([3.4](#34-operators-in-c)). `(fp = fopen(…)) == NULL` stores the pointer in `fp` *and* compares it with `NULL`. The inner brackets are needed.

> **Exam Trap:** Always check for `NULL`, and stop if you get it. When the lecturer removed the `return`, the program went on to `fclose(NULL)` and ended with a segmentation fault.

**What can go wrong?** The path does not exist, you lack permission, or the disk is full. A folder may even be deleted while your program is using it. Permissions say who may read, write or *execute* a file.

**Why close?** `fopen` and `fclose` belong together like `malloc` and `free` ([9.2](#92-dynamic-memory-allocation-in-c)). The operating system usually tidies up when a program ends normally, but not always properly after a crash. *(Added)* Written data may wait in memory first, and `fclose` makes sure that it reaches the file.

#### Three files that are always open

| Name | Meaning | Usually connected to |
|---|---|---|
| `stdin` | Standard input | Keyboard |
| `stdout` | Standard output | Screen |
| `stderr` | Standard error: error messages | Screen |

They give `stdio.h` its name: *standard input and output*. [10.3](#103-file-handling-in-text-mode---ii) shows why there are two outputs.

**In short**

- Files keep data after a program ends. The operating system controls access to them.
- `fopen` returns a `FILE` pointer, or `NULL` if it fails. Always check it.
- Close every file with `fclose`.
- `stdin`, `stdout` and `stderr` are always open.

### 10.2 File Handling in Text Mode - I

Lectures: [10.2 File Handling in Text Mode - I](https://www.youtube.com/watch?v=Amxdt5PX0DM)

This section reads files that contain text, using `fopen` and `fclose` from [10.1](#101-introduction-to-file-handling-in-c).

#### Text files

A **text file** holds characters in an encoding such as ASCII or Unicode ([2.4](#24-character-representation-and-encoding)), so people can read it in an editor. `main.c` is a text file. A compiled program is a **binary file**, and an editor shows it as nonsense.

**Numbers are different in the two.** In a text file, 12345678 is eight characters and takes 8 bytes. As an `int` it takes 4 bytes, like 1 or 123. (A number with 20 digits would not fit in an `int` at all. It needs 8 bytes or even more.) Reading a number from text means converting it.

#### The functions

| Task | Read from a file | Write to a file |
|---|---|---|
| One character | `fgetc` | `fputc` |
| One line or string | `fgets` | `fputs` |
| Formatted | `fscanf` | `fprintf` |

`scanf(…)` is the same as `fscanf(stdin, …)`, and `printf(…)` is the same as `fprintf(stdout, …)`. There is no short form for `stderr`.

> **Correction:** The lecture says that `gets(…)` equals `fgets(…, stdin)` and `puts(…)` equals `fputs(…, stdout)`. They are similar but not the same. `gets` drops the newline and has no size limit. That made it so dangerous that C11 removed it, so never use it. `puts` adds a newline and `fputs` does not. See [gets](https://en.cppreference.com/w/c/io/gets) and [puts](https://en.cppreference.com/w/c/io/puts).

> **Note:** The lecture says that `getc` and `fgetc` are not directly related. In fact `getc(fp)` does the same as `fgetc(fp)`, but may be built as a macro. The short form for `stdin` is `getchar()`.

#### One character at a time: `fgetc`

The examples use a file `test.txt`. To make each program complete, these notes let it write the file first ([10.3](#103-file-handling-in-text-mode---ii) explains that part).

```c
#include <stdio.h>

int main(void) {
  FILE *fp = fopen("test.txt", "w");
  if (fp == NULL) return 1;
  fputs("Hello!\n", fp);
  fclose(fp);

  if ((fp = fopen("test.txt", "r")) == NULL) {
    printf("Failed to open file\n");
    return 1;
  }
  int ch;
  while ((ch = fgetc(fp)) != EOF) {
    printf("Char: '%c'\n", ch);
  }
  printf("EOF = %d\n", EOF);
  fclose(fp);
  return 0;
}
```

Output:

```text
Char: 'H'
Char: 'e'
Char: 'l'
Char: 'l'
Char: 'o'
Char: '!'
Char: '
'
EOF = -1
```

- Each call returns the next character.
- **`EOF`** (*end of file*) is a special value, here -1. It means that there is nothing more to read, or that an error happened.
- The last character is the newline, so its quotes stand on two lines.

> **Correction:** The lecture declares `char ch;`. Use **`int ch;`**, because `fgetc` returns an `int`. With `char`, the valid byte 255 may look like `EOF` and stop the loop early. On systems where `char` is unsigned, the loop would never end. See [fgetc](https://en.cppreference.com/w/c/io/fgetc).

**Mistake**

```c
char ch;
while ((ch = fgetc(fp)) != EOF) { /* ... */ }
```

The byte 255 may look like the end of the file.

**Fix**

```c
int ch;
while ((ch = fgetc(fp)) != EOF) { /* ... */ }
```

#### One line at a time: `fgets`

```c
#include <stdio.h>
#include <string.h>

int main(void) {
  FILE *fp = fopen("test.txt", "w");
  if (fp == NULL) return 1;
  fputs("Hello world!\nAnd then again, goodbye.\n", fp);
  fputs("pi to 2 decimal places is 3.14\n", fp);
  fclose(fp);

  if ((fp = fopen("test.txt", "r")) == NULL) return 1;
  char s[1024];
  while (fgets(s, 1024, fp) != NULL) {
    printf("String: '%s' length = %zu\n", s, strlen(s));
  }
  fclose(fp);
  return 0;
}
```

Output:

```text
String: 'Hello world!
' length = 13
String: 'And then again, goodbye.
' length = 25
String: 'pi to 2 decimal places is 3.14
' length = 31
```

`fgets(s, 1024, fp)` reads into `s` until one of these happens:

- It reaches the end of a **line**. The newline is **included** in the string.
- It has read 1023 characters. *(Added)* The number 1024 includes the closing `\0`, so the array cannot overflow.
- The file ends. If nothing was read, it returns `NULL`.

**Counting the first line:** 5 letters + 1 space + 5 letters + `!` + newline = 13. A 14th byte in the array holds the `\0`.

Lines exist only in text. In a binary file, "one line" has no meaning.

#### Formatted reading: `fscanf`

`fscanf` works like `scanf`, but takes the file first.

```c
#include <stdio.h>
#include <string.h>

int main(void) {
  FILE *fp = fopen("test.txt", "w");
  if (fp == NULL) return 1;
  fputs("Hello world!\nAnd then again, goodbye.\n", fp);
  fputs("pi to 2 decimal places is 3.14\n", fp);
  fclose(fp);

  if ((fp = fopen("test.txt", "r")) == NULL) return 1;
  char s[1024];
  fscanf(fp, "%1023s", s);
  printf("Word 1: '%s' length = %zu\n", s, strlen(s));
  fscanf(fp, "%1023s", s);
  printf("Word 2: '%s' length = %zu\n", s, strlen(s));
  fgets(s, 1024, fp);
  printf("End of line: length = %zu\n", strlen(s));
  fgets(s, 1024, fp);
  printf("Line 2: length = %zu\n", strlen(s));

  int d = 0;
  float p = 0;
  int found = fscanf(fp, "pi to %d decimal places is %f", &d, &p);
  printf("Found %d values: %d and %f\n", found, d, p);
  fclose(fp);
  return 0;
}
```

Output:

```text
Word 1: 'Hello' length = 5
Word 2: 'world!' length = 6
End of line: length = 1
Line 2: length = 25
Found 2 values: 2 and 3.140000
```

1. **`%s` reads one word.** It stops at **white space**: a space, tab or newline. The white space after the word is not read. Before a word, `%s` skips any white space, and several spaces count as one.
2. **The position is remembered.** The `FILE` structure records how far you have read, and each call continues from there.
3. **The first `fgets` gets only the newline**, because the two words before it were already read.
4. **Fixed text in the format must match exactly.** `pi to`, `decimal places is` are compared with the file and skipped. `%d` and `%f` are stored.

(The `1023` in `%1023s` was added in these notes. It limits the length, as in [7.6](#76-string-functions).)

<!-- visual: the file as a strip of characters with a position marker that moves with each fgetc, fgets or fscanf call -->

**When the text does not match.** With `pie` instead of `pi` in the file, the lecture's program printed 32767 and 0.0. There was no error message: the variables just kept their old, random contents.

> **Exam Trap:** *(Added)* `fscanf` **returns the number of values it stored**. Compare it with the number you expected. In the program above, `found` must be 2.

**Skipping words you do not know: `%*s`.** The star means "read it and throw it away":

```c
fscanf(fp, "%*s %*s %d %*s %*s %*s %f", &d, &p);
```

This skips two words, reads a number, skips three words and reads a second number. It works for `pie to 2 …` too. With one extra word at the start it fails, because the *number* of words must still be right.

**In short**

- `fgetc` reads one character, `fgets` one line and `fscanf` formatted values.
- Keep the result of `fgetc` in an `int`, so that `EOF` can be recognised.
- `fgets` keeps the newline. `%s` stops at white space.
- `fscanf` gives no error message when the text does not match.

### 10.3 File Handling in Text Mode - II

Lectures: [10.3 File Handling in Text Mode - II](https://www.youtube.com/watch?v=Ml9CmSF75Rk)

Writing is the reverse of reading ([10.2](#102-file-handling-in-text-mode---i)), and simpler. The main thing to understand is what opening a file for writing does to its old content.

#### Mode `"w"` empties the file

`fopen("test_out.txt", "w")` creates the file if it does not exist. If it does exist, **its old content is deleted at once**. The lecturer opened and closed the file without writing anything, and it was left with 0 bytes.

> **Exam Trap:** Opening with `"w"` destroys the old content even if you never write. *(Added)* Use `"a"` (*append*) to add to the end instead.

#### Three ways to write

```c
#include <stdio.h>

int main(void) {
  FILE *fp;
  if ((fp = fopen("test_out.txt", "w")) == NULL) {
    printf("Failed to open file for writing\n");
    return 1;
  }
  fputc('H', fp);
  fputs("ello", fp);
  fprintf(fp, " World!\n");
  fclose(fp);
  return 0;
}
```

The lecture adds these one by one and checks the size each time:

| After | Content | Bytes |
|---|---|---|
| `fopen` only | (empty) | 0 |
| `fputc('H', fp)` | `H` | 1 |
| `fputs("ello", fp)` | `Hello` | 5 |
| `fprintf(fp, " World!\n")` | `Hello World!` and a newline | 13 |

- **The `\0` is not written.** `"ello"` takes 5 bytes in memory but adds only 4 to the file.
- **No newline is added.** You get one only if you write `\n`.

> **Exam Trap:** The file pointer comes **last** in `fputc` and `fputs`, but **first** in `fprintf` and `fscanf`.

Two shell commands help to check files:

| Command | Shows |
|---|---|
| `cat test_out.txt` | The content, exactly as it is. Without a final newline, the shell prompt follows on the same line |
| `ls -l` | A list of files with sizes in bytes and times |

#### `stdout` and `stderr`

```c
fprintf(stdout, "Testing stdout\n");
fprintf(stderr, "Testing stderr\n");
```

On the screen both look the same. The difference appears when the shell **redirects** the output:

| Command | On the screen | In the file |
|---|---|---|
| `./main` | Both lines | – |
| `./main > stdout.txt` | `Testing stderr` | `Testing stdout` |
| `./main 2> stderr.txt` | `Testing stdout` | `Testing stderr` |

`>` redirects standard output. `2>` redirects standard error, because the shell gives `stderr` the number 2.

![stdout leads from the program to out.txt, and stderr leads to the screen.](figures/w10-streams.svg)

*After `./main > out.txt`.*

> **Best Practice:** Send results to `stdout` and error messages to `stderr`. Then results can be saved in a file while errors still appear on the screen.

<!-- visual: a program with two pipes, stdout and stderr; choosing > or 2> moves one pipe from the screen to a file -->

**In short**

- Mode `"w"` empties an existing file as soon as it is opened.
- `fputc`, `fputs` and `fprintf` write to a file. None of them adds a newline or writes the `\0`.
- Send results to `stdout` and error messages to `stderr`, so that they can be separated.

### 10.4 File Handling in Binary Mode

Lectures: [10.4 File Handling in Binary Mode](https://www.youtube.com/watch?v=duMTAG3dj88)

Text is only one way to store data. **Binary mode** copies bytes between memory and a file exactly as they are. It builds on [10.1](#101-introduction-to-file-handling-in-c) and on byte order from [6.2](#62-endianness).

#### Why a separate mode?

Every file is just a sequence of bytes. But some operating systems change text on its way between file and program. *(Added)* Windows, for example, stores each newline as two characters and converts it in text mode. For other data, such a change would be damage.

Binary mode guarantees direct access to the bytes. Use `"wb"` to write and `"rb"` to read. On Linux it makes no difference, but it is good practice everywhere.

#### `fwrite` and `fread`

```c
#include <stdio.h>

int main(void) {
  FILE *fp;
  if ((fp = fopen("out.bin", "wb")) == NULL) {
    printf("Could not open binary file for writing\n");
    return 1;
  }
  int a[] = {1, 2, 3, 4, 5};
  fwrite(a, sizeof(int), 5, fp);
  fclose(fp);

  FILE *fin;
  if ((fin = fopen("out.bin", "rb")) == NULL) {
    printf("Could not open binary file for reading\n");
    return 1;
  }
  int b[5];
  size_t n = fread(b, sizeof(int), 5, fin);
  for (size_t i = 0; i < n; i++) {
    printf("Got %d\n", b[i]);
  }
  fclose(fin);
  return 0;
}
```

Output:

```text
Got 1
Got 2
Got 3
Got 4
Got 5
```

Both functions take the same four arguments:

| Argument | Here | Meaning |
|---|---|---|
| 1 | `a` or `b` | Address of the data in memory |
| 2 | `sizeof(int)` | Size of one element in bytes |
| 3 | `5` | Number of elements |
| 4 | `fp` or `fin` | The file |

A whole array goes in or out in one call. The number of bytes is simply argument 2 times argument 3, so `sizeof(char)` with 20 elements would move all of `out.bin` as well. *(Added)* `fread` returns how many elements it really read, so the loop uses `n` and not a fixed 5.

#### Looking inside a binary file

`out.bin` has $5 \times 4 = 20$ bytes. `cat` shows nothing useful, and an editor shows nonsense. A **hex dump** shows every byte. The command `hd out.bin` prints:

```text
00000000  01 00 00 00 02 00 00 00  03 00 00 00 04 00 00 00  |................|
00000010  05 00 00 00                                       |....|
00000014
```

- **Left:** the position in the file, in hex. `10` means 16.
- **Middle:** the bytes, 16 per line.
- **Right:** the same bytes as ASCII. A dot stands for anything that cannot be printed.

The number 1 appears as `01 00 00 00`, not `00 00 00 01`. The machine is little endian, so the lowest byte comes first, in memory and in the file.

`hd` works on any file (`xxd` is similar):

- **A text file** shows ASCII codes: `48` = H, `65` = e, `6c` = l, `20` = space, `0a` = newline.
- **A compiled program** on Linux starts with `7f 45 4c 46`, which is `.ELF`. Such a fixed start is called a **magic number**. It tells the system what kind of file this is.

<!-- visual: a hex dump where clicking a byte shows its ASCII character and its place inside a 4-byte int -->

#### Reading with the wrong type

The file does not record that it holds `int` values. The lecture reads it in other ways:

| Read as | Result | Why |
|---|---|---|
| `short`, 5 elements | 1, 0, 2, 0, 3 | Each `int` is split into two halves, the low half first |
| `short`, 10 elements | 1, 0, 2, 0, 3, 0, 4, 0, 5, 0 | All 20 bytes are now used |
| Into a `short` array, but `sizeof(char)` and 10 elements | 5 correct values, then garbage | Only 10 bytes were read |

The compiler reports none of this. Always read with the same type and number that you wrote.

#### Sharing binary files between computers

A file written on a little-endian machine is misread on a big-endian one. C gives no help here. Structures add the problem of padding ([8.2](#82-examples-of-struct---i)).

> **Definition: serialization.** Turning data into an agreed sequence of bytes that every machine understands.

Libraries such as **Protocol Buffers** do this. They are not covered in this course.

**In short**

- Binary mode copies bytes exactly as they are in memory.
- `fwrite` and `fread` take an address, an element size, a count and a file.
- The file does not record its types. Read it with the same type you wrote.
- Byte order and padding make binary files hard to share between machines.

### 10.5 Bit Manipulation

Lectures: [10.5 Bit Manipulation](https://www.youtube.com/watch?v=L04QHh3o92A)

Embedded systems often keep one fact in one bit: is this switch on, should that light be lit? This section shows how to read and change single bits of a number. It uses hexadecimal from [2.2](#22-negative-number-and-hexadecimal-representation).

#### The bitwise operators

| Operator | Name | Result bit is 1 when | Example with 1100 and 1010 |
|---|---|---|---|
| `&` | AND | Both bits are 1 | 1000 |
| `\|` | OR | At least one bit is 1 | 1110 |
| `^` | XOR (exclusive or) | Exactly one bit is 1 | 0110 |
| `~` | NOT (one's complement) | The bit was 0 (one operand only) | `~1100` = 0011 |
| `<<` | Shift left | Bits move left, 0s fill in on the right | |
| `>>` | Shift right | Bits move right. *(Added)* An `unsigned` number is filled with 0s on the left. For a negative signed number, the result depends on the compiler | |

The operators work on all bits of a number at the same time.

> **Exam Trap:** `&` is not `&&`. `&&` joins two conditions and gives 0 or 1. `&` works bit by bit. C accepts one for the other without complaint. *(Added)* `1 && 2` is 1 (both are true), but `1 & 2` is 0 (no common bit).

**The lecture's steps, starting with `x = 0`:**

| Statement | `x` in binary (last 8 bits) | Effect |
|---|---|---|
| `x = x \| 0x01;` | 00000001 | Sets bit 0 |
| `x = x \| 0x02;` | 00000011 | Sets bit 1 as well. The value is 3 |
| `x = x & 0x01;` | 00000001 | Keeps only bit 0 |
| `x = x ^ 0x01;` | 00000000 | Flips bit 0 |
| `x = ~x \| 0x01;` | 11111111 | Flips all bits. All **32** bits become 1, because `x` is an `int` |

**Printing in binary.** The lecture uses `%b`, and `%08b` for at least 8 digits. *(Added)* `%b` became part of the language only in C23. Older systems may not know it.

#### Masks

Is bit 9 of a number set? (Bits are counted from 0, starting on the right.) Comparing the whole number does not help, because other bits may be 1 too.

> **Definition: mask.** A number that selects certain bits. Usually it has a 1 only at the bits of interest.

For bit 9:

```text
x        0110 0010 1001 1100
mask     0000 0010 0000 0000   = 0x0200
x & mask 0000 0010 0000 0000   not zero: bit 9 is set
```

Hexadecimal is convenient here, because each hex digit stands for exactly 4 bits. *(Added)* C23 and most compilers also accept binary numbers such as `0b0010`.

`(x & 0x0200) >> 9` moves the bit to the right end, so the result is exactly 0 or 1.

**Cutting out parts.** With `x = 0xabcdcafe`:

| Expression | Result | Keeps |
|---|---|---|
| `x & 0x01` | 0 | The last bit |
| `x & 0xff` | 0xfe | The last byte |
| `x & 0xff00` | 0xca00 | The second byte |
| `x & 0xff0000` | 0xcd0000 | The third byte |
| `x & 0xff000000` | 0xab000000 | The top byte |
| `x & 0xff00ff00` | 0xab00ca00 | Two separate bytes |

#### Set, clear, toggle, check

`1 << n` makes a mask for bit `n`:

| Task | Code | Why it works |
|---|---|---|
| **Set** bit n (make it 1) | `x = x \| (1 << n);` | OR with 1 gives 1. OR with 0 changes nothing |
| **Clear** bit n (make it 0) | `x = x & ~(1 << n);` | The mask is 0 only at bit n. AND with 1 changes nothing |
| **Toggle** bit n (flip it) | `x = x ^ (1 << n);` | XOR with 1 flips. XOR with 0 changes nothing |
| **Check** bit n | `if (x & (1 << n))` | Not zero means it is set |

> **Exam Trap:** To clear a bit, the mask must be **inverted** with `~`. `x & (1 << n)` would keep that one bit and delete all the others.

*(Added)* For bit 31 write `1u << 31`. With a signed 1, this shift is not defined.

<!-- visual: 32 clickable bits with buttons for set, clear, toggle and check, showing the mask and the result -->

**Example** with `x = 0xabcdcafe`. The lower half, `cafe`, is `1100 1010 1111 1110`:

```c
#include <stdio.h>

int main(void) {
  unsigned int x = 0xabcdcafe;
  x = x | 0x10;                    // set bit 4: it was 1 already
  printf("%#x\n", x);
  x = x | 0x1000;                  // set bit 12
  printf("%#x\n", x);
  x = x ^ 0x80;                    // toggle bit 7
  printf("%#x\n", x);
  if (x & 0x400) {                 // check bit 10
    printf("Bit 10 is set\n");
  } else {
    printf("Bit 10 is NOT set\n");
  }
  for (int i = 0; i < 5; i++) {
    printf("Bit %d is %sset.\n", i, (x & (1u << i)) ? "" : "NOT ");
  }
  return 0;
}
```

Output:

```text
0xabcdcafe
0xabcddafe
0xabcdda7e
Bit 10 is NOT set
Bit 0 is NOT set.
Bit 1 is set.
Bit 2 is set.
Bit 3 is set.
Bit 4 is set.
```

(The lecture's comments call these "bit-5" and "bit-13", counting from 1. These notes always count from 0.)

#### An interactive version

This program sets, clears and toggles bits on request. It is shortened from the lecture's version and prints in hex.

```c
#include <stdio.h>

int main(void) {
  unsigned int x = 0;
  int pos;
  int ch;
  while ((ch = getc(stdin)) != 'q' && ch != EOF) {
    if (ch != 's' && ch != 'c' && ch != 't') {
      continue;                      // skip spaces and newlines
    }
    if (scanf("%d", &pos) != 1 || pos < 0 || pos > 31) {
      continue;
    }
    switch (ch) {
    case 's':
      x = x | (1u << pos);
      break;
    case 'c':
      x = x & ~(1u << pos);
      break;
    case 't':
      x = x ^ (1u << pos);
      break;
    }
    printf("x = %#x\n", x);
  }
  return 0;
}
```

| You type | Meaning | `x` |
|---|---|---|
| `s 5` | Set bit 5 | 0x20 |
| `s 2` | Set bit 2 | 0x24 |
| `s 8` | Set bit 8 | 0x124 |
| `c 5` | Clear bit 5. Bits 2 and 8 stay | 0x104 |
| `t 5` | Toggle bit 5 | 0x124 |
| `t 5` | Toggle it back | 0x104 |
| `q` | Quit | |

#### Bit fields in a structure

A structure ([8.1](#81-introduction-to-struct-in-c)) can say how many *bits* each field gets:

```c
#include <stdio.h>

int main(void) {
  struct foo {
    unsigned int a : 5;
    unsigned int b : 5;
    unsigned int c : 3;
    unsigned int d : 3;
  } x = {0};
  unsigned int ten = 10;
  x.a = ten;
  x.c = ten;
  printf("a: %u, c: %u\n", x.a, x.c);
  printf("size of x: %zu\n", sizeof(x));
  return 0;
}
```

Output:

```text
a: 10, c: 2
size of x: 4
```

- **Why is `c` 2?** 10 is `1010` in binary. `c` has only 3 bits, so it keeps the last three, `010`, which is 2.
- **Why 4 bytes?** The fields need $5 + 5 + 3 + 3 = 16$ bits, or 2 bytes. The compiler packs them into a whole `unsigned int`. Without the bit widths, the structure would take 16 bytes. Changing one width can change the total size in ways that are hard to predict.

The lecturer advises **against** bit fields unless you have a clear reason. How the bits are packed is up to the compiler, and readers may be confused. With masks you control every bit yourself.

**In short**

- `|` sets a bit, `& ~` clears it, `^` toggles it and `&` checks it.
- A **mask** has a 1 only at the bits of interest, and `1 << n` makes one for bit n.
- `&` works bit by bit. `&&` joins two conditions.
- Prefer masks to bit fields, whose layout depends on the compiler.

### Week 10 check

1. Name two differences between RAM and external storage. What does `fopen` return if the file does not exist, and what happens if you ignore that? *([10.1](#101-introduction-to-file-handling-in-c))*
2. Why should the result of `fgetc` be stored in an `int`? *([10.2](#102-file-handling-in-text-mode---i))*
3. A file's first line is `Good day`. What do `fscanf` with `%s` and `fgets` each read, and with what length? *([10.2](#102-file-handling-in-text-mode---i))*
4. What happens to an existing file when it is opened with `"w"` and closed again? *([10.3](#103-file-handling-in-text-mode---ii))*
5. How do you save a program's error messages in a file, but see its normal output on the screen? *([10.3](#103-file-handling-in-text-mode---ii))*
6. How many bytes does the number 1000000 take in a text file, and how many as an `int` in a binary file? *([10.2](#102-file-handling-in-text-mode---i), [10.4](#104-file-handling-in-binary-mode))*
7. The `int` value 258 is written to a file on a little-endian machine. Give the four bytes in hex. *([10.4](#104-file-handling-in-binary-mode))*
8. Write statements that set bit 3, clear bit 6 and toggle bit 0 of `x`. *([10.5](#105-bit-manipulation))*

---

## Week 11: The Preprocessor and Multi-file Projects

*Lectures: [11.1 Introduction to Macros in C](https://www.youtube.com/watch?v=uzPDh6dfkxs) · [11.2 Examples of Macros - I](https://www.youtube.com/watch?v=PyNb6l2d1LM) · [11.3 Examples of Macros - II](https://www.youtube.com/watch?v=8OMrDwJ6o-M) · [11.4 Include File in C](https://www.youtube.com/watch?v=5bSpysATt10) · [11.5 Multifile Projects in C](https://www.youtube.com/watch?v=SzJpousu_c0) · [11.6 Compilation Process of C Programs](https://www.youtube.com/watch?v=d3rhPqci9zo)*

### 11.1 Introduction to Macros in C

Lectures: [11.1 Introduction to Macros in C](https://www.youtube.com/watch?v=uzPDh6dfkxs)

This final week explains what happens to C source code *before* it is compiled, and how a large program is split into files. [3.2](#32-structure-of-a-c-program) already used the two main tools, `#include` and `#define`.

#### Why the preprocessor exists

Any programming language can do what any other can. They differ in how *easy* things are.

- **C** stays close to the hardware and gives fine control over memory, but offers few conveniences.
- **Higher-level languages**, such as Python, save the programmer time but run more slowly. That is often a good exchange, because only some parts of a program need to be fast. Python also calls libraries written in faster languages.

**Macros** add some convenience to C. They let you create new ways of writing code. Many languages have macros in some form. In the Lisp family, much of the language is built with them.

#### Text replacement

```c
#define some_text some_other_text
```

From here on, wherever `some_text` appears in the code, it is replaced by `some_other_text`.

> **Definition: macro expansion.** Replacing the name of a macro by its text before the program is compiled.

- The **preprocessor** does it, a separate program called `cpp`. It runs before the real compiler.
- It only replaces text. It calculates nothing and knows nothing about types.
- It repeats: if the new text contains another macro, that is replaced too.
- It happens at **compile time** only. The finished program contains no macros.
- The name cannot contain a space. Everything after the name is the replacement.
- There is no semicolon at the end. It would become part of the replacement.

`#define` and `#include` are not C statements. A valid C program can do without them, but almost none does.

> **Note:** The slide shows the replacement inside quotation marks. In real C, text inside a string is **not** replaced ([11.2](#112-examples-of-macros---i)).

#### Macros with arguments

```c
#define ABS(x) ((x) < 0 ? -(x) : (x))
```

`ABS(n)` is replaced by the text on the right, with `n` in place of every `x`. The `? :` operator picks `-(x)` for negative numbers and `(x)` otherwise. [11.2](#112-examples-of-macros---i) shows why it needs so many brackets.

- **Capital letters** for macro names are a convention, not a rule. They warn the reader that this is a macro.
- **There are no types.** `ABS` works for `int`, `float`, `double`, `short` and `char`: for anything that can be compared and negated.
- Several arguments are separated by commas and matched by position, as in `MAX(a, b)`.
- The opening bracket must follow the name directly, without a space. *(Added)* `#define ABS (x)` would define a macro without arguments.

#### Macro or function?

| | Macro | Function ([5.2](#52-functions-in-c)) |
|---|---|---|
| Processed | At compile time, as text | Called at run time |
| Code | **Copied** to every place where it is used | Exists once |
| Cost of a call | None | Copying arguments, new stack frame |
| Types | Any | Fixed |
| Type checking *(added)* | None | By the compiler |
| Recursion | Not possible in a useful way | Yes |
| Can create new code | Yes (**code generation**) | No |

**Inline functions** lie between the two. They are real functions with types, but the compiler may put their code directly in place of the call. This suits very small functions.

> **Best Practice:** For code that is shared or reused, write a function, not a macro.

Use macros with care. With too many of them you invent a private language that nobody else can read. Libraries do contain macros, but consist mainly of functions.

<!-- visual: type an argument into SQR(x) or ABS(x) and see the expanded text step by step -->

**In short**

- The preprocessor replaces text before the compiler runs.
- A macro has no types and is copied to every place where it is used.
- Write functions for shared code, and use macros with care.

### 11.2 Examples of Macros - I

Lectures: [11.2 Examples of Macros - I](https://www.youtube.com/watch?v=PyNb6l2d1LM)

This section tries out the macros of [11.1](#111-introduction-to-macros-in-c), and shows the classic mistake with missing brackets.

#### Simple definitions

```c
#include <stdio.h>
#define PI 3.14159
#define HW "Hello world"
#define NOTHING

int main(void) {
  printf("%s %g\n", HW, PI);
  return 0;
}
```

Output:

```text
Hello world 3.14159
```

- `HW` is replaced by the whole string, with its quotation marks.
- `PI` is replaced only where it stands **alone**. It is not replaced inside a string or inside a longer name such as `PIN`.
- `NOTHING` is defined, but as empty text. That is useful below.

**Why not a variable?** `const double PI = 3.14159;` works too. But a variable has a place in memory, and its value may have to be loaded each time. A macro leaves no trace: the number itself is in the code.

#### Choosing code at compile time

```c
#ifdef NOTHING
  printf("Nothing was defined\n");
#else
  printf("NOTHING was NOT defined\n");
#endif
```

With the definition above, this prints `Nothing was defined`. After `#undef NOTHING`, or without the `#define`, it prints the other line.

| Directive | Meaning |
|---|---|
| `#ifdef X` or `#if defined X` | Keep the following code if `X` is defined |
| `#ifndef X` or `#if !defined X` | Keep it if `X` is **not** defined |
| `#else`, `#endif` | Otherwise, end |
| `#undef X` | Remove the definition |

> **Critical Distinction:** An ordinary `if` decides while the program runs, and both branches are in the program. `#ifdef` decides before compiling. The branch that is not chosen is **not compiled at all**.

**What is it for?** Such a name is called a **flag**. For example, one source file can contain code for little-endian and for big-endian machines ([6.2](#62-endianness)), and a flag for the processor picks one. The program becomes smaller and compiles faster.

> **Note:** The lecture names Intel as a little-endian example and ARM as a big-endian one. ARM processors can work either way, and today they are almost always used as little endian.

#### The missing brackets

```c
#include <stdio.h>
#define SQR1(x) x * x
#define SQR2(x) (x) * (x)
#define SQR(x) ((x) * (x))

int main(void) {
  printf("%d\n", SQR1(7));
  printf("%d\n", SQR1(2 + 4));
  printf("%d\n", SQR2(2 + 4));
  printf("%g\n", 20.0 / SQR1(2 + 3));
  printf("%g\n", 20.0 / SQR2(2 + 3));
  printf("%g\n", 20.0 / SQR(2 + 3));
  return 0;
}
```

Output:

```text
49
14
36
19
20
0.8
```

One way out is to write `SQR1((2 + 4))` with brackets in the *call*. But that is easily forgotten, so the brackets belong in the macro.

The macro does not calculate $2+4$ first. It copies the text `2 + 4`:

| Call | Becomes | Evaluated as | Result | Wanted |
|---|---|---|---|---|
| `SQR1(2 + 4)` | `2 + 4 * 2 + 4` | $2 + 8 + 4$ | 14 | 36 |
| `SQR2(2 + 4)` | `(2 + 4) * (2 + 4)` | $6 \times 6$ | 36 | 36 |
| `20.0 / SQR1(2 + 3)` | `20.0 / 2 + 3 * 2 + 3` | $10 + 6 + 3$ | 19 | 0.8 |
| `20.0 / SQR2(2 + 3)` | `20.0 / (2 + 3) * (2 + 3)` | $(20/5) \times 5$ | 20 | 0.8 |
| `20.0 / SQR(2 + 3)` | `20.0 / ((2 + 3) * (2 + 3))` | $20 / 25$ | 0.8 | 0.8 |

> **Exam Trap:** Put brackets around **every argument** and around the **whole expression**: `#define SQR(x) ((x) * (x))`.

> **Correction:** The lecture explains the 20 by saying that division comes before multiplication (BODMAS). In C, `*` and `/` have the **same** precedence and are done from left to right ([3.4](#34-operators-in-c)). In `20.0 / 5 * 5` the division comes first only because it stands further left. In the same way, `+` and `-` are equal.

*(Added)* Brackets do not solve everything. `SQR(i++)` becomes `((i++) * (i++))`, which changes `i` twice and is undefined. Do not pass anything with side effects to a macro.

<!-- visual: the three versions of SQR side by side with an input box; brackets light up in the expanded text -->

**In short**

- Put brackets around every argument of a macro and around the whole expression.
- `#ifdef` decides before compiling. An ordinary `if` decides while the program runs.
- A macro is not replaced inside a string.

### 11.3 Examples of Macros - II

Lectures: [11.3 Examples of Macros - II](https://www.youtube.com/watch?v=8OMrDwJ6o-M)

This section shows macros with several arguments and several lines, and the special abilities that functions do not have. It continues [11.2](#112-examples-of-macros---i).

#### Two arguments

```c
#define MAX(x, y) (((x) > (y)) ? (x) : (y))
```

`MAX(7, 9)` gives 9. The brackets follow the same rule as before. One definition works for every numeric type. In `printf("MAX(7, 9) = %d\n", MAX(7, 9));` only the second one is replaced, because the first is inside a string.

The extra brackets are right for arithmetic. For other things, such as strings, they can change the meaning, so think before adding them.

#### A macro over several lines

```c
#include <stdio.h>

#define PRINTALL(A)                              \
  {                                              \
    int len = sizeof(A) / sizeof(int);           \
    printf("Name of the variable: %s\n", #A);    \
    printf("Length of the array: %d\n", len);    \
    for (int i = 0; i < len; i++) {              \
      printf("%d ", A[i]);                       \
    }                                            \
    printf("\n");                                \
  }

int main(void) {
  int A1[5] = {1, 2, 3, 4, 5};
  int B[7] = {7};
  PRINTALL(A1);
  PRINTALL(B);
  return 0;
}
```

Output:

```text
Name of the variable: A1
Length of the array: 5
1 2 3 4 5 
Name of the variable: B
Length of the array: 7
7 0 0 0 0 0 0 
```

| Line | What it does |
|---|---|
| `#define PRINTALL(A)  \` | `\` at the end of a line joins it to the next. It must be the very last character, without even a space after it |
| `{ … }` | The outer braces make a block, so `len` is local each time ([5.5](#55-scopes-in-c)) |
| `int len = sizeof(A) / sizeof(int);` | `sizeof` works here, because the macro is copied to the place where the real array is known. In a function, an array parameter is only a pointer, so `sizeof` would give 8 and the length is lost |
| `printf("… %s\n", #A);` | `#A` turns the argument into a string, here `"A1"`. This is called **stringification** |

> **Key Insight:** A normal function cannot print the *name* of a variable. After compiling, names are only addresses. A macro can, because it works on the source text. This is very handy for debugging.

#### Joining names with `##`

```c
#include <stdio.h>
#define H Hello
#define W World
#define HW "Hello world"
#define CAT(A, B) A##B

int main(void) {
  printf("%s\n", CAT(H, W));
  return 0;
}
```

Output:

```text
Hello world
```

`##` joins two pieces into one name. `CAT(H, W)` becomes `HW`, and `HW` is itself a macro for `"Hello world"`. The small `w` in the output is the proof: the separate macros `H` and `W` were never used.

#### Built-in names

| Name | Replaced by |
|---|---|
| `__func__` | Name of the current function |
| `__FILE__` | Name of the source file |
| `__LINE__` | Current line number |
| `__DATE__`, `__TIME__` | When the file was compiled |
| `__STDC_VERSION__` | Version of the C standard in use, such as 201710 for C17 |

```c
printf("Error in %s, line %d\n", __FILE__, __LINE__);
```

The two underscores at each end are a convention for such built-in names. They are filled in at compile time, and most of this information no longer exists in a finished program. `__FILE__` and `__LINE__` are the most useful, because they show where a message comes from.

> **Note:** `__func__` is strictly not a macro. The compiler provides it as a hidden string variable in each function. You use it in the same way.

Writing programs that write code is called **metaprogramming**.

**In short**

- `\` at the end of a line continues a macro on the next line.
- `#A` turns an argument into a string, and `A##B` joins two names.
- `__FILE__` and `__LINE__` show where a message comes from.

### 11.4 Include File in C

Lectures: [11.4 Include File in C](https://www.youtube.com/watch?v=5bSpysATt10)

`#define` replaces a word ([11.1](#111-introduction-to-macros-in-c)). **`#include`** replaces a line with a **whole file**.

#### Why include files?

A book is easier to edit with one file per chapter. LaTeX, a program for scientific documents, works this way: a main file includes the chapters and pictures. Code is the same. Nobody wants a single file with 100,000 lines.

#### Watching the preprocessor

The lecture uses three small text files, which are not C at all:

| File | Content |
|---|---|
| `inctest.cc` | `#include "something.txt"` |
| `something.txt` | A few lines of text, then `#include "another.txt"` |
| `another.txt` | `This is some more blah` |

The command `cpp inctest.cc` runs only the preprocessor. Shortened, it prints:

```text
# 1 "inctest.cc"
# 1 "something.txt" 1
There is some text here.
And more text. This has nothing to do with C.
But I can also include other files.
# 1 "another.txt" 1
This is some more blah
# 2 "inctest.cc" 2
```

1. Each `#include` line is replaced by the content of that file.
2. If that file has an `#include` too, it is replaced as well.
3. Lines that begin with `#` and a number only record which file and line the text came from. The compiler treats them as information.

To hide those lines: `cpp inctest.cc | grep -v '^#'`. `grep` searches for a pattern. `^#` means "starts with #", and `-v` means "show the lines that do *not* match".

After adding `#define And But` at the top of `inctest.cc`, every separate word `And` comes out as `But`, also in the included files.

<!-- visual: three stacked files; stepping through the preprocessor pulls each one into the output -->

> **Key Insight:** `#include <stdio.h>` works in exactly the same way. A four-line "Hello world" becomes a file of hundreds of lines before the compiler sees it.

#### Endless inclusion

The lecture's file `recur.cc` includes *itself*. The preprocessor goes on until it reaches its limit, 200 levels, and then stops with an error. There is no exit condition, unlike in good recursion ([5.4](#54-recursion)). An `#ifdef` could provide one, but a file that includes itself is not a good idea in any case.

#### What to include, and what not

Include **header files** (`.h`). They hold things that several source files need:

| In a header | Example |
|---|---|
| Function declarations | `printf` in `stdio.h`, `sqrt` in `math.h` |
| Type definitions | A `struct` with its `typedef` ([8.4](#84-typedef-in-c)) |
| Shared fixed values | `#define PI 3.14159`, or the number of channels in a radio system |

A change in the header then takes effect everywhere.

> **Exam Trap:** Never include one `.c` file in another. It is possible, but it leads to trouble later, such as the same function or variable being defined twice ([11.5](#115-multifile-projects-in-c)).

**In short**

- `#include` replaces a line with a whole file.
- Header files hold declarations, types and shared constants.
- Never include one `.c` file in another.

### 11.5 Multifile Projects in C

Lectures: [11.5 Multifile Projects in C](https://www.youtube.com/watch?v=SzJpousu_c0)

This section splits a real program into files. It uses headers from [11.4](#114-include-file-in-c) and declarations from [5.2](#52-functions-in-c).

#### Why split a program?

> **Definition: refactoring.** Reorganising code without changing what it does.

Two steps help:

1. Move repeated code into a **function**, such as the distance $\sqrt{x^2+y^2}$. The code exists once, so a mistake is corrected once.
2. Collect useful functions in a **library**, such as the one with `printf` or the one with `sqrt`. Libraries can be tested separately. For larger jobs, such as networks, use an existing library instead of writing your own.

#### The problem: calling a function from another file

`quad1`, in `arith.c`, returns one root of a quadratic equation. `main.c` calls `quad1(1, 2, 1)`. The equation $x^2+2x+1=0$ has the root $-1$.

**Without a declaration**, the lecture's program printed `0.000000`. Each `.c` file is compiled alone. While compiling `main.c`, the compiler knew nothing about `quad1` and *assumed* that it returns an `int`. So arguments and result were passed in the wrong way. There was only a warning. Calling `sqrt` without `#include <math.h>` leads to the same kind of warning.

**With a declaration** above the call, the result is right:

```c
float quad1(float, float, float);
```

> **Definition: function prototype.** A declaration that gives a function's **signature**: its name, its parameter types and its return type.

Parameter names are optional in a prototype.

> **Exam Trap:** Never ignore the warning "implicit declaration of function". *(Added)* C99 made it an error in the language, and new versions of GCC (14) and Clang (16) refuse to compile it. The option `-Werror` turns all warnings into errors.

#### The solution: a header file

Ten files that use `quad1` would need ten copies of the prototype. Put it in a header once instead. The complete project:

```c
// file: arith.h
#ifndef ARITH_H
#define ARITH_H

extern float evar;
float add(float, float);
float quad1(float, float, float);
float func1(float);
float func2(float);
float func3(float);

#endif
```

```c
// file: arith.c
#include "arith.h"
#include <math.h>

float evar = 42.0;
static float localvar = 23;

float add(float a, float b) { return a + b; }

float quad1(float a, float b, float c) {
  float d = b * b - 4 * a * c;
  return (-b + sqrt(d)) / (2.0 * a);
}

float func1(float a) { return a + evar; }
float func2(float a) { return a + localvar; }
float func3(float a) { return a * localvar; }
```

```c
// file: main.c
#include "arith.h"
#include <stdio.h>

int main(void) {
  printf("Solution 1 = %f\n", quad1(1, 2, 1));
  printf("func1: %f\n", func1(10.0));
  printf("evar = %f\n", evar);
  printf("%f %f\n", func2(10.0), func3(10.0));
  return 0;
}
```

Output:

```text
Solution 1 = -1.000000
func1: 52.000000
evar = 42.000000
33.000000 230.000000
```

`arith.c` includes its own header too. *(Added)* The compiler then checks that the prototypes and the real functions agree.

**Two kinds of brackets:**

| Form | Used for |
|---|---|
| `#include <math.h>` | Standard headers, from the system's folders |
| `#include "arith.h"` | Your own headers, in the project folder |

#### Include guards

A header may be included twice by accident, for example through another header. The three lines `#ifndef ARITH_H`, `#define ARITH_H` and `#endif` prevent any harm:

1. **First time:** `ARITH_H` is not defined. Define it and keep the content.
2. **Second time:** it is defined, so everything up to `#endif` is skipped.

Almost every header has such a guard.

#### Sharing a variable: `extern`

`evar` should be visible in both files. The obvious attempt is to write `float evar = 42;` in the header. Each file then compiles, but the **linker** reports *multiple definition of evar*. The header's text was copied into both files, so each one created its own `evar`.

The solution has two parts:

| Where | Code | Meaning |
|---|---|---|
| In exactly one `.c` file | `float evar = 42.0;` | **Definition**: creates the variable |
| In the header | `extern float evar;` | **Declaration**: it exists somewhere, with this type |

> **Best Practice:** Never define a variable in a header.

**Mistake**

```c
/* arith.h */
float evar = 42.0;
```

Every file that includes the header creates its own `evar`, and the linker stops.

**Fix**

```c
/* arith.h */
extern float evar;

/* arith.c */
float evar = 42.0;
```

#### Keeping a variable private: `static`

`static float localvar = 23;` outside all functions is visible in **this file only**. `func2` and `func3` can use it, but `main.c` cannot. Using `localvar` there gives *undeclared identifier*. Adding `extern float localvar;` to the header does not help: compiling `arith.c` then fails, because the header first declares the variable as shared and the `static` line then says that it is not.

> **Critical Distinction:** `static` has two meanings.
>
> | Position | Effect |
> |---|---|
> | Inside a function ([5.5](#55-scopes-in-c), [9.1](#91-heap-and-stack-frames)) | The variable **keeps its value** between calls |
> | Outside all functions | The variable or function is **visible only in this file** |

<!-- visual: two file boxes and a header between them; toggling extern or static shows which file can see each variable -->

**In short**

- Put the prototypes of shared functions in a header, with an **include guard**.
- Define a shared variable in one `.c` file, and declare it with `extern` in the header.
- `static` outside all functions keeps a name private to its file.
- Never ignore "implicit declaration of function".

### 11.6 Compilation Process of C Programs

Lectures: [11.6 Compilation Process of C Programs](https://www.youtube.com/watch?v=d3rhPqci9zo)

The last section shows how several source files become one program, and how `make` avoids unnecessary work. The basic steps were in [2.6](#26-program-compilation).

#### Compile, then link

```mermaid
flowchart LR
  A["arith.c"] -->|compile| B["arith.o"]
  C["main.c"] -->|compile| D["main.o"]
  B -->|link| E["main (executable)"]
  D -->|link| E
  L["Libraries"] -->|link| E
```

| Step | Command | What happens |
|---|---|---|
| **Compile** | `gcc -c arith.c` | Turns *one* C file into an **object file**, `arith.o`: machine code that cannot run alone |
| **Compile** | `gcc -c main.c` | Creates `main.o` |
| **Link** | `gcc main.o arith.o -lm -o main` | Joins object files and libraries, and sets their addresses |

- **`-c`** means compile only.
- **`-o main`** names the result. Without it, the file is called `a.out`. Run it with `./main`.
- **`-lm`** adds the math library: `-l` for library, `m` for math. Without it, the linker reported *undefined reference to `sqrt`*.
- `gcc` does not link by itself. It calls another program, `ld`, the linker.
- An object file can be larger than its source. In the lecture, 390 bytes of `arith.c` became about 2 KB.
- The parts may even come from different programming languages.

> **Note:** The lecture says that `sqrt` is not part of the C standard library. It is part of the *standard*, in `math.h`. On Linux its code has traditionally been kept in a separate library file, which is why `-lm` is needed.

> **Exam Trap:** A header is not a library. `#include <math.h>` only *declares* `sqrt`. `-lm` adds its code.

#### A shell script

The three commands can be saved in a file, `comp.sh`, and run together with `bash comp.sh`:

```bash
gcc -c arith.c
gcc -c main.c
gcc main.o arith.o -lm -o main
```

This is fine for small projects. In a project with 1,000 files, changing one of them would compile all 1,000 again.

#### Incremental compilation with `make`

> **Definition: incremental compilation.** Keeping the object files and compiling only what has changed.

For one changed file out of 1,000, that is 1 compilation and 1 link instead of 1,001 steps. Linking 1,000 object files still takes some time.

**How is a change noticed?** By comparing times. If a `.c` file is newer than its `.o` file, it must be compiled again. The program **`make`** does this for you. It reads its rules from a file called `Makefile`.

*(Added)* The lecture shows a Makefile made by its editor, with variables for the names and shorthand such as `$@` for "the target". This is a simpler one for the same project:

```make
all: main

main: main.o arith.o
	gcc main.o arith.o -lm -o main

main.o: main.c arith.h
	gcc -c main.c

arith.o: arith.c arith.h
	gcc -c arith.c

clean:
	rm -f main main.o arith.o
```

| Part | Example | Meaning |
|---|---|---|
| **Target** | `main:` | What to create |
| **Dependencies** | `main.o arith.o` | What it is made from. If one is newer, the target is made again |
| **Command** | `gcc …` | How to make it. The line must begin with a **tab** |

```mermaid
flowchart RL
  ALL([all]) --> M[main]
  M --> MO[main.o]
  M --> AO[arith.o]
  MO --> MC[main.c]
  MO --> H[arith.h]
  AO --> AC[arith.c]
  AO --> H
```

Each arrow means "is made from". If `arith.c` changes, only `arith.o` and `main` are made again. If `arith.h` changes, everything is.

| You type | What happens |
|---|---|
| `make main` | Builds `main`, running only the steps needed |
| `make main` again | *'main' is up to date*: nothing to do |
| `make` | Uses the first target, `all`, which needs `main`. If all is built: *Nothing to be done for 'all'* |
| `make clean` | Deletes the files named in its rule, and nothing else. No file named `clean` is made |
| `make abc` | *No rule to make target 'abc'* |

**State the dependencies carefully.** The lecture's Makefile says that `main` depends on *all* source and header files. This is simple and safe, but every change then compiles everything. In a large project, list only what each file really needs. If you forget one, `make` will not notice that change.

`make` can also run independent steps in parallel, and it is not limited to C. Newer build systems have more features, but `make` is available on almost every Linux system.

<!-- visual: the dependency graph of the project; clicking a file "changes" it and highlights what make will rebuild -->

**In short**

- `gcc -c` compiles one file into an object file. Linking joins the object files and libraries.
- A header only declares functions. `-lm` adds the code of the maths library.
- `make` compares file times and rebuilds only what has changed.
- A rule names a target and its dependencies. The command line below it begins with a tab.

### Week 11 check

1. When are macros replaced, and by which program? Name two advantages of a function over a macro and one of a macro over a function. *([11.1](#111-introduction-to-macros-in-c))*
2. With `#define DOUBLE(x) x + x`, what is `3 * DOUBLE(2)`? Correct the macro. *([11.2](#112-examples-of-macros---i))*
3. How does `#ifdef` differ from `if`? *([11.2](#112-examples-of-macros---i))*
4. What do `#A` and `A##B` do in a macro? *([11.3](#113-examples-of-macros---ii))*
5. What may a header file contain, and what should it not contain? *([11.4](#114-include-file-in-c), [11.5](#115-multifile-projects-in-c))*
6. How does an include guard work? *([11.5](#115-multifile-projects-in-c))*
7. What do `extern` and `static` mean for a variable outside all functions? *([11.5](#115-multifile-projects-in-c))*
8. A project has 50 `.c` files and you change one. How many compile and link steps does `make` need? *([11.6](#116-compilation-process-of-c-programs))*

---

## Quick reference

### Key terms

| Term | Meaning | Section |
|---|---|---|
| CPU | The chip that executes instructions, one after another | [1.1](#11-how-a-computer-works) |
| Program counter | Holds the address of the next instruction | [1.4](#14-loops-conditions--branches) |
| Two's complement | Usual way to store negative whole numbers: invert all bits and add 1 | [2.2](#22-negative-number-and-hexadecimal-representation) |
| Mantissa and exponent | The two parts of a floating point number, besides the sign | [2.3](#23-floating-point-representation) |
| Compiler | Translates C into machine code | [2.6](#26-program-compilation) |
| Linker | Joins object files and libraries into one executable | [5.2](#52-functions-in-c), [11.6](#116-compilation-process-of-c-programs) |
| Declaration | States the name and types of something | [5.2](#52-functions-in-c) |
| Definition | Creates it: the function's code or the variable's storage | [5.2](#52-functions-in-c), [11.5](#115-multifile-projects-in-c) |
| Pass by value | A function receives copies of its arguments | [5.2](#52-functions-in-c) |
| Stack frame | Memory for one function call. Gone when the function returns | [5.3](#53-what-is-a-runtime) |
| Base case | The case that ends a recursion | [5.4](#54-recursion) |
| Scope | The part of a program where a name can be used | [5.5](#55-scopes-in-c) |
| Pointer | A variable that holds an address | [6.1](#61-introduction-to-pointers) |
| Endianness | The order of the bytes inside one value | [6.2](#62-endianness) |
| Alignment | An N-byte value starts at a multiple of N | [6.3](#63-alignment) |
| Undefined behaviour | The C standard promises nothing: the program may crash, or seem to work | [3.4](#34-operators-in-c), [6.3](#63-alignment) |
| Null terminator | The byte `\0` at the end of every string | [7.5](#75-strings-in-c) |
| Padding | Unused bytes inside a structure | [8.2](#82-examples-of-struct---i) |
| Heap | Memory requested while the program runs | [9.1](#91-heap-and-stack-frames) |
| Memory leak | Requested memory that is never released | [9.2](#92-dynamic-memory-allocation-in-c) |
| Stream | A file seen as a sequence of bytes | [10.1](#101-introduction-to-file-handling-in-c) |
| Mask | A number that selects certain bits | [10.5](#105-bit-manipulation) |
| Macro | A name replaced by text before compiling | [11.1](#111-introduction-to-macros-in-c) |
| Prototype | A function's name, parameter types and return type | [5.2](#52-functions-in-c), [11.5](#115-multifile-projects-in-c) |

### Types on a typical 64-bit machine

| Type | Bytes | Range or precision | `printf` code |
|---|---|---|---|
| `char` | 1 | -128 to 127 (usually) | `%c`, `%d` |
| `short` | 2 | -32,768 to 32,767 | `%hd` |
| `int` | 4 | about ±2.1 billion | `%d` |
| `unsigned int` | 4 | 0 to about 4.3 billion | `%u`, `%x` |
| `long` (Linux) | 8 | about ±9.2 × 10¹⁸ | `%ld` |
| `float` | 4 | about 7 digits | `%f`, `%g` |
| `double` | 8 | about 15 to 16 digits | `%f`, `%g` |
| Any pointer | 8 | | `%p` |
| String | | | `%s` |
| Result of `sizeof` | 8 | | `%zu` |

*(Added)* The digits of precision are not from the lectures. Neither is this: `scanf` needs `%lf` for a `double`.

### Formulas

| For | Formula | Section |
|---|---|---|
| Values in $N$ bits, unsigned | $0$ to $2^N-1$ | [2.1](#21-number-representation-in-a-computer) |
| Values in $N$ bits, two's complement | $-2^{N-1}$ to $2^{N-1}-1$ | [2.2](#22-negative-number-and-hexadecimal-representation) |
| Roots of $ax^2+bx+c=0$ | $x = \dfrac{-b \pm \sqrt{b^2-4ac}}{2a}$ | [1.6](#16-what-is-programming), [4.3](#43-control-flow-in-c---examples) |
| Array element | `A[i]` is `*(A + i)` | [7.3](#73-pointer-arithmetic) |
| Its address in bytes | start + $i \times$ `sizeof` one element | [7.3](#73-pointer-arithmetic) |
| Number of elements | `sizeof(A) / sizeof(A[0])` | [7.2](#72-introduction-to-arrays---part-ii) |
| Element of a matrix with $C$ columns | `A[i][j]` is at position $i \times C + j$ | [9.5](#95-multidimensional-arrays-in-c) |
| Element in three dimensions | $i \times R \times C + j \times C + k$ | [9.5](#95-multidimensional-arrays-in-c) |
| Field through a pointer | `p->x` is `(*p).x` | [8.3](#83-examples-of-struct---ii) |

### Bit operations

| Task | Code |
|---|---|
| Set bit n | `x = x \| (1 << n)` |
| Clear bit n | `x = x & ~(1 << n)` |
| Toggle bit n | `x = x ^ (1 << n)` |
| Check bit n | `if (x & (1 << n))` |

*(Added)* For bit 31 write `1u << 31` ([10.5](#105-bit-manipulation)).

### Library functions

| Header | Functions | Section |
|---|---|---|
| `stdio.h` | `printf`, `scanf` | [3.3](#33-variables-in-c) |
| `stdio.h` | `fopen`, `fclose`, `fgetc`, `fgets`, `fscanf`, `fputc`, `fputs`, `fprintf`, `fread`, `fwrite` | [10.1](#101-introduction-to-file-handling-in-c) to [10.4](#104-file-handling-in-binary-mode) |
| `stdlib.h` | `malloc`, `calloc`, `realloc`, `free` | [9.2](#92-dynamic-memory-allocation-in-c) |
| `string.h` | `strlen`, `strcpy`, `strcmp`, `strcat` and their "n" versions | [7.6](#76-string-functions) |
| `math.h` | `sqrt` (link with `-lm`) | [4.3](#43-control-flow-in-c---examples), [11.6](#116-compilation-process-of-c-programs) |

| File mode | Meaning |
|---|---|
| `"r"`, `"rb"` | Read text, read binary |
| `"w"`, `"wb"` | Write text, write binary. **Empties an existing file** |
| `"a"` *(added)* | Add to the end |

### Commands

| Command | What it does |
|---|---|
| `gcc hello.c -o hello` | Compile and link one file |
| `./hello` | Run it |
| `gcc -c arith.c` | Compile only: creates `arith.o` |
| `gcc main.o arith.o -lm -o main` | Link object files and the math library |
| `cpp file.c` | Show the result of the preprocessor |
| `make`, `make clean` | Build what has changed, delete created files |
| `./main > out.txt`, `./main 2> err.txt` | Save normal output, save error messages |
| `hd file` or `xxd file` | Show a file's bytes in hex |

### Pairs that are easy to confuse

| Pair | Difference |
|---|---|
| `=` and `==` | Assign, compare |
| `&` and `&&` | Bit by bit, true or false |
| `5 / 2` and `5.0 / 2` | 2, 2.5 |
| `i++` and `++i` | Value before the increase, value after it |
| `while` and `do … while` | May run zero times, runs at least once |
| `break` and `continue` | Leave the loop, go to the next round |
| `*p` and `&x` | The value at an address, the address of a variable |
| `'a'` and `"a"` | One character, a string of two bytes |
| `sizeof(s)` and `strlen(s)` | Bytes of storage, characters before `\0` |
| `char s[] = "Hi"` and `char *s = "Hi"` | Own copy that may be changed, pointer to a constant that must not be |
| `struct` and `union` | Fields one after another, fields in the same place |
| Stack and heap | Automatic and small, by request and large |
| `NULL` and an uninitialised pointer | Points to nothing, points anywhere |
| `"text"` and `<text>` after `#include` | Your folder, the system's folders |
| `static` inside and outside a function | Keeps its value, visible in this file only |
| Text mode and binary mode | Characters and lines, exact bytes |
| Macro and function | Copied text, called code |
| `if` and `#ifdef` | Decided at run time, decided before compiling |

### Common mistakes

| Mistake | Section |
|---|---|
| Leaving out braces, so that `if` controls only one statement | [4.3](#43-control-flow-in-c---examples) |
| Writing `=` where `==` is meant | [3.3](#33-variables-in-c) |
| Forgetting `break` in a `switch` | [4.4](#44-loops-in-c) |
| Using a variable before giving it a value | [4.3](#43-control-flow-in-c---examples), [5.5](#55-scopes-in-c) |
| Forgetting `&` in `scanf` *(added)* | [4.3](#43-control-flow-in-c---examples) |
| Going past the end of an array | [7.3](#73-pointer-arithmetic) |
| Leaving no room for `\0` | [7.5](#75-strings-in-c) |
| Comparing strings with `==` | [7.6](#76-string-functions) |
| Not checking `malloc` or `fopen` for `NULL` | [9.2](#92-dynamic-memory-allocation-in-c), [10.1](#101-introduction-to-file-handling-in-c) |
| Using memory after `free`, or releasing it twice | [9.3](#93-examples-of-dynamic-memory-allocation---i) |
| Storing the result of `fgetc` in a `char` | [10.2](#102-file-handling-in-text-mode---i) |
| Macros without enough brackets | [11.2](#112-examples-of-macros---i) |
| Defining a variable in a header | [11.5](#115-multifile-projects-in-c) |
