import { TrendingUp, TrendingDown, DollarSign, BarChart3, Newspaper } from 'lucide-react';
import { api } from '@/lib/api';
import type { StockPerformance, Article } from '@/lib/types';
import StockPerformanceChart from '@/components/StockPerformanceChart';

export const dynamic = 'force-dynamic';

interface PerformanceCardProps {
  stock: StockPerformance;
  rank: number;
}

function PerformanceCard({ stock, rank }: PerformanceCardProps) {
  const returns = parseFloat(stock.returns);
  const isPositive = returns >= 0;

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 hover:border-blue-500/50 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-400">#{rank}</span>
            <span className="text-sm font-mono text-blue-400">{stock.ticker}</span>
          </div>
          <h3 className="text-lg font-semibold text-white mt-1">{stock.name}</h3>
          {stock.sector && (
            <p className="text-xs text-gray-500 mt-1">{stock.sector}</p>
          )}
        </div>
        <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${
          isPositive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
        }`}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span className="font-bold text-lg">{isPositive ? '+' : ''}{returns.toFixed(2)}%</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <p className="text-gray-500">Start Price</p>
          <p className="text-white font-semibold">${stock.startPrice}</p>
        </div>
        <div>
          <p className="text-gray-500">End Price</p>
          <p className="text-white font-semibold">${stock.endPrice}</p>
        </div>
        <div>
          <p className="text-gray-500">Volatility</p>
          <p className="text-gray-300">{stock.volatility}%</p>
        </div>
        <div>
          <p className="text-gray-500">Data Points</p>
          <p className="text-gray-300">{stock.dataPoints} days</p>
        </div>
      </div>
    </div>
  );
}

interface BusinessNewsCardProps {
  article: Article;
}

function BusinessNewsCard({ article }: BusinessNewsCardProps) {
  const sentimentColors = {
    positive: 'text-green-400 bg-green-500/10',
    neutral: 'text-gray-400 bg-gray-500/10',
    negative: 'text-red-400 bg-red-500/10',
  };

  const sentimentColor = sentimentColors[article.ai_sentiment as keyof typeof sentimentColors] || sentimentColors.neutral;

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 hover:border-blue-500/50 transition-colors">
      <div className="flex items-start justify-between gap-3 mb-2">
        <a 
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white font-semibold hover:text-blue-400 transition-colors line-clamp-2"
        >
          {article.title}
        </a>
        <span className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${sentimentColor}`}>
          {article.ai_sentiment}
        </span>
      </div>
      
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
        <span>{article.sources?.name}</span>
        <span>•</span>
        <span>{new Date(article.published_at).toLocaleDateString()}</span>
        <span>•</span>
        <span className="text-orange-400">{article.ai_category}</span>
      </div>

      {article.ai_summary && article.ai_summary.length > 0 && (
        <p className="text-sm text-gray-400 mb-3 line-clamp-2">
          {article.ai_summary[0]}
        </p>
      )}

      {article.ai_companies && article.ai_companies.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {article.ai_companies.slice(0, 4).map((company) => (
            <span
              key={company}
              className="px-2 py-1 bg-blue-500/10 text-blue-400 rounded text-xs"
            >
              {company}
            </span>
          ))}
          {article.ai_companies.length > 4 && (
            <span className="px-2 py-1 bg-gray-700 text-gray-400 rounded text-xs">
              +{article.ai_companies.length - 4} more
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default async function InvestmentPage() {
  try {
    const [dashboard30d, dashboard7d, companies] = await Promise.all([
      api.getInvestmentDashboard(30),
      api.getInvestmentDashboard(7),
      api.getAVCompanies(true), // publicOnly = true
    ]);

    // Separate gainers and losers
    const gainers = dashboard30d.topPerformers.filter(s => parseFloat(s.returns) >= 0).slice(0, 10);
    const losers = dashboard30d.topPerformers.filter(s => parseFloat(s.returns) < 0).slice(-10).reverse();

    // Format companies for chart
    const chartCompanies = companies
      .filter(c => c.ticker) // Only companies with tickers
      .map(c => ({
        ticker: c.ticker!,
        name: c.name,
        color: '', // Will be assigned by the chart component
      }))
      .sort((a, b) => a.name.localeCompare(b.name));

    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-green-300 via-blue-200 to-green-300 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(34,211,238,0.3)] mb-2">
              Investment Analysis
            </h1>
            <p className="text-gray-400">
              Real-time stock performance and market insights for AV industry companies
            </p>
          </div>

          {/* Interactive Performance Chart */}
          <div className="mb-8">
            <StockPerformanceChart initialCompanies={chartCompanies} />
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-gradient-to-br from-green-500/10 to-green-600/5 border border-green-500/30 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="w-8 h-8 text-green-400" />
                <span className="text-sm text-gray-400">30 Days</span>
              </div>
              <h3 className="text-2xl font-bold text-white">{gainers.length}</h3>
              <p className="text-sm text-gray-400">Gainers</p>
            </div>

            <div className="bg-gradient-to-br from-red-500/10 to-red-600/5 border border-red-500/30 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <TrendingDown className="w-8 h-8 text-red-400" />
                <span className="text-sm text-gray-400">30 Days</span>
              </div>
              <h3 className="text-2xl font-bold text-white">{losers.length}</h3>
              <p className="text-sm text-gray-400">Losers</p>
            </div>

            <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/30 rounded-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <Newspaper className="w-8 h-8 text-blue-400" />
                <span className="text-sm text-gray-400">7 Days</span>
              </div>
              <h3 className="text-2xl font-bold text-white">{dashboard7d.businessNews.length}</h3>
              <p className="text-sm text-gray-400">Business Articles</p>
            </div>
          </div>

          {/* Top Gainers */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-6 h-6 text-green-400" />
              <h2 className="text-2xl font-bold text-white">Top Gainers (30 Days)</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {gainers.map((stock, index) => (
                <PerformanceCard key={stock.ticker} stock={stock} rank={index + 1} />
              ))}
            </div>
          </div>

          {/* Top Losers */}
          {losers.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <TrendingDown className="w-6 h-6 text-red-400" />
                <h2 className="text-2xl font-bold text-white">Top Losers (30 Days)</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {losers.map((stock, index) => (
                  <PerformanceCard key={stock.ticker} stock={stock} rank={index + 1} />
                ))}
              </div>
            </div>
          )}

          {/* Business News */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-6 h-6 text-blue-400" />
              <h2 className="text-2xl font-bold text-white">Investment Signals</h2>
              <span className="text-sm text-gray-500">(Business, Markets, Partnerships)</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {dashboard7d.businessNews.map((article) => (
                <BusinessNewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-900/20 border border-red-500 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-red-400 mb-2">
              Failed to load investment data
            </h2>
            <p className="text-gray-300 mb-2">
              Make sure the backend is running and stock data has been fetched.
            </p>
            <p className="text-sm text-gray-400">
              Run: <code className="bg-gray-800 px-2 py-1 rounded">npm run update:stocks</code>
            </p>
          </div>
        </div>
      </div>
    );
  }
}
