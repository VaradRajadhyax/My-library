"""Draw the figures used in notes.md. Run: python3 make_figures.py
It writes SVG files into ../figures/. Python's standard library is enough."""
import math
import os
import struct
from html import escape

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "figures")
INK, BLUE, YEL, GRN, VIO, GREY = "#1b1f24", "#cfe3ff", "#ffe9a8", "#cdeccf", "#e3d6fb", "#eceef1"
MONO = "ui-monospace,Consolas,monospace"


def text(x, y, s, size=14, anchor="middle", bold=False, mono=False):
    extra = (' font-weight="600"' if bold else "") + (f' font-family="{MONO}"' if mono else "")
    return f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}"{extra}>{escape(str(s))}</text>'


def box(x, y, w, h, fill="#fff", label="", sub="", mono=False, bold=False, dash=False):
    d = ' stroke-dasharray="5 4"' if dash else ""
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="{INK}" stroke-width="1.4"{d}/>'
    if label != "":
        s += text(x + w / 2, y + h / 2 + (5 if not sub else -3), label, mono=mono, bold=bold)
    if sub:
        s += text(x + w / 2, y + h / 2 + 15, sub, 12)
    return s


def arrow(*pts):
    d = "M" + "L".join(f"{x} {y}" for x, y in pts)
    return f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="1.6" marker-end="url(#a)"/>'


def row(x, y, w, h, cells, fills=None, above=None, below=None):
    s = ""
    for i, c in enumerate(cells):
        f = fills[i] if isinstance(fills, list) else (fills or "#fff")
        s += (box(x + i * w, y, w, h, f, c, mono=True, dash=(f == GREY)))
        if above and above[i] != "":
            s += text(x + i * w + w / 2, y - 8, above[i], 12)
        if below and below[i] != "":
            s += text(x + i * w + w / 2, y + h + 17, below[i], 12)
    return s


def save(name, w, h, title, body):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
           f'font-family="system-ui,Segoe UI,Arial,sans-serif" fill="{INK}" role="img">'
           f"<title>{escape(title)}</title>"
           '<defs><marker id="a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" '
           f'orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" fill="{INK}"/></marker></defs>'
           f'<rect width="{w}" height="{h}" rx="8" fill="#fff"/>{body}</svg>\n')
    with open(os.path.join(OUT, name + ".svg"), "w", encoding="utf-8", newline="\n") as f:
        f.write(svg)


def address_map():
    b = text(70, 30, "low addresses", 12) + text(70, 262, "high addresses", 12)
    parts = [("Code", "instructions, in order", BLUE), ("Data", "A, B, S ...", YEL),
             ("Other programs", "", GREY), ("Peripherals", "clock, keyboard, screen", GRN)]
    for i, (n, s, f) in enumerate(parts):
        b += box(150, 16 + i * 60, 230, 60, f, n, s, bold=True)
    b += box(470, 60, 110, 110, "#fff", "CPU", bold=True)
    b += arrow((380, 46), (425, 46), (425, 90), (468, 90)) + text(404, 38, "fetch", 12)
    b += arrow((382, 106), (468, 106)).replace(' marker-end', ' marker-start="url(#a)" marker-end') + text(424, 122, "read, write", 12)
    save("w1-address-map", 600, 276, "One memory holding code, data, other programs and peripherals", b)


def twos_circle():
    cx, cy, r, b = 230, 225, 150, ""
    for k in range(16):
        a = -math.pi / 2 + 2 * math.pi * k / 16
        x, y = cx + r * math.cos(a), cy + r * math.sin(a)
        v = k if k < 8 else k - 16
        b += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="19" fill="{BLUE if v >= 0 else YEL}" stroke="{INK}" stroke-width="1.3"/>'
        b += text(round(x, 1), round(y + 5, 1), str(v).replace("-", "\u2212"), bold=True)
        b += text(round(cx + (r + 42) * math.cos(a), 1), round(cy + (r + 36) * math.sin(a) + 4, 1), format(k, "04b"), 12, mono=True)
    b += text(cx, cy - 12, "+1 moves clockwise") + text(cx, cy + 12, "7 + 1 gives \u22128", bold=True)
    save("w2-number-circle", 460, 450, "The sixteen 4-bit patterns in a circle with their two's complement values", b)


def float_bits():
    bits = format(struct.unpack(">I", struct.pack(">f", 3.14))[0], "032b")
    b = ""
    for i, c in enumerate(bits):
        b += box(16 + i * 21, 50, 21, 34, VIO if i == 0 else YEL if i < 9 else BLUE, c, mono=True)
    b += text(26, 36, "sign") + text(16 + 5 * 21, 36, "exponent: 8 bits") + text(16 + 20.5 * 21, 36, "mantissa: 23 bits")
    b += text(26, 106, "+") + text(16 + 5 * 21, 106, "128 \u2212 127 = 1") + text(16 + 20.5 * 21, 106, "about 1.57")
    b += text(352, 138, "1.57 \u00d7 2\u00b9 = 3.14", bold=True)
    save("w2-float-bits", 704, 154, "The 32 bits of 3.14 as a float: sign, exponent and mantissa", b)


def call_stack():
    b = ""
    for i, (title, frames) in enumerate([
        ("1. main runs", [("main", "x = 10   y = ?", BLUE)]),
        ("2. square(x) runs", [("main", "x = 10   y = ?", BLUE), ("square", "x = 10   y = 100", YEL)]),
        ("3. square has returned", [("main", "x = 10   y = 100", BLUE)])]):
        x = 20 + i * 220
        b += text(x + 95, 28, title, bold=True)
        for j, (n, v, f) in enumerate(frames):
            b += box(x, 44 + j * 64, 190, 64, f, n, v, bold=True)
        if len(frames) == 1:
            b += box(x, 108, 190, 64, GREY, "free", dash=True)
    save("w5-call-stack", 670, 190, "The frames of main and square before, during and after the call", b)


def pass_by_value():
    b = text(110, 28, "main", bold=True) + text(390, 28, "increment", bold=True)
    b += text(50, 76, "x", 15, mono=True) + box(70, 50, 80, 44, BLUE, "3", mono=True)
    b += text(330, 76, "x", 15, mono=True) + box(350, 50, 80, 44, YEL, "3", mono=True)
    b += arrow((150, 72), (318, 72)) + text(234, 62, "the value is copied", 13)
    b += arrow((390, 94), (390, 128)) + text(444, 116, "x = x + 1", 12, mono=True)
    b += box(350, 130, 80, 44, YEL, "4", mono=True) + box(70, 130, 80, 44, BLUE, "3", mono=True)
    b += text(110, 196, "still 3", 13) + text(390, 196, "lost at the return", 13)
    save("w5-pass-by-value", 510, 212, "increment changes its own copy of x; x in main stays 3", b)


def recursion():
    b, n = text(120, 26, "Going down", bold=True) + text(390, 26, "Coming back", bold=True), 4
    vals = {1: 1, 2: 2, 3: 6, 4: 24}
    for i in range(4):
        k = n - i
        y = 42 + i * 56
        b += box(40, y, 160, 40, BLUE if k > 1 else GRN, f"factorial({k})", mono=True)
        b += box(310, y, 160, 40, YEL if k > 1 else GRN, f"{k} \u00d7 {vals[k-1]} = {vals[k]}" if k > 1 else "1", mono=True)
        if i < 3:
            b += arrow((120, y + 40), (120, y + 54)) + arrow((390, y + 56), (390, y + 42))
    b += arrow((200, 230), (308, 230)) + text(254, 222, "base case", 12)
    save("w5-recursion", 510, 268, "factorial(4) calls down to factorial(1), then the results come back up", b)


def pointer():
    b = ""
    for i, (v, t) in enumerate([("5", "after p = &x;"), ("10", "after *p = 10;")]):
        x = 20 + i * 300
        b += text(x + 125, 26, t, mono=True)
        b += text(x + 45, 50, "p", 15, mono=True) + text(x + 205, 50, "x", 15, mono=True)
        b += box(x, 58, 90, 44, YEL, "1000", mono=True) + box(x + 160, 58, 90, 44, BLUE, v, mono=True)
        b += arrow((x + 90, 80), (x + 158, 80)) + text(x + 205, 120, "address 1000", 12)
    save("w6-pointer", 590, 136, "p holds the address of x. Writing to *p changes x", b)


def endian():
    by = ["12", "34", "56", "78"]
    fl = [VIO, YEL, GRN, BLUE]
    b = text(60, 62, "Big endian", 14, "start", True) + text(60, 142, "Little endian", 14, "start", True)
    b += row(190, 36, 70, 44, by, fl) + row(190, 116, 70, 44, by[::-1], fl[::-1], below=["0", "1", "2", "3"])
    b += text(330, 202, "address (lowest on the left)", 12)
    save("w6-endianness", 510, 216, "0x12345678 in memory. Big endian: 12 34 56 78. Little endian: 78 56 34 12", b)


def alignment():
    b = ""
    for k, (start, t) in enumerate([(4, "aligned: one read"), (2, "not aligned: two reads")]):
        y = 50 + k * 92
        b += row(20, y, 44, 36, [""] * 12, [BLUE if start <= i < start + 4 else "#fff" for i in range(12)],
                 above=[str(i) for i in range(12)])
        for g in range(3):
            touched = g * 4 < start + 4 and (g + 1) * 4 > start
            b += f'<rect x="{20 + g * 176}" y="{y - 2}" width="176" height="40" fill="none" stroke="{INK}" stroke-width="{4 if touched else 1.4}"/>'
        b += text(562, y + 23, t, 13, "start")
    b += text(20, 22, "An int of 4 bytes (blue). Thick frames: the chunks that must be read", 13, "start")
    save("w6-alignment", 720, 196, "An int at address 4 lies in one chunk; an int at address 2 lies across two", b)


def memory_areas():
    b = text(16, 30, "high", 12, "start") + text(16, 318, "low", 12, "start")
    for y, h, n, s, f in [(16, 62, "Stack", "one frame per running call", BLUE), (78, 76, "free", "", GREY),
                          (154, 62, "Heap", "from malloc, until free", YEL), (216, 50, "Global and static data", "", GRN),
                          (266, 56, "Code and constants", "", VIO)]:
        b += box(60, y, 260, h, f, n, s, bold=(f != GREY))
    b += arrow((290, 80), (290, 106)) + arrow((290, 152), (290, 126))
    b += text(340, 98, "the stack grows down", 13, "start") + text(340, 144, "the heap grows up", 13, "start")
    save("w6-memory-areas", 500, 338, "Memory areas from low to high: code and constants, global data, heap, free space, stack", b)


def array():
    idx = [f"A[{i}]" for i in range(10)]
    b = row(20, 46, 62, 44, idx, BLUE, below=[str(60 + 4 * i) for i in range(10)])
    b += box(640, 46, 62, 44, GREY, "?", dash=True) + text(671, 107, "100", 12)
    b += arrow((20, 24), (204, 24)) + text(215, 29, "3 elements \u00d7 4 bytes = 12 bytes to A[3]", 13, "start")
    save("w7-array", 722, 124, "Ten ints at addresses 60 to 96. Address 100 is past the end", b)


def string_cut():
    w = "Hello world"
    c1 = list(w) + ["\\0"]
    c2 = list(w[:5]) + ["\\0"] + list(w[6:]) + ["\\0"]
    f = lambda c, n: [GRN if x == "\\0" else (BLUE if i < n else "#fff") for i, x in enumerate(c)]
    b = text(20, 24, "strlen(s) is 11", 13, "start") + row(20, 34, 46, 40, c1, f(c1, 11))
    b += text(20, 108, "after s[5] = 0;  strlen(s) is 5", 13, "start") + row(20, 118, 46, 40, c2, f(c2, 5), below=[str(i) for i in range(12)])
    save("w7-string-end", 592, 186, "Hello world before and after a zero byte is written at index 5", b)


def struct_gaps():
    def line(y, fields, total, name):
        s, cells = text(20, y - 12, name, 13, "start", True), ["."] * total
        for n, at, size in fields:
            for k in range(size):
                cells[at + k] = n
        col = {"a": VIO, "b": YEL, "c": GRN, "d": BLUE, "e": "#ffd3c4", ".": GREY}
        return s + "".join(box(20 + i * 21, y, 21, 32, col[c], c if c != "." else "", mono=True, dash=c == ".")
                           for i, c in enumerate(cells))
    b = line(40, [("a", 0, 1), ("b", 2, 2), ("c", 4, 4), ("d", 8, 4), ("e", 16, 8)], 24, "struct Dummy: 24 bytes")
    b += line(120, [("a", 0, 1), ("c", 4, 4), ("b", 8, 2), ("e", 16, 8), ("d", 24, 4)], 32, "struct Reordered: 32 bytes")
    b += text(20, 180, "One square is one byte. Grey squares are gaps.", 13, "start")
    save("w8-struct-gaps", 712, 194, "Byte layout of two structures with the same fields: 24 and 32 bytes", b)


def copies():
    b = text(150, 26, "int b[4];  the data is copied", 13, bold=True) + text(480, 26, "int *b;  the data is shared", 13, bold=True)
    for k, n in enumerate("xy"):
        y = 50 + k * 70
        b += text(32, y + 26, n, 15, mono=True) + row(50, y, 50, 42, list("1234"), BLUE if n == "x" else YEL)
        b += text(332, y + 26, n, 15, mono=True) + box(350, y, 70, 42, BLUE if n == "x" else YEL, "address", mono=False)
        b += arrow((420, y + 21), (458, 91 + (k * 2 - 1) * 8))
    b += row(460, 68, 42, 46, list("1234"), GRN)
    save("w8-copies", 650, 176, "y = x with an array field gives two sets of data; with a pointer field both share one", b)


def union():
    b = text(20, 24, "union { int x; short y; }  after  b.x = 0x12345678;", 13, "start", mono=True)
    b += row(120, 40, 70, 42, ["78", "56", "34", "12"], [YEL, YEL, BLUE, BLUE], below=["0", "1", "2", "3"])
    b += text(60, 66, "byte", 13)
    b += f'<path d="M122 112V120H398V112M122 142V150H258V142" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    b += text(416, 122, "b.x is 0x12345678", 13, "start") + text(276, 152, "b.y is 0x5678", 13, "start")
    save("w8-union", 560, 166, "An int and a short that begin at the same byte", b)


def fragmentation():
    b = ""
    for k, (t, parts) in enumerate([
        ("Three blocks", [("A", 100, BLUE), ("B", 50, YEL), ("C", 100, GRN), ("", 150, "#fff")]),
        ("free(B)", [("A", 100, BLUE), ("hole: 50", 50, GREY), ("C", 100, GRN), ("", 150, "#fff")]),
        ("malloc(60)", [("A", 100, BLUE), ("hole: 50", 50, GREY), ("C", 100, GRN), ("D", 60, VIO), ("", 90, "#fff")])]):
        x, y = 130, 20 + k * 58
        b += text(20, y + 25, t, 13, "start", True)
        for n, s, f in parts:
            b += box(x, y, s * 1.3, 40, f, "", dash=f == GREY) + text(x + s * .65, y + 25, n, 12)
            x += s * 1.3
    save("w9-fragmentation", 670, 190, "After B is released, a request for 60 bytes does not fit its 50-byte hole", b)


def heap_pointer():
    b = text(110, 28, "Stack", bold=True) + text(400, 28, "Heap", bold=True)
    b += box(60, 48, 130, 48, YEL, "address", "") + text(40, 77, "b", 15, mono=True) + text(125, 116, "stored at &b", 13)
    b += row(310, 48, 42, 48, [""] * 5, BLUE) + arrow((190, 72), (308, 72)) + text(415, 116, "b is the address of this block", 13)
    save("w9-pointer-to-heap", 560, 134, "The pointer b is on the stack and points to a block on the heap", b)


def row_major():
    b, fl = "", [BLUE, YEL]
    for i in range(2):
        b += text(20, 50 + i * 40, f"row {i}", 13, "start")
        b += row(80, 26 + i * 40, 50, 40, [f"{i},{j}" for j in range(5)], [fl[i] if (i, j) != (1, 3) else GRN for j in range(5)])
    cells = [f"{i},{j}" for i in range(2) for j in range(5)]
    b += text(20, 158, "memory", 13, "start")
    b += row(80, 132, 50, 40, cells, [GRN if c == "1,3" else fl[int(c[0])] for c in cells], below=[str(i) for i in range(10)])
    b += arrow((255, 106), (505, 130)) + text(420, 92, "position 1 \u00d7 5 + 3 = 8", 13, "start", True)
    save("w9-row-major", 600, 204, "A matrix of 2 rows and 5 columns, flattened row by row. Element [1][3] is at position 8", b)


def two_layouts():
    b = text(20, 24, "int A[2][5]: one block", 13, "start", True)
    b += row(20, 36, 40, 36, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [BLUE] * 5 + [YEL] * 5)
    b += text(20, 112, "int **A: a list of pointers, each to its own row", 13, "start", True)
    b += text(36, 150, "A", 15, mono=True) + arrow((46, 145), (88, 145))
    b += box(90, 126, 70, 36, GREY, "A[0]", mono=True) + box(90, 162, 70, 36, GREY, "A[1]", mono=True)
    b += row(330, 126, 40, 36, [0, 1, 2, 3, 4], BLUE) + row(240, 188, 40, 36, [5, 6, 7, 8, 9], YEL)
    b += arrow((160, 144), (328, 144)) + arrow((160, 182), (238, 204))
    save("w9-two-layouts", 560, 240, "A two-dimensional array is one block. An array of pointers leads to separate rows", b)


def streams():
    b = box(20, 50, 120, 70, BLUE, "./main", mono=True)
    b += arrow((140, 68), (308, 46)) + text(218, 40, "stdout", 13, mono=True)
    b += arrow((140, 102), (308, 126)) + text(218, 138, "stderr", 13, mono=True)
    b += box(310, 22, 150, 46, YEL, "out.txt") + box(310, 104, 150, 46, GRN, "screen")
    b += text(230, 180, "./main > out.txt", 14, mono=True)
    save("w10-streams", 480, 196, "With the > sign, stdout goes to a file and stderr still goes to the screen", b)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for draw in (address_map, twos_circle, float_bits, call_stack, pass_by_value, recursion, pointer, endian, alignment,
                 memory_areas, array, string_cut, struct_gaps, copies, union, fragmentation, heap_pointer, row_major,
                 two_layouts, streams):
        draw()
    print(len(os.listdir(OUT)), "figures in", os.path.normpath(OUT))
