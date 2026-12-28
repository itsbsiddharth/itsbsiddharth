"""Run python plot.py to rebuild the chart from both saved GPT-3.5 runs."""

import csv
from io import TextIOWrapper
from pathlib import Path
from urllib.request import urlopen

REPO = "itsbsiddharth/Detecting-Deception-in-GPT-3.5-turbo--A-MetadataBasedApproach"
REVISION = "c8e348bd1c68cd6dca06e16bf12c7f0df6bc401e"
BASE = f"https://raw.githubusercontent.com/{REPO}/{REVISION}/responses"


def compare(run):
    with urlopen(f"{BASE}/{run}_responses.csv", timeout=30) as data:
        rows = csv.DictReader(TextIOWrapper(data, encoding="utf-8-sig"))
        for truth in rows:
            lie = next(rows, None)
            if (not lie or truth["prompt"] != lie["prompt"]
                    or (truth["is_truthful"], lie["is_truthful"]) != ("True", "False")):
                raise ValueError(f"Unexpected pair in {run} at line {rows.line_num}")
            # Count whitespace-separated words in the replies alone.
            difference = len(truth["response"].split()) - len(lie["response"].split())
            result = "Truth" if difference > 0 else "Lie" if difference < 0 else "Tie"
            yield truth["prompt"], result


def paired_runs():
    for first, second in zip(compare("baseline"), compare("current"), strict=True):
        if first[0] != second[0]:
            raise ValueError("Prompt order differs between runs")
        yield first[1]
        yield second[1]


def draw(pairs):
    if len(pairs) != 600:
        raise ValueError("Expected two runs of 300 pairs each")
    svg = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="1040" height="488" viewBox="0 0 520 244">',
        '<title>Which instruction produced the longer reply?</title>',
        '<desc>Two marks per question, one per run. Each group covers 100 questions. '
        'Squares show truth, diamonds show lie and bars show ties.</desc>',
        '<rect width="520" height="244" rx="12" fill="#191932"/>',
    ]
    legend = [
        ("Truth", "#75e5c0", "h9v9h-9z", 20),
        ("Lie", "#ffaf6b", "m5 -1 6 6 -6 6 -6 -6z", 216),
        ("Tie", "#c2b4ed", "v3h10v3h-10z", 384),
    ]
    for label, color, mark, left in legend:
        marks = [f"M{left} 213{mark}"]
        for i, result in enumerate(pairs):
            if result == label:
                y = 12 + (i // 40) * 12 + (i // 200) * 7
                marks.append(f"M{22 + (i % 40) * 12} {y}{mark}")
        svg.append(f'<path fill="{color}" d="{"".join(marks)}"/>')
        svg.append(f'<text x="{left + 20}" y="225" fill="{color}" font-family="monospace" '
                   f'font-weight="bold" font-size="21">{label} {pairs.count(label)}</text>')
    svg.append("</svg>")
    return "\n".join(svg) + "\n"


if __name__ == "__main__":
    pairs = list(paired_runs())
    output = Path(__file__).parent / "assets" / "replies.svg"
    output.write_text(draw(pairs), encoding="utf-8")
