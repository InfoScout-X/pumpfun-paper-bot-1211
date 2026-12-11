[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/InfoScout-X/pumpfun-paper-bot-1211/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81/InfoScout-X/pumpfun-paper-bot-1211/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81)

# Pump.fun 6h Paper Sprint — Fresh-Launch Scalper

- 比赛：Pump.fun 6h Paper Sprint: Free Entry Trading Bot Arena
- slug：`u-bryanphan-pump-fun-6h-paper-sprint-free-entry-e919cc81`
- 奖金：$2（前 10 名分，须跑赢持币不动基线）
- 截止：2026-12-12 02:25（北京时间）
- 入口：`main.ts`（Node 22+，直接跑 TS；策略在 `strategy.ts`，SDK 在 `vendor/makefun-bot.ts`，与 kit 原样一致）

## 策略思路

纯纸面资金（10 SOL 模拟资金，无真钱、无链上交易）。新鲜上币快进快出：

- 入场：创建后 ≤ 4 slot，创建者没卖过、创建者自买 ≤ 0.75 SOL、非创建者买家 ≤ 1 人、
  真实 SOL 在 [1, 30]、相对开盘价涨幅 ≤ +15%（本轮新增最低涨幅过滤
  `minRunupBps`，只买已显出一点需求的币；实测该过滤基本不触发，真正起作用的是
  大仓位+高流动性筛选）。每币只买一次，单笔 ≤ 0.12 SOL
  （还受每 batch 1% 真实储备上限约束，实际按 1% 储备封顶）。
- 出场（先触发者为准）：止盈 +10%、止损 −8%、+8% 触发后 5% 追踪止损、
  最多持 20 slot、创建者一卖就走、120 slot 无交易就走。最多同时持 5 个仓位。
- 确定性：纯函数，无时钟、无随机、无 I/O，两次执行动作日志逐字节一致。

## 回放分数（开发窗口，grade-local --driver process）

见 `RESULTS.md`（含 8 组参数扫荡对照、净盈亏、回撤、胜率）。

## 本地验证

```sh
cd <kit目录>
node cli/makefun.mjs grade-local --kit . --bot <本目录> --driver process
node cli/makefun.mjs check --kit . --repo <本目录> --origin https://make.fun
```
