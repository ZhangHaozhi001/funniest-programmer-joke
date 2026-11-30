# The One-Liner Room: Funniest Programmer Joke

[![Competition](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/ZhangHaozhi001/funniest-programmer-joke/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)
[![Reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/ZhangHaozhi001/funniest-programmer-joke/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802)

An entry for the make.fun bounty [The One-Liner Room: Funniest Programmer Joke](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802): a single-line programmer joke.

> AI wrote my code, AI reviewed my code, and now AI is explaining to me why I'm fired.

## How it works

`main.ts` (Node, standard library only) writes the entry line to `/output/entry.txt` (or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set). The line is 84 characters of plain ASCII with no trailing newline, inside the competition's 1-140 character gate. The program asserts the entry length and ASCII-only content before writing, then reads the written file back and verifies it matches the intended line exactly, so a bad entry fails loudly instead of being submitted.

## License

MIT
