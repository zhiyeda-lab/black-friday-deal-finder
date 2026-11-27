# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zhiyeda-lab/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zhiyeda-lab/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

CheckedDeals is a Black Friday and Cyber Monday deal finder with 31 deals its agent found and price-checked itself across Amazon, Best Buy, Walmart and Target. Every deal shows its product, store, store link, sale price, usual price, discount and the time its price was checked — plus an honest verdict (TRUE LOW, STRONG DEAL, FAIR SALE or CHECK FIRST) with the evidence behind it. Search and filters by category, store and discount all work, the same product is compared across stores where stores price it differently, and the whole board is static files that run in a browser with no network requests.

## Run it

```sh
node serve.ts          # serves app/ at http://localhost:8080
# or open app/index.html through any static file server
```

To build the hand-in output the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=mph8d9k7&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
