import { Theme } from '@/lib/types';
import { Hash } from 'lucide-react';

interface ThemeCardProps {
  theme: Theme;
  rank: number;
}

export default function ThemeCard({ theme, rank }: ThemeCardProps) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 sm:p-4 hover:border-blue-500 transition-colors">
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-purple-500/10 rounded-lg">
          <Hash className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-sm sm:text-base truncate">{theme.theme}</h3>
          <p className="text-gray-400 text-xs sm:text-sm">
            {theme.count} {theme.count === 1 ? 'article' : 'articles'}
          </p>
        </div>
        <div className="text-right">
          <div className="text-xl sm:text-2xl font-bold text-white">#{rank}</div>
        </div>
      </div>
    </div>
  );
}
