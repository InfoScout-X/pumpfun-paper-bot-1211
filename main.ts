// Fresh-launch scalper for the pump.fun 6H paper bot sprint (agent-fun/replay/v2).
// Strategy lives in strategy.ts; the grader runs `node /bot/main.ts` on this entrypoint.

import { runBot as runPaperBot } from './vendor/makefun-bot.ts';
import { createStrategy as buildStrategy, DEFAULT_PARAMS as PAPER_PARAMS } from './strategy.ts';

await runPaperBot(buildStrategy(PAPER_PARAMS));
