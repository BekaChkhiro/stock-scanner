import { NextResponse } from 'next/server'

// Mock analysis data for each ticker
const mockAnalysisData: Record<string, any> = {
  NVDA: {
    ticker: "NVDA",
    current_streak: 4,
    streak_direction: "green",
    continuous_chain: "GG-GR-GG-GG",
    prob_close_above_open: 0.72,
    prob_close_below_open: 0.28,
    avg_open_to_high: 8.45,
    avg_open_to_low: 4.12,
    expansion_1d: 8.45,
    expansion_2d: 12.34,
    expansion_3d: 15.67,
    last_close: 875.28,
    last_date: "2026-02-28"
  },
  TSLA: {
    ticker: "TSLA",
    current_streak: 3,
    streak_direction: "red",
    continuous_chain: "RG-RR-RR-RR",
    prob_close_above_open: 0.35,
    prob_close_below_open: 0.65,
    avg_open_to_high: 5.67,
    avg_open_to_low: 9.23,
    expansion_1d: 5.67,
    expansion_2d: 9.45,
    expansion_3d: 12.34,
    last_close: 245.67,
    last_date: "2026-02-28"
  },
  AMD: {
    ticker: "AMD",
    current_streak: 3,
    streak_direction: "green",
    continuous_chain: "GR-GG-GG-GG",
    prob_close_above_open: 0.68,
    prob_close_below_open: 0.32,
    avg_open_to_high: 3.89,
    avg_open_to_low: 2.45,
    expansion_1d: 3.89,
    expansion_2d: 6.12,
    expansion_3d: 8.45,
    last_close: 178.34,
    last_date: "2026-02-28"
  },
  SPY: {
    ticker: "SPY",
    current_streak: 2,
    streak_direction: "green",
    continuous_chain: "GR-RG-GG-GG",
    prob_close_above_open: 0.58,
    prob_close_below_open: 0.42,
    avg_open_to_high: 2.34,
    avg_open_to_low: 1.89,
    expansion_1d: 2.34,
    expansion_2d: 4.12,
    expansion_3d: 5.67,
    last_close: 512.45,
    last_date: "2026-02-28"
  },
  QQQ: {
    ticker: "QQQ",
    current_streak: 2,
    streak_direction: "green",
    continuous_chain: "GG-RG-GG-GG",
    prob_close_above_open: 0.55,
    prob_close_below_open: 0.45,
    avg_open_to_high: 3.12,
    avg_open_to_low: 2.56,
    expansion_1d: 3.12,
    expansion_2d: 5.23,
    expansion_3d: 7.34,
    last_close: 438.90,
    last_date: "2026-02-28"
  },
  AAPL: {
    ticker: "AAPL",
    current_streak: 1,
    streak_direction: "red",
    continuous_chain: "GG-GG-GR-RR",
    prob_close_above_open: 0.48,
    prob_close_below_open: 0.52,
    avg_open_to_high: 1.89,
    avg_open_to_low: 2.12,
    expansion_1d: 1.89,
    expansion_2d: 3.45,
    expansion_3d: 4.78,
    last_close: 178.56,
    last_date: "2026-02-28"
  },
  MSFT: {
    ticker: "MSFT",
    current_streak: 1,
    streak_direction: "green",
    continuous_chain: "RR-GR-RG-GG",
    prob_close_above_open: 0.52,
    prob_close_below_open: 0.48,
    avg_open_to_high: 2.45,
    avg_open_to_low: 1.98,
    expansion_1d: 2.45,
    expansion_2d: 4.12,
    expansion_3d: 5.89,
    last_close: 412.34,
    last_date: "2026-02-28"
  },
  META: {
    ticker: "META",
    current_streak: 2,
    streak_direction: "red",
    continuous_chain: "GG-GR-RR-RR",
    prob_close_above_open: 0.42,
    prob_close_below_open: 0.58,
    avg_open_to_high: 4.56,
    avg_open_to_low: 5.23,
    expansion_1d: 4.56,
    expansion_2d: 7.89,
    expansion_3d: 10.23,
    last_close: 523.45,
    last_date: "2026-02-28"
  },
  GOOGL: {
    ticker: "GOOGL",
    current_streak: 1,
    streak_direction: "green",
    continuous_chain: "RG-RR-RG-GG",
    prob_close_above_open: 0.51,
    prob_close_below_open: 0.49,
    avg_open_to_high: 2.34,
    avg_open_to_low: 2.12,
    expansion_1d: 2.34,
    expansion_2d: 4.23,
    expansion_3d: 5.67,
    last_close: 167.89,
    last_date: "2026-02-28"
  },
  AMZN: {
    ticker: "AMZN",
    current_streak: 1,
    streak_direction: "red",
    continuous_chain: "GG-GR-GR-RR",
    prob_close_above_open: 0.47,
    prob_close_below_open: 0.53,
    avg_open_to_high: 3.45,
    avg_open_to_low: 3.89,
    expansion_1d: 3.45,
    expansion_2d: 5.67,
    expansion_3d: 7.89,
    last_close: 198.45,
    last_date: "2026-02-28"
  }
}

export async function GET(
  request: Request,
  { params }: { params: { ticker: string } }
) {
  const ticker = params.ticker.toUpperCase()

  const analysis = mockAnalysisData[ticker]

  if (!analysis) {
    return NextResponse.json(
      { error: `Ticker ${ticker} not found` },
      { status: 404 }
    )
  }

  return NextResponse.json(analysis)
}
