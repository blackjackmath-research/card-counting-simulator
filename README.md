# @blackjackmath/card-counting-simulator

[![npm version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/blackjackmath-research/card-counting-simulator)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Portal: blackjackmath.org](https://img.shields.io/badge/Portal-blackjackmath.org-00E5FF.svg)](https://blackjackmath.org)

High-throughput Hi-Lo card counting simulation engine, dynamic shoe depletion tracking, True Count conversion, proportional Kelly criterion bet sizing ramps, and Don Schlesinger SCORE efficiency benchmarking.

---

## 📦 Features

- **Hi-Lo Card Tagging**: Harvey Dubner / Julian Braun balanced system ($2\text{--}6: +1$, $7\text{--}9: 0$, $10\text{--}A: -1$).
- **True Count Conversion**: Precise calculation across fractional deck depletion regimes ($\text{TC} = \text{RC} / D$).
- **Linear Advantage Drift**: Thorp-Griffin formulation: $\Delta \mu \approx +0.50\% \cdot \text{TC}$ against standard shoe baselines.
- **Proportional Kelly Sizing**: Full-Kelly, Half-Kelly (optimal risk-adjusted growth), and Quarter-Kelly bet ramps.
- **Two-Hand Spread Sizing**: Covariance optimization ($r \approx 0.50$) allocating $75\%$ of target bet on 2 adjacent betting spots.
- **Schlesinger SCORE Index**: $\text{SCORE} = 1{,}000{,}000 \cdot \mu^2 / \sigma^2$, where $\mu$ is the edge per round as a fraction of the bet and $\sigma^2$ is the variance per round (zero when $\mu \le 0$). `calculateSchlesingerScore(tc)` rates one true count, as if every round were dealt at it, not the whole game: a six-deck shoe with a 1-to-12 spread and 75% dealt scores about 10 to 12 without index plays.

---

## 🚀 Installation & Usage

```bash
npm install github:blackjackmath-research/card-counting-simulator
```

```typescript
import {
  computeTrueCount,
  calculatePlayerAdvantage,
  calculateKellyBetSize,
  calculateSchlesingerScore
} from '@blackjackmath/card-counting-simulator';

// 1. Convert Running Count to True Count
const rc = 8;
const decksRemaining = 2.0;
const tc = computeTrueCount(rc, decksRemaining);
console.log(`True Count: +${tc}`);
// Output: True Count: +4

// 2. Compute Player Statistical Edge
const edge = calculatePlayerAdvantage(tc, -0.50);
console.log(`Player Edge: +${edge.toFixed(2)}%`);
// Output: Player Edge: +1.50%

// 3. Optimal Bet Allocation (Half-Kelly)
const bankroll = 10000;
const minBet = 15;
const sizing = calculateKellyBetSize(bankroll, edge, minBet);
console.log(`Recommended Half-Kelly Bet: $${sizing.halfKellyBet} (${sizing.unitsHalfKelly} units)`);
console.log(`Two-Hand Spread: 2 x $${sizing.twoHandsBet}`);

// 4. Schlesinger SCORE at this True Count
const score = calculateSchlesingerScore(tc);
console.log(`SCORE at TC +${tc}: ${score}`);
// Output: SCORE at TC +4: 170.5
```

---

## 📚 Mathematical Formulation

### True Count Normalization
$$\text{TC} = \frac{\text{Running Count}}{\text{Decks Remaining in Shoe}}$$

### Fractional Kelly Criterion
$$f^* = \frac{\mu}{\sigma^2}$$

$$\text{Bet}_{\text{Half-Kelly}} = \max\left(\text{MinBet}, \frac{1}{2} \cdot \frac{\text{Bankroll} \cdot \mu}{\sigma^2}\right)$$

Where $\sigma^2 \approx 1.32$ represents round variance including split covariance and doubling frequency.

---

## 🏛️ Affiliation & Interactive Tools

Developed by the **BlackjackMath Research Group** at the **Applied Probability Institute**.

- **Interactive True Count to EV & Kelly Bet Sizer**: [blackjackmath.org/en/tools/count-to-ev/](https://blackjackmath.org/en/tools/count-to-ev/)

---

## License

MIT © [BlackjackMath Research Group](https://blackjackmath.org)
