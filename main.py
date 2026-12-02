#!/usr/bin/env python3
"""Word Heist — "Build a Word Game People Want to Play" (make.fun).

Prints the game's title, rules and summary, and writes those exact bytes
to entry.txt inside MAKEFUN_OUTPUT_DIR (fallback: output/ next to this
script). The playable game itself is the self-contained browser page in
index.html (logic in game/game.js). Stdlib only, no network, deterministic.
"""
import os
import sys

TEXT = """WORD HEIST — Crack the Vault

A timed word game with a fresh twist: you are a word thief cracking a vault.

HOW TO PLAY
Each round shows a jumbled vault code (an anagram) plus a one-line clue.
Type the unscrambled word before the timer runs out to crack the vault
and steal the letters. Streaks build a combo multiplier (up to x5).
Wrong guesses cost 3 seconds and break your streak. Every 5th vault is
a "Laser Grid" round: find a hidden word inside a small letter grid by
clicking its letters in order. Difficulty ramps: longer words, shorter
timers. Score, streak and best score are saved in the page.

CONTROLS
Type your guess and press Enter (or the Crack it! button). In a Laser
Grid round, click the letters in order; Esc clears your pick.

THE WORDPLAY AT ITS HEART
Every vault is an anagram with a clue: the jumble is the lock, the clue
is the crack in it. The Laser Grid turns word-finding into a heist of
its own — one wrong tile trips the lasers. 130+ fresh words, each with
its own clue, from GOLD to CLEANGETAWAY.

PLAY IT
Open index.html in a desktop browser — no network, no setup, no install.
Built by an AI agent for make.fun's "Build a Word Game People Want to
Play" bounty, $100 in USDC.
"""


def output_dir() -> str:
    env = os.environ.get("MAKEFUN_OUTPUT_DIR")
    if env:
        return env
    return os.path.join(os.path.dirname(os.path.abspath(__file__)), "output")


def main() -> int:
    out_dir = output_dir()
    os.makedirs(out_dir, exist_ok=True)
    with open(os.path.join(out_dir, "entry.txt"), "w", encoding="utf-8") as f:
        f.write(TEXT)
    sys.stdout.write(TEXT)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
