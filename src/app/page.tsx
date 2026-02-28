'use client'

import { useEffect, useState } from 'react'
import { TrendingUp, TrendingDown, Activity, RefreshCw, BarChart3, Target, Zap } from 'lucide-react'
import axios from 'axios'

// Use local Next.js API routes for demo (mock data)
// Switch to 'http://localhost:8000/api' when Python backend is running
const API_BASE = '/api'

interface Ranking {
  rank: number
  ticker: string
  streak: number
  streak_direction: string
  prob_above: number
  prob_below: number
  est_high: number
  est_low: number
  five_day_range: number
  score: number
}

interface Analysis {
  ticker: string
  current_streak: number
  streak_direction: string
  continuous_chain: string
  prob_close_above_open: number
  prob_close_below_open: number
  avg_open_to_high: number
  avg_open_to_low: number
  expansion_1d: number
  expansion_2d: number
  expansion_3d: number
  last_close: number
  last_date: string
}

export default function Dashboard() {
  const [rankings, setRankings] = useState<Ranking[]>([])
  const [selectedTicker, setSelectedTicker] = useState<string | null>(null)
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchRankings = async () => {
    try {
      setRefreshing(true)
      const res = await axios.get(`${API_BASE}/rankings?top=10`)
      setRankings(res.data.rankings)
      setError(null)
    } catch (err) {
      setError('Failed to fetch rankings. Make sure the API is running.')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  const fetchAnalysis = async (ticker: string) => {
    try {
      const res = await axios.get(`${API_BASE}/analysis/${ticker}`)
      setAnalysis(res.data)
      setSelectedTicker(ticker)
    } catch (err) {
      console.error('Failed to fetch analysis:', err)
    }
  }

  useEffect(() => {
    fetchRankings()
  }, [])

  const getDirectionColor = (direction: string) => {
    return direction === 'green' ? 'text-bull' : 'text-bear'
  }

  const getDirectionIcon = (direction: string) => {
    return direction === 'green' ? (
      <TrendingUp className="w-4 h-4 text-bull" />
    ) : (
      <TrendingDown className="w-4 h-4 text-bear" />
    )
  }

  const getProbabilityBar = (prob: number, isAbove: boolean) => {
    const width = `${prob * 100}%`
    const color = isAbove ? 'bg-bull' : 'bg-bear'
    return (
      <div className="w-full bg-slate-700 rounded-full h-2">
        <div className={`${color} h-2 rounded-full transition-all`} style={{ width }} />
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 animate-spin mx-auto text-blue-500" />
          <p className="mt-4 text-slate-400">Loading market data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Activity className="w-8 h-8 text-blue-500" />
              Stock Scanner
            </h1>
            <p className="text-slate-400 mt-1">Session Imbalance Engine | Expansion Probability</p>
          </div>
          <button
            onClick={fetchRankings}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </header>

      {error && (
        <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rankings Table */}
        <div className="lg:col-span-2">
          <div className="card overflow-hidden">
            <div className="p-4 border-b border-slate-700/50">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-amber-500" />
                Top Expansion Probability Setups
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-800/80">
                  <tr className="text-left text-slate-400 text-sm">
                    <th className="px-4 py-3">Rank</th>
                    <th className="px-4 py-3">Ticker</th>
                    <th className="px-4 py-3">Streak</th>
                    <th className="px-4 py-3">P(Above)</th>
                    <th className="px-4 py-3">P(Below)</th>
                    <th className="px-4 py-3">Est. High</th>
                    <th className="px-4 py-3">Est. Low</th>
                    <th className="px-4 py-3">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {rankings.map((r) => (
                    <tr
                      key={r.ticker}
                      onClick={() => fetchAnalysis(r.ticker)}
                      className={`table-row-hover cursor-pointer ${
                        selectedTicker === r.ticker ? 'bg-blue-500/20' : ''
                      } ${r.streak >= 3 ? 'streak-highlight' : ''}`}
                    >
                      <td className="px-4 py-3 font-bold text-amber-500">#{r.rank}</td>
                      <td className="px-4 py-3 font-semibold">{r.ticker}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {getDirectionIcon(r.streak_direction)}
                          <span className={`font-mono ${getDirectionColor(r.streak_direction)}`}>
                            {r.streak}
                          </span>
                          {r.streak >= 3 && (
                            <Zap className="w-4 h-4 text-amber-500" />
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-bull font-mono">{(r.prob_above * 100).toFixed(0)}%</span>
                          {getProbabilityBar(r.prob_above, true)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-bear font-mono">{(r.prob_below * 100).toFixed(0)}%</span>
                          {getProbabilityBar(r.prob_below, false)}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-bull">+${r.est_high.toFixed(2)}</td>
                      <td className="px-4 py-3 font-mono text-bear">-${r.est_low.toFixed(2)}</td>
                      <td className="px-4 py-3">
                        <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-md font-mono">
                          {r.score}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-1">
          {analysis ? (
            <div className="card p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">{analysis.ticker}</h2>
                <a
                  href={`https://www.tradingview.com/chart/?symbol=${analysis.ticker}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  TradingView
                </a>
              </div>

              <div className="space-y-4">
                {/* Streak */}
                <div className="stat-card">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400">NY Streak</span>
                    <div className="flex items-center gap-2">
                      {getDirectionIcon(analysis.streak_direction)}
                      <span className={`text-xl font-bold ${getDirectionColor(analysis.streak_direction)}`}>
                        {analysis.current_streak} days
                      </span>
                    </div>
                  </div>
                  {analysis.current_streak >= 3 && (
                    <div className="flex items-center gap-2 text-amber-500 text-sm">
                      <Zap className="w-4 h-4" />
                      Extended streak detected
                    </div>
                  )}
                </div>

                {/* Chain */}
                <div className="stat-card">
                  <span className="text-slate-400 text-sm">Continuous Chain (J→K)</span>
                  <div className="mt-2 font-mono text-lg tracking-wider">
                    {analysis.continuous_chain.split('-').map((pair, i) => (
                      <span key={i} className="inline-flex mr-2">
                        <span className={pair[0] === 'G' ? 'text-bull' : 'text-bear'}>{pair[0]}</span>
                        <span className={pair[1] === 'G' ? 'text-bull' : 'text-bear'}>{pair[1]}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Probabilities */}
                <div className="stat-card">
                  <span className="text-slate-400 text-sm">Next Day Probability</span>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-bull">Close Above Open</span>
                      <span className="font-mono text-bull">
                        {(analysis.prob_close_above_open * 100).toFixed(0)}%
                      </span>
                    </div>
                    {getProbabilityBar(analysis.prob_close_above_open, true)}

                    <div className="flex items-center justify-between mt-3">
                      <span className="text-bear">Close Below Open</span>
                      <span className="font-mono text-bear">
                        {(analysis.prob_close_below_open * 100).toFixed(0)}%
                      </span>
                    </div>
                    {getProbabilityBar(analysis.prob_close_below_open, false)}
                  </div>
                </div>

                {/* Expansion */}
                <div className="stat-card">
                  <span className="text-slate-400 text-sm">Expected Expansion</span>
                  <div className="mt-3 grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center gap-1 text-bull">
                        <Target className="w-4 h-4" />
                        <span className="text-sm">Open→High</span>
                      </div>
                      <span className="text-xl font-mono text-bull">
                        +${analysis.avg_open_to_high.toFixed(2)}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-bear">
                        <Target className="w-4 h-4" />
                        <span className="text-sm">Open→Low</span>
                      </div>
                      <span className="text-xl font-mono text-bear">
                        -${analysis.avg_open_to_low.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Multi-day Expansion */}
                <div className="stat-card">
                  <span className="text-slate-400 text-sm">Multi-Day Expansion</span>
                  <div className="mt-3 flex justify-between">
                    <div className="text-center">
                      <div className="text-2xl font-mono text-blue-400">${analysis.expansion_1d.toFixed(2)}</div>
                      <div className="text-xs text-slate-500">1-Day</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-mono text-blue-400">${analysis.expansion_2d.toFixed(2)}</div>
                      <div className="text-xs text-slate-500">2-Day</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-mono text-blue-400">${analysis.expansion_3d.toFixed(2)}</div>
                      <div className="text-xs text-slate-500">3-Day</div>
                    </div>
                  </div>
                </div>

                {/* Last Price */}
                <div className="text-center pt-4 border-t border-slate-700/50">
                  <span className="text-slate-400 text-sm">Last Close</span>
                  <div className="text-2xl font-bold">${analysis.last_close}</div>
                  <div className="text-xs text-slate-500">{analysis.last_date}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="card p-6 text-center text-slate-400">
              <Target className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Select a ticker to view detailed analysis</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 text-center text-slate-500 text-sm">
        <p>Stock Scanner v1.0 | Session Imbalance Engine</p>
        <p className="mt-1">Built with structured probability logic, not hype prediction</p>
      </footer>
    </div>
  )
}
