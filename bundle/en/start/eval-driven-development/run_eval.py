import argparse
import json
import os
import shlex
import subprocess
import sys
from pathlib import Path


def run_case(command, case):
    done = subprocess.run(shlex.split(command), input=case["input"], capture_output=True, text=True, timeout=300)
    if done.returncode != 0:
        return False
    answer = done.stdout.lower()
    return all(w.lower() in answer for w in case.get("must_contain", [])) and not any(
        w.lower() in answer for w in case.get("must_not_contain", [])
    )


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--cases", default=str(Path(__file__).with_name("cases.jsonl")))
    parser.add_argument("--baseline")
    parser.add_argument("--save")
    args = parser.parse_args()

    command = os.environ.get("EVAL_CMD")
    if not command:
        sys.exit("set EVAL_CMD to a command that reads an input on stdin and prints the answer")

    cases = [json.loads(line) for line in Path(args.cases).read_text().splitlines() if line.strip()]
    if not cases:
        sys.exit("no cases")
    results = {case["id"]: run_case(command, case) for case in cases}

    for case_id, passed in results.items():
        print(("pass " if passed else "FAIL ") + case_id)
    print(f"{sum(results.values())}/{len(results)} passed")

    regressions = []
    if args.baseline:
        before = json.loads(Path(args.baseline).read_text())
        regressions = [i for i, passed in results.items() if before.get(i) and not passed]
        print("regressions: " + (", ".join(regressions) or "none"))
    if args.save:
        Path(args.save).write_text(json.dumps(results, indent=2) + "\n")
    sys.exit(1 if regressions else 0)


if __name__ == "__main__":
    main()
