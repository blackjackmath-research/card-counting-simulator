/**
 * @blackjackmath/card-counting-simulator
 * Hi-Lo Card Counting, True Count Dynamics & Proportional Bet Sizing
 * Applied Probability Institute / BlackjackMath Research Group
 */

export type Rank = '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A';

export const HILO_TAGS: Record<Rank, number> = {
  '2': 1, '3': 1, '4': 1, '5': 1, '6': 1,
  '7': 0, '8': 0, '9': 0,
  '10': -1, 'J': -1, 'Q': -1, 'K': -1, 'A': -1
};

export const BASE_ROUND_VARIANCE = 1.32; // Standard per-hand variance with splits and doubles

export function getHiLoTag(rank: Rank): number {
  return HILO_TAGS[rank] ?? 0;
}

export function computeTrueCount(runningCount: number, decksRemaining: number): number {
  if (decksRemaining <= 0) return runningCount;
  return runningCount / decksRemaining;
}

export function calculatePlayerAdvantage(
  trueCount: number,
  baseHouseEdgePercent: number = -0.50,
  linearDriftPerTc: number = 0.50
): number {
  // Edge(TC) = Base + 0.50% * TC
  return baseHouseEdgePercent + (linearDriftPerTc * trueCount);
}

export interface KellyBetSizing {
  playerAdvantagePercent: number;
  fullKellyBet: number;
  halfKellyBet: number;
  quarterKellyBet: number;
  twoHandsBet: number;
  unitsHalfKelly: number;
}

export function calculateKellyBetSize(
  bankroll: number,
  playerAdvantagePercent: number,
  minBet: number = 15,
  handVariance: number = BASE_ROUND_VARIANCE
): KellyBetSizing {
  if (playerAdvantagePercent <= 0) {
    return {
      playerAdvantagePercent,
      fullKellyBet: minBet,
      halfKellyBet: minBet,
      quarterKellyBet: minBet,
      twoHandsBet: minBet,
      unitsHalfKelly: 1.0
    };
  }

  const edgeFraction = playerAdvantagePercent / 100;
  const fullKellyFraction = edgeFraction / handVariance;

  const fullKellyBet = Math.max(minBet, Math.round(bankroll * fullKellyFraction));
  const halfKellyBet = Math.max(minBet, Math.round(bankroll * (fullKellyFraction / 2)));
  const quarterKellyBet = Math.max(minBet, Math.round(bankroll * (fullKellyFraction / 4)));

  // Two-hand covariance optimization (r ~ 0.50): 75% on 2 separate spots
  const twoHandsBet = Math.max(minBet, Math.round(halfKellyBet * 0.75));

  return {
    playerAdvantagePercent,
    fullKellyBet,
    halfKellyBet,
    quarterKellyBet,
    twoHandsBet,
    unitsHalfKelly: parseFloat((halfKellyBet / minBet).toFixed(2))
  };
}

export function calculateSchlesingerScore(
  trueCount: number,
  hourlyEarningsDollars: number = 0,
  hourlyStdDevDollars: number = 0
): number {
  // SCORE = 1,000,000 * edge^2 / variance, per round; zero without a positive edge
  if (hourlyStdDevDollars > 0) {
    // Whole game at 100 rounds per hour: 1,000,000 * (W / 100)^2 / (SD^2 / 100)
    const ratio = Math.max(0, hourlyEarningsDollars) / hourlyStdDevDollars;
    return parseFloat((ratio * ratio * 10000).toFixed(2));
  }

  // Single count: as if every round were dealt at this True Count
  const edgeFraction = Math.max(0, calculatePlayerAdvantage(trueCount)) / 100;
  return parseFloat(((1000000 * edgeFraction ** 2) / BASE_ROUND_VARIANCE).toFixed(1));
}

export function createDeck(): Rank[] {
  const ranks: Rank[] = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  const deck: Rank[] = [];
  for (let s = 0; s < 4; s++) {
    for (const r of ranks) {
      deck.push(r);
    }
  }
  return deck;
}

export function createShoe(numDecks: number = 6): Rank[] {
  let shoe: Rank[] = [];
  for (let d = 0; d < numDecks; d++) {
    shoe = shoe.concat(createDeck());
  }
  // Fisher-Yates shuffle
  for (let i = shoe.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shoe[i], shoe[j]] = [shoe[j], shoe[i]];
  }
  return shoe;
}
