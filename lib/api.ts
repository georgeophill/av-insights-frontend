// API Client for AV Insights Backend
import type {
  DashboardStats,
  Article,
  Company,
  CompanyMomentum,
  Category,
  Theme,
  TimelineData,
  CoMention,
  SourceMetric,
  Sentiment,
  ChatResponse,
  AVLocation,
} from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

async function fetchAPI<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }
  return response.json();
}

export const api = {
  // Dashboard stats
  getStats: (days = 7) => fetchAPI<DashboardStats>(`/api/stats?days=${days}`),

  // Articles
  getArticles: (options: {
    limit?: number;
    offset?: number;
    category?: string;
    sentiment?: string;
    minRelevance?: number;
  } = {}) => {
    const params = new URLSearchParams();
    if (options.limit) params.append("limit", options.limit.toString());
    if (options.offset) params.append("offset", options.offset.toString());
    if (options.category) params.append("category", options.category);
    if (options.sentiment) params.append("sentiment", options.sentiment);
    if (options.minRelevance)
      params.append("minRelevance", options.minRelevance.toString());
    return fetchAPI<Article[]>(`/api/articles?${params}`);
  },

  getFeatured: (limit = 10, days = 7) =>
    fetchAPI<Article[]>(`/api/featured?limit=${limit}&days=${days}`),

  searchArticles: (query: string, limit = 20) =>
    fetchAPI<Article[]>(`/api/search?q=${encodeURIComponent(query)}&limit=${limit}`),

  // Companies
  getTopCompanies: (limit = 20, days = 30) =>
    fetchAPI<Company[]>(`/api/companies?limit=${limit}&days=${days}`),

  getCompanyMomentum: (limit = 10) =>
    fetchAPI<CompanyMomentum[]>(`/api/companies/momentum?limit=${limit}`),

  getCoMentions: (limit = 10, days = 30) =>
    fetchAPI<CoMention[]>(`/api/companies/co-mentions?limit=${limit}&days=${days}`),

  // Analytics
  getCategories: (days = 30) =>
    fetchAPI<Category[]>(`/api/categories?days=${days}`),

  getSentiment: (days = 30) =>
    fetchAPI<Sentiment[]>(`/api/sentiment?days=${days}`),

  getTrendingThemes: (limit = 15, days = 7) =>
    fetchAPI<Theme[]>(`/api/trends/themes?limit=${limit}&days=${days}`),

  getTimeline: (days = 30) =>
    fetchAPI<TimelineData[]>(`/api/trends/timeline?days=${days}`),

  // Sources
  getSourceMetrics: (days = 30) =>
    fetchAPI<SourceMetric[]>(`/api/sources?days=${days}`),

  // Regulatory
  getRegulatoryInsights: (limit = 10, days = 30) =>
    fetchAPI<Article[]>(`/api/regulatory?limit=${limit}&days=${days}`),

  // AV Locations
  getLocations: (status?: string) => {
    const params = status ? `?status=${status}` : '';
    return fetchAPI<AVLocation[]>(`/api/locations${params}`);
  },

  // AI Chat
  chat: async (question: string): Promise<ChatResponse> => {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
    });
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }
    return response.json();
  },
};
