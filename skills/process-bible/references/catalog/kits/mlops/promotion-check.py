#!/usr/bin/env python3
"""Fail when a candidate model is worse than the current one on any segment.

Usage: promotion-check.py current.csv candidate.csv [--max-drop 0.01] [--lower-is-better]

Each file has a header line "segment,value", one row per segment and a row
named "all". Both files must use the same measure on the same test data.
--max-drop is how much worse, in the measure's own units, a segment may be.
"""
import argparse
import csv
import math
import sys


def read(path):
    values = {}
    with open(path, newline="", encoding="utf-8-sig") as handle:
        rows = csv.DictReader(handle)
        if rows.fieldnames != ["segment", "value"]:
            sys.exit(f"{path}: the header line must be segment,value")
        for row in rows:
            name = row["segment"]
            try:
                value = float(row["value"])
            except (TypeError, ValueError):
                sys.exit(f"{path}: segment {name!r} has no number")
            if not math.isfinite(value):
                sys.exit(f"{path}: segment {name!r} is not a finite number")
            if name in values:
                sys.exit(f"{path}: segment {name!r} appears twice")
            values[name] = value
    if "all" not in values:
        sys.exit(f"{path}: add a row named all")
    return values


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("current")
    parser.add_argument("candidate")
    parser.add_argument("--max-drop", type=float, default=0.0)
    parser.add_argument("--lower-is-better", action="store_true")
    args = parser.parse_args()
    if not (math.isfinite(args.max_drop) and args.max_drop >= 0):
        parser.error("--max-drop must be zero or more")

    current, candidate = read(args.current), read(args.candidate)
    sign = -1 if args.lower_is_better else 1
    failed = False
    for name, before in current.items():
        if name not in candidate:
            print(f"FAIL {name}: missing from the candidate")
            failed = True
            continue
        after = candidate[name]
        worse = (before - after) * sign
        ok = worse <= args.max_drop + 1e-12
        failed = failed or not ok
        print(f"{'ok  ' if ok else 'FAIL'} {name}: {before:g} -> {after:g}")
    for name in candidate:
        if name not in current:
            print(f"new  {name}: {candidate[name]:g} (nothing to compare with)")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
