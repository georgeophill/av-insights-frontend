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
      momentum.map(m => [m.company, m.change])
    );

    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <Building2 className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400" />
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Companies</h1>
          </div>

          <p className="text-sm sm:text-base text-gray-400 mb-6 sm:mb-8">
            Track the most mentioned companies in autonomous vehicle news and their momentum.
          </p>

          {/* Momentum Leaders */}
          <div className="mb-8 sm:mb-12">
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
              <h2 className="text-xl sm:text-2xl font-semibold text-white">
                Momentum Leaders
              </h2>
            </div>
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
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-4 sm:mb-6">
              All Companies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {companies.map((company, idx) => (
                <CompanyCard
                  key={company.name}
                  company={company}
                  rank={idx + 1}
                  showMomentum
                  momentum={momentumMap.get(company.name)}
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
