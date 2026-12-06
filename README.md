# The One-Sentence Office Joke-Off

[![make.fun bounty](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![make.fun rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Pidzzzz/makefun-office-joke-off/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![make.fun reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Pidzzzz/makefun-office-joke-off/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

An entry to the make.fun bounty [The One-Sentence Office Joke-Off](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87).

One original office-life joke, in exactly one sentence and under 200 characters:

> I knew working from home had broken me when I tried to mute my manager in a real meeting and just stood there pressing his forehead like a broken Zoom button.

## Running it

Node 22.18 or later, standard library only, no dependencies, no network:

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `entry.txt` (158 characters, a single sentence) into the chosen
output directory — `/output` by default in the grader, or the directory named
by `--output <dir>`. The program is deterministic: every run writes the same
bytes.

## Layout

- `main.ts` — the entrypoint: it holds the joke, checks its length against
  the gate's 1–199 character cap, and writes it to `entry.txt`.

## License

MIT.
