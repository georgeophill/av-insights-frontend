import { Lightbulb, Scale, Newspaper as NewspaperIcon } from 'lucide-react';
import ThemeCard from '@/components/ThemeCard';
import ArticleCard from '@/components/ArticleCard';
import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function InsightsPage() {
  try {
    const [themes, regulatory, sources] = await Promise.all([
      api.getTrendingThemes(),
      api.getRegulatoryInsights(),
      api.getSourceMetrics(),
    ]);

    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <Lightbulb className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" />
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">Insights</h1>
          </div>

          <p className="text-sm sm:text-base text-gray-400 mb-6 sm:mb-8">
            Discover trending themes, regulatory developments, and source performance metrics.
          </p>

          {/* Trending Themes */}
          <div className="mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(34,211,238,0.3)] mb-4 sm:mb-6">
              Trending Themes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {themes.map((theme, idx) => (
                <ThemeCard key={theme.theme} theme={theme} rank={idx + 1} />
              ))}
            </div>
          </div>

          {/* Regulatory Insights */}
          <div className="mb-8 sm:mb-12">
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <Scale className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
              <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]">
                Regulatory Updates
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 mb-4">
              Recent articles with regulatory relevance
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {regulatory.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>

          {/* Source Performance */}
          <div>
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <NewspaperIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" />
              <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]">
                Source Performance
              </h2>
            </div>
            <div className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead className="bg-gray-700">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                        Source
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                        Articles
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                        Avg. Relevance
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">
                        Featured
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {sources.map((source, idx) => (
                      <tr key={`src-${source.name}-${idx}`} className="hover:bg-gray-750">
                        <td className="px-6 py-4 text-white font-medium">
                          {source.name}
                        </td>
                        <td className="px-6 py-4 text-gray-300">
                          {source.relevantArticles}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-700 rounded-full h-2 max-w-[100px]">
                              <div
                                className="bg-blue-500 h-2 rounded-full"
                                style={{
                                  width: `${source.avgRelevanceScore * 100}%`,
                                }}
                              />
                            </div>
                            <span className="text-gray-300 text-sm">
                              {source.avgRelevanceScore}%
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-300">
                          {source.highImpactArticles}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 sm:p-6">
            <h2 className="text-xl font-semibold text-red-400 mb-2">
              Failed to load insights
            </h2>
            <p className="text-gray-300">
              Make sure the backend API is running on port 3001
            </p>
          </div>
        </div>
      </div>
    );
  }
}
