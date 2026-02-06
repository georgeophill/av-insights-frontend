# AV Insights Frontend

Next.js dashboard for visualizing autonomous vehicle industry insights powered by AI analytics.

## Features

- **Dashboard Overview**: Real-time metrics, featured articles, and activity timeline
- **Companies Page**: Track mentions and momentum of AV industry players
- **Articles Browser**: Filter and explore articles by category and sentiment
- **Insights**: Trending themes, regulatory developments, and source performance

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- Backend API running on port 3001

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.local.example .env.local
```

### Development

```bash
# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
# Production build
npm run build

# Start production server
npm start
```

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Project Structure

```
app/
  ├── page.tsx              # Overview dashboard
  ├── companies/page.tsx    # Companies leaderboard
  ├── articles/page.tsx     # Articles browser
  ├── insights/page.tsx     # Insights & analytics
  └── layout.tsx            # Root layout with navigation

components/
  ├── Navigation.tsx        # Sidebar navigation
  ├── StatCard.tsx          # Metric card component
  ├── ArticleCard.tsx       # Article display card
  ├── CompanyCard.tsx       # Company leaderboard item
  ├── ThemeCard.tsx         # Trending theme card
  └── ActivityChart.tsx     # Timeline chart

lib/
  ├── api.ts                # API client
  └── types.ts              # TypeScript interfaces
```

## API Integration

The dashboard connects to the backend REST API (default: localhost:3001) with these endpoints:

- `GET /api/stats` - Dashboard metrics
- `GET /api/articles` - Article list with filters
- `GET /api/featured` - Featured high-impact articles
- `GET /api/companies` - Top companies by mentions
- `GET /api/companies/momentum` - Week-over-week changes
- `GET /api/trends/themes` - Trending themes
- `GET /api/trends/timeline` - Activity over time
- `GET /api/regulatory` - Regulatory insights
- `GET /api/sources` - Source performance metrics

## License

MIT

