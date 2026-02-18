// API Types for AV Insights Dashboard

export interface DashboardStats {
  totalProcessed: number;
  avRelevant: number;
  recentArticles: number;
  pendingQueue: number;
  highImpactRecent: number;
  relevanceRate: string;
}

export interface Article {
  id: string;
  title: string;
  url: string;
  published_at: string;
  ai_category: string;
  ai_sentiment: string;
  ai_impact: string;
  ai_relevance_score: number;
  ai_companies: string[];
  ai_summary: string[];
  ai_themes: string[];
  ai_regulatory_relevance?: boolean;
  sources: { name: string };
}

export interface Company {
  name: string;
  count: number;
}

export interface CompanyMomentum {
  company: string;
  recentCount: number;
  previousCount: number;
  change: number;
  percentChange: number | null;
  trend: "up" | "down" | "stable";
}

export interface Category {
  name: string;
  count: number;
}

export interface Theme {
  theme: string;
  count: number;
}

export interface TimelineData {
  date: string;
  count: number;
  categories: Record<string, number>;
}

export interface CoMention {
  pair: string;
  count: number;
}

export interface SourceMetric {
  name: string;
  totalArticles: number;
  relevantArticles: number;
  highImpactArticles: number;
  relevanceRate: number;
  avgRelevanceScore: number;
}

export interface Sentiment {
  sentiment: string;
  count: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  sources?: ChatSource[];
}

export interface ChatSource {
  id: string;
  title: string;
  url: string;
  published_at: string;
  companies: string[];
}

export interface ChatResponse {
  answer: string;
  sources: ChatSource[];
}

export interface AVLocation {
  id: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  status: 'operational' | 'testing' | 'planned' | 'suspended';
  companies: string[];
  launch_date: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

// Investment Data Types

export interface AVCompany {
  id: string;
  name: string;
  ticker: string | null;
  exchange: string | null;
  is_public: boolean;
  sector: string | null;
  market_cap: number | null;
  description: string | null;
  website: string | null;
  created_at: string;
  updated_at: string;
}

export interface StockPrice {
  id: string;
  company_id: string;
  ticker: string;
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  adj_close: number;
  av_companies?: {
    name: string;
    sector: string | null;
  };
}

export interface StockPerformance {
  ticker: string;
  name: string;
  sector: string | null;
  startPrice: string;
  endPrice: string;
  returns: string;
  volatility: string;
  dataPoints: number;
}

export interface CompanyMetric {
  id: string;
  company_id: string;
  date: string;
  market_cap: number | null;
  pe_ratio: number | null;
  price_to_book: number | null;
  dividend_yield: number | null;
  beta: number | null;
  fifty_two_week_high: number | null;
  fifty_two_week_low: number | null;
  avg_volume_30d: number | null;
  av_companies?: {
    name: string;
    ticker: string;
    sector: string | null;
  };
}

export interface SentimentCorrelation {
  company: string;
  ticker: string;
  totalMentions: number;
  avgSentiment: string | null;
}

export interface InvestmentDashboard {
  topPerformers: StockPerformance[];
  businessNews: Article[];
  companyMetrics: CompanyMetric[];
  sentiment: SentimentCorrelation[];
  period: string;
}
