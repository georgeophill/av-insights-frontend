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
