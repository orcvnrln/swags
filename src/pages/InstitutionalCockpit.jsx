import React, { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Clock,
  Target,
  Zap,
  Activity,
  TrendingUp,
  TrendingDown,
  ArrowUpCircle,
  ArrowDownCircle,
  Shield,
  BookOpen,
  Gauge,
  Layers,
  Brain,
  Maximize2,
  Settings,
  Download,
  Bell,
  DollarSign,
  Percent,
  TrendingUp as ChartUp
} from 'lucide-react';
import TradingViewWidget from '@/components/workspace/TradingViewWidget';

const TIMEFRAMES = ['1H', '4H', '1D', '1W'];
const OVERLAYS = ['EMA 50', 'EMA 200', 'VWAP', 'Session Box'];

const tradingSetup = {
  entry: 1.0875,
  stopLoss: 1.082,
  takeProfit: 1.0985,
  size: 2,
  narrative:
    'Accumulation formed during London session after liquidity sweep. Watching for continuation into NY open.'
};

const headerStats = [
  { label: 'Spot', value: '1.0892', change: '+0.41%', positive: true },
  { label: '24h Range', value: '1.0812 – 1.0944' },
  { label: 'Session Bias', value: 'Bullish', positive: true },
  { label: 'Liquidity Map', value: 'Buy-side resting @ 1.1000' }
];

const strategyChecklist = [
  { label: 'Higher timeframe bias aligned', status: 'pass' },
  { label: 'Liquidity grab complete', status: 'pass' },
  { label: 'Session statistics favorable', status: 'warn' },
  { label: 'Macro calendar clear', status: 'pass' },
  { label: 'Order book support detected', status: 'warn' }
];

const aiHighlights = [
  {
    title: 'AI Confidence',
    value: '87%',
    detail: 'Momentum and liquidity metrics support continuation inside 1.0860 – 1.0990 box.'
  },
  {
    title: 'Risk Alert',
    value: 'Volatility mild',
    detail: 'No high impact news upcoming within next 3 hours.'
  }
];

const formatPips = (value) => {
  if (!Number.isFinite(value)) return '—';
  return `${value > 0 ? '+' : ''}${value.toFixed(1)} pips`;
};

const derivePipFactor = (symbol) => (symbol?.includes('JPY') ? 100 : 10000);

const InstitutionalCockpit = () => {
  const location = useLocation();
  const symbol = useMemo(() => location.state?.symbol || 'EUR/USD', [location.state]);

  const [timeframe, setTimeframe] = useState('1H');
  const [selectedOverlays, setSelectedOverlays] = useState(['EMA 50', 'VWAP']);
  const [leverage, setLeverage] = useState(5);
  const [useTradingView, setUseTradingView] = useState(true);

  const pipFactor = useMemo(() => derivePipFactor(symbol), [symbol]);
  const riskReward = useMemo(
    () => (tradingSetup.takeProfit - tradingSetup.entry) / (tradingSetup.entry - tradingSetup.stopLoss),
    []
  );
  const pipsToTP = useMemo(
    () => (tradingSetup.takeProfit - tradingSetup.entry) * pipFactor,
    [pipFactor]
  );
  const pipsToSL = useMemo(
    () => (tradingSetup.entry - tradingSetup.stopLoss) * pipFactor,
    [pipFactor]
  );

  const chartData = useMemo(() => {
    const seed = timeframe.length + symbol.length;
    const base = tradingSetup.entry;
    const rows = 120;
    const data = [];
    let price = base - 0.006;

    for (let i = 0; i < rows; i += 1) {
      const noise = ((Math.sin((i + seed) / 8) + Math.random() * 0.6) - 0.3) * 0.0025;
      price = Number((price + noise).toFixed(4));
      data.push({
        index: i,
        price
      });
    }
    return data;
  }, [symbol, timeframe]);

  const toggleOverlay = (label) => {
    setSelectedOverlays((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const overlayActive = (label) => selectedOverlays.includes(label);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-6 space-y-6 text-slate-100">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 border-b border-slate-800/60 pb-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Institutional Trading Cockpit</h1>
            <p className="text-sm text-slate-400">{symbol} • Liquidity profiling, AI context & execution panel</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-emerald-400 text-sm">
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="w-2 h-2 rounded-full bg-emerald-400"
              />
              Market feed stable
            </div>
            <button className="px-4 py-2 rounded-lg border border-slate-700/60 bg-slate-900/70 hover:bg-slate-800/70 transition text-sm font-semibold">
              Save workspace
            </button>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {headerStats.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-800/40 bg-slate-900/40 px-4 py-3 flex items-center justify-between"
            >
              <span className="text-xs uppercase tracking-wide text-slate-500">{item.label}</span>
              <span className={`text-sm font-semibold ${item.positive ? 'text-emerald-400' : ''}`}>
                {item.value}
                {item.change && (
                  <span className={`ml-2 text-xs ${item.positive ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {item.change}
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </motion.header>

      <div className="grid lg:grid-cols-[2fr_1fr] gap-6 items-start">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Chart block */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-800/60 bg-slate-950/70 shadow-xl shadow-black/30"
          >
            <div className="flex flex-col gap-4 p-6 pb-4 border-b border-slate-800/50">
              <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/15">
                    <BarChart3 className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Live price engine</p>
                    <h2 className="text-lg font-semibold tracking-tight">{symbol} price action</h2>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TIMEFRAMES.map((tf) => (
                    <button
                      key={tf}
                      onClick={() => setTimeframe(tf)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all border ${
                        timeframe === tf
                          ? 'bg-blue-500 text-white border-blue-500 shadow-blue-500/30 shadow'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {tf}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                  {OVERLAYS.map((overlay) => (
                    <button
                      key={overlay}
                      onClick={() => toggleOverlay(overlay)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs border transition ${
                        overlayActive(overlay)
                          ? 'border-emerald-500/60 text-emerald-300 bg-emerald-500/10'
                          : 'border-slate-800 text-slate-500 hover:text-slate-200'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${overlayActive(overlay) ? 'bg-emerald-400' : 'bg-slate-700'}`} />
                      {overlay}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setUseTradingView(!useTradingView)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      useTradingView
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                    title="Toggle TradingView"
                  >
                    {useTradingView ? '📊 TradingView' : '📈 Simple'}
                  </button>
                  <button className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition">
                    <Maximize2 className="w-4 h-4" />
                  </button>
                  <button className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition">
                    <Settings className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="h-[600px] px-4 pb-4">{useTradingView ? (
                <TradingViewWidget 
                  symbol={symbol.replace('/', '')} 
                  interval={timeframe === '1H' ? '60' : timeframe === '4H' ? '240' : timeframe === '1D' ? 'D' : 'W'}
                />
              ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <defs>
                    <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" vertical={false} />
                  <XAxis
                    dataKey="index"
                    stroke="#64748b"
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="#64748b"
                    domain={['dataMin - 0.010', 'dataMax + 0.01']}
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                    tickFormatter={(val) => val.toFixed(4)}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#05070b',
                      border: '1px solid #1e293b',
                      borderRadius: 12,
                      color: '#f8fafc'
                    }}
                    labelFormatter={(idx) => `Candle ${idx}`}
                    formatter={(val) => [val.toFixed(4), 'Price']}
                  />

                  <ReferenceLine
                    y={tradingSetup.takeProfit}
                    stroke="#22c55e"
                    strokeWidth={1.5}
                    strokeDasharray="6 6"
                    label={{ value: `TP ${tradingSetup.takeProfit}`, position: 'right', fill: '#22c55e', fontSize: 11 }}
                  />
                  <ReferenceLine
                    y={tradingSetup.entry}
                    stroke="#38bdf8"
                    strokeWidth={1.5}
                    label={{ value: `Entry ${tradingSetup.entry}`, position: 'right', fill: '#38bdf8', fontSize: 11 }}
                  />
                  <ReferenceLine
                    y={tradingSetup.stopLoss}
                    stroke="#f97316"
                    strokeWidth={1.5}
                    strokeDasharray="6 6"
                    label={{ value: `SL ${tradingSetup.stopLoss}`, position: 'right', fill: '#f97316', fontSize: 11 }}
                  />

                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke="#38bdf8"
                    strokeWidth={2}
                    dot={false}
                    fill="url(#priceGradient)"
                    isAnimationActive
                  />
                </LineChart>
              </ResponsiveContainer>
              )}
            </div>

            <div className="grid sm:grid-cols-3 gap-4 border-t border-slate-800/50 px-6 py-4">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Risk / Reward</p>
                <p className="text-lg font-semibold text-emerald-400">1:{riskReward.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">To Take Profit</p>
                <p className="text-lg font-semibold text-blue-400">{formatPips(pipsToTP)}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">To Stop Loss</p>
                <p className="text-lg font-semibold text-orange-400">{formatPips(pipsToSL)}</p>
              </div>
            </div>
          </motion.section>

          {/* Execution & liquidity row */}
          <div className="grid md:grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-slate-800/60 bg-slate-950/70 p-5 space-y-4"
            >
              <div className="flex items-center gap-3">
                <ArrowUpCircle className="w-5 h-5 text-emerald-400" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Execution panel</p>
                  <h3 className="text-sm font-semibold text-slate-100">Smart routing</h3>
                </div>
              </div>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <label className="text-xs text-slate-500">Order type</label>
                  <select className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs">
                    <option>Market</option>
                    <option>Limit</option>
                    <option>Stop</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="text-xs text-slate-500">Order size (lots)</label>
                  <input
                    type="number"
                    defaultValue={tradingSetup.size}
                    className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="text-xs text-slate-500">Leverage</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="1"
                      max="50"
                      value={leverage}
                      onChange={(event) => setLeverage(Number(event.target.value))}
                      className="flex-1"
                    />
                    <span className="text-xs font-semibold text-slate-200">{leverage}x</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 py-3 rounded-xl bg-emerald-500/90 hover:bg-emerald-500 text-slate-950 font-semibold text-sm transition">
                  Execute buy
                </button>
                <button className="flex-1 py-3 rounded-xl bg-rose-500/90 hover:bg-rose-500 text-white font-semibold text-sm transition">
                  Execute sell
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-slate-800/60 bg-slate-950/70 p-5 space-y-4"
            >
              <div className="flex items-center gap-3">
                <Gauge className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Liquidity snapshot</p>
                  <h3 className="text-sm font-semibold text-slate-100">Depth & spread</h3>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                  <p className="text-slate-500 mb-1">Best Bid</p>
                  <p className="text-lg font-semibold text-emerald-400">1.08905</p>
                </div>
                <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                  <p className="text-slate-500 mb-1">Best Ask</p>
                  <p className="text-lg font-semibold text-rose-400">1.08935</p>
                </div>
                <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                  <p className="text-slate-500 mb-1">Spread</p>
                  <p className="font-semibold text-slate-200">3.0 pips</p>
                </div>
                <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                  <p className="text-slate-500 mb-1">Session</p>
                  <p className="font-semibold text-slate-200 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> NY open in 01:12
                  </p>
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60 text-xs">
                <p className="text-slate-500 mb-1">Liquidity comment</p>
                <p className="text-slate-300">
                  Resting buy orders stacked between 1.0850 – 1.0860. Watch for reclaim above 1.0900 for aggressive
                  continuation.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Order Book & Market Depth */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-slate-800/60 bg-slate-950/70 p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Layers className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Order Book</p>
                  <h3 className="text-sm font-semibold text-slate-100">Market depth snapshot</h3>
                </div>
              </div>
              <button className="text-xs text-slate-400 hover:text-white">Refresh</button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Bids */}
              <div className="space-y-1">
                <p className="text-xs text-emerald-400 font-semibold mb-2">BIDS</p>
                {[
                  { price: '1.08905', size: '2.5M', percent: 85 },
                  { price: '1.08900', size: '4.2M', percent: 100 },
                  { price: '1.08895', size: '1.8M', percent: 60 },
                  { price: '1.08890', size: '3.1M', percent: 75 },
                  { price: '1.08885', size: '0.9M', percent: 35 }
                ].map((bid, i) => (
                  <div key={i} className="relative flex justify-between text-xs p-2 rounded">
                    <div 
                      className="absolute inset-0 bg-emerald-500/10 rounded" 
                      style={{ width: `${bid.percent}%` }}
                    />
                    <span className="relative z-10 text-emerald-300 font-mono">{bid.price}</span>
                    <span className="relative z-10 text-slate-400">{bid.size}</span>
                  </div>
                ))}
              </div>

              {/* Asks */}
              <div className="space-y-1">
                <p className="text-xs text-rose-400 font-semibold mb-2">ASKS</p>
                {[
                  { price: '1.08910', size: '1.2M', percent: 45 },
                  { price: '1.08915', size: '2.8M', percent: 80 },
                  { price: '1.08920', size: '3.5M', percent: 95 },
                  { price: '1.08925', size: '1.5M', percent: 50 },
                  { price: '1.08930', size: '2.1M', percent: 70 }
                ].map((ask, i) => (
                  <div key={i} className="relative flex justify-between text-xs p-2 rounded">
                    <div 
                      className="absolute inset-0 bg-rose-500/10 rounded" 
                      style={{ width: `${ask.percent}%` }}
                    />
                    <span className="relative z-10 text-rose-300 font-mono">{ask.price}</span>
                    <span className="relative z-10 text-slate-400">{ask.size}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Market Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border border-slate-800/60 bg-slate-950/70 p-5"
          >
            <div className="flex items-center gap-3 mb-4">
              <Activity className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Market Statistics</p>
                <h3 className="text-sm font-semibold text-slate-100">24h overview</h3>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                <p className="text-slate-500 mb-1">24h Volume</p>
                <p className="text-base font-semibold text-white">$2.8B</p>
              </div>
              <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                <p className="text-slate-500 mb-1">24h High</p>
                <p className="text-base font-semibold text-emerald-400">1.0944</p>
              </div>
              <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                <p className="text-slate-500 mb-1">24h Low</p>
                <p className="text-base font-semibold text-rose-400">1.0812</p>
              </div>
              <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                <p className="text-slate-500 mb-1">Volatility</p>
                <p className="text-base font-semibold text-amber-400">18.2%</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column */}
        <aside className="space-y-6">
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-6 space-y-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-wide text-emerald-200">Trade setup</p>
                <h3 className="text-lg font-semibold text-emerald-100">Long continuation play</h3>
              </div>
              <Target className="w-5 h-5 text-emerald-300" />
            </div>
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-black/40 border border-emerald-500/30 px-3 py-2">
                <p className="text-emerald-200 mb-1">Entry</p>
                <p className="text-lg font-semibold text-white">{tradingSetup.entry}</p>
              </div>
              <div className="rounded-xl bg-black/40 border border-emerald-500/30 px-3 py-2">
                <p className="text-emerald-200 mb-1">Stop</p>
                <p className="text-lg font-semibold text-rose-300">{tradingSetup.stopLoss}</p>
              </div>
              <div className="rounded-xl bg-black/40 border border-emerald-500/30 px-3 py-2">
                <p className="text-emerald-200 mb-1">Target</p>
                <p className="text-lg font-semibold text-emerald-100">{tradingSetup.takeProfit}</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-emerald-100/80 border-t border-emerald-500/20 pt-3">
              {tradingSetup.narrative}
            </p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-800/60 bg-slate-950/70 px-5 py-6 space-y-4"
          >
            <div className="flex items-start gap-3">
              <Layers className="w-5 h-5 text-sky-400" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Strategy checklist</p>
                <h3 className="text-sm font-semibold text-slate-100">Session validation</h3>
              </div>
            </div>
            <div className="space-y-3 text-xs">
              {strategyChecklist.map(({ label, status }) => (
                <div
                  key={label}
                  className={`flex items-start gap-2 rounded-lg border px-3 py-2 ${
                    status === 'pass'
                      ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-200'
                      : status === 'warn'
                      ? 'border-amber-400/40 bg-amber-500/5 text-amber-200'
                      : 'border-rose-500/40 bg-rose-500/5 text-rose-200'
                  }`}
                >
                  <span>•</span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-800/60 bg-slate-950/70 px-5 py-6 space-y-5"
          >
            <div className="flex items-start gap-3">
              <Brain className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">AI Highlights</p>
                <h3 className="text-sm font-semibold text-slate-100">Context & risk</h3>
              </div>
            </div>
            <div className="space-y-4 text-xs">
              {aiHighlights.map((highlight) => (
                <div key={highlight.title} className="rounded-xl border border-slate-800 px-4 py-3 bg-slate-900/60">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-slate-400">{highlight.title}</span>
                    <span className="font-semibold text-slate-100">{highlight.value}</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{highlight.detail}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-800/60 bg-slate-950/70 px-5 py-6 space-y-4"
          >
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-amber-400" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Risk guard</p>
                <h3 className="text-sm font-semibold text-slate-100">Exposure limits</h3>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                <p className="text-slate-500 mb-1">Open risk</p>
                <p className="text-lg font-semibold text-amber-300">2.3%</p>
              </div>
              <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                <p className="text-slate-500 mb-1">Daily limit</p>
                <p className="text-lg font-semibold text-slate-100">4.0%</p>
              </div>
              <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                <p className="text-slate-500 mb-1">VAR 99%</p>
                <p className="text-lg font-semibold text-slate-100">$45K</p>
              </div>
              <div className="rounded-xl border border-slate-800 px-3 py-2 bg-slate-900/60">
                <p className="text-slate-500 mb-1">Exposure</p>
                <p className="text-lg font-semibold text-slate-100">$2.1M</p>
              </div>
            </div>
          </motion.section>

          {/* News & Economic Calendar */}
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-slate-800/60 bg-slate-950/70 px-5 py-6 space-y-4"
          >
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Market alerts</p>
                <h3 className="text-sm font-semibold text-slate-100">News & events</h3>
              </div>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {[
                { time: '13:30 UTC', event: 'US Core CPI m/m', impact: 'high', expected: '0.3%' },
                { time: '15:00 UTC', event: 'ECB President Speech', impact: 'medium', expected: '—' },
                { time: '2h ago', event: 'Fed signals rate pause', impact: 'high', source: 'Reuters' }
              ].map((item, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg border-l-2 ${
                    item.impact === 'high'
                      ? 'border-l-rose-500 bg-rose-500/5'
                      : item.impact === 'medium'
                      ? 'border-l-amber-500 bg-amber-500/5'
                      : 'border-l-blue-500 bg-blue-500/5'
                  } cursor-pointer hover:bg-slate-900/60 transition`}
                >
                  <p className="text-xs font-semibold text-white mb-1">{item.event}</p>
                  <p className="text-xs text-slate-400">
                    {item.time} {item.expected && `• Expected: ${item.expected}`}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>
        </aside>
      </div>

      {/* Trade journal */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-slate-800/60 bg-slate-950/70 px-6 py-6"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-blue-400" />
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Recent executions</p>
              <h3 className="text-lg font-semibold text-slate-100">Trade ledger</h3>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-2 text-xs rounded-lg border border-slate-800 bg-slate-900/60">Export CSV</button>
            <button className="px-3 py-2 text-xs rounded-lg border border-blue-500/60 bg-blue-500/10 text-blue-200">
              Add note
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-xs text-left">
            <thead>
              <tr className="text-slate-500">
                <th className="py-2">Timestamp</th>
                <th className="py-2">Symbol</th>
                <th className="py-2">Direction</th>
                <th className="py-2">Size</th>
                <th className="py-2">Entry</th>
                <th className="py-2">Exit</th>
                <th className="py-2">Result</th>
              </tr>
            </thead>
            <tbody>
              {[
                { time: 'Today • 08:45', direction: 'Long', size: '1.5', entry: '1.0844', exit: '1.0887', pnl: '+43.0 pips' },
                { time: 'Yesterday • 15:10', direction: 'Short', size: '1.0', entry: '1.0910', exit: '1.0878', pnl: '+32.0 pips' },
                { time: 'Oct 31 • 11:25', direction: 'Long', size: '2.0', entry: '1.0798', exit: '1.0830', pnl: '+32.0 pips' }
              ].map((row) => (
                <tr key={row.time} className="border-t border-slate-800/70 text-slate-200">
                  <td className="py-3">{row.time}</td>
                  <td className="py-3">{symbol}</td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-semibold ${
                        row.direction === 'Long' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-rose-500/10 text-rose-300'
                      }`}
                    >
                      {row.direction}
                    </span>
                  </td>
                  <td className="py-3">{row.size} lots</td>
                  <td className="py-3">{row.entry}</td>
                  <td className="py-3">{row.exit}</td>
                  <td className={`py-3 font-semibold ${row.pnl.startsWith('+') ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {row.pnl}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>
    </div>
  );
};

export default InstitutionalCockpit;
