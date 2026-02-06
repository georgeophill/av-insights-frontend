import { Newspaper, Building2, TrendingUp, Sparkles } from 'lucide-react';
import StatCard from '@/components/StatCard';
import ArticleCard from '@/components/ArticleCard';
import ActivityChart from '@/components/ActivityChart';
import ChatWidget from '@/components/ChatWidget';
import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Home() {
  try {
    const [stats, featured, timeline] = await Promise.all([
      api.getStats(),
      api.getFeatured(),
      api.getTimeline(),
    ]);

    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8">
            Dashboard Overview
          </h1>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
            <StatCard
              title="AV-Relevant"
              value={stats.avRelevant}
              icon={Newspaper}
              subtitle="Articles analyzed"
            />
            <StatCard
              title="Recent Activity"
              value={stats.recentArticles}
              icon={TrendingUp}
              subtitle="Last 7 days"
            />
            <StatCard
              title="High Impact"
              value={stats.highImpactRecent}
              icon={Sparkles}
              subtitle="Featured stories"
            />
            <StatCard
              title="Total Processed"
              value={stats.totalProcessed}
              icon={Building2}
              subtitle="All articles"
            />
          </div>

          {/* Activity Timeline */}
          <div className="mb-6 sm:mb-8">
            <ActivityChart data={timeline} />
          </div>

          {/* Featured Articles */}
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4 sm:mb-6">
              Featured Articles
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {featured.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </div>

        {/* AI Chat Widget */}
        <ChatWidget />
      </div>
    );
  } catch (error) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 sm:p-6">
            <h2 className="text-xl font-semibold text-red-400 mb-2">
              Failed to load dashboard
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
