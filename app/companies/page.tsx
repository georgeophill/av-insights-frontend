import { Building2, TrendingUp } from 'lucide-react';
import CompanyCard from '@/components/CompanyCard';
import { api } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function CompaniesPage() {
  try {
    const [companies, momentum] = await Promise.all([
      api.getTopCompanies(),
      api.getCompanyMomentum(),
    ]);

    // Create a momentum map for easy lookup
    const momentumMap = new Map(
      momentum.map(m => [m.company.toLowerCase(), m.change])
    );

    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="relative overflow-hidden rounded-2xl mb-8" style={{ height: "22rem" }}>
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: 'url(/assets/tesWaymo.jpg)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/85 to-gray-900/70"></div>
            </div>
            <div className="relative z-10 px-6 sm:px-10 py-10 sm:py-14">
              <div className="flex items-center gap-3 mb-3">
                <Building2 className="w-7 h-7 sm:w-9 sm:h-9 text-blue-400" />
                <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Companies
                </h1>
              </div>
              <p className="text-sm sm:text-base text-gray-300 max-w-2xl">
                Track the most mentioned companies in autonomous vehicle news and their momentum.
              </p>
            </div>
          </div>

          {/* Momentum Leaders */}
          <div className="mb-8 sm:mb-12">
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
              <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]">
                Momentum Leaders
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 mb-4">
              Rising this week: mentions in the last 7 days, compared with the 7 days before
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {momentum
                .filter(m => m.change > 0)
                .slice(0, 6)
                .map((m, idx) => (
                  <CompanyCard
                    key={m.company}
                    company={{ name: m.company, count: m.recentCount }}
                    rank={idx + 1}
                    showMomentum
                    momentum={m.change}
                  />
                ))}
            </div>
          </div>

          {/* All Companies Leaderboard */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-cyan-300 via-blue-200 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(34,211,238,0.3)] mb-4 sm:mb-6">
              All Companies
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mb-4">
              Most mentioned in the last 30 days (arrows show the change over the last 7 days)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {companies.map((company, idx) => (
                <CompanyCard
                  key={company.name}
                  company={company}
                  rank={idx + 1}
                  showMomentum
                  momentum={momentumMap.get(company.name.toLowerCase())}
                />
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
          <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 sm:p-6">
            <h2 className="text-xl font-semibold text-red-400 mb-2">
              Failed to load companies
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
