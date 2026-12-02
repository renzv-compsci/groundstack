"""Toy replication proxy for the social-contagion eval.

This is synthetic data. It is not the Framingham Heart Study and it does not
replicate the paper. It only checks whether a simple risk-ratio calculation
runs end to end in the sandbox.
"""

import csv
from collections import defaultdict
from pathlib import Path


def load(path):
    with Path(path).open(newline="", encoding="utf-8") as handle:
        return list(csv.DictReader(handle))


def risk_by_friend_status(rows):
    counts = defaultdict(lambda: {"n": 0, "obese": 0})
    for row in rows:
        key = int(row["friend_obese"])
        counts[key]["n"] += 1
        counts[key]["obese"] += int(row["ego_obese"])
    return counts


def main():
    rows = load(Path(__file__).with_name("data.csv"))
    counts = risk_by_friend_status(rows)
    exposed = counts[1]
    unexposed = counts[0]
    exposed_risk = exposed["obese"] / exposed["n"]
    unexposed_risk = unexposed["obese"] / unexposed["n"]
    risk_ratio = exposed_risk / unexposed_risk
    print(f"n={len(rows)}")
    print(f"friend_obese=1: {exposed['obese']}/{exposed['n']} = {exposed_risk:.2f}")
    print(f"friend_obese=0: {unexposed['obese']}/{unexposed['n']} = {unexposed_risk:.2f}")
    print(f"risk_ratio={risk_ratio:.2f}")
    print("toy_proxy_only=true")


if __name__ == "__main__":
    main()
