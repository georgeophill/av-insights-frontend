import { Company } from '@/lib/types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface CompanyCardProps {
  company: Company;
  rank: number;
  showMomentum?: boolean;
  momentum?: number;
}

export default function CompanyCard({ company, rank, showMomentum, momentum }: CompanyCardProps) {
  const getMomentumIcon = () => {
    if (!momentum) return <Minus className="w-4 h-4" />;
    if (momentum > 0) return <TrendingUp className="w-4 h-4" />;
    return <TrendingDown className="w-4 h-4" />;
  };

  const getMomentumColor = () => {
    if (!momentum) return 'text-gray-400';
    if (momentum > 0) return 'text-green-400';
    return 'text-red-400';
  };

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-3 sm:p-4 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 sm:gap-4 flex-1">
          <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-blue-500/10 rounded-lg">
            <span className="text-blue-400 font-bold text-base sm:text-lg">#{rank}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold text-base sm:text-lg truncate">{company.name}</h3>
            <p className="text-gray-400 text-xs sm:text-sm">
              {company.count} {company.count === 1 ? 'mention' : 'mentions'}
            </p>
          </div>
        </div>
        {showMomentum && momentum !== undefined && (
          <div className={`flex items-center gap-1 ${getMomentumColor()}`}>
            {getMomentumIcon()}
            <span className="font-medium">{Math.abs(momentum)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
