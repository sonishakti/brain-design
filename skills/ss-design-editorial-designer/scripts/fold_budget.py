#!/usr/bin/env python3
"""The machine pass of the editorial canon, for an HTML page.

Usage: python3 fold_budget.py page.html [--fold-words 80] [--headline 8]
       [--lede 25] [--card 20] [--items 5] [--actions 1]

A fold is a <section> (or an element with class "fold"). The script prints
one row per fold and exits 1 when any budget is over, so it can gate a
publish. Nav, footer and eyebrows do not count; everything else the reader
sees does.
"""
import argparse
import html
import re
import sys

WORD = re.compile(r"[$€£]?[A-Za-z0-9][A-Za-z0-9'’./:%+,-]*")  # a figure like 62,000 or $1.2M counts once


def strip(fragment: str) -> str:
    return html.unescape(re.sub(r"<[^>]+>", " ", fragment))


def words(fragment: str) -> int:
    return len(WORD.findall(strip(fragment)))


def without(fragment: str, pattern: str) -> str:
    return re.sub(pattern, " ", fragment, flags=re.S | re.I)


def folds(src: str):
    src = without(src, r"<style>.*?</style>")
    src = without(src, r"<script>.*?</script>")
    src = without(src, r"<!--.*?-->")
    src = without(src, r"<nav\b.*?</nav>")
    src = without(src, r"<footer\b.*?</footer>")
    found = re.findall(r"<section\b[^>]*>(.*?)</section>", src, flags=re.S)
    if not found:
        found = re.findall(r'<[a-z]+\b[^>]*class="[^"]*\bfold\b[^"]*"[^>]*>(.*?)</(?:div|article)>', src, flags=re.S)
    return found


def measure(fold: str):
    body = without(fold, r'<[a-z]+\b[^>]*class="[^"]*\beyebrow\b[^"]*"[^>]*>.*?</[a-z]+>')
    head = re.search(r"<h[1-3]\b[^>]*>(.*?)</h[1-3]>", body, flags=re.S)
    lede = re.search(r'<p\b[^>]*class="[^"]*\b(?:lede|deck)\b[^"]*"[^>]*>(.*?)</p>', body, flags=re.S)
    cards = re.findall(r'<(div|article|li)\b[^>]*class="[^"]*\b(?:card|mark|stat)\b[^"]*"[^>]*>(.*?)</\1>', body, flags=re.S)
    lists = re.findall(r"<(?:ul|ol)\b[^>]*>(.*?)</(?:ul|ol)>", body, flags=re.S)
    return {
        "words": words(body),
        "headline": words(head.group(1)) if head else 0,
        "lede": words(lede.group(1)) if lede else 0,
        "card": max([words(c[1]) for c in cards], default=0),
        "items": max([len(re.findall(r"<li\b", l)) for l in lists], default=0),
        "actions": len(re.findall(r'<button\b|class="[^"]*\b(?:btn|button|cta)\b', body)),
        "ordinals": bool(re.search(r">\s*0\d\s*(?:/|<)|№\s*\d", body)),
    }


def footer_words(src: str) -> int:
    m = re.search(r"<footer\b[^>]*>(.*?)</footer>", src, flags=re.S)
    return words(m.group(1)) if m else 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("page")
    ap.add_argument("--fold-words", type=int, default=80)
    ap.add_argument("--headline", type=int, default=8)
    ap.add_argument("--lede", type=int, default=25)
    ap.add_argument("--card", type=int, default=20)
    ap.add_argument("--items", type=int, default=5)
    ap.add_argument("--actions", type=int, default=1)
    args = ap.parse_args()
    src = open(args.page, encoding="utf-8").read()
    rows = folds(src)
    if not rows:
        print("no <section> folds found; wrap each fold in <section> or class=\"fold\"")
        return 1
    limits = {"words": args.fold_words, "headline": args.headline, "lede": args.lede, "card": args.card, "items": args.items, "actions": args.actions}
    print(f"{'fold':<5}{'words':>7}{'head':>6}{'lede':>6}{'card':>6}{'items':>7}{'acts':>6}  verdict")
    failed = False
    for i, fold in enumerate(rows, 1):
        m = measure(fold)
        over = [k for k, lim in limits.items() if m[k] > lim]
        if m["ordinals"]:
            over.append("ordinals")
        failed = failed or bool(over)
        verdict = "OVER " + ", ".join(over) if over else "ok"
        print(f"{i:<5}{m['words']:>7}{m['headline']:>6}{m['lede']:>6}{m['card']:>6}{m['items']:>7}{m['actions']:>6}  {verdict}")
    print("limits: fold {words}, headline {headline}, lede {lede}, card {card}, items {items}, actions {actions}".format(**limits))
    fw, bw = footer_words(src), sum(measure(f)["words"] for f in rows)
    if bw and fw > bw * 0.3:
        print(f"footer: {fw} words against {bw} in the folds; over 30 percent of the text sits outside the check, move assumptions into a counted Basis block")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
