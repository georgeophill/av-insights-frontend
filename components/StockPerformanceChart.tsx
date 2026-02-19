'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Calendar } from 'lucide-react';
import type { StockPrice } from '@/lib/types';

interface StockPerformanceChartProps {
  initialCompanies: Array<{ ticker: string; name: string; color: string }>;
}

const TIME_PERIODS = [
  { label: '7D', days: 7 },
  { label: '1M', days: 30 },
  { label: '3M', days: 90 },
  { label: '6M', days: 180 },
  { label: '1Y', days: 365 },
];

const CHART_COLORS = [
  '#3B82F6', // blue
  '#10B981', // green
  '#F59E0B', // amber
  '#EF4444', // red
  '#8B5CF6', // purple
  '#EC4899', // pink
  '#06B6D4', // cyan
  '#F97316', // orange
  '#14B8A6', // teal
  '#A855F7', // violet
];

export default function StockPerformanceChart({ initialCompanies }: StockPerformanceChartProps) {
  const [selectedPeriod, setSelectedPeriod] = useState(30);
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Track which companies are enabled
  const [enabledTickers, setEnabledTickers] = useState<Set<string>>(
    new Set(initialCompanies.slice(0, 5).map(c => c.ticker))
  );

  // Company list with colors
  const [companies] = useState(
    initialCompanies.map((company, index) => ({
      ...company,
      color: CHART_COLORS[index % CHART_COLORS.length],
    }))
  );

  useEffect(() => {
    fetchChartData();
  }, [selectedPeriod, enabledTickers]);

  const fetchChartData = async () => {
    if (enabledTickers.size === 0) {
      setChartData([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Fetch stock history for all enabled companies
      const promises = Array.from(enabledTickers).map(ticker =>
        fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/investment/stocks/${ticker}/history?days=${selectedPeriod}`)
          .then(res => res.json())
          .then(data => ({ ticker, data }))
      );

      const results = await Promise.all(promises);

      // Normalize to percentage returns (starting at 0%)
      const normalizedData = results.map(({ ticker, data }) => {
        if (!data || data.length === 0) return { ticker, data: [] };
        
        const basePrice = parseFloat(String(data[0].close));
        return {
          ticker,
          data: data.map((price: StockPrice) => ({
            date: price.date,
            return: ((parseFloat(String(price.close)) - basePrice) / basePrice) * 100,
          })),
        };
      });

      // Merge all data by date
      const dateMap = new Map<string, any>();
      
      normalizedData.forEach(({ ticker, data }) => {
        data.forEach((point: any) => {
          if (!dateMap.has(point.date)) {
            dateMap.set(point.date, { date: point.date });
          }
          dateMap.get(point.date)![ticker] = point.return;
        });
      });

      const merged = Array.from(dateMap.values()).sort((a, b) => 
        new Date(a.date).getTime() - new Date(b.date).getTime()
      );

      setChartData(merged);
    } catch (err) {
      setError('Failed to load chart data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleCompany = (ticker: string) => {
    const newEnabled = new Set(enabledTickers);
    if (newEnabled.has(ticker)) {
      newEnabled.delete(ticker);
    } else {
      newEnabled.add(ticker);
    }
    setEnabledTickers(newEnabled);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-blue-400" />
          <h3 className="text-xl font-bold text-white">Stock Performance Comparison</h3>
        </div>
        
        {/* Time Period Selector */}
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <div className="flex gap-1">
            {TIME_PERIODS.map(({ label, days }) => (
              <button
                key={days}
                onClick={() => setSelectedPeriod(days)}
                className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
                  selectedPeriod === days
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Company Selector */}
        <div className="lg:col-span-1">
          <h4 className="text-sm font-semibold text-gray-400 mb-3">Companies ({enabledTickers.size} selected)</h4>
          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {companies.map((company) => (
              <label
                key={company.ticker}
                className="flex items-center gap-3 p-2 rounded hover:bg-gray-700/50 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={enabledTickers.has(company.ticker)}
                  onChange={() => toggleCompany(company.ticker)}
                  className="w-4 h-4 rounded border-gray-600 text-blue-600 focus:ring-blue-500 focus:ring-offset-gray-800"
                />
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: company.color }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-white truncate">{company.ticker}</div>
                    <div className="text-xs text-gray-400 truncate">{company.name}</div>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="h-[400px] flex items-center justify-center">
              <div className="text-gray-400">Loading chart data...</div>
            </div>
          ) : error ? (
            <div className="h-[400px] flex items-center justify-center">
              <div className="text-red-400">{error}</div>
            </div>
          ) : chartData.length === 0 ? (
            <div className="h-[400px] flex items-center justify-center">
              <div className="text-gray-400">Select companies to view performance</div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis
                  dataKey="date"
                  tickFormatter={formatDate}
                  stroke="#9CA3AF"
                  style={{ fontSize: '12px' }}
                />
                <YAxis
                  stroke="#9CA3AF"
                  style={{ fontSize: '12px' }}
                  tickFormatter={(value) => `${value.toFixed(1)}%`}
                  label={{ 
                    value: 'Return (%)', 
                    angle: -90, 
                    position: 'insideLeft',
                    style: { fill: '#9CA3AF', fontSize: '12px' }
                  }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F3F4F6',
                  }}
                  formatter={(value: any) => [`${value.toFixed(2)}%`, '']}
                  labelFormatter={(label) => formatDate(label)}
                />
                <Legend 
                  wrapperStyle={{ color: '#9CA3AF', fontSize: '12px' }}
                />
                {Array.from(enabledTickers).map((ticker) => {
                  const company = companies.find(c => c.ticker === ticker);
                  return (
                    <Line
                      key={ticker}
                      type="monotone"
                      dataKey={ticker}
                      stroke={company?.color}
                      strokeWidth={2}
                      dot={false}
                      name={ticker}
                      connectNulls
                    />
                  );
                })}
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
