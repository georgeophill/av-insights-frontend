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
          {/* Hero Section */}
          <div className="relative overflow-hidden rounded-2xl mb-8 sm:mb-10">
            <div 
              className="absolute inset-0 sm:bg-cover sm:bg-right"
              style={{ backgroundImage: 'url(/assets/av-hero2.png)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/80 to-transparent"></div>
            </div>
            <div className="relative z-10 px-6 sm:px-10 py-12 sm:py-16 lg:py-20">
              <div className="max-w-2xl">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  Track the Future of
                  <span className="block mt-2 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Autonomous Vehicles
                  </span>
                </h1>
                <p className="text-base sm:text-lg text-gray-300 mb-6">
                  Real-time insights into the AV industry - tracking companies, locations, and breakthrough innovations as they happen.
                </p>
                <div className="flex flex-wrap gap-4 text-sm sm:text-base">
                  <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-lg px-4 py-2">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                    <span className="text-white font-medium">AI-Powered Analysis</span>
                  </div>
                  <div className="flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg px-4 py-2">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    <span className="text-white font-medium">Live Industry Trends</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
            <StatCard
              title="AV-Relevant"
              value={stats.avRelevant}
              icon={Newspaper}
              subtitle="Kept after AI filtering"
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
              subtitle="Screened, including filtered out"
            />
          </div>

          {/* Activity Timeline */}
          <div className="mb-6 sm:mb-8">
            <ActivityChart data={timeline} />
          </div>

          {/* Featured Articles */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(34,211,238,0.3)] mb-4 sm:mb-6">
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
