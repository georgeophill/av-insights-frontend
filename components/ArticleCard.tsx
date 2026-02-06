import { Article } from '@/lib/types';
import { ExternalLink, TrendingUp } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const date = new Date(article.published_at);
  const relativeTime = getRelativeTime(date);
  
  const sentimentColors = {
    positive: 'text-green-400 bg-green-400/10',
    negative: 'text-red-400 bg-red-400/10',
    neutral: 'text-gray-400 bg-gray-400/10',
  };

  const categoryColors: Record<string, string> = {
    technology: 'text-blue-400 bg-blue-400/10',
    business: 'text-purple-400 bg-purple-400/10',
    regulation: 'text-yellow-400 bg-yellow-400/10',
    safety: 'text-red-400 bg-red-400/10',
    innovation: 'text-cyan-400 bg-cyan-400/10',
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-4 sm:p-6 hover:border-blue-500 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-base sm:text-lg font-semibold text-white mb-2 line-clamp-2">
            {article.title}
          </h3>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 mb-3">
            <span>{article.sources?.name || 'Unknown'}</span>
            <span>•</span>
            <span>{relativeTime}</span>
          </div>
        </div>
        {article.ai_impact === 'high' && (
          <div className="ml-3 flex items-center gap-1 text-yellow-400 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>Featured</span>
          </div>
        )}
      </div>

      {article.ai_summary && article.ai_summary.length > 0 && (
        <p className="text-gray-300 text-sm mb-4 line-clamp-3">
          {article.ai_summary.join(' ')}
        </p>
      )}

      <div className="flex flex-wrap gap-2 mb-4">
        {article.ai_category && (
          <span
            className={`px-2 py-1 rounded text-xs font-medium ${
              categoryColors[article.ai_category] || 'text-gray-400 bg-gray-700'
            }`}
          >
            {article.ai_category}
          </span>
        )}
        {article.ai_sentiment && (
          <span
            className={`px-2 py-1 rounded text-xs font-medium ${
              sentimentColors[article.ai_sentiment as keyof typeof sentimentColors] || 'text-gray-400 bg-gray-400/10'
            }`}
          >
            {article.ai_sentiment}
          </span>
        )}
      </div>

      {article.ai_companies && article.ai_companies.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-gray-500 mb-1">Companies mentioned:</p>
          <div className="flex flex-wrap gap-1">
            {article.ai_companies.slice(0, 5).map((company) => (
              <span
                key={company}
                className="px-2 py-0.5 bg-gray-700 text-gray-300 rounded text-xs"
              >
                {company}
              </span>
            ))}
            {article.ai_companies.length > 5 && (
              <span className="px-2 py-0.5 text-gray-500 text-xs">
                +{article.ai_companies.length - 5} more
              </span>
            )}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-700">
        <div className="flex items-center gap-4 text-xs text-gray-500">
          {article.ai_relevance_score && (
            <span>Relevance: {Math.round(article.ai_relevance_score * 100)}%</span>
          )}
        </div>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium"
        >
          Read more
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}
