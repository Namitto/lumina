import React, { useState } from 'react';
import { FileDown, TrendingUp, AlertTriangle, MapPin, Users, Zap, ChevronRight, ChevronDown, ChevronUp, ToggleLeft, ToggleRight, Calendar, Home, DollarSign, Gavel, ArrowUpRight, ArrowDownRight, Minus, RefreshCw, CheckCircle, XCircle, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, AreaChart, Area } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

// ── Types ────────────────────────────────────────────────────────
type AnalysisTab = {
  id: string;
  label: string;
};
type SuburbBar = {
  suburb: string;
  count: number;
};
type PropertyType = {
  name: string;
  value: number;
  color: string;
};
type StateTransaction = {
  state: string;
  sales: number;
  rental: number;
  consultation: number;
};
type ServiceType = {
  name: string;
  value: number;
  count: number;
  color: string;
};
type RecommendationStatus = {
  name: string;
  value: number;
  color: string;
};
type ConnectionVsRec = {
  type: string;
  withRec: number;
  withoutRec: number;
};
type PriceRange = {
  range: string;
  count: number;
  color: string;
};
type TransactionTypeItem = {
  name: string;
  value: number;
  color: string;
};
type AgentClientCount = {
  agent: string;
  count: number;
};
type AgentPropertyRow = {
  agent: string;
  apartment: number;
  house: number;
};
type AgentTransactionRow = {
  agent: string;
  lease: number;
  auction: number;
  privateSale: number;
};
type TimeTrendPoint = {
  date: string;
  value: number;
};
type WeeklyRequest = {
  week: string;
  count: number;
  color: string;
};
type HourlyRequest = {
  hour: string;
  sales: number;
  rental: number;
  consultation: number;
};
type InsightVariant = 'warning' | 'success' | 'info' | 'alert';
type DataMode = 'business' | 'auction' | 'combined';
type MarketSummaryRow = {
  id: string;
  suburb: string;
  type: string;
  onMarket: number;
  onMarketChange: number;
  avgPrice: number;
  avgPriceChange: number;
};
type AuctionSuburbResult = {
  id: string;
  suburb: string;
  totalScheduled: number;
  priorSold: number;
  auctionSold: number;
  withdrawn: number;
  passed: number;
};
type UpcomingAuction = {
  id: string;
  address: string;
  suburb: string;
  recommendation: string;
  priceGuide: string;
  auctionDate: string;
  source: 'data-process' | 'agent';
  verified: boolean;
};

// ── Static Data ──────────────────────────────────────────────────
const analysisTabs: AnalysisTab[] = [{
  id: 'area',
  label: 'Area Analysis'
}, {
  id: 'client',
  label: 'Client Service'
}, {
  id: 'listing',
  label: 'Listing Analysis'
}, {
  id: 'agent',
  label: 'Agent Performance'
}, {
  id: 'time',
  label: 'Time Trend'
}];
const suburbData: SuburbBar[] = [{
  suburb: 'Parramatta',
  count: 690
}, {
  suburb: 'Haymarket',
  count: 538
}, {
  suburb: 'Waterloo',
  count: 437
}, {
  suburb: 'Rosebery',
  count: 406
}, {
  suburb: 'Mascot',
  count: 385
}, {
  suburb: 'Zetland',
  count: 358
}, {
  suburb: 'Glebe',
  count: 344
}, {
  suburb: 'Sydney',
  count: 273
}, {
  suburb: 'Hurstville',
  count: 260
}, {
  suburb: 'Homebush',
  count: 243
}];
const propertyTypeData: PropertyType[] = [{
  name: 'Apartment',
  value: 71.15,
  color: '#a5b4fc'
}, {
  name: 'House',
  value: 21.54,
  color: '#34d399'
}, {
  name: 'Unit',
  value: 2.53,
  color: '#818cf8'
}, {
  name: 'Townhouse',
  value: 1.95,
  color: '#67e8f9'
}, {
  name: 'Studio',
  value: 1.07,
  color: '#c4b5fd'
}, {
  name: 'Terrace',
  value: 0.78,
  color: '#6ee7b7'
}, {
  name: 'Flat',
  value: 0.49,
  color: '#93c5fd'
}, {
  name: 'DuplexSemi-detached',
  value: 0.29,
  color: '#4ade80'
}, {
  name: 'Vacant Land',
  value: 0.10,
  color: '#7c3aed'
}, {
  name: 'AcreageSemi-rural',
  value: 0.10,
  color: '#06b6d4'
}];
const listingPropertyTypeData: PropertyType[] = [...propertyTypeData];
const stateTransactionData: StateTransaction[] = [{
  state: 'NSW',
  sales: 3200,
  rental: 1800,
  consultation: 4100
}, {
  state: 'VIC',
  sales: 1800,
  rental: 1200,
  consultation: 2900
}, {
  state: 'QLD',
  sales: 900,
  rental: 600,
  consultation: 1400
}, {
  state: 'WA',
  sales: 400,
  rental: 250,
  consultation: 700
}, {
  state: 'SA',
  sales: 300,
  rental: 180,
  consultation: 500
}];
const serviceTypeData: ServiceType[] = [{
  name: 'Cold Call',
  value: 100,
  count: 120,
  color: '#A78BFA'
}, {
  name: 'Warm Call',
  value: 62,
  count: 74,
  color: '#6C5CE7'
}, {
  name: 'Sign',
  value: 26,
  count: 31,
  color: '#4C1D95'
}];
const recommendationStatusData: RecommendationStatus[] = [{
  name: 'Positive',
  value: 69.76,
  color: '#34d399'
}, {
  name: 'Needs Work',
  value: 30.24,
  color: '#a5b4fc'
}];
const connectionVsRecData: ConnectionVsRec[] = [{
  type: 'Cold Call',
  withRec: 93.41,
  withoutRec: 6.59
}, {
  type: 'Warm Call',
  withRec: 54.18,
  withoutRec: 45.82
}, {
  type: 'Sign',
  withRec: 15.76,
  withoutRec: 84.24
}];
const transactionTypeDistData: TransactionTypeItem[] = [{
  name: 'Private Sale',
  value: 68,
  color: '#a5b4fc'
}, {
  name: 'Auction',
  value: 20,
  color: '#34d399'
}, {
  name: 'Lease',
  value: 12,
  color: '#818cf8'
}];
const priceRangeData: PriceRange[] = [{
  range: '0–500K',
  count: 17,
  color: '#a5b4fc'
}, {
  range: '500K–1M',
  count: 175,
  color: '#818cf8'
}, {
  range: '1M–1.5M',
  count: 72,
  color: '#6366f1'
}, {
  range: '1.5M–2M',
  count: 23,
  color: '#34d399'
}, {
  range: '2M–3M',
  count: 12,
  color: '#67e8f9'
}, {
  range: '3M+',
  count: 3,
  color: '#f9a8d4'
}];
const transactionVsPropertyData = [{
  propertyType: 'Apartment',
  lease: 1,
  auction: 0,
  privateSale: 1
}, {
  propertyType: 'House',
  lease: 0,
  auction: 1,
  privateSale: 0
}, {
  propertyType: 'Townhouse',
  lease: 0,
  auction: 0,
  privateSale: 1
}];
const agentClientData: AgentClientCount[] = [{
  agent: 'Amy Hu',
  count: 2605
}, {
  agent: 'Cathy Y. Tian',
  count: 1433
}, {
  agent: 'Leo Bo Liu',
  count: 1369
}, {
  agent: 'Kee D. Li',
  count: 1040
}, {
  agent: 'Sofia T. Qu',
  count: 617
}];
const agentPropertyData: AgentPropertyRow[] = [{
  agent: 'Leo Bo Liu',
  apartment: 20,
  house: 0
}, {
  agent: 'Tristan Lin',
  apartment: 0,
  house: 41
}, {
  agent: 'Cathy Y. Tian',
  apartment: 25,
  house: 0
}, {
  agent: 'Sofia T. Qu',
  apartment: 16,
  house: 0
}, {
  agent: 'Kee D. Li',
  apartment: 14,
  house: 0
}, {
  agent: 'JJ Shijie Luo',
  apartment: 21,
  house: 0
}];
const agentTransactionData: AgentTransactionRow[] = [{
  agent: 'Jane Smith',
  lease: 4,
  auction: 1,
  privateSale: 6
}, {
  agent: 'John Doe',
  lease: 8,
  auction: 2,
  privateSale: 6
}, {
  agent: 'Amy Hu',
  lease: 6,
  auction: 1,
  privateSale: 4
}];
const timeTrendData: TimeTrendPoint[] = [{
  date: '03-27',
  value: 0
}, {
  date: '03-28',
  value: 52
}, {
  date: '03-29',
  value: 42
}, {
  date: '03-30',
  value: 50
}, {
  date: '03-31',
  value: 26
}, {
  date: '04-01',
  value: 48
}, {
  date: '04-02',
  value: 50
}, {
  date: '04-03',
  value: 36
}, {
  date: '04-04',
  value: 65
}, {
  date: '04-05',
  value: 44
}];
const weeklyRequestData: WeeklyRequest[] = [{
  week: 'WK.08',
  count: 329,
  color: '#a5b4fc'
}, {
  week: 'WK.09',
  count: 404,
  color: '#818cf8'
}, {
  week: 'WK.10',
  count: 363,
  color: '#6366f1'
}, {
  week: 'WK.11',
  count: 344,
  color: '#a5b4fc'
}, {
  week: 'WK.12',
  count: 365,
  color: '#818cf8'
}, {
  week: 'WK.13',
  count: 344,
  color: '#6366f1'
}, {
  week: 'WK.14',
  count: 319,
  color: '#a5b4fc'
}];
const hourlyRequestData: HourlyRequest[] = [{
  hour: '0',
  sales: 4,
  rental: 1,
  consultation: 1
}, {
  hour: '2',
  sales: 3,
  rental: 1,
  consultation: 1
}, {
  hour: '4',
  sales: 0,
  rental: 1,
  consultation: 0
}, {
  hour: '6',
  sales: 0,
  rental: 1,
  consultation: 1
}, {
  hour: '8',
  sales: 1,
  rental: 3,
  consultation: 1
}, {
  hour: '10',
  sales: 4,
  rental: 4,
  consultation: 1
}, {
  hour: '12',
  sales: 4,
  rental: 2,
  consultation: 2
}, {
  hour: '14',
  sales: 0,
  rental: 4,
  consultation: 4
}, {
  hour: '16',
  sales: 5,
  rental: 4,
  consultation: 2
}, {
  hour: '18',
  sales: 2,
  rental: 3,
  consultation: 3
}, {
  hour: '20',
  sales: 5,
  rental: 3,
  consultation: 3
}, {
  hour: '22',
  sales: 3,
  rental: 1,
  consultation: 1
}];

// ── Market Summary Data ───────────────────────────────────────────
const marketSummaryData: MarketSummaryRow[] = [{
  id: 'ms-1',
  suburb: 'Parramatta',
  type: 'Apartment',
  onMarket: 142,
  onMarketChange: 8.4,
  avgPrice: 720000,
  avgPriceChange: 2.1
}, {
  id: 'ms-2',
  suburb: 'Parramatta',
  type: 'House',
  onMarket: 38,
  onMarketChange: -3.2,
  avgPrice: 1250000,
  avgPriceChange: 5.6
}, {
  id: 'ms-3',
  suburb: 'Epping',
  type: 'House',
  onMarket: 56,
  onMarketChange: 12.0,
  avgPrice: 1680000,
  avgPriceChange: 7.2
}, {
  id: 'ms-4',
  suburb: 'Epping',
  type: 'Unit',
  onMarket: 29,
  onMarketChange: -1.5,
  avgPrice: 890000,
  avgPriceChange: -0.8
}, {
  id: 'ms-5',
  suburb: 'Waterloo',
  type: 'Apartment',
  onMarket: 97,
  onMarketChange: 4.3,
  avgPrice: 840000,
  avgPriceChange: 3.4
}, {
  id: 'ms-6',
  suburb: 'Zetland',
  type: 'Apartment',
  onMarket: 88,
  onMarketChange: -6.7,
  avgPrice: 780000,
  avgPriceChange: 1.9
}, {
  id: 'ms-7',
  suburb: 'Rosebery',
  type: 'Townhouse',
  onMarket: 24,
  onMarketChange: 0,
  avgPrice: 1120000,
  avgPriceChange: 4.1
}, {
  id: 'ms-8',
  suburb: 'Hurstville',
  type: 'House',
  onMarket: 44,
  onMarketChange: 9.1,
  avgPrice: 1450000,
  avgPriceChange: 6.8
}];

// ── Last Week Auction Results ─────────────────────────────────────
const auctionSuburbResults: AuctionSuburbResult[] = [{
  id: 'ar-1',
  suburb: 'Epping',
  totalScheduled: 24,
  priorSold: 4,
  auctionSold: 14,
  withdrawn: 2,
  passed: 4
}, {
  id: 'ar-2',
  suburb: 'Parramatta',
  totalScheduled: 18,
  priorSold: 2,
  auctionSold: 10,
  withdrawn: 3,
  passed: 3
}, {
  id: 'ar-3',
  suburb: 'Hurstville',
  totalScheduled: 15,
  priorSold: 3,
  auctionSold: 8,
  withdrawn: 1,
  passed: 3
}, {
  id: 'ar-4',
  suburb: 'Waterloo',
  totalScheduled: 12,
  priorSold: 1,
  auctionSold: 7,
  withdrawn: 2,
  passed: 2
}, {
  id: 'ar-5',
  suburb: 'Rosebery',
  totalScheduled: 10,
  priorSold: 2,
  auctionSold: 5,
  withdrawn: 1,
  passed: 2
}, {
  id: 'ar-6',
  suburb: 'Zetland',
  totalScheduled: 9,
  priorSold: 0,
  auctionSold: 6,
  withdrawn: 2,
  passed: 1
}, {
  id: 'ar-7',
  suburb: 'Glebe',
  totalScheduled: 8,
  priorSold: 1,
  auctionSold: 4,
  withdrawn: 1,
  passed: 2
}];

// ── Upcoming Auctions ─────────────────────────────────────────────
const upcomingAuctions: UpcomingAuction[] = [{
  id: 'ua-1',
  address: '12 Rosehill St',
  suburb: 'Epping',
  recommendation: 'Strong buy — Comparable sales $1.62M–$1.75M. Below guide, motivated vendor.',
  priceGuide: '$1,580,000',
  auctionDate: '2026-05-17',
  source: 'data-process',
  verified: true
}, {
  id: 'ua-2',
  address: '4/88 Church Ave',
  suburb: 'Epping',
  recommendation: 'Watch — market softening for units in this block. Reserve likely $890K.',
  priceGuide: '$860,000–$920,000',
  auctionDate: '2026-05-17',
  source: 'agent',
  verified: true
}, {
  id: 'ua-3',
  address: '76 Pitt Street',
  suburb: 'Parramatta',
  recommendation: 'High competition expected — 3 registered buyers. Price may exceed guide.',
  priceGuide: '$1,200,000',
  auctionDate: '2026-05-18',
  source: 'data-process',
  verified: true
}, {
  id: 'ua-4',
  address: '23 Park Road',
  suburb: 'Parramatta',
  recommendation: 'Pass — recent comparable at $1.09M, guide appears inflated.',
  priceGuide: '$1,150,000–$1,250,000',
  auctionDate: '2026-05-18',
  source: 'agent',
  verified: false
}, {
  id: 'ua-5',
  address: '15 Forest Road',
  suburb: 'Hurstville',
  recommendation: 'Buy — renovated 4BR, corner block, first time on market in 22 years.',
  priceGuide: '$1,680,000',
  auctionDate: '2026-05-19',
  source: 'data-process',
  verified: true
}, {
  id: 'ua-6',
  address: '9/42 Waterloo Rd',
  suburb: 'Waterloo',
  recommendation: 'Conditional — confirm strata levy history before proceeding.',
  priceGuide: '$750,000–$810,000',
  auctionDate: '2026-05-20',
  source: 'agent',
  verified: true
}, {
  id: 'ua-7',
  address: '31 Victoria Ave',
  suburb: 'Rosebery',
  recommendation: 'Strong buy — owner-occupier sale, well below suburb median.',
  priceGuide: '$1,050,000',
  auctionDate: '2026-05-21',
  source: 'data-process',
  verified: true
}];

// ── Helpers ───────────────────────────────────────────────────────
const RADIAN = Math.PI / 180;
const renderPieLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent
}: {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  percent: number;
}) => {
  if (percent < 0.02) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={9} fontWeight={700}>
      <tspan>{(percent * 100).toFixed(1)}%</tspan>
    </text>;
};
const tooltipStyle = {
  border: '1px solid #e5e7eb',
  borderRadius: 8,
  fontSize: 12,
  padding: '6px 12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
};
const cursorStyle = {
  fill: 'rgba(167,139,250,0.07)'
};
const fmtPrice = (v: number) => v >= 1000000 ? `$${(v / 1000000).toFixed(2)}M` : `$${(v / 1000).toFixed(0)}K`;
const ChangeChip = ({
  value
}: {
  value: number;
}) => {
  if (value === 0) return <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">
      <Minus size={9} />
      <span>0%</span>
    </span>;
  const up = value > 0;
  return <span className={`inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${up ? 'text-emerald-700 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
      {up ? <ArrowUpRight size={9} /> : <ArrowDownRight size={9} />}
      <span>{Math.abs(value)}%</span>
    </span>;
};

// ── Sub-components ───────────────────────────────────────────────
const ChartCard = ({
  title,
  children,
  className = ''
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) => <div className={`border border-gray-100 rounded-xl p-5 bg-white shadow-sm ${className}`}>
    <p className="text-[13px] font-semibold text-gray-700 mb-4">{title}</p>
    {children}
  </div>;
const InsightBadge = ({
  icon,
  text,
  variant
}: {
  icon: React.ReactNode;
  text: string;
  variant: InsightVariant;
}) => {
  const styles: Record<InsightVariant, string> = {
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    alert: 'bg-rose-50 border-rose-200 text-rose-800'
  };
  return <div className={`flex items-start gap-2.5 px-4 py-3 rounded-xl border text-[12px] font-medium leading-snug ${styles[variant]}`}>
      <span className="mt-0.5 shrink-0">{icon}</span>
      <span>{text}</span>
    </div>;
};
const KpiCard = ({
  label,
  value,
  sub,
  color
}: {
  label: string;
  value: string;
  sub?: string;
  color: string;
}) => <div className="bg-white border border-gray-100 rounded-xl px-5 py-4 shadow-sm flex flex-col gap-1">
    <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">{label}</span>
    <span className={`text-2xl font-bold tabular-nums ${color}`}>{value}</span>
    {sub && <span className="text-[11px] text-gray-400">{sub}</span>}
  </div>;
const SectionTitle = ({
  icon,
  title,
  badge
}: {
  icon: React.ReactNode;
  title: string;
  badge?: string;
}) => <div className="flex items-center gap-2 mb-4">
    <span className="text-violet-500">{icon}</span>
    <h3 className="text-sm font-bold text-gray-900">{title}</h3>
    {badge && <span className="text-[10px] font-semibold text-violet-600 bg-violet-50 border border-violet-100 px-2 py-0.5 rounded-full ml-1">
        {badge}
      </span>}
  </div>;

// ── Data Mode Toggle ──────────────────────────────────────────────
const DataModeToggle = ({
  value,
  onChange
}: {
  value: DataMode;
  onChange: (v: DataMode) => void;
}) => {
  const opts: {
    id: DataMode;
    label: string;
    icon: React.ReactNode;
  }[] = [{
    id: 'business',
    label: 'Business Data',
    icon: <Home size={12} />
  }, {
    id: 'auction',
    label: 'Auction Only',
    icon: <Gavel size={12} />
  }, {
    id: 'combined',
    label: 'Combined',
    icon: <RefreshCw size={12} />
  }];
  return <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
      {opts.map(opt => <button key={opt.id} onClick={() => onChange(opt.id)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold transition-all ${value === opt.id ? 'bg-white text-violet-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
          {opt.icon}
          <span>{opt.label}</span>
        </button>)}
    </div>;
};

// ── Market Summary Section ────────────────────────────────────────
const MarketSummarySection = () => {
  const [expanded, setExpanded] = useState(true);
  const houseRows = marketSummaryData.filter(r => r.type === 'House');
  const unitRows = marketSummaryData.filter(r => r.type !== 'House');
  const renderTable = (rows: MarketSummaryRow[], label: string, accentColor: string) => <div className="flex-1 min-w-0">
      <div className={`flex items-center gap-2 mb-3`}>
        <span className={`w-2 h-4 rounded-full ${accentColor}`} aria-hidden="true" />
        <span className="text-xs font-bold text-gray-700">{label}</span>
        <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">{rows.length} suburbs</span>
      </div>
      <div className="overflow-hidden rounded-lg border border-gray-100">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="text-left px-3 py-2 font-semibold text-gray-500">Suburb</th>
              <th className="text-left px-3 py-2 font-semibold text-gray-500">Type</th>
              <th className="text-right px-3 py-2 font-semibold text-gray-500">On Market</th>
              <th className="text-right px-3 py-2 font-semibold text-gray-500">MoM</th>
              <th className="text-right px-3 py-2 font-semibold text-gray-500">Avg Price</th>
              <th className="text-right px-3 py-2 font-semibold text-gray-500">MoM</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => <tr key={row.id} className={`border-b border-gray-50 last:border-b-0 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}>
                <td className="px-3 py-2.5 font-semibold text-gray-800">{row.suburb}</td>
                <td className="px-3 py-2.5 text-gray-500">{row.type}</td>
                <td className="px-3 py-2.5 text-right font-bold text-gray-900 tabular-nums">{row.onMarket}</td>
                <td className="px-3 py-2.5 text-right"><ChangeChip value={row.onMarketChange} /></td>
                <td className="px-3 py-2.5 text-right font-semibold text-gray-800 tabular-nums">{fmtPrice(row.avgPrice)}</td>
                <td className="px-3 py-2.5 text-right"><ChangeChip value={row.avgPriceChange} /></td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </div>;
  return <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
      <button onClick={() => setExpanded(v => !v)} className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50/50 transition-colors">
        <div className="flex items-center gap-2">
          <Home size={15} className="text-indigo-500" />
          <h3 className="text-sm font-bold text-gray-900">Market Summary — On Market Listings</h3>
          <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full">
            Apr 2026
          </span>
        </div>
        {expanded ? <ChevronUp size={15} className="text-gray-400" /> : <ChevronDown size={15} className="text-gray-400" />}
      </button>
      <AnimatePresence initial={false}>
        {expanded && <motion.div initial={{
        height: 0,
        opacity: 0
      }} animate={{
        height: 'auto',
        opacity: 1
      }} exit={{
        height: 0,
        opacity: 0
      }} transition={{
        duration: 0.25
      }} className="overflow-hidden">
            <div className="px-5 pb-5 border-t border-gray-50">
              {/* KPI strip */}
              <div className="grid grid-cols-4 gap-3 py-4">
                {[{
              label: 'Total On Market',
              value: '538',
              sub: 'All types · Apr 2026',
              color: 'text-gray-900'
            }, {
              label: 'House On Market',
              value: '138',
              sub: '+5.4% MoM',
              color: 'text-indigo-600'
            }, {
              label: 'Unit / Apt On Market',
              value: '356',
              sub: '+3.1% MoM',
              color: 'text-violet-600'
            }, {
              label: 'Avg Price (All)',
              value: '$1.08M',
              sub: '+4.2% MoM',
              color: 'text-emerald-600'
            }].map(k => <div key={k.label} className="bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                    <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">{k.label}</p>
                    <p className={`text-xl font-bold tabular-nums ${k.color}`}>{k.value}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{k.sub}</p>
                  </div>)}
              </div>
              {/* Tables side by side */}
              <div className="flex gap-5">
                {renderTable(houseRows, 'House & Townhouse', 'bg-indigo-400')}
                {renderTable(unitRows, 'Apartment, Unit & Other', 'bg-violet-400')}
              </div>
            </div>
          </motion.div>}
      </AnimatePresence>
    </div>;
};

// ── Auction Results Section ───────────────────────────────────────
const AuctionResultsSection = () => {
  const [expanded, setExpanded] = useState(true);
  const totalScheduled = auctionSuburbResults.reduce((s, r) => s + r.totalScheduled, 0);
  const totalCleared = auctionSuburbResults.reduce((s, r) => s + r.priorSold + r.auctionSold, 0);
  const overallRate = Math.round(totalCleared / totalScheduled * 100);
  const chartData = auctionSuburbResults.map(r => ({
    suburb: r.suburb,
    rate: Math.round((r.priorSold + r.auctionSold) / r.totalScheduled * 100),
    cleared: r.priorSold + r.auctionSold,
    total: r.totalScheduled
  }));
  return <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
      <button onClick={() => setExpanded(v => !v)} className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50/50 transition-colors">
        <div className="flex items-center gap-2">
          <Gavel size={15} className="text-amber-500" />
          <h3 className="text-sm font-bold text-gray-900">Last Week Auction Results</h3>
          <span className="text-[10px] font-semibold text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
            W/E 11 May 2026
          </span>
        </div>
        {expanded ? <ChevronUp size={15} className="text-gray-400" /> : <ChevronDown size={15} className="text-gray-400" />}
      </button>
      <AnimatePresence initial={false}>
        {expanded && <motion.div initial={{
        height: 0,
        opacity: 0
      }} animate={{
        height: 'auto',
        opacity: 1
      }} exit={{
        height: 0,
        opacity: 0
      }} transition={{
        duration: 0.25
      }} className="overflow-hidden">
            <div className="px-5 pb-5 border-t border-gray-50">
              {/* KPI strip */}
              <div className="grid grid-cols-4 gap-3 py-4">
                {[{
              label: 'Total Scheduled',
              value: String(totalScheduled),
              sub: 'Properties',
              color: 'text-gray-900'
            }, {
              label: 'Total Cleared',
              value: String(totalCleared),
              sub: 'Prior + Auction sold',
              color: 'text-emerald-600'
            }, {
              label: 'Overall Clearance',
              value: `${overallRate}%`,
              sub: 'Clearance rate',
              color: 'text-amber-600'
            }, {
              label: 'Best Suburb',
              value: 'Epping',
              sub: `${Math.round(18 / 24 * 100)}% clearance`,
              color: 'text-violet-600'
            }].map(k => <div key={k.label} className="bg-gray-50 rounded-lg px-4 py-3 border border-gray-100">
                    <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1">{k.label}</p>
                    <p className={`text-xl font-bold tabular-nums ${k.color}`}>{k.value}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{k.sub}</p>
                  </div>)}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
                {/* Chart */}
                <div className="lg:col-span-3">
                  <p className="text-[11px] font-semibold text-gray-500 mb-3">Clearance Rate by Suburb (%)</p>
                  <div style={{
                height: 220
              }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{
                    top: 20,
                    right: 16,
                    left: -10,
                    bottom: 0
                  }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                        <XAxis dataKey="suburb" axisLine={false} tickLine={false} tick={{
                      fill: '#9ca3af',
                      fontSize: 11
                    }} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#9ca3af',
                      fontSize: 11
                    }} domain={[0, 100]} tickFormatter={(v: number) => `${v}%`} />
                        <Tooltip cursor={cursorStyle} contentStyle={tooltipStyle} formatter={(v: number) => [`${v}%`, 'Clearance Rate']} />
                        <Bar dataKey="rate" radius={[4, 4, 0, 0]} label={{
                      position: 'top',
                      fontSize: 10,
                      fill: '#6b7280',
                      formatter: (v: number) => `${v}%`
                    }}>
                          {chartData.map((entry, index) => <Cell key={entry.suburb} fill={entry.rate >= 75 ? '#34d399' : entry.rate >= 55 ? '#fbbf24' : '#f87171'} />)}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Detail table */}
                <div className="lg:col-span-2">
                  <p className="text-[11px] font-semibold text-gray-500 mb-3">Suburb Breakdown</p>
                  <div className="overflow-hidden rounded-lg border border-gray-100">
                    <table className="w-full text-[11px]">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-100">
                          <th className="text-left px-3 py-2 font-semibold text-gray-500">Suburb</th>
                          <th className="text-right px-3 py-2 font-semibold text-gray-500">Sched.</th>
                          <th className="text-right px-3 py-2 font-semibold text-gray-500">Cleared</th>
                          <th className="text-right px-3 py-2 font-semibold text-gray-500">Rate</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auctionSuburbResults.map((row, idx) => {
                      const rate = Math.round((row.priorSold + row.auctionSold) / row.totalScheduled * 100);
                      const rateColor = rate >= 75 ? 'text-emerald-600' : rate >= 55 ? 'text-amber-600' : 'text-rose-500';
                      return <tr key={row.id} className={`border-b border-gray-50 last:border-b-0 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}>
                              <td className="px-3 py-2.5 font-semibold text-gray-800">{row.suburb}</td>
                              <td className="px-3 py-2.5 text-right text-gray-600 tabular-nums">{row.totalScheduled}</td>
                              <td className="px-3 py-2.5 text-right text-gray-600 tabular-nums">{row.priorSold + row.auctionSold}</td>
                              <td className={`px-3 py-2.5 text-right font-bold tabular-nums ${rateColor}`}>{rate}%</td>
                            </tr>;
                    })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>}
      </AnimatePresence>
    </div>;
};

// ── Upcoming Auctions Section ─────────────────────────────────────
const UpcomingAuctionsSection = () => {
  const [expanded, setExpanded] = useState(true);
  const [activeSuburb, setActiveSuburb] = useState<string>('All');
  const suburbs = ['All', ...Array.from(new Set(upcomingAuctions.map(a => a.suburb)))];
  const filtered = activeSuburb === 'All' ? upcomingAuctions : upcomingAuctions.filter(a => a.suburb === activeSuburb);
  return <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
      <button onClick={() => setExpanded(v => !v)} className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50/50 transition-colors">
        <div className="flex items-center gap-2">
          <Calendar size={15} className="text-violet-500" />
          <h3 className="text-sm font-bold text-gray-900">Upcoming Auctions</h3>
          <span className="text-[10px] font-semibold text-violet-600 bg-violet-50 border border-violet-100 px-2 py-0.5 rounded-full">
            {upcomingAuctions.length} properties
          </span>
        </div>
        {expanded ? <ChevronUp size={15} className="text-gray-400" /> : <ChevronDown size={15} className="text-gray-400" />}
      </button>
      <AnimatePresence initial={false}>
        {expanded && <motion.div initial={{
        height: 0,
        opacity: 0
      }} animate={{
        height: 'auto',
        opacity: 1
      }} exit={{
        height: 0,
        opacity: 0
      }} transition={{
        duration: 0.25
      }} className="overflow-hidden">
            <div className="border-t border-gray-50">
              {/* Suburb filter strip */}
              <div className="flex items-center gap-1.5 px-5 py-3 border-b border-gray-50 overflow-x-auto">
                <MapPin size={11} className="text-gray-400 shrink-0" />
                {suburbs.map(s => <button key={s} onClick={() => setActiveSuburb(s)} className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap transition-all ${activeSuburb === s ? 'bg-violet-600 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                    {s}
                  </button>)}
              </div>

              {/* Cards */}
              <div className="px-5 py-4 grid grid-cols-1 lg:grid-cols-2 gap-3">
                {filtered.map(auction => <div key={auction.id} className="border border-gray-100 rounded-xl p-4 bg-gray-50/50 hover:bg-white hover:shadow-sm transition-all">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">{auction.address}</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[10px] font-semibold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">{auction.suburb}</span>
                          {auction.verified ? <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full"><CheckCircle size={9} /><span>Verified</span></span> : <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded-full"><Clock size={9} /><span>Pending</span></span>}
                          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${auction.source === 'data-process' ? 'text-indigo-600 bg-indigo-50' : 'text-violet-600 bg-violet-50'}`}>
                            {auction.source === 'data-process' ? 'Data Process' : 'AI Agent'}
                          </span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs font-bold text-violet-700">{auction.priceGuide}</p>
                        <div className="flex items-center gap-1 mt-0.5 justify-end">
                          <Calendar size={9} className="text-gray-400" />
                          <span className="text-[10px] text-gray-400">{auction.auctionDate}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-1.5 bg-violet-50/70 rounded-lg px-3 py-2">
                      <Zap size={10} className="text-violet-400 mt-0.5 shrink-0" />
                      <p className="text-[11px] text-violet-800 leading-snug">{auction.recommendation}</p>
                    </div>
                  </div>)}
              </div>

              {/* Data note */}
              <div className="mx-5 mb-4 flex items-center gap-2 px-4 py-2.5 bg-blue-50 rounded-lg border border-blue-100">
                <RefreshCw size={11} className="text-blue-400 shrink-0" />
                <p className="text-[11px] text-blue-700">
                  <strong>Deduplication active</strong> — Auction data from Data Process uploads is matched against AI Agent data by address. Only unique listings displayed.
                </p>
              </div>
            </div>
          </motion.div>}
      </AnimatePresence>
    </div>;
};

// ── Main Component ───────────────────────────────────────────────
export const ReportPage = () => {
  const [activeTab, setActiveTab] = useState('area');
  const [dataMode, setDataMode] = useState<DataMode>('combined');
  const showBusiness = dataMode === 'business' || dataMode === 'combined';
  const showAuction = dataMode === 'auction' || dataMode === 'combined';
  return <div className="flex-1 flex flex-col overflow-hidden">
      <main className="flex-1 overflow-y-auto">

        {/* ── Sticky page header ── */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-900">Report</h2>
            <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2.5 py-0.5 rounded-full">Apr 2026</span>
          </div>
          <div className="flex items-center gap-3">
            <DataModeToggle value={dataMode} onChange={setDataMode} />
            <button className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm shadow-violet-200">
              <FileDown size={15} />
              <span>Save as PDF</span>
            </button>
          </div>
        </div>

        <div className="px-6 py-5 space-y-5">

          {/* Data mode banner */}
          <AnimatePresence mode="wait">
            {dataMode !== 'combined' && <motion.div key={dataMode} initial={{
            opacity: 0,
            y: -8
          }} animate={{
            opacity: 1,
            y: 0
          }} exit={{
            opacity: 0,
            y: -8
          }} className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-[12px] font-medium ${dataMode === 'auction' ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-indigo-50 border-indigo-200 text-indigo-800'}`}>
                <Gavel size={13} className="shrink-0" />
                <span>
                  {dataMode === 'auction' ? 'Viewing Auction data only — business pipeline data is excluded. Showing auction results and upcoming listings.' : 'Viewing Business data only — auction records are excluded. Showing business pipeline analysis only.'}
                </span>
              </motion.div>}
          </AnimatePresence>

          {/* ── Top KPI Row — business only ── */}
          {showBusiness && <motion.div initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.3
        }} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <KpiCard label="Total Records" value="11,605" sub="All segments" color="text-gray-900" />
              <KpiCard label="Sales Transactions" value="5,569" sub="47.99% of total" color="text-violet-600" />
              <KpiCard label="Median Sale Price" value="$1.05M" sub="Avg $1.51M (+44.3%)" color="text-indigo-600" />
              <KpiCard label="Rental Settlements" value="0" sub="High inquiry, no close" color="text-rose-500" />
            </motion.div>}

          {/* ── Auction KPI Row — auction only ── */}
          {showAuction && !showBusiness && <motion.div initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.3
        }} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <KpiCard label="Total Scheduled" value="96" sub="Last week" color="text-gray-900" />
              <KpiCard label="Total Cleared" value="68" sub="Prior + Auction sold" color="text-emerald-600" />
              <KpiCard label="Overall Clearance" value="70.8%" sub="Across all suburbs" color="text-amber-600" />
              <KpiCard label="Upcoming" value="7" sub="Properties this week" color="text-violet-600" />
            </motion.div>}

          {/* ── Executive Insights — business only ── */}
          {showBusiness && <motion.section initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.3,
          delay: 0.06
        }} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <SectionTitle icon={<Zap size={15} />} title="Executive Insights" badge="6 signals" />
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
                <InsightBadge variant="alert" icon={<AlertTriangle size={13} />} text="Zero rental settlements — despite 1,247+ Epping rental inquiries. Critical gap between demand and close." />
                <InsightBadge variant="warning" icon={<TrendingUp size={13} />} text="Sales average ($1.51M) runs 44.3% above median — driven by a $9M outlier and 12% of sales exceeding $3M." />
                <InsightBadge variant="success" icon={<MapPin size={13} />} text="Epping leads in both sales volume (64.0 avg/suburb) and rental inquiries — ideal dual-market expansion node." />
                <InsightBadge variant="info" icon={<Users size={13} />} text="Deep-service clients convert at 93% recommendation rate vs only 16% for light-service — upsell lever identified." />
                <InsightBadge variant="success" icon={<TrendingUp size={13} />} text="NSW dominates: 38.2% of rental inquiries + highest sales volume — prioritise northern Sydney for resources." />
                <InsightBadge variant="warning" icon={<ChevronRight size={13} />} text="Landlord lifecycle gap: 5,569 sales clients with zero post-purchase tenancy placement — untapped recurring revenue." />
              </div>
            </motion.section>}

          {/* ── Market Summary — business only ── */}
          {showBusiness && <motion.div initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.3,
          delay: 0.09
        }}>
              <MarketSummarySection />
            </motion.div>}

          {/* ── Auction Results + Upcoming — auction and combined only ── */}
          {showAuction && <motion.div initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.3,
          delay: showBusiness ? 0.12 : 0.06
        }} className="space-y-5">
              <AuctionResultsSection />
              <UpcomingAuctionsSection />
            </motion.div>}

          {/* ── Analytics Tabs Section — business only ── */}
          {showBusiness && <motion.section initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.3,
          delay: 0.15
        }}>
              {/* Tab navigation — outside the content card, full-width */}
              <div className="bg-white rounded-t-xl border border-gray-100 shadow-sm border-b-0">
                <div className="grid grid-cols-5 border-b border-gray-100">
                  {analysisTabs.map(tab => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`py-3.5 text-xs font-medium transition-all duration-200 border-b-2 ${activeTab === tab.id ? 'text-violet-700 border-violet-500 font-semibold bg-violet-50/60' : 'text-gray-500 border-transparent hover:text-gray-700 hover:bg-gray-50'}`}>
                      {tab.label}
                    </button>)}
                </div>
              </div>

              {/* Tab content card — separate from tab bar */}
              <div className="bg-white rounded-b-xl border border-t-0 border-gray-100 shadow-sm">
                <div className="p-6">
                  <AnimatePresence mode="wait">

                    {/* ── AREA ANALYSIS ── */}
                    {activeTab === 'area' && <motion.div key="area" initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} exit={{
                  opacity: 0
                }} transition={{
                  duration: 0.2
                }} className="space-y-5">
                        <div className="grid grid-cols-3 gap-4">
                          <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                            <p className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider mb-1">Top Suburb</p>
                            <p className="text-lg font-bold text-indigo-700">Parramatta</p>
                            <p className="text-[11px] text-indigo-500 mt-0.5">690 clients — #1 overall</p>
                          </div>
                          <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                            <p className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider mb-1">Top Property Type</p>
                            <p className="text-lg font-bold text-emerald-700">Apartment</p>
                            <p className="text-[11px] text-emerald-500 mt-0.5">71.15% of all listings</p>
                          </div>
                          <div className="bg-violet-50 rounded-xl p-4 border border-violet-100">
                            <p className="text-[11px] font-semibold text-violet-400 uppercase tracking-wider mb-1">NSW Share</p>
                            <p className="text-lg font-bold text-violet-700">38.2%</p>
                            <p className="text-[11px] text-violet-500 mt-0.5">of all rental inquiries</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                          <ChartCard title="Top 10 Suburbs by Client Count">
                            <div style={{
                        height: 240
                      }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={suburbData} margin={{
                            top: 10,
                            right: 8,
                            left: -10,
                            bottom: 44
                          }}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                                  <XAxis dataKey="suburb" axisLine={false} tickLine={false} tick={{
                              fill: '#9ca3af',
                              fontSize: 10
                            }} angle={-35} textAnchor="end" interval={0} />
                                  <YAxis axisLine={false} tickLine={false} tick={{
                              fill: '#9ca3af',
                              fontSize: 11
                            }} />
                                  <Tooltip cursor={cursorStyle} contentStyle={tooltipStyle} />
                                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                                    {suburbData.map((entry, index) => <Cell key={entry.suburb} fill={index % 3 === 0 ? '#a5b4fc' : index % 3 === 1 ? '#34d399' : '#818cf8'} />)}
                                  </Bar>
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          </ChartCard>
                          <ChartCard title="Property Types by State (%)">
                            <div className="flex items-center gap-4">
                              <div style={{
                          width: 180,
                          height: 210,
                          flexShrink: 0
                        }}>
                                <ResponsiveContainer width="100%" height="100%">
                                  <PieChart>
                                    <Pie data={propertyTypeData} cx="50%" cy="50%" outerRadius={85} dataKey="value" labelLine={false} label={renderPieLabel}>
                                      {propertyTypeData.map(entry => <Cell key={entry.name} fill={entry.color} />)}
                                    </Pie>
                                  </PieChart>
                                </ResponsiveContainer>
                              </div>
                              <div className="grid grid-cols-1 gap-1.5 flex-1">
                                {propertyTypeData.map(pt => <div key={pt.name} className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-1.5 min-w-0">
                                      <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{
                                backgroundColor: pt.color
                              }} aria-hidden="true" />
                                      <span className="text-[11px] text-gray-600 truncate">{pt.name}</span>
                                    </div>
                                    <span className="text-[11px] font-semibold text-gray-700 tabular-nums shrink-0">{pt.value}%</span>
                                  </div>)}
                              </div>
                            </div>
                          </ChartCard>
                        </div>
                        <ChartCard title="Transaction Volume by State & Type">
                          <div style={{
                      height: 240
                    }}>
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={stateTransactionData} margin={{
                          top: 10,
                          right: 20,
                          left: -10,
                          bottom: 0
                        }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                                <XAxis dataKey="state" axisLine={false} tickLine={false} tick={{
                            fill: '#9ca3af',
                            fontSize: 12
                          }} />
                                <YAxis axisLine={false} tickLine={false} tick={{
                            fill: '#9ca3af',
                            fontSize: 11
                          }} />
                                <Tooltip cursor={cursorStyle} contentStyle={tooltipStyle} />
                                <Legend wrapperStyle={{
                            fontSize: 12,
                            paddingTop: 10
                          }} />
                                <Bar dataKey="sales" name="Sales" fill="#a5b4fc" radius={[3, 3, 0, 0]} />
                                <Bar dataKey="rental" name="Rental" fill="#34d399" radius={[3, 3, 0, 0]} />
                                <Bar dataKey="consultation" name="Consultation" fill="#67e8f9" radius={[3, 3, 0, 0]} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </ChartCard>
                      </motion.div>}

                    {/* ── CLIENT SERVICE ANALYSIS ── */}
                    {activeTab === 'client' && <motion.div key="client" initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} exit={{
                  opacity: 0
                }} transition={{
                  duration: 0.2
                }} className="space-y-5">
                        <div className="grid grid-cols-3 gap-4">
                          <div className="bg-violet-50 rounded-xl p-4 border border-violet-100">
                            <p className="text-[11px] font-semibold text-violet-400 uppercase tracking-wider mb-1">Cold Calls</p>
                            <p className="text-lg font-bold text-violet-700">120</p>
                            <p className="text-[11px] text-violet-500 mt-0.5">top of funnel</p>
                          </div>
                          <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                            <p className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider mb-1">Good Recommendation</p>
                            <p className="text-lg font-bold text-emerald-700">69.76%</p>
                            <p className="text-[11px] text-emerald-500 mt-0.5">positive outcomes</p>
                          </div>
                          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                            <p className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider mb-1">Cold → Sign</p>
                            <p className="text-lg font-bold text-amber-700">26%</p>
                            <p className="text-[11px] text-amber-500 mt-0.5">overall conversion</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                          <ChartCard title="Service Type Distribution">
                            <div className="flex flex-col items-center">
                              <svg width={280} height={240} viewBox="0 0 280 240" className="overflow-visible">
                                {/* Cold Call tier */}
                                <polygon points="20,10 260,10 230,80 50,80" fill="#A78BFA" />
                                <text x="140" y="38" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">Cold Call</text>
                                <text x="140" y="58" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600" opacity="0.95">120 · 100%</text>

                                {/* Warm Call tier */}
                                <polygon points="50,85 230,85 200,155 80,155" fill="#6C5CE7" />
                                <text x="140" y="113" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">Warm Call</text>
                                <text x="140" y="133" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600" opacity="0.95">74 · 62%</text>

                                {/* Sign tier */}
                                <polygon points="80,160 200,160 170,230 110,230" fill="#4C1D95" />
                                <text x="140" y="188" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="700">Sign</text>
                                <text x="140" y="208" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600" opacity="0.95">31 · 26%</text>

                                {/* Conversion labels on right */}
                                <text x="266" y="86" textAnchor="start" fill="#6b7280" fontSize="10" fontWeight="600">62%</text>
                                <text x="266" y="98" textAnchor="start" fill="#9ca3af" fontSize="9">conversion</text>

                                <text x="266" y="161" textAnchor="start" fill="#6b7280" fontSize="10" fontWeight="600">42%</text>
                                <text x="266" y="173" textAnchor="start" fill="#9ca3af" fontSize="9">conversion</text>
                              </svg>
                              <div className="flex items-center justify-center gap-4 mt-4">
                                <div className="flex items-center gap-1.5">
                                  <span className="w-3 h-3 rounded-sm" style={{
                              backgroundColor: '#A78BFA'
                            }} aria-hidden="true" />
                                  <span className="text-[11px] text-gray-600">Cold Call</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <span className="w-3 h-3 rounded-sm" style={{
                              backgroundColor: '#6C5CE7'
                            }} aria-hidden="true" />
                                  <span className="text-[11px] text-gray-600">Warm Call</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <span className="w-3 h-3 rounded-sm" style={{
                              backgroundColor: '#4C1D95'
                            }} aria-hidden="true" />
                                  <span className="text-[11px] text-gray-600">Sign</span>
                                </div>
                              </div>
                            </div>
                          </ChartCard>
                          <ChartCard title="Recommendation Quality">
                            <div className="flex items-center gap-6">
                              <div style={{
                          width: 170,
                          height: 190,
                          flexShrink: 0
                        }}>
                                <ResponsiveContainer width="100%" height="100%">
                                  <PieChart>
                                    <Pie data={recommendationStatusData} cx="50%" cy="50%" outerRadius={78} dataKey="value" labelLine={false} label={renderPieLabel}>
                                      {recommendationStatusData.map(entry => <Cell key={entry.name} fill={entry.color} />)}
                                    </Pie>
                                  </PieChart>
                                </ResponsiveContainer>
                              </div>
                              <div className="flex flex-col gap-4 flex-1">
                                {recommendationStatusData.map(item => <div key={item.name} className="flex flex-col gap-1.5">
                                    <div className="flex items-center justify-between">
                                      <div className="flex items-center gap-2">
                                        <span className="w-3 h-3 rounded-sm" style={{
                                  backgroundColor: item.color
                                }} aria-hidden="true" />
                                        <span className="text-xs font-medium text-gray-700">{item.name}</span>
                                      </div>
                                      <span className="text-sm font-bold text-gray-900">{item.value}%</span>
                                    </div>
                                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                      <div className="h-full rounded-full" style={{
                                width: `${item.value}%`,
                                backgroundColor: item.color
                              }} />
                                    </div>
                                  </div>)}
                              </div>
                            </div>
                          </ChartCard>
                        </div>
                        <ChartCard title="Recommendation Rate by Service Type (%)">
                          <div className="flex justify-end gap-4 mb-3">
                            <div className="flex items-center gap-1.5">
                              <span className="w-3 h-3 rounded-sm bg-[#a5b4fc]" aria-hidden="true" />
                              <span className="text-xs text-gray-500">With Recommendations</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className="w-3 h-3 rounded-sm bg-[#34d399]" aria-hidden="true" />
                              <span className="text-xs text-gray-500">Without Recommendations</span>
                            </div>
                          </div>
                          <div style={{
                      height: 220
                    }}>
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={connectionVsRecData} margin={{
                          top: 20,
                          right: 20,
                          left: -10,
                          bottom: 0
                        }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                                <XAxis dataKey="type" axisLine={false} tickLine={false} tick={{
                            fill: '#9ca3af',
                            fontSize: 12
                          }} />
                                <YAxis axisLine={false} tickLine={false} tick={{
                            fill: '#9ca3af',
                            fontSize: 11
                          }} domain={[0, 110]} ticks={[0, 25, 50, 75, 100]} tickFormatter={(v: number) => `${v}%`} />
                                <Tooltip cursor={cursorStyle} contentStyle={tooltipStyle} formatter={(v: number) => `${v}%`} />
                                <Bar dataKey="withRec" name="With Recommendations" fill="#a5b4fc" radius={[4, 4, 0, 0]} label={{
                            position: 'top',
                            fontSize: 11,
                            fill: '#6b7280',
                            formatter: (v: number) => `${v}%`
                          }} />
                                <Bar dataKey="withoutRec" name="Without Recommendations" fill="#34d399" radius={[4, 4, 0, 0]} label={{
                            position: 'top',
                            fontSize: 11,
                            fill: '#6b7280',
                            formatter: (v: number) => `${v}%`
                          }} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </ChartCard>
                      </motion.div>}

                    {/* ── LISTING ANALYSIS ── */}
                    {activeTab === 'listing' && <motion.div key="listing" initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} exit={{
                  opacity: 0
                }} transition={{
                  duration: 0.2
                }} className="space-y-5">
                        <div className="grid grid-cols-3 gap-4">
                          <div className="bg-violet-50 rounded-xl p-4 border border-violet-100">
                            <p className="text-[11px] font-semibold text-violet-400 uppercase tracking-wider mb-1">Top Transaction</p>
                            <p className="text-lg font-bold text-violet-700">Private Sale</p>
                            <p className="text-[11px] text-violet-500 mt-0.5">68% of all transactions</p>
                          </div>
                          <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                            <p className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider mb-1">Price Sweet Spot</p>
                            <p className="text-lg font-bold text-indigo-700">500K–1M</p>
                            <p className="text-[11px] text-indigo-500 mt-0.5">175 listings — highest volume</p>
                          </div>
                          <div className="bg-rose-50 rounded-xl p-4 border border-rose-100">
                            <p className="text-[11px] font-semibold text-rose-400 uppercase tracking-wider mb-1">Premium (3M+)</p>
                            <p className="text-lg font-bold text-rose-700">3 listings</p>
                            <p className="text-[11px] text-rose-500 mt-0.5">incl. $9M outlier sale</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                          <ChartCard title="Property Type Distribution (%)">
                            <div style={{
                        height: 230
                      }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie data={listingPropertyTypeData} cx="50%" cy="50%" outerRadius={85} dataKey="value" labelLine={false} label={renderPieLabel}>
                                    {listingPropertyTypeData.map(entry => <Cell key={entry.name} fill={entry.color} />)}
                                  </Pie>
                                  <Legend wrapperStyle={{
                              fontSize: 10,
                              paddingTop: 8
                            }} iconSize={9} iconType="square" />
                                </PieChart>
                              </ResponsiveContainer>
                            </div>
                          </ChartCard>
                          <ChartCard title="Transaction Type Mix (%)">
                            <div style={{
                        height: 230
                      }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                  <Pie data={transactionTypeDistData} cx="50%" cy="50%" outerRadius={85} dataKey="value" labelLine={false} label={renderPieLabel}>
                                    {transactionTypeDistData.map(entry => <Cell key={entry.name} fill={entry.color} />)}
                                  </Pie>
                                  <Legend wrapperStyle={{
                              fontSize: 11,
                              paddingTop: 8
                            }} iconSize={10} iconType="square" />
                                </PieChart>
                              </ResponsiveContainer>
                            </div>
                          </ChartCard>
                        </div>
                        <ChartCard title="Price Range Distribution — Listing Count">
                          <div style={{
                      height: 230
                    }}>
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={priceRangeData} margin={{
                          top: 20,
                          right: 20,
                          left: -10,
                          bottom: 0
                        }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{
                            fill: '#9ca3af',
                            fontSize: 11
                          }} />
                                <YAxis axisLine={false} tickLine={false} tick={{
                            fill: '#9ca3af',
                            fontSize: 11
                          }} />
                                <Tooltip cursor={cursorStyle} contentStyle={tooltipStyle} />
                                <Bar dataKey="count" radius={[4, 4, 0, 0]} label={{
                            position: 'top',
                            fontSize: 11,
                            fill: '#6b7280'
                          }}>
                                  {priceRangeData.map(entry => <Cell key={entry.range} fill={entry.color} />)}
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </ChartCard>
                        <ChartCard title="Transaction Type × Property Type">
                          <div style={{
                      height: 200
                    }}>
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={transactionVsPropertyData} margin={{
                          top: 10,
                          right: 20,
                          left: -10,
                          bottom: 0
                        }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                                <XAxis dataKey="propertyType" axisLine={false} tickLine={false} tick={{
                            fill: '#9ca3af',
                            fontSize: 12
                          }} />
                                <YAxis axisLine={false} tickLine={false} tick={{
                            fill: '#9ca3af',
                            fontSize: 11
                          }} />
                                <Tooltip cursor={cursorStyle} contentStyle={tooltipStyle} />
                                <Legend wrapperStyle={{
                            fontSize: 12,
                            paddingTop: 10
                          }} />
                                <Bar dataKey="lease" name="Lease" fill="#c084fc" radius={[3, 3, 0, 0]} />
                                <Bar dataKey="auction" name="Auction" fill="#a78bfa" radius={[3, 3, 0, 0]} />
                                <Bar dataKey="privateSale" name="Private Sale" fill="#7c3aed" radius={[3, 3, 0, 0]} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </ChartCard>
                      </motion.div>}

                    {/* ── AGENT PERFORMANCE ── */}
                    {activeTab === 'agent' && <motion.div key="agent" initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} exit={{
                  opacity: 0
                }} transition={{
                  duration: 0.2
                }} className="space-y-5">
                        <div className="grid grid-cols-3 gap-4">
                          <div className="bg-violet-50 rounded-xl p-4 border border-violet-100">
                            <p className="text-[11px] font-semibold text-violet-400 uppercase tracking-wider mb-1">#1 Agent</p>
                            <p className="text-lg font-bold text-violet-700">Amy Hu</p>
                            <p className="text-[11px] text-violet-500 mt-0.5">2,605 clients managed</p>
                          </div>
                          <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                            <p className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider mb-1">Top House Agent</p>
                            <p className="text-lg font-bold text-indigo-700">Tristan Lin</p>
                            <p className="text-[11px] text-indigo-500 mt-0.5">41 house listings</p>
                          </div>
                          <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                            <p className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider mb-1">Max Private Sales</p>
                            <p className="text-lg font-bold text-emerald-700">John Doe</p>
                            <p className="text-[11px] text-emerald-500 mt-0.5">6 private sales — team high</p>
                          </div>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
                          <div className="px-5 py-4 border-b border-gray-50">
                            <p className="text-[13px] font-semibold text-gray-700">Agent Leaderboard — Client Count</p>
                          </div>
                          <div className="divide-y divide-gray-50">
                            {agentClientData.map((row, idx) => <div key={row.agent} className="flex items-center px-5 py-3 gap-4">
                                <span className={`text-xs font-bold w-6 shrink-0 tabular-nums ${idx === 0 ? 'text-violet-600' : 'text-gray-300'}`}>
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span className="text-sm font-medium text-gray-800 flex-1">{row.agent}</span>
                                <div className="flex items-center gap-3 flex-1">
                                  <div className="h-2 bg-gray-100 rounded-full flex-1 overflow-hidden">
                                    <div className="h-full rounded-full bg-violet-400" style={{
                              width: `${row.count / 2605 * 100}%`
                            }} />
                                  </div>
                                  <span className="text-sm font-bold text-gray-700 tabular-nums w-12 text-right">{row.count.toLocaleString()}</span>
                                </div>
                              </div>)}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                          <ChartCard title="Agent × Property Type Specialisation">
                            <div style={{
                        height: 260
                      }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={agentPropertyData} layout="vertical" margin={{
                            top: 0,
                            right: 50,
                            left: 90,
                            bottom: 0
                          }}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />
                                  <XAxis type="number" axisLine={false} tickLine={false} tick={{
                              fill: '#9ca3af',
                              fontSize: 11
                            }} />
                                  <YAxis type="category" dataKey="agent" axisLine={false} tickLine={false} tick={{
                              fill: '#6b7280',
                              fontSize: 11
                            }} width={85} />
                                  <Tooltip cursor={cursorStyle} contentStyle={tooltipStyle} />
                                  <Legend wrapperStyle={{
                              fontSize: 12,
                              paddingTop: 8
                            }} />
                                  <Bar dataKey="apartment" name="Apartment" fill="#c084fc" radius={[0, 3, 3, 0]} label={{
                              position: 'right',
                              fontSize: 11,
                              fill: '#6b7280'
                            }} />
                                  <Bar dataKey="house" name="House" fill="#818cf8" radius={[0, 3, 3, 0]} label={{
                              position: 'right',
                              fontSize: 11,
                              fill: '#6b7280'
                            }} />
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          </ChartCard>
                          <ChartCard title="Agent × Transaction Type">
                            <div style={{
                        height: 260
                      }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={agentTransactionData} layout="vertical" margin={{
                            top: 0,
                            right: 50,
                            left: 80,
                            bottom: 0
                          }}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" horizontal={false} />
                                  <XAxis type="number" axisLine={false} tickLine={false} tick={{
                              fill: '#9ca3af',
                              fontSize: 11
                            }} />
                                  <YAxis type="category" dataKey="agent" axisLine={false} tickLine={false} tick={{
                              fill: '#6b7280',
                              fontSize: 11
                            }} width={75} />
                                  <Tooltip cursor={cursorStyle} contentStyle={tooltipStyle} />
                                  <Legend wrapperStyle={{
                              fontSize: 12,
                              paddingTop: 8
                            }} />
                                  <Bar dataKey="lease" name="Lease" fill="#c084fc" radius={[0, 3, 3, 0]} label={{
                              position: 'right',
                              fontSize: 11,
                              fill: '#6b7280'
                            }} />
                                  <Bar dataKey="auction" name="Auction" fill="#a78bfa" radius={[0, 3, 3, 0]} label={{
                              position: 'right',
                              fontSize: 11,
                              fill: '#6b7280'
                            }} />
                                  <Bar dataKey="privateSale" name="Private Sale" fill="#7c3aed" radius={[0, 3, 3, 0]} label={{
                              position: 'right',
                              fontSize: 11,
                              fill: '#6b7280'
                            }} />
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          </ChartCard>
                        </div>
                      </motion.div>}

                    {/* ── TIME TREND ── */}
                    {activeTab === 'time' && <motion.div key="time" initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} exit={{
                  opacity: 0
                }} transition={{
                  duration: 0.2
                }} className="space-y-5">
                        <div className="grid grid-cols-3 gap-4">
                          <div className="bg-violet-50 rounded-xl p-4 border border-violet-100">
                            <p className="text-[11px] font-semibold text-violet-400 uppercase tracking-wider mb-1">Peak Day Count</p>
                            <p className="text-lg font-bold text-violet-700">65</p>
                            <p className="text-[11px] text-violet-500 mt-0.5">04-04 — highest daily volume</p>
                          </div>
                          <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                            <p className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider mb-1">Peak Week</p>
                            <p className="text-lg font-bold text-indigo-700">WK.09</p>
                            <p className="text-[11px] text-indigo-500 mt-0.5">404 requests — top week</p>
                          </div>
                          <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                            <p className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider mb-1">Peak Hour</p>
                            <p className="text-lg font-bold text-amber-700">16:00</p>
                            <p className="text-[11px] text-amber-500 mt-0.5">highest cross-type volume</p>
                          </div>
                        </div>
                        <ChartCard title="Daily Client Activity (Mar 27 – Apr 05)">
                          <div style={{
                      height: 260
                    }}>
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={timeTrendData} margin={{
                          top: 20,
                          right: 20,
                          left: -10,
                          bottom: 0
                        }}>
                                <defs>
                                  <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#c4b5fd" stopOpacity={0.35} />
                                    <stop offset="95%" stopColor="#c4b5fd" stopOpacity={0.02} />
                                  </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{
                            fill: '#9ca3af',
                            fontSize: 11
                          }} />
                                <YAxis axisLine={false} tickLine={false} tick={{
                            fill: '#9ca3af',
                            fontSize: 11
                          }} domain={[0, 80]} />
                                <Tooltip cursor={{
                            stroke: '#a78bfa',
                            strokeWidth: 1
                          }} contentStyle={tooltipStyle} formatter={(v: number) => [v, 'Requests']} />
                                <Area type="monotone" dataKey="value" stroke="#a78bfa" strokeWidth={2.5} fill="url(#trendGrad)" dot={{
                            r: 3.5,
                            fill: '#a78bfa',
                            stroke: '#fff',
                            strokeWidth: 2
                          }} activeDot={{
                            r: 6,
                            fill: '#7c3aed',
                            stroke: '#fff',
                            strokeWidth: 2
                          }} />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </ChartCard>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                          <ChartCard title="Weekly Request Volume">
                            <div style={{
                        height: 240
                      }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={weeklyRequestData} margin={{
                            top: 20,
                            right: 8,
                            left: -10,
                            bottom: 0
                          }}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                                  <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{
                              fill: '#9ca3af',
                              fontSize: 10
                            }} />
                                  <YAxis axisLine={false} tickLine={false} tick={{
                              fill: '#9ca3af',
                              fontSize: 11
                            }} domain={[0, 480]} ticks={[0, 120, 240, 360, 480]} />
                                  <Tooltip cursor={cursorStyle} contentStyle={tooltipStyle} />
                                  <Bar dataKey="count" radius={[4, 4, 0, 0]} label={{
                              position: 'top',
                              fontSize: 11,
                              fill: '#6b7280'
                            }}>
                                    {weeklyRequestData.map(entry => <Cell key={entry.week} fill={entry.color} />)}
                                  </Bar>
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          </ChartCard>
                          <ChartCard title="Hourly Request Breakdown by Type">
                            <div style={{
                        height: 240
                      }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={hourlyRequestData} margin={{
                            top: 10,
                            right: 8,
                            left: -10,
                            bottom: 0
                          }} barSize={6}>
                                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                                  <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{
                              fill: '#9ca3af',
                              fontSize: 10
                            }} />
                                  <YAxis axisLine={false} tickLine={false} tick={{
                              fill: '#9ca3af',
                              fontSize: 11
                            }} domain={[0, 6]} ticks={[0, 2, 4, 6]} />
                                  <Tooltip cursor={cursorStyle} contentStyle={tooltipStyle} />
                                  <Legend wrapperStyle={{
                              fontSize: 11,
                              paddingTop: 8
                            }} iconSize={8} />
                                  <Bar dataKey="sales" name="Sales" fill="#a5b4fc" radius={[3, 3, 0, 0]} />
                                  <Bar dataKey="rental" name="Rental" fill="#34d399" radius={[3, 3, 0, 0]} />
                                  <Bar dataKey="consultation" name="Consultation" fill="#818cf8" radius={[3, 3, 0, 0]} />
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          </ChartCard>
                        </div>
                      </motion.div>}

                  </AnimatePresence>
                </div>
              </div>
            </motion.section>}

        </div>
      </main>
    </div>;
};