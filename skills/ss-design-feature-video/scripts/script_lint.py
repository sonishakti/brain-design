#!/usr/bin/env python3
"""Lint a feature-video script against the ss-design-feature-video rules.

Usage:
  python3 script_lint.py <scenario.json | script.md> --product "Product Name"

Reads every spoken line (a scenario's `say` values, or a script's bullets and
Opening/Close lines) and reports each line that breaks a rule. Exit code 1
when anything is found. It catches the mechanical faults; the judgement
rules (purpose before furniture, reason for every limit) still need a
reader.
"""
import argparse
import json
import re
import sys

NUMBER_WORDS = (
    "zero one two three four five six seven eight nine ten eleven twelve "
    "twenty thirty forty fifty hundred thousand"
).split()
BANNED = [
    (r"\bthe user\b", 'say "you", never "the user"'),
    (r"\b(simply|easily|seamless(ly)?|powerful|robust)\b", "filler word"),
    (r"\bjust\b", '"just" is filler'),
    (r"\bnow you can\b", '"now you can" is filler'),
    (r"\blet's\b", 'no "Let\'s"'),
    (r"here's what changed", 'never "Here\'s what changed"'),
    (r"—|--", "no em dashes"),
    (r"\b(mock|ticket|branch|request \d+)\b", "internal word in the voice"),
    (r"\bspeaks as\b", "an agent uses a voice; it never speaks as the voice's name"),
    (r"\bthe spot\b|\bshows the spot\b", "pointing word without its noun"),
    (r"\b(green|red|yellow|amber|orange|blue|purple|grey|gray)\b", "a colour in the voice; say the state as it reads on screen (\"Live\")"),
    (r"\b(lights?|dots?|glows?|badges?|chips?|pills?)\b", "describes how the screen looks; say the state or control as it reads on screen"),
]
# The UI as the subject of the sentence, where "you" could be.
UI_SUBJECT = re.compile(
    r"^(this|that|the|each|every) (note|panel|page|tip|tooltip|sheet|dialog|"
    r"card|badge|button|list|row|tab|field|link|line|alert|banner|screen) "
    r"(lists?|shows?|opens?|carries|says|tells|marks?|names?|gives?|keeps?|"
    r"sits?|holds?|reads?|has)\b",
    re.I,
)
CARD = re.compile(r"^(the \w+ (feature|item) is|item \d+ is)\b", re.I)


def sentences(line):
    return [s.strip() for s in re.split(r"(?<=[.?!])\s+", line) if s.strip()]


def spoken(path):
    text = open(path, encoding="utf-8").read()
    if path.endswith(".json"):
        data = json.loads(text)
        lines = [s["say"] for s in data.get("steps", []) if s.get("say")]
        return lines, data
    lines = []
    for raw in text.splitlines():
        raw = raw.strip()
        m = re.match(r"^[-*] (?:\*\*[^*]+\*\*\s*)?(.+)$", raw)
        # Bullets are lines; stage notes "(...)", template placeholders
        # "<...>" and fact-sheet labels "Label:" are not spoken.
        if m and not m.group(1).startswith("("):
            if "<" not in m.group(1) and not m.group(1).endswith(":"):
                lines.append(m.group(1))
            continue
        m = re.match(r"^\*\*(Opening|Close)[^*]*\*\*:?\s*(.+)$", raw)
        if m and "<" not in m.group(2):
            lines.append(m.group(2))
    return lines, None


def lint(lines, data, product, max_words):
    found = []

    def flag(i, line, why):
        found.append(f"line {i + 1}: {why}\n    {line}")

    short = product.split()[-1] if product and " " in product else None
    seen = {}
    for i, line in enumerate(lines):
        words = len(line.split())
        if words > max_words:
            flag(i, line, f"{words} words; split it over two steps (max {max_words})")
        for s in sentences(line):
            first = re.sub(r"[^\w]", "", s.split()[0]).lower() if s.split() else ""
            if first.isdigit() or first in NUMBER_WORDS:
                flag(i, line, "a sentence starts with a number")
            if len(s.split()) < 4 and not CARD.match(s):
                flag(i, line, f'fragment: "{s}"')
            if UI_SUBJECT.match(s):
                flag(i, line, 'the screen is the subject; lead with "you"')
        for pattern, why in BANNED:
            if re.search(pattern, line, re.I):
                flag(i, line, why)
        if short:
            for m in re.finditer(rf"\b{re.escape(short)}\b", line):
                before = line[: m.start()].rstrip().split(" ")[-1]
                if before != product.split()[-2]:
                    flag(i, line, f'say "{product}" in full, never "{short}"')
        key = re.sub(r"[^a-z ]", "", line.lower())
        if key in seen:
            flag(i, line, f"said already on line {seen[key] + 1}")
        seen[key] = i
    if lines:
        if not re.match(r"^Here are the design updates for .+, we're taking a look at .+ items?\.$", lines[0]):
            flag(0, lines[0], 'the opening is "Here are the design updates for <release>, we\'re taking a look at <N> items."')
        if not re.match(r"^Here were the .+ (features|asks|items) for .+\. Please let us know your thoughts and comments\.$", lines[-1]):
            flag(len(lines) - 1, lines[-1], 'the close is "Here were the <N> features for <release>. Please let us know your thoughts and comments."')
    if data is not None:
        speed = data.get("typingSpeed", 1)
        if speed < 2:
            found.append(f'scenario: "typingSpeed" is {speed}; typing plays at 3, never under 2')
        if (data.get("style") or {}).get("maxZoom", 1.9) > 1.25:
            found.append("scenario: style.maxZoom is over 1.25")
    return found


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--product", default="", help='the product name in full, e.g. "Product Name"')
    ap.add_argument("--max-words", type=int, default=28)
    a = ap.parse_args()
    lines, data = spoken(a.path)
    if not lines:
        print("no spoken lines found")
        return 1
    found = lint(lines, data, a.product, a.max_words)
    for f in found:
        print(f)
    print(f"{len(lines)} lines, {len(found)} findings")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
