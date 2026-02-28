import { NextResponse } from 'next/server'

// Mock data for demo - simulating real market analysis
const mockRankings = [
  {
    rank: 1,
    ticker: "NVDA",
    streak: 4,
    streak_direction: "green",
    prob_above: 0.72,
    prob_below: 0.28,
    est_high: 8.45,
    est_low: 4.12,
    five_day_range: 12.34,
    score: 78.5
  },
  {
    rank: 2,
    ticker: "TSLA",
    streak: 3,
    streak_direction: "red",
    prob_above: 0.35,
    prob_below: 0.65,
    est_high: 5.67,
    est_low: 9.23,
    five_day_range: 15.67,
    score: 72.3
  },
  {
    rank: 3,
    ticker: "AMD",
    streak: 3,
    streak_direction: "green",
    prob_above: 0.68,
    prob_below: 0.32,
    est_high: 3.89,
    est_low: 2.45,
    five_day_range: 6.78,
    score: 68.9
  },
  {
    rank: 4,
    ticker: "SPY",
    streak: 2,
    streak_direction: "green",
    prob_above: 0.58,
    prob_below: 0.42,
    est_high: 2.34,
    est_low: 1.89,
    five_day_range: 4.23,
    score: 55.4
  },
  {
    rank: 5,
    ticker: "QQQ",
    streak: 2,
    streak_direction: "green",
    prob_above: 0.55,
    prob_below: 0.45,
    est_high: 3.12,
    est_low: 2.56,
    five_day_range: 5.67,
    score: 52.1
  },
  {
    rank: 6,
    ticker: "AAPL",
    streak: 1,
    streak_direction: "red",
    prob_above: 0.48,
    prob_below: 0.52,
    est_high: 1.89,
    est_low: 2.12,
    five_day_range: 3.45,
    score: 45.6
  },
  {
    rank: 7,
    ticker: "MSFT",
    streak: 1,
    streak_direction: "green",
    prob_above: 0.52,
    prob_below: 0.48,
    est_high: 2.45,
    est_low: 1.98,
    five_day_range: 4.12,
    score: 44.2
  },
  {
    rank: 8,
    ticker: "META",
    streak: 2,
    streak_direction: "red",
    prob_above: 0.42,
    prob_below: 0.58,
    est_high: 4.56,
    est_low: 5.23,
    five_day_range: 8.90,
    score: 43.8
  },
  {
    rank: 9,
    ticker: "GOOGL",
    streak: 1,
    streak_direction: "green",
    prob_above: 0.51,
    prob_below: 0.49,
    est_high: 2.34,
    est_low: 2.12,
    five_day_range: 4.56,
    score: 41.2
  },
  {
    rank: 10,
    ticker: "AMZN",
    streak: 1,
    streak_direction: "red",
    prob_above: 0.47,
    prob_below: 0.53,
    est_high: 3.45,
    est_low: 3.89,
    five_day_range: 6.78,
    score: 38.9
  }
]

export async function GET() {
  return NextResponse.json({
    generated_at: new Date().toISOString(),
    total_analyzed: 10,
    top_n: 10,
    rankings: mockRankings
  })
}
