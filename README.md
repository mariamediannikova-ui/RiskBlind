# RiskBlind | After the Headlines

Open index.html in a browser. No packages, login, live trading or market data. Run node test.cjs from this directory to check all 620 combinations.

## Submission summary

Can students tell the difference between an invisible position and a position above a limit? RiskBlind lets a class predict both numbers, replay a synthetic buying burst, then change just one control and export the evidence. A teacher can ask why catching up on reports does not undo purchases.

## Why this matters after the headlines

The [SEC account of Knight Capital](https://www.sec.gov/newsroom/press-releases/2013-222) describes more than four million orders triggered while handling 212 customer orders in 45 minutes. A failure to recognize completed orders is different from a fixed delay. The case motivates our question about incomplete information. Our experiment makes no claim about what would have prevented Knight's loss.

[FINRA's 2025 oversight report](https://www.finra.org/rules-guidance/guidance/reports/2025-finra-annual-regulatory-oversight-report/market-access-rule) still discusses scenario testing of erroneous order controls. The training question outlasts the original news cycle.

## Who else works on it?

[HftBacktest](https://hft.readthedocs.io/en/latest/latency_models.html) models response latency for quantitative users. The SEC provides a case narrative and FINRA provides guidance. Our small contribution is an offline, no-code classroom exercise separating two quantities on one timeline. These three sources do not establish that no alternatives exist. The educational gap is a hypothesis. Next test whether learners can predict both metrics on an unfamiliar scenario before and after using the tool. No student outcomes have been measured.

## Reproduce the experiment

Use Reset. At 28 ms, 29 batches of 50 shares have filled, 19 have been reported. Actual minus reported is 500. Actual minus the 1,000 limit is 450. Scrub to 38 ms. The first difference vanishes and the second remains. Enable the cap and compare at 28 ms. Actual is 1,000, reported is 950 and excess is zero. Peak pending shares earlier in the capped run still reached 500.

One batch per integer millisecond starting at zero. Reports due before each purchase stop further purchases once the reported total reaches the threshold. At zero delay each batch reports immediately after filling. For batch size R and delay D the uncapped final count is R × (ceil(1000/R) + max(0,D−1)). Even zero delay can overshoot if the last batch crosses the threshold. The cap trims a batch to remaining capacity. All fills are immediate, one-sided and deterministic. No price, cancellations, partial fills, separate venues or concurrent orders. This is a teaching model, not a production control.

## Disclosure

Prior work: Maria's academic research on HFT and colocation informed the topic. No previous application code was imported. OpenAI Codex generated the implementation, tests, draft research synthesis, demo script and video assembly from participant direction. The demo uses synthetic English narration via Flite. The simulator uses deterministic arithmetic and no AI inference.

## Classroom extension

At 28 ms, compare the two rows. A hypothetical $2 drop applied only to the 450 excess shares produces $900 of incremental downside. The capped position still has ordinary price exposure. The price setting has no impact on order flow. CSV exports the selected control only. Try the challenge, then change the delay to zero and the batch size to 60. Can a whole batch still carry the position over 1,000?

The [UK FCA's 2024 enforcement account](https://www.fca.org.uk/news/press-releases/fca-fines-cgml-27-million) describes a distinct May 2022 error involving $1.4 billion in executed sales. This is trading value, not loss. The case motivates comparing controls, not the specific delay used here.
