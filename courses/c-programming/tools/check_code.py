"""Compile and run every complete C program in notes.md and compare its output.

Usage (Linux, macOS or WSL, with gcc and Python 3):
    python3 courses/c-programming/tools/check_code.py courses/c-programming/notes.md

A program is a ```c block that contains main(). Its expected output is the
```text block right after a line "Output:" or "Output, typing `1 2 1`:".
Programs with other wording, such as addresses that change on every run, are
compiled and run, but their output is only printed.

A block whose first line is "// file: name.h" or "// file: name.c" is saved as
that file. The program that starts with "// file: main.c" is compiled together
with all the .c files saved before it.
"""
import os, pty, re, select, subprocess, sys, tempfile, time

text = open(sys.argv[1], encoding="utf-8").read()
work = tempfile.mkdtemp()
clean = lambda s: "\n".join(line.rstrip() for line in s.strip().split("\n"))


def run(typed):
    """Run the program in a terminal, so typed input shows up as on a real screen."""
    pid, fd = pty.fork()
    if pid == 0:
        os.chdir(work)
        os.execv("./t", ["./t"])
    out, start = b"", time.time()
    while time.time() - start < 8:
        if select.select([fd], [], [], 0.08)[0]:
            try:
                data = os.read(fd, 65536)
            except OSError:
                break
            if not data:
                break
            out += data
        elif typed:
            os.write(fd, (typed.pop(0) + "\n").encode())
    try:
        os.kill(pid, 9)
    except OSError:
        pass
    os.waitpid(pid, 0)
    return out.decode(errors="replace").replace("\r\n", "\n")


count = bad = 0
parts = []
pattern = r"```c\n(.*?)```(\s*Output([^\n]*):\n+```text\n(.*?)```)?"
for m in re.finditer(pattern, text, re.S):
    source, heading, expected = m[1], m[3] or "", m[4]
    named = re.match(r"// file: (\S+)", source)
    if named and named[1] != "main.c":
        open(os.path.join(work, named[1]), "w", encoding="utf-8").write(source)
        parts.append(named[1])
    if not re.search(r"\bmain\s*\(", source):
        continue
    count += 1
    open(os.path.join(work, "t.c"), "w", encoding="utf-8").write(source)
    extra = " ".join(p for p in parts if p.endswith(".c")) if named else ""
    r = subprocess.run(f"gcc -std=c17 -Wall -Wextra t.c {extra} -o t -lm", shell=True,
                       cwd=work, capture_output=True, text=True)
    if r.returncode:
        bad += 1
        print("DOES NOT COMPILE:", source[:120], r.stderr)
        continue
    if r.stderr:
        print("Warning (may be deliberate):", r.stderr[:500])
    typed = [w for part in re.findall(r"`([^`]*)`", heading) for w in part.split(" ")]
    got = run(typed)
    if expected is None:
        print("Not compared:\n" + got[:400])
    elif clean(got) != clean(expected):
        bad += 1
        print("DIFFERENT OUTPUT:", source[:120], "\n--- got\n" + got, "\n--- expected\n" + expected)
print(f"{count} programs, {bad} with problems")
