# 📊 Sales Dashboard — Next.js 15

A modern, interactive sales analytics dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Recharts**. The project follows **Atomic Design** principles for a scalable, maintainable component architecture.

## ✨ Features

- **📈 Multiple Chart Types** — Switch between Bar, Line (Area), and Pie charts using Recharts
- **🔍 Custom Filter Input** — Set a sales threshold to filter months above a certain revenue
- **📅 Year Selection** — View data for 2022, 2023, 2024, or compare all years side-by-side
- **🔗 API Integration** — Data served via Next.js API route (`/api/sales`) with query parameters
- **📱 Responsive Design** — Fully responsive layout from mobile to 4K screens
- **🌙 Dark Glassmorphism Theme** — Premium dark UI with backdrop blur, gradients, and micro-animations
- **⚛️ Atomic Design** — Components organized as Atoms → Molecules → Organisms → Templates → Pages

## 🛠 Tech Stack

| Technology       | Purpose                    |
|-----------------|----------------------------|
| Next.js 15      | React framework (App Router) |
| TypeScript      | Type safety                |
| Tailwind CSS    | Utility-first styling      |
| Recharts        | Charting library           |
| Lucide React    | Icon library               |

## 📁 Project Structure (Atomic Design)

```
src/
├── app/
│   ├── layout.tsx              # Root layout (Inter font, dark theme)
│   ├── page.tsx                # Redirects to /dashboard
│   ├── globals.css             # Global styles, animations, Recharts overrides
│   ├── dashboard/
│   │   └── page.tsx            # Dashboard page
│   └── api/
│       └── sales/
│           └── route.ts        # REST API endpoint for sales data
│
├── components/
│   ├── atoms/                  # 🟢 Smallest reusable UI primitives
│   │   ├── Button.tsx          #   Generic button (primary/outline/ghost)
│   │   ├── Input.tsx           #   Styled text input with icon support
│   │   ├── Card.tsx            #   Glassmorphism container card
│   │   ├── Badge.tsx           #   Status/metric badge
│   │   └── Select.tsx          #   Custom dropdown select
│   │
│   ├── molecules/              # 🟡 Combinations of atoms
│   │   ├── StatCard.tsx        #   Icon + value + label metric card
│   │   ├── FilterInput.tsx     #   Input + Button for threshold filtering
│   │   └── ChartTypeSelector.tsx # Segmented button group (Bar/Line/Pie)
│   │
│   ├── organisms/              # 🟠 Complex, self-contained sections
│   │   ├── SalesChart.tsx      #   Full Recharts chart with type switching
│   │   ├── SalesTable.tsx      #   Monthly data table with totals
│   │   ├── DashboardHeader.tsx #   Title + 4-column stats grid
│   │   └── FilterBar.tsx       #   Year filter + threshold + indicators
│   │
│   └── templates/              # 🔴 Page-level layouts
│       └── DashboardTemplate.tsx # Composes all organisms + state management
│
├── data/
│   └── salesData.ts            # Mock monthly sales data (2022-2024)
│
├── types/
│   └── index.ts                # TypeScript interfaces
│
└── lib/
    └── utils.ts                # Formatting helpers (currency, %, numbers)
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm** (comes with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/jogadiyadipak28-art/sales-dashboard.git
cd sales-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The root page automatically redirects to `/dashboard`.

### Available Scripts

| Command           | Description                            |
|-------------------|----------------------------------------|
| `npm run dev`     | Start development server (Turbopack)   |
| `npm run build`   | Create production build                |
| `npm run start`   | Start production server                |
| `npm run lint`    | Run ESLint                             |

## 🔌 API Documentation

### `GET /api/sales`

Returns sales data with optional filtering.

**Query Parameters:**

| Parameter   | Type     | Description                                  |
|-------------|----------|----------------------------------------------|
| `year`      | `string` | Filter by year: `2022`, `2023`, `2024`, `all` |
| `threshold` | `string` | Minimum sales value to include               |

**Examples:**

```bash
# Get all data
GET /api/sales

# Get 2024 data only
GET /api/sales?year=2024

# Get months with sales > $60,000
GET /api/sales?year=2024&threshold=60000
```

**Response Shape:**

```json
{
  "success": true,
  "data": [
    {
      "year": 2024,
      "data": [
        {
          "month": "Jan",
          "sales": 56200,
          "orders": 1567,
          "profit": 13488,
          "category": "Electronics"
        }
      ]
    }
  ],
  "totalRecords": 12
}
```

## 🎨 Design Decisions

- **Dark Theme**: Navy/slate backgrounds (`#0f172a` → `#1e293b`) for a premium analytics feel
- **Glassmorphism**: Cards use `backdrop-blur-xl` + semi-transparent backgrounds
- **Gradient Accents**: Cyan-to-violet gradients for highlights and chart elements
- **Micro-animations**: Fade-in on mount, hover scale on cards, smooth chart transitions
- **Inter Font**: Clean, modern typography from Google Fonts

## 📊 Data Source

Mock data is inspired by Kaggle retail/FMCG sales datasets (e.g., *FMCG Daily Sales Data 2022–2024*, *Comprehensive Dataset for Retail Data Analysis*). Each year contains 12 monthly records with:

- **Revenue** (with ~15% YoY growth)
- **Order count**
- **Profit** (~20-24% margin)
- **Product category**

## 🔮 Future Enhancements

- [ ] Export data as CSV/PDF
- [ ] Date range picker for custom periods
- [ ] Drill-down into category-level breakdown
- [ ] Real-time data with WebSocket
- [ ] User authentication
- [ ] Dark/light theme toggle

## 📄 License

MIT

---

## 🚀 Pushing to GitHub

```bash
# Initialize Git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "feat: initial sales dashboard with atomic design"

# Create a new repo on GitHub, then:
git remote add origin https://github.com/jogadiyadipak28-art/sales-dashboard.git
git branch -M main
git push -u origin main
```
