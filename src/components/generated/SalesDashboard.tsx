import React, { useState } from 'react';
import { Home, MessageSquare, Bell, HelpCircle, TrendingUp, TrendingDown, Users, Building2, HandshakeIcon, ChevronLeft, ChevronRight, ChevronDown, Download, ArrowUpDown, Package, Filter, SlidersHorizontal, FileText, Bell as BellIcon, Tag, BarChart2, Search, Star, MessageCircle, UserCheck, Mail, List, X, Send, Save, Sparkles, Check, FolderOpen, LogOut } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, Cell, LabelList, PieChart, Pie, Legend } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
type Page = 'home' | 'report' | 'client-touch';
type NavItemDef = {
  id: Page;
  icon: React.ReactNode;
  label: string;
};
type StatCard = {
  title: string;
  value: string;
  change: string;
  changeType: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  iconBg: string;
};
type ReportStatCard = {
  title: string;
  value: string;
  change: string;
  changeType: 'up' | 'down';
  icon: React.ReactNode;
  iconBg: string;
};
type AgentPerformance = {
  rank: number;
  name: string;
  deals: number;
  gmv: string;
  color: string;
};
type PieDataPoint = {
  name: string;
  value: number;
  color: string;
};
type SuburbRanking = {
  rank: number;
  name: string;
  count: number;
  color: string;
};
type TransactionRow = {
  id: number;
  suburb: string;
  status: string;
  daysOnMarket: number;
  onMarketDate: string;
  address: string;
  bed: number;
  bath: number;
  car: number;
  landsize: string;
  floorsize: string;
  price: string;
  auctionDate: string;
  saleDate: string;
  txType: string;
  propertyType: string;
  agency: string;
  agent: string;
};
type GmvTrendPoint = {
  date: string;
  value: number;
};
type ServiceLevel = 'Deep Service' | 'Light Service';
type ClientType = 'rent' | 'buyer';
type TransactionType = 'All' | 'rent' | 'buyer';
type SortField = 'Deadline' | 'Date' | 'Name';
type ClientCard = {
  id: string;
  name: string;
  type: ClientType;
  address: string;
  date: string;
  recommendations: number;
  service: ServiceLevel;
  email: string;
  mobile: string;
};
const navItemDefs: NavItemDef[] = [{
  id: 'home',
  icon: <Home size={18} />,
  label: 'Home'
}, {
  id: 'report',
  icon: <FileText size={18} />,
  label: 'Report'
}, {
  id: 'client-touch',
  icon: <MessageSquare size={18} />,
  label: 'Client Touch'
}];
const statCards: StatCard[] = [{
  title: 'Client request',
  value: '278',
  change: '0.2% Down from last week',
  changeType: 'down',
  icon: <Users size={22} className="text-violet-500" />,
  iconBg: 'bg-violet-100'
}, {
  title: 'New listing',
  value: '29',
  change: '0.6% Up from last week',
  changeType: 'up',
  icon: <Building2 size={22} className="text-amber-500" />,
  iconBg: 'bg-amber-100'
}, {
  title: 'Transaction',
  value: '0',
  change: '0.0% Up from last week',
  changeType: 'up',
  icon: <HandshakeIcon size={22} className="text-emerald-500" />,
  iconBg: 'bg-emerald-100'
}];
const reportStatCards: ReportStatCard[] = [{
  title: 'Total Sales GMV',
  value: '$8.24M',
  change: '12.3% Up from last week',
  changeType: 'up',
  icon: <BarChart2 size={22} className="text-emerald-500" />,
  iconBg: 'bg-emerald-100'
}, {
  title: 'Deals Closed',
  value: '14',
  change: '27.3% Up from last week',
  changeType: 'up',
  icon: <HandshakeIcon size={22} className="text-orange-500" />,
  iconBg: 'bg-orange-100'
}, {
  title: 'New Leads',
  value: '11',
  change: '175.0% Up from last week',
  changeType: 'up',
  icon: <BellIcon size={22} className="text-blue-400" />,
  iconBg: 'bg-blue-100'
}, {
  title: 'Mid-price of Sales',
  value: '$1.38M',
  change: '8.5% Up from last week',
  changeType: 'up',
  icon: <Tag size={22} className="text-violet-400" />,
  iconBg: 'bg-violet-100'
}];
const requestTrendData = [{
  date: '03-30',
  value: 48
}, {
  date: '03-31',
  value: 46
}, {
  date: '04-01',
  value: 30
}, {
  date: '04-02',
  value: 42
}, {
  date: '04-03',
  value: 45
}, {
  date: '04-04',
  value: 63
}, {
  date: '04-05',
  value: 44
}];
const transactionTrendData = [{
  date: '03-30',
  value: 0
}, {
  date: '03-31',
  value: 0
}, {
  date: '04-01',
  value: 0
}, {
  date: '04-02',
  value: 0
}, {
  date: '04-03',
  value: 0
}, {
  date: '04-04',
  value: 0
}, {
  date: '04-05',
  value: 0
}];
const gmvTrendData: GmvTrendPoint[] = [{
  date: '03-30',
  value: 920000
}, {
  date: '03-31',
  value: 1150000
}, {
  date: '04-01',
  value: 780000
}, {
  date: '04-02',
  value: 1420000
}, {
  date: '04-03',
  value: 1680000
}, {
  date: '04-04',
  value: 1290000
}, {
  date: '04-06',
  value: 2030000
}];
const newListingRanking: SuburbRanking[] = [{
  rank: 1,
  name: 'St Ives',
  count: 6,
  color: '#ef4444'
}, {
  rank: 2,
  name: 'St Ives Chase',
  count: 3,
  color: '#f97316'
}, {
  rank: 3,
  name: 'Zetland',
  count: 3,
  color: '#22c55e'
}, {
  rank: 4,
  name: 'Hurstville',
  count: 2,
  color: '#3b82f6'
}, {
  rank: 5,
  name: 'Rosebery',
  count: 2,
  color: '#8b5cf6'
}, {
  rank: 6,
  name: 'Kingsford',
  count: 1,
  color: '#6366f1'
}];
const sampleTableData: TransactionRow[] = [{
  id: 1,
  suburb: 'St Ives',
  status: 'Active',
  daysOnMarket: 14,
  onMarketDate: '2026-03-22',
  address: '12 Rosedale Rd, St Ives NSW 2075',
  bed: 4,
  bath: 2,
  car: 2,
  landsize: '650 m²',
  floorsize: '280 m²',
  price: '$2,450,000',
  auctionDate: '2026-04-12',
  saleDate: '',
  txType: 'Sale',
  propertyType: 'House',
  agency: 'McConnell Bourn',
  agent: 'Sofia Qu'
}, {
  id: 2,
  suburb: 'Zetland',
  status: 'Sold',
  daysOnMarket: 8,
  onMarketDate: '2026-03-28',
  address: '305/15 Joynton Ave, Zetland NSW 2017',
  bed: 2,
  bath: 2,
  car: 1,
  landsize: '—',
  floorsize: '85 m²',
  price: '$920,000',
  auctionDate: '',
  saleDate: '2026-04-05',
  txType: 'Sale',
  propertyType: 'Apartment',
  agency: 'McConnell Bourn',
  agent: 'Leo Liu'
}, {
  id: 3,
  suburb: 'Hurstville',
  status: 'Active',
  daysOnMarket: 21,
  onMarketDate: '2026-03-15',
  address: '8 Forest Rd, Hurstville NSW 2220',
  bed: 3,
  bath: 1,
  car: 1,
  landsize: '420 m²',
  floorsize: '160 m²',
  price: '$1,350,000',
  auctionDate: '2026-04-19',
  saleDate: '',
  txType: 'Auction',
  propertyType: 'House',
  agency: 'McConnell Bourn',
  agent: 'Sofia Qu'
}, {
  id: 4,
  suburb: 'Rosebery',
  status: 'Active',
  daysOnMarket: 5,
  onMarketDate: '2026-04-01',
  address: '42/1 Dunning Ave, Rosebery NSW 2018',
  bed: 2,
  bath: 1,
  car: 1,
  landsize: '—',
  floorsize: '72 m²',
  price: '$780,000',
  auctionDate: '',
  saleDate: '',
  txType: 'Rent',
  propertyType: 'Unit',
  agency: 'McConnell Bourn',
  agent: 'Leo Liu'
}, {
  id: 5,
  suburb: 'St Ives Chase',
  status: 'Withdrawn',
  daysOnMarket: 33,
  onMarketDate: '2026-03-03',
  address: '6 Gilroy Rd, St Ives Chase NSW 2075',
  bed: 5,
  bath: 3,
  car: 2,
  landsize: '890 m²',
  floorsize: '380 m²',
  price: '$3,100,000',
  auctionDate: '',
  saleDate: '',
  txType: 'Sale',
  propertyType: 'House',
  agency: 'McConnell Bourn',
  agent: 'Sofia Qu'
}, {
  id: 6,
  suburb: 'Kingsford',
  status: 'Sold',
  daysOnMarket: 11,
  onMarketDate: '2026-03-25',
  address: '14/10 Rainbow St, Kingsford NSW 2032',
  bed: 1,
  bath: 1,
  car: 0,
  landsize: '—',
  floorsize: '48 m²',
  price: '$620,000',
  auctionDate: '',
  saleDate: '2026-04-04',
  txType: 'Sale',
  propertyType: 'Studio',
  agency: 'McConnell Bourn',
  agent: 'Leo Liu'
}, {
  id: 7,
  suburb: 'St Ives',
  status: 'Active',
  daysOnMarket: 7,
  onMarketDate: '2026-03-29',
  address: '28 Boundary Rd, St Ives NSW 2075',
  bed: 3,
  bath: 2,
  car: 2,
  landsize: '550 m²',
  floorsize: '210 m²',
  price: '$1,980,000',
  auctionDate: '2026-04-26',
  saleDate: '',
  txType: 'Auction',
  propertyType: 'House',
  agency: 'McConnell Bourn',
  agent: 'Sofia Qu'
}, {
  id: 8,
  suburb: 'Zetland',
  status: 'Active',
  daysOnMarket: 3,
  onMarketDate: '2026-04-03',
  address: '202/9 Mckeon St, Zetland NSW 2017',
  bed: 2,
  bath: 2,
  car: 1,
  landsize: '—',
  floorsize: '90 m²',
  price: '$1,050,000',
  auctionDate: '',
  saleDate: '',
  txType: 'Sale',
  propertyType: 'Apartment',
  agency: 'McConnell Bourn',
  agent: 'Leo Liu'
}, {
  id: 9,
  suburb: 'Hurstville',
  status: 'Sold',
  daysOnMarket: 19,
  onMarketDate: '2026-03-17',
  address: '3 Woniora Rd, Hurstville NSW 2220',
  bed: 4,
  bath: 2,
  car: 2,
  landsize: '600 m²',
  floorsize: '240 m²',
  price: '$1,720,000',
  auctionDate: '',
  saleDate: '2026-04-04',
  txType: 'Sale',
  propertyType: 'House',
  agency: 'McConnell Bourn',
  agent: 'Sofia Qu'
}];
const tableColumns = [{
  key: 'suburb',
  label: 'Suburb'
}, {
  key: 'status',
  label: 'Status'
}, {
  key: 'daysOnMarket',
  label: 'days_on_market'
}, {
  key: 'onMarketDate',
  label: 'on_market_date'
}, {
  key: 'address',
  label: 'address'
}, {
  key: 'bed',
  label: 'bed'
}, {
  key: 'bath',
  label: 'bath'
}, {
  key: 'car',
  label: 'car'
}, {
  key: 'landsize',
  label: 'landsize'
}, {
  key: 'floorsize',
  label: 'floorsize'
}, {
  key: 'price',
  label: 'price'
}, {
  key: 'auctionDate',
  label: 'auction date'
}, {
  key: 'saleDate',
  label: 'sale_date'
}, {
  key: 'txType',
  label: 'type'
}, {
  key: 'propertyType',
  label: 'property_type'
}, {
  key: 'agency',
  label: 'agency'
}, {
  key: 'agent',
  label: 'agent'
}];
const agentPerformanceData: AgentPerformance[] = [{
  rank: 1,
  name: 'Sofia Qu',
  deals: 8,
  gmv: '$4.92M',
  color: '#ef4444'
}, {
  rank: 2,
  name: 'Leo Liu',
  deals: 6,
  gmv: '$3.32M',
  color: '#f97316'
}];
const propertyTypePieData: PieDataPoint[] = [{
  name: 'House',
  value: 7,
  color: '#8b5cf6'
}, {
  name: 'Apartment',
  value: 4,
  color: '#a78bfa'
}, {
  name: 'Unit',
  value: 2,
  color: '#c4b5fd'
}, {
  name: 'Studio',
  value: 1,
  color: '#ddd6fe'
}];
const priceIntervalPieData: PieDataPoint[] = [{
  name: '$500K–$1M',
  value: 4,
  color: '#10b981'
}, {
  name: '$1M–$1.5M',
  value: 3,
  color: '#34d399'
}, {
  name: '$1.5M–$2M',
  value: 4,
  color: '#6ee7b7'
}, {
  name: '$2M+',
  value: 3,
  color: '#a7f3d0'
}];
const suburbPieData: PieDataPoint[] = [{
  name: 'St Ives',
  value: 5,
  color: '#3b82f6'
}, {
  name: 'Zetland',
  value: 3,
  color: '#60a5fa'
}, {
  name: 'Hurstville',
  value: 3,
  color: '#93c5fd'
}, {
  name: 'Rosebery',
  value: 2,
  color: '#bfdbfe'
}, {
  name: 'Others',
  value: 1,
  color: '#dbeafe'
}];
const rankBgColors = ['bg-red-500', 'bg-orange-500', 'bg-green-500', 'bg-blue-500', 'bg-violet-500', 'bg-indigo-500'];
const emptyPieData = [{
  name: 'empty',
  value: 1
}];
const statusBadgeStyle: Record<string, string> = {
  Active: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  Sold: 'bg-blue-50 text-blue-700 border border-blue-200',
  Withdrawn: 'bg-gray-100 text-gray-500 border border-gray-200',
  Auction: 'bg-amber-50 text-amber-700 border border-amber-200'
};

// ── Custom chart elements ──────────────────────────────────────────────────

const RequestDot = (props: Record<string, unknown>) => {
  const {
    cx,
    cy,
    payload
  } = props as {
    cx: number;
    cy: number;
    payload: {
      value: number;
    };
  };
  const isHighlight = payload.value === 63;
  if (isHighlight) {
    return <g>
        <circle cx={cx} cy={cy} r={8} fill="#a78bfa" stroke="#fff" strokeWidth={2} />
        <text x={cx} y={cy - 14} textAnchor="middle" fill="#7c3aed" fontSize={11} fontWeight={600}>
          {payload.value}
        </text>
      </g>;
  }
  return <circle cx={cx} cy={cy} r={4} fill="#a78bfa" stroke="#fff" strokeWidth={2} />;
};
const RequestTooltipContent = ({
  active,
  payload,
  label
}: Record<string, unknown>) => {
  if (active && (payload as Array<Record<string, unknown>>)?.length) {
    const data = payload as Array<{
      value: number;
    }>;
    return <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-lg">
        <p className="text-xs text-gray-500 mb-1">{label as string}</p>
        <p className="text-sm font-semibold text-gray-800">{data[0].value} requests</p>
      </div>;
  }
  return null;
};
const TransactionBarLabel = (props: Record<string, unknown>) => {
  const {
    x,
    y,
    width,
    value
  } = props as {
    x: number;
    y: number;
    width: number;
    value: number;
  };
  return <g>
      <rect x={x + width / 2 - 12} y={y - 22} width={24} height={18} rx={9} fill="#a78bfa" />
      <text x={x + width / 2} y={y - 10} textAnchor="middle" fill="#fff" fontSize={10} fontWeight={600}>
        {value}
      </text>
    </g>;
};

// ── NoDataIllustration ─────────────────────────────────────────────────────

const NoDataIllustration = () => <div className="flex flex-col items-center justify-center py-10">
    <div className="w-24 h-24 mb-3">
      <svg viewBox="0 0 96 96" className="w-full h-full" fill="none">
        <rect x="20" y="30" width="56" height="40" rx="4" stroke="#d1d5db" strokeWidth="2" fill="none" />
        <path d="M28 30 L48 15 L68 30" stroke="#d1d5db" strokeWidth="2" fill="none" />
        <rect x="36" y="50" width="12" height="20" rx="1" stroke="#d1d5db" strokeWidth="1.5" fill="none" />
        <rect x="52" y="50" width="12" height="12" rx="1" stroke="#d1d5db" strokeWidth="1.5" fill="none" />
        <circle cx="72" cy="42" r="10" fill="#e0e7ff" stroke="#818cf8" strokeWidth="1.5" />
        <path d="M69 42L71 44L75 40" stroke="#818cf8" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
    <p className="text-sm text-gray-400 font-medium">No data available</p>
  </div>;

// ── GmvTooltipContent ──────────────────────────────────────────────────────

const GmvTooltipContent = ({
  active,
  payload,
  label
}: Record<string, unknown>) => {
  if (active && (payload as Array<Record<string, unknown>>)?.length) {
    const data = payload as Array<{
      value: number;
    }>;
    const formatted = new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      maximumFractionDigits: 0
    }).format(data[0].value);
    return <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-lg">
        <p className="text-xs text-gray-500 mb-1">{label as string}</p>
        <p className="text-sm font-semibold text-gray-800">{formatted}</p>
      </div>;
  }
  return null;
};

// ── Main Component ─────────────────────────────────────────────────────────

export const SalesDashboard = ({
  onLogout,
  roleLabel
}: {
  onLogout?: () => void;
  roleLabel?: string;
} = {}) => {
  const [activePage, setActivePage] = useState<Page>('home');
  const [helpOpen, setHelpOpen] = useState(false);
  const [transactionTypeOpen, setTransactionTypeOpen] = useState(false);
  const [statusFilterOpen, setStatusFilterOpen] = useState(false);
  const [selectedTransactionType, setSelectedTransactionType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Export modal state
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportFilePath, setExportFilePath] = useState('C:\\Users\\SofiaQu\\Downloads\\data_export_2026.xlsx');
  const [exportDownloaded, setExportDownloaded] = useState(false);
  const transactionTypes = ['All', 'Sale', 'Rent', 'Auction'];
  const statusOptions = ['All', 'Active', 'Sold', 'Withdrawn'];
  const handleExportClick = () => {
    setExportDownloaded(false);
    setExportModalOpen(true);
  };
  const handleExportDownload = () => {
    setExportDownloaded(true);
    setTimeout(() => {
      setExportModalOpen(false);
      setExportDownloaded(false);
    }, 1500);
  };
  const clientCards: ClientCard[] = [{
    id: 'c-1',
    name: 'Rui Shi',
    type: 'rent',
    address: '745/9 Rothschild Avenue, Rosebery NSW 2018 Postcode: 2018',
    date: '2026-04-05 23:19',
    recommendations: 0,
    service: 'Light Service',
    email: 'rui.shi@email.com',
    mobile: '+61 412 000 001'
  }, {
    id: 'c-2',
    name: 'Carlos Salvador Trullenque',
    type: 'rent',
    address: "30/595 Willoughby Road, Willoughby NSW 2068 Hi, I'm very interested in the property and would love to arrange an inspection.",
    date: '2026-04-05 22:47',
    recommendations: 0,
    service: 'Deep Service',
    email: 'carlos.trullenque@email.com',
    mobile: '+61 412 000 002'
  }, {
    id: 'c-3',
    name: 'Samuel Lee',
    type: 'buyer',
    address: '6/6-8 Culworth Avenue, Killara NSW 2011 Postcode: 2011',
    date: '2026-04-05 20:29',
    recommendations: 0,
    service: 'Deep Service',
    email: 'samuel.lee@email.com',
    mobile: '+61 412 000 003'
  }, {
    id: 'c-4',
    name: 'Wan Yu Chen',
    type: 'buyer',
    address: '25/13 Potter Street, Waterloo NSW 2017 Postcode: 2095 Additional information: - I have finance pre-approval',
    date: '2026-04-05 19:44',
    recommendations: 0,
    service: 'Deep Service',
    email: 'wanyu.chen@email.com',
    mobile: '+61 412 000 004'
  }, {
    id: 'c-5',
    name: 'Anna Fischer',
    type: 'buyer',
    address: 'Hi. Please advise outgoing fees and price guide.',
    date: '2026-04-05 19:23',
    recommendations: 0,
    service: 'Light Service',
    email: 'anna.fischer@email.com',
    mobile: '+61 412 000 005'
  }, {
    id: 'c-6',
    name: 'Liam Randell',
    type: 'buyer',
    address: '901/38 York Street, Sydney NSW 2000 Hi there, wondering what the annual fees are for this property and weekly rental income?',
    date: '2026-04-05 17:54',
    recommendations: 0,
    service: 'Deep Service',
    email: 'liam.randell@email.com',
    mobile: '+61 412 000 006'
  }, {
    id: 'c-7',
    name: 'Mitchell Cummins',
    type: 'buyer',
    address: 'Can I arrange a private inspection? Hi, Please send me more information about the property.',
    date: '2026-04-05 17:05',
    recommendations: 0,
    service: 'Deep Service',
    email: 'mitchell.cummins@email.com',
    mobile: '+61 412 000 007'
  }, {
    id: 'c-8',
    name: 'Mahmoud Farahani',
    type: 'rent',
    address: '584/29-31 Cliff Road, Epping NSW 2121 hi there, just wondering if there is any available inspection? Postcode: 2113',
    date: '2026-04-05 16:32',
    recommendations: 0,
    service: 'Light Service',
    email: 'mahmoud.farahani@email.com',
    mobile: '+61 412 000 008'
  }, {
    id: 'c-9',
    name: 'Xilai Wang',
    type: 'rent',
    address: '584/29-31 Cliff Road, Epping NSW 2121 Postcode: 2017',
    date: '2026-04-05 16:16',
    recommendations: 0,
    service: 'Deep Service',
    email: 'xilai.wang@email.com',
    mobile: '+61 412 000 009'
  }, {
    id: 'c-10',
    name: 'Yang Liu',
    type: 'buyer',
    address: '12/22 Darlinghurst Road, Kings Cross NSW 2011 Postcode: 2011',
    date: '2026-04-05 15:44',
    recommendations: 0,
    service: 'Light Service',
    email: 'yang.liu@email.com',
    mobile: '+61 412 000 010'
  }, {
    id: 'c-11',
    name: 'Weddy Li',
    type: 'buyer',
    address: 'Could you please provide more information about this property?',
    date: '2026-04-05 15:28',
    recommendations: 0,
    service: 'Deep Service',
    email: 'weddy.li@email.com',
    mobile: '+61 412 000 011'
  }, {
    id: 'c-12',
    name: 'Lawrence Lee',
    type: 'buyer',
    address: '8/15 Atchison Street, St Leonards NSW 2065 Postcode: 2065',
    date: '2026-04-05 15:09',
    recommendations: 0,
    service: 'Deep Service',
    email: 'lawrence.lee@email.com',
    mobile: '+61 412 000 012'
  }];
  const serviceColors: Record<ServiceLevel, string> = {
    'Deep Service': 'text-amber-600 bg-amber-50 border-amber-200',
    'Light Service': 'text-emerald-600 bg-emerald-50 border-emerald-200'
  };
  const generateEmailContent = (name: string) => `Dear ${name},\n\nThank you for your interest in our properties! Based on your requirements, I have carefully selected the following quality properties for you:\n\n1. Quality Property\n   Address: 8 Galloway Street, Mascot, NSW 2020\n   Layout: 3 Bedroom(s), 2 Bathroom(s)\n   Price: Price on Application\n   Features: Sold privately to a registered McConnell Bourn buyer.\n\nDisclaimer: All information contained her...\n\n2. Quality Property\n   Address: 40-44 Rosalind Street, Cammeray, NSW 2062\n   Layout: 2 Bedroom(s), 2 Bathroom(s)\n   Price: Price on Application\n   Features: This unfurnished full brick security apartment is set within the well maintained 'Rosalind Gardens' ...\n\nIf you are interested in any of the above properties or would like to arrange a viewing, please feel free to contact me.\n\nBest regards,\nAnn Hu`;
  const generateSmsContent = (name: string) => `Dear ${name},\n\nThank you for your interest in our properties! Based on your requirements, I have carefully selected the following quality properties for you:\n\n1. Quality Property\n   Address: 8 Galloway Street, Mascot, NSW 2020\n   Layout: 3 Bedroom(s), 2 Bathroom(s)\n   Price: Price on Application\n   Features: Sold privately to a registered McConnell Bourn buyer.\n\nDisclaimer: All information contained her...\n\n2. Quality Property\n   Address: 40-44 Rosalind Street, Cammeray, NSW 2062\n   Layout: 2 Bedroom(s), 2 Bathroom(s)\n   Price: Price on Application\n   Features: This unfurnished full brick security apartment is set within the well maintained 'Rosalind Gardens' ...\n\nIf you are interested in any of the above properties or would like to arrange a viewing, please feel free to contact me.\n\nBest regards,\nAnn Hu`;
  const [ctSearch, setCtSearch] = useState('');
  const [ctTxFilter, setCtTxFilter] = useState<TransactionType>('All');
  const [ctServiceFilter, setCtServiceFilter] = useState<'All' | ServiceLevel>('All');
  const [ctSortField, setCtSortField] = useState<SortField>('Deadline');
  const [ctTxOpen, setCtTxOpen] = useState(false);
  const [ctServiceOpen, setCtServiceOpen] = useState(false);
  const [ctSortOpen, setCtSortOpen] = useState(false);
  const [ctSelectMode, setCtSelectMode] = useState(false);
  const [ctSelectedIds, setCtSelectedIds] = useState<Set<string>>(new Set());
  const [ctSelectedClient, setCtSelectedClient] = useState<ClientCard | null>(null);
  const [ctComposeOpen, setCtComposeOpen] = useState(false);
  const [ctComposeClients, setCtComposeClients] = useState<ClientCard[]>([]);
  const [ctActiveComposeIdx, setCtActiveComposeIdx] = useState(0);
  const [ctClientEmail, setCtClientEmail] = useState('');
  const [ctClientMobile, setCtClientMobile] = useState('');
  const [ctEmailContent, setCtEmailContent] = useState('');
  const [ctSmsContent, setCtSmsContent] = useState('');
  const [ctSendMode, setCtSendMode] = useState<'both' | 'email' | 'sms'>('both');
  const [ctSaveDraftSuccess, setCtSaveDraftSuccess] = useState(false);
  const [ctToastVisible, setCtToastVisible] = useState(false);
  const [ctToastMessage, setCtToastMessage] = useState('');
  const ctShowToast = (msg: string) => {
    setCtToastMessage(msg);
    setCtToastVisible(true);
    setTimeout(() => setCtToastVisible(false), 3000);
  };
  const ctEnterSelectMode = () => {
    setCtSelectMode(true);
    setCtSelectedIds(new Set());
  };
  const ctExitSelectMode = () => {
    setCtSelectMode(false);
    setCtSelectedIds(new Set());
  };
  const ctToggleSelect = (id: string) => {
    setCtSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };
  const ctOpenComposeForSelected = () => {
    const clients = clientCards.filter(c => ctSelectedIds.has(c.id));
    if (clients.length === 0) return;
    setCtComposeClients(clients);
    setCtActiveComposeIdx(0);
    const first = clients[0];
    setCtClientEmail(first.email);
    setCtClientMobile(first.mobile);
    setCtEmailContent(generateEmailContent(first.name));
    setCtSmsContent(generateSmsContent(first.name));
    setCtSendMode('both');
    setCtSaveDraftSuccess(false);
    setCtComposeOpen(true);
    setCtSelectMode(false);
  };
  const ctOpenComposeForSingle = (client: ClientCard) => {
    setCtComposeClients([client]);
    setCtActiveComposeIdx(0);
    setCtClientEmail(client.email);
    setCtClientMobile(client.mobile);
    setCtEmailContent(generateEmailContent(client.name));
    setCtSmsContent(generateSmsContent(client.name));
    setCtSendMode('both');
    setCtSaveDraftSuccess(false);
    setCtComposeOpen(true);
  };
  const ctSwitchComposeClient = (idx: number) => {
    const client = ctComposeClients[idx];
    setCtActiveComposeIdx(idx);
    setCtClientEmail(client.email);
    setCtClientMobile(client.mobile);
    setCtEmailContent(generateEmailContent(client.name));
    setCtSmsContent(generateSmsContent(client.name));
  };
  const ctHandleSend = () => {
    setCtComposeOpen(false);
    ctShowToast(`Message sent to ${ctComposeClients.length > 1 ? `${ctComposeClients.length} clients` : ctComposeClients[0]?.name}`);
  };
  const ctHandleSaveDraft = () => {
    setCtSaveDraftSuccess(true);
    ctShowToast('Draft saved successfully');
    setTimeout(() => setCtSaveDraftSuccess(false), 2000);
  };
  const ctFiltered = clientCards.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(ctSearch.toLowerCase()) || c.address.toLowerCase().includes(ctSearch.toLowerCase());
    const matchesTx = ctTxFilter === 'All' || c.type === ctTxFilter;
    const matchesService = ctServiceFilter === 'All' || c.service === ctServiceFilter;
    return matchesSearch && matchesTx && matchesService;
  }).sort((a, b) => {
    if (ctSortField === 'Name') return a.name.localeCompare(b.name);
    return b.date.localeCompare(a.date);
  });
  const ctActiveClient = ctComposeClients[ctActiveComposeIdx] ?? null;
  const filteredTableData = sampleTableData.filter(row => {
    const matchesTx = selectedTransactionType === 'All' || row.txType === selectedTransactionType;
    const matchesStatus = selectedStatus === 'All' || row.status === selectedStatus;
    return matchesTx && matchesStatus;
  });
  return <div className="flex h-screen w-full bg-gray-50 overflow-hidden font-sans">
      {/* ── Sidebar ── */}
      <aside className="w-[200px] min-w-[200px] bg-white border-r border-gray-100 flex flex-col h-full">
        <div className="px-5 py-5 border-b border-gray-100">
          <h1 className="text-[13px] font-bold tracking-[0.25em] text-gray-900 uppercase">MCCONNELL BOURN</h1>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItemDefs.map(item => <motion.button key={item.id} whileHover={{
          x: 4
        }} whileTap={{
          scale: 0.98
        }} onClick={() => setActivePage(item.id)} className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activePage === item.id ? 'bg-[#2dd4a8]/10 text-[#0d9373] border border-[#2dd4a8]/30' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
              <span className={activePage === item.id ? 'text-[#0d9373]' : 'text-gray-400'}>{item.icon}</span>
              {item.label}
            </motion.button>)}
        </nav>
        <div className="px-3 pb-4 relative">
          <AnimatePresence>
            {helpOpen && <motion.div initial={{
            opacity: 0,
            y: 10,
            scale: 0.95
          }} animate={{
            opacity: 1,
            y: 0,
            scale: 1
          }} exit={{
            opacity: 0,
            y: 10,
            scale: 0.95
          }} className="bg-gray-900 text-white rounded-xl p-4 mb-2">
                <div className="flex items-center gap-2 mb-1">
                  <HelpCircle size={16} />
                  <span className="text-sm font-semibold">Help Center</span>
                </div>
                <p className="text-xs text-gray-400 mb-3">Browse guides, FAQs and platform docs.</p>
                <button className="w-full bg-white text-gray-900 text-xs font-semibold py-2 rounded-lg hover:bg-gray-100 transition-colors">
                  Go To Help Center
                </button>
              </motion.div>}
          </AnimatePresence>
          <button onClick={() => setHelpOpen(!helpOpen)} className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-lg hover:bg-gray-800 transition-colors">
            <HelpCircle size={20} />
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-14 bg-white border-b border-gray-100 flex items-center justify-end px-6 gap-4 shrink-0">
          <button className="relative text-gray-400 hover:text-gray-600 transition-colors">
            <Bell size={20} />
            <span className="w-2 h-2 bg-red-500 rounded-full absolute -top-0.5 -right-0.5" />
          </button>
          <div className="flex items-center gap-3 border border-gray-200 rounded-full px-3 py-1.5 hover:border-gray-300 transition-colors cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center overflow-hidden">
              <Users size={16} className="text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700">
              {roleLabel || (activePage === 'report' ? 'Leo Liu' : 'Sofia Qu')}
            </span>
          </div>
          {onLogout && <button onClick={onLogout} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-500 transition-colors" title="Sign out">
              <LogOut size={17} />
            </button>}
        </header>

        {/* ── Home Page ── */}
        {activePage === 'home' && <main className="flex-1 overflow-y-auto p-6 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
            </div>

            {/* Top Section: Stats + Ranking */}
            <div className="grid grid-cols-12 gap-5">
              {/* Stat Cards */}
              <div className="col-span-12 xl:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {statCards.map((card, idx) => <motion.div key={card.title} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: idx * 0.08,
              duration: 0.4
            }} className="bg-white rounded-xl border border-gray-100 p-5 flex items-start justify-between shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-2 font-medium">{card.title}</p>
                      <p className="text-3xl font-bold text-gray-900 mb-2">{card.value}</p>
                      <div className="flex items-center gap-1.5">
                        {card.changeType === 'down' ? <TrendingDown size={14} className="text-red-500" /> : <TrendingUp size={14} className="text-emerald-500" />}
                        <span className={`text-xs font-medium ${card.changeType === 'down' ? 'text-red-500' : 'text-emerald-500'}`}>
                          {card.change}
                        </span>
                      </div>
                    </div>
                    <div className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0`}>
                      {card.icon}
                    </div>
                  </motion.div>)}
              </div>

              {/* Ranking Panel */}
              <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.3,
            duration: 0.4
          }} className="col-span-12 xl:col-span-4 bg-white rounded-xl border border-gray-100 p-5 shadow-sm row-span-3">
                <h3 className="text-sm font-bold text-gray-900 mb-4">Ranking of new listing (by suburb)</h3>
                <div className="space-y-3">
                  {newListingRanking.map((item, idx) => <motion.div key={item.name} initial={{
                opacity: 0,
                x: 10
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                delay: 0.35 + idx * 0.06,
                duration: 0.3
              }} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className={`w-7 h-7 rounded-full ${rankBgColors[idx] || 'bg-gray-400'} text-white text-xs font-bold flex items-center justify-center`}>
                          {item.rank}
                        </span>
                        <span className="text-sm text-gray-700 font-medium">{item.name}</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">{item.count}</span>
                    </motion.div>)}
                </div>
                <div className="mt-8">
                  <h3 className="text-sm font-bold text-gray-900 mb-4">Ranking of transactions number (by suburb)</h3>
                  <NoDataIllustration />
                </div>
              </motion.div>

              {/* Trend of request */}
              <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.35,
            duration: 0.4
          }} className="col-span-12 xl:col-span-8 bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-base font-bold text-gray-900 mb-6">Trend of request</h3>
                <div className="h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={requestTrendData} margin={{
                  top: 20,
                  right: 30,
                  left: 0,
                  bottom: 0
                }}>
                      <defs>
                        <linearGradient id="requestGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#c4b5fd" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#c4b5fd" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 12
                  }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 12
                  }} domain={[0, 76]} ticks={[0, 16, 32, 48, 64, 76]} />
                      <Tooltip content={<RequestTooltipContent />} />
                      <Area type="monotone" dataKey="value" stroke="#a78bfa" strokeWidth={2.5} fill="url(#requestGradient)" dot={<RequestDot />} activeDot={{
                    r: 6,
                    fill: '#7c3aed',
                    stroke: '#fff',
                    strokeWidth: 2
                  }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Trend of transaction */}
              <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.45,
            duration: 0.4
          }} className="col-span-12 xl:col-span-8 bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-base font-bold text-gray-900 mb-6">Trend of transaction</h3>
                <div className="h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={transactionTrendData} margin={{
                  top: 30,
                  right: 30,
                  left: 0,
                  bottom: 0
                }} barSize={32}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 12
                  }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 12
                  }} domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} />
                      <Tooltip content={({
                    active,
                    payload,
                    label
                  }) => {
                    if (active && (payload as Array<Record<string, unknown>>)?.length) {
                      const data = payload as Array<{
                        value: number;
                      }>;
                      return <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-lg">
                              <p className="text-xs text-gray-500 mb-1">{label as string}</p>
                              <p className="text-sm font-semibold text-gray-800">{data[0].value} transactions</p>
                            </div>;
                    }
                    return null;
                  }} />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                        {transactionTrendData.map((_entry, index) => <Cell key={`cell-${index}`} fill="#a78bfa" />)}
                        <LabelList dataKey="value" content={<TransactionBarLabel />} />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </div>

            {/* Data View Table */}
            <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.55,
          duration: 0.4
        }} className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 gap-4">
                <h3 className="text-lg font-bold text-gray-900">Data View</h3>
                <button onClick={handleExportClick} className="bg-gradient-to-r from-purple-500 to-violet-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:from-purple-600 hover:to-violet-700 transition-all shadow-sm shadow-violet-200 flex items-center gap-2">
                  <Download size={16} />
                  <span>Export data</span>
                </button>
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <div className="relative">
                  <button onClick={() => {
                setTransactionTypeOpen(!transactionTypeOpen);
                setStatusFilterOpen(false);
              }} className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 transition-colors bg-white">
                    <SlidersHorizontal size={14} className="text-gray-400" />
                    <span>Transaction Type{selectedTransactionType !== 'All' ? `: ${selectedTransactionType}` : ''}</span>
                    <ChevronDown size={14} className="text-gray-400" />
                  </button>
                  <AnimatePresence>
                    {transactionTypeOpen && <motion.div initial={{
                  opacity: 0,
                  y: -4
                }} animate={{
                  opacity: 1,
                  y: 0
                }} exit={{
                  opacity: 0,
                  y: -4
                }} className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 min-w-[140px]">
                        {transactionTypes.map(t => <button key={t} onClick={() => {
                    setSelectedTransactionType(t);
                    setTransactionTypeOpen(false);
                  }} className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${selectedTransactionType === t ? 'text-violet-600 font-semibold bg-violet-50/50' : 'text-gray-600'}`}>
                            {t}
                          </button>)}
                      </motion.div>}
                  </AnimatePresence>
                </div>

                <div className="relative">
                  <button onClick={() => {
                setStatusFilterOpen(!statusFilterOpen);
                setTransactionTypeOpen(false);
              }} className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 transition-colors bg-white">
                    <Filter size={14} className="text-gray-400" />
                    <span>Status{selectedStatus !== 'All' ? `: ${selectedStatus}` : ''}</span>
                    <ChevronDown size={14} className="text-gray-400" />
                  </button>
                  <AnimatePresence>
                    {statusFilterOpen && <motion.div initial={{
                  opacity: 0,
                  y: -4
                }} animate={{
                  opacity: 1,
                  y: 0
                }} exit={{
                  opacity: 0,
                  y: -4
                }} className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 min-w-[120px]">
                        {statusOptions.map(s => <button key={s} onClick={() => {
                    setSelectedStatus(s);
                    setStatusFilterOpen(false);
                  }} className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${selectedStatus === s ? 'text-violet-600 font-semibold bg-violet-50/50' : 'text-gray-600'}`}>
                            {s}
                          </button>)}
                      </motion.div>}
                  </AnimatePresence>
                </div>

                <button className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 transition-colors bg-white">
                  <ArrowUpDown size={14} className="text-gray-400" />
                  <span>Sort By: Deadline</span>
                  <TrendingDown size={14} className="text-gray-400" />
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto rounded-lg border border-gray-100">
                <table className="w-full min-w-[1200px]">
                  <thead>
                    <tr className="bg-violet-50/60 border-b border-gray-100">
                      {tableColumns.map(col => <th key={col.key} className="text-left py-3 px-4 text-xs font-semibold text-gray-500 whitespace-nowrap tracking-wide">
                          {col.label}
                        </th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTableData.length === 0 ? <tr>
                        <td colSpan={tableColumns.length} className="py-12 text-center text-sm text-gray-400">
                          <div className="flex flex-col items-center gap-2">
                            <Package size={32} className="text-gray-300" />
                            <span>No Data</span>
                          </div>
                        </td>
                      </tr> : filteredTableData.map(row => <tr key={row.id} className="border-b border-gray-50 hover:bg-violet-50/20 transition-colors">
                          <td className="py-3 px-4 text-sm font-medium text-gray-800 whitespace-nowrap">{row.suburb}</td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusBadgeStyle[row.status] || 'bg-gray-100 text-gray-500'}`}>
                              {row.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-500 whitespace-nowrap">{row.daysOnMarket}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 whitespace-nowrap">{row.onMarketDate}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 max-w-[200px] truncate">{row.address}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 text-center">{row.bed}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 text-center">{row.bath}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 text-center">{row.car}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 whitespace-nowrap">{row.landsize}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 whitespace-nowrap">{row.floorsize}</td>
                          <td className="py-3 px-4 text-sm font-semibold text-gray-800 whitespace-nowrap">{row.price}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 whitespace-nowrap">{row.auctionDate || '—'}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 whitespace-nowrap">{row.saleDate || '—'}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 whitespace-nowrap">{row.txType}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 whitespace-nowrap">{row.propertyType}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 whitespace-nowrap">{row.agency}</td>
                          <td className="py-3 px-4 text-sm text-gray-500 whitespace-nowrap">{row.agent}</td>
                        </tr>)}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-500">Showing 1-{filteredTableData.length} of {filteredTableData.length}</p>
                <div className="flex items-center gap-2">
                  <button disabled className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors">
                    <ChevronLeft size={16} />
                  </button>
                  <button disabled className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-lg text-gray-400 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* ── Export Modal ── */}
            <AnimatePresence>
              {exportModalOpen && <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} exit={{
            opacity: 0
          }} className="fixed inset-0 bg-black/25 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setExportModalOpen(false)}>
                  <motion.div initial={{
              opacity: 0,
              y: 24,
              scale: 0.96
            }} animate={{
              opacity: 1,
              y: 0,
              scale: 1
            }} exit={{
              opacity: 0,
              y: 16,
              scale: 0.96
            }} transition={{
              duration: 0.25,
              ease: 'easeOut'
            }} className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden" onClick={e => e.stopPropagation()}>
                    {/* Modal header */}
                    <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
                          <Download size={16} className="text-violet-600" />
                        </div>
                        <h3 className="text-base font-bold text-gray-900">Export Data</h3>
                      </div>
                      <button onClick={() => setExportModalOpen(false)} className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors">
                        <X size={15} />
                      </button>
                    </div>

                    {/* Modal body */}
                    <div className="px-5 py-5 space-y-4">
                      <p className="text-sm text-gray-500 leading-relaxed">
                        <span>Your data export is ready. Choose a save location or click </span>
                        <strong className="text-gray-700">Download</strong>
                        <span> to save directly.</span>
                      </p>

                      {/* Open Folder button */}
                      <motion.button whileTap={{
                  scale: 0.97
                }} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold text-sm transition-colors shadow-sm shadow-violet-200">
                        <FolderOpen size={16} />
                        <span>Open Folder</span>
                      </motion.button>

                      {/* File path input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          <span>Save location</span>
                        </label>
                        <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus-within:border-violet-300 focus-within:ring-2 focus-within:ring-violet-100 transition-all">
                          <FileText size={13} className="text-gray-400 shrink-0" />
                          <input type="text" value={exportFilePath} onChange={e => setExportFilePath(e.target.value)} className="flex-1 text-xs text-gray-600 bg-transparent focus:outline-none font-mono" placeholder="File address........" />
                        </div>
                      </div>

                      {/* Download button */}
                      <motion.button whileTap={{
                  scale: 0.97
                }} onClick={handleExportDownload} className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all flex items-center gap-2 ${exportDownloaded ? 'bg-emerald-500 text-white shadow-emerald-100' : 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-200'}`}>
                        {exportDownloaded ? <Check size={16} strokeWidth={3} /> : <Download size={16} />}
                        <span>{exportDownloaded ? 'Downloaded!' : 'Download'}</span>
                      </motion.button>
                    </div>
                  </motion.div>
                </motion.div>}
            </AnimatePresence>
          </main>}

        {/* ── Report Page ── */}
        {activePage === 'report' && <main className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Report</h2>
              <button className="bg-gradient-to-r from-violet-500 to-purple-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all shadow-sm hover:shadow-md flex items-center gap-2">
                <Download size={16} />
                <span>Save as PDF</span>
              </button>
            </div>

            <section className="space-y-5">
              <div className="border-b border-gray-200 pb-3">
                <h3 className="text-lg font-semibold text-gray-800">Group Analysis</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {reportStatCards.map((card, idx) => <motion.div key={card.title} initial={{
              opacity: 0,
              y: 16
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: idx * 0.07,
              duration: 0.4
            }} className="bg-white rounded-xl border border-gray-100 p-5 flex items-start justify-between shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-2 font-medium">{card.title}</p>
                      <p className="text-3xl font-bold text-gray-900 mb-2">{card.value}</p>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp size={14} className="text-emerald-500" />
                        <span className="text-xs font-medium text-emerald-500">{card.change}</span>
                      </div>
                    </div>
                    <div className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0`}>
                      {card.icon}
                    </div>
                  </motion.div>)}
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.3,
              duration: 0.4
            }} className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                  <h4 className="text-sm font-bold text-gray-900 mb-5">Sales Performance Rank</h4>
                  <div className="space-y-4">
                    {agentPerformanceData.map((agent, idx) => <motion.div key={agent.name} initial={{
                  opacity: 0,
                  x: -10
                }} animate={{
                  opacity: 1,
                  x: 0
                }} transition={{
                  delay: 0.35 + idx * 0.08,
                  duration: 0.3
                }} className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100">
                        <span className={`w-8 h-8 rounded-full ${rankBgColors[idx] || 'bg-gray-400'} text-white text-sm font-bold flex items-center justify-center shrink-0`}>
                          {agent.rank}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-gray-900">{agent.name}</p>
                          <div className="mt-1.5 h-2 rounded-full bg-gray-200 overflow-hidden">
                            <motion.div initial={{
                        width: 0
                      }} animate={{
                        width: `${agent.deals / 8 * 100}%`
                      }} transition={{
                        delay: 0.5 + idx * 0.1,
                        duration: 0.6,
                        ease: 'easeOut'
                      }} className="h-full rounded-full" style={{
                        backgroundColor: agent.color
                      }} />
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-bold text-gray-900">{agent.gmv}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{agent.deals} deals</p>
                        </div>
                      </motion.div>)}
                  </div>
                  <div className="mt-5 pt-4 border-t border-gray-100 grid grid-cols-2 gap-3">
                    <div className="bg-violet-50 rounded-xl p-3">
                      <p className="text-xs text-gray-500 mb-1">Avg. Days on Market</p>
                      <p className="text-xl font-bold text-violet-700">13.4 <span className="text-sm font-medium text-gray-500">days</span></p>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-3">
                      <p className="text-xs text-gray-500 mb-1">Sale-to-List Ratio</p>
                      <p className="text-xl font-bold text-emerald-700">97.2<span className="text-sm font-medium text-gray-500">%</span></p>
                    </div>
                  </div>
                </motion.div>

                <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.37,
              duration: 0.4
            }} className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                  <h4 className="text-sm font-bold text-gray-900 mb-4">Trend of GMV</h4>
                  <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={gmvTrendData} margin={{
                    top: 10,
                    right: 20,
                    left: 10,
                    bottom: 0
                  }}>
                        <defs>
                          <linearGradient id="gmvGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.35} />
                            <stop offset="95%" stopColor="#a78bfa" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{
                      fill: '#9ca3af',
                      fontSize: 11
                    }} dy={8} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#9ca3af',
                      fontSize: 10
                    }} tickFormatter={(v: number) => `$${(v / 1000000).toFixed(1)}M`} domain={[0, 2500000]} />
                        <Tooltip content={<GmvTooltipContent />} formatter={(value: number, name: string) => [value, name]} contentStyle={{
                      fontSize: 11,
                      borderRadius: 8,
                      border: '1px solid #e5e7eb',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                    }} />
                        <Area type="monotone" dataKey="value" stroke="#a78bfa" strokeWidth={2.5} fill="url(#gmvGradient)" dot={{
                      r: 4,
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
                </motion.div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[{
              title: 'Type of property sold',
              data: propertyTypePieData,
              delay: 0.44
            }, {
              title: 'Price Interval of property sold',
              data: priceIntervalPieData,
              delay: 0.51
            }, {
              title: 'Suburb of property sold',
              data: suburbPieData,
              delay: 0.58
            }].map(item => <motion.div key={item.title} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: item.delay,
              duration: 0.4
            }} className="bg-white rounded-xl border border-gray-100 p-5">
                    <h4 className="text-sm font-bold text-gray-900 mb-3">{item.title}</h4>
                    <div className="flex flex-col items-center">
                      <PieChart width={160} height={140}>
                        <Pie data={item.data} cx={75} cy={65} innerRadius={40} outerRadius={60} dataKey="value" startAngle={90} endAngle={-270} paddingAngle={2}>
                          {item.data.map(entry => <Cell key={entry.name} fill={entry.color} />)}
                        </Pie>
                        <Tooltip formatter={(value: number, name: string) => [value, name]} contentStyle={{
                    fontSize: 11,
                    borderRadius: 8,
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                  }} />
                      </PieChart>
                      <div className="mt-2 w-full space-y-1.5">
                        {item.data.map(entry => <div key={entry.name} className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{
                        backgroundColor: entry.color
                      }} />
                              <span className="text-gray-600 truncate max-w-[100px]">{entry.name}</span>
                            </div>
                            <span className="font-semibold text-gray-800 tabular-nums">{entry.value}</span>
                          </div>)}
                      </div>
                    </div>
                  </motion.div>)}
              </div>
            </section>
          </main>}

        {/* ── Client Touch Page ── */}
        {activePage === 'client-touch' && <main className="flex-1 overflow-y-auto p-6">
            {/* Toast notification */}
            <AnimatePresence>
              {ctToastVisible && <motion.div initial={{
            opacity: 0,
            y: -16,
            scale: 0.96
          }} animate={{
            opacity: 1,
            y: 0,
            scale: 1
          }} exit={{
            opacity: 0,
            y: -12,
            scale: 0.96
          }} transition={{
            duration: 0.22
          }} className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 bg-gray-900 text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium">
                  <span className="w-5 h-5 rounded-full bg-emerald-400 flex items-center justify-center shrink-0">
                    <Check size={12} className="text-white" strokeWidth={3} />
                  </span>
                  <span>{ctToastMessage}</span>
                </motion.div>}
            </AnimatePresence>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Client Touch</h2>
              <p className="text-sm text-gray-400 mt-0.5">{clientCards.length} total client enquiries</p>
            </div>

            {/* Controls row */}
            <div className="flex items-center gap-3 mb-6 flex-wrap">
              <div className="relative flex-1 min-w-[200px] max-w-sm">
                <Search size={14} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" placeholder="Search Client/Listings" value={ctSearch} onChange={e => setCtSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" />
              </div>

              <div className="flex items-center gap-2 ml-auto flex-wrap">
                {/* Transaction Type Filter */}
                <div className="relative">
                  <button onClick={() => {
                setCtTxOpen(v => !v);
                setCtServiceOpen(false);
                setCtSortOpen(false);
              }} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors">
                    <List size={14} />
                    <span>Transaction Type{ctTxFilter !== 'All' ? `: ${ctTxFilter}` : ''}</span>
                    <ChevronDown size={12} className={`transition-transform ${ctTxOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {ctTxOpen && <motion.div initial={{
                  opacity: 0,
                  y: 6,
                  scale: 0.97
                }} animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }} exit={{
                  opacity: 0,
                  y: 6,
                  scale: 0.97
                }} transition={{
                  duration: 0.15
                }} className="absolute top-full mt-1 right-0 bg-white border border-gray-100 rounded-xl shadow-lg z-30 min-w-[150px] py-1">
                        {(['All', 'buyer', 'rent'] as const).map(opt => <button key={opt} onClick={() => {
                    setCtTxFilter(opt);
                    setCtTxOpen(false);
                  }} className={`w-full text-left px-4 py-2 text-sm capitalize transition-colors ${ctTxFilter === opt ? 'text-violet-600 font-semibold bg-violet-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                            {opt}
                          </button>)}
                      </motion.div>}
                  </AnimatePresence>
                </div>

                {/* Service Type Filter */}
                <div className="relative">
                  <button onClick={() => {
                setCtServiceOpen(v => !v);
                setCtTxOpen(false);
                setCtSortOpen(false);
              }} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors">
                    <MessageSquare size={14} />
                    <span>Service Type{ctServiceFilter !== 'All' ? `: ${ctServiceFilter}` : ''}</span>
                    <ChevronDown size={12} className={`transition-transform ${ctServiceOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {ctServiceOpen && <motion.div initial={{
                  opacity: 0,
                  y: 6,
                  scale: 0.97
                }} animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }} exit={{
                  opacity: 0,
                  y: 6,
                  scale: 0.97
                }} transition={{
                  duration: 0.15
                }} className="absolute top-full mt-1 right-0 bg-white border border-gray-100 rounded-xl shadow-lg z-30 min-w-[160px] py-1">
                        {(['All', 'Deep Service', 'Light Service'] as const).map(opt => <button key={opt} onClick={() => {
                    setCtServiceFilter(opt);
                    setCtServiceOpen(false);
                  }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${ctServiceFilter === opt ? 'text-violet-600 font-semibold bg-violet-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                            {opt}
                          </button>)}
                      </motion.div>}
                  </AnimatePresence>
                </div>

                {/* Sort By */}
                <div className="relative">
                  <button onClick={() => {
                setCtSortOpen(v => !v);
                setCtTxOpen(false);
                setCtServiceOpen(false);
              }} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors">
                    <ArrowUpDown size={14} />
                    <span>Sort By: {ctSortField}</span>
                    <ChevronDown size={12} className={`transition-transform ${ctSortOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {ctSortOpen && <motion.div initial={{
                  opacity: 0,
                  y: 6,
                  scale: 0.97
                }} animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }} exit={{
                  opacity: 0,
                  y: 6,
                  scale: 0.97
                }} transition={{
                  duration: 0.15
                }} className="absolute top-full mt-1 right-0 bg-white border border-gray-100 rounded-xl shadow-lg z-30 min-w-[140px] py-1">
                        {(['Deadline', 'Date', 'Name'] as const).map(opt => <button key={opt} onClick={() => {
                    setCtSortField(opt);
                    setCtSortOpen(false);
                  }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${ctSortField === opt ? 'text-violet-600 font-semibold bg-violet-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                            {opt}
                          </button>)}
                      </motion.div>}
                  </AnimatePresence>
                </div>

                {/* Select Client / Confirm / Cancel */}
                {!ctSelectMode ? <motion.button whileTap={{
              scale: 0.97
            }} onClick={ctEnterSelectMode} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-sm shadow-violet-200 transition-colors">
                    <UserCheck size={15} />
                    <span>Select Client</span>
                  </motion.button> : <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500 font-medium">
                      {ctSelectedIds.size > 0 ? `${ctSelectedIds.size} selected` : 'Tap cards to select'}
                    </span>
                    <motion.button whileTap={{
                scale: 0.97
              }} onClick={ctOpenComposeForSelected} disabled={ctSelectedIds.size === 0} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 disabled:bg-violet-300 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-sm shadow-violet-200 transition-all">
                      <Sparkles size={15} />
                      <span>AI Compose</span>
                    </motion.button>
                    <button onClick={ctExitSelectMode} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-gray-500 text-sm font-medium hover:bg-gray-50 transition-colors">
                      <X size={14} />
                      <span>Cancel</span>
                    </button>
                  </div>}
              </div>
            </div>

            {/* Selection mode banner */}
            <AnimatePresence>
              {ctSelectMode && <motion.div initial={{
            opacity: 0,
            height: 0
          }} animate={{
            opacity: 1,
            height: 'auto'
          }} exit={{
            opacity: 0,
            height: 0
          }} className="overflow-hidden mb-4">
                  <div className="flex items-center gap-3 bg-violet-50 border border-violet-100 rounded-xl px-4 py-3">
                    <span className="w-5 h-5 rounded-full bg-violet-600 flex items-center justify-center shrink-0">
                      <UserCheck size={11} className="text-white" />
                    </span>
                    <p className="text-sm text-violet-700 font-medium">
                      <span>Selection mode active — click on client cards to select them, then click</span>
                      <strong className="font-semibold"> AI Compose</strong>
                      <span> to generate messages</span>
                    </p>
                  </div>
                </motion.div>}
            </AnimatePresence>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {ctFiltered.map((client, idx) => {
            const isSelected = ctSelectedIds.has(client.id);
            return <motion.article key={client.id} initial={{
              opacity: 0,
              y: 16
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: idx * 0.04,
              duration: 0.3
            }} onClick={() => ctSelectMode ? ctToggleSelect(client.id) : setCtSelectedClient(client)} className={`relative bg-white rounded-xl border shadow-sm transition-all p-5 flex flex-col gap-3 cursor-pointer group ${ctSelectMode ? isSelected ? 'border-violet-400 ring-2 ring-violet-200 shadow-md' : 'border-gray-100 hover:border-violet-200 hover:shadow-md' : 'border-gray-100 hover:shadow-md hover:border-violet-100'}`}>
                    {ctSelectMode && <div className={`absolute top-3 right-3 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-violet-600 border-violet-600' : 'bg-white border-gray-300'}`}>
                        {isSelected && <Check size={11} className="text-white" strokeWidth={3} />}
                      </div>}
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className={`text-sm font-bold transition-colors truncate ${isSelected ? 'text-violet-700' : 'text-gray-900 group-hover:text-violet-700'}`}>
                          {client.name}
                        </h4>
                        <p className="text-xs text-gray-400 mt-0.5 capitalize">{client.type}</p>
                      </div>
                      {!ctSelectMode && <button onClick={e => {
                  e.stopPropagation();
                  setCtSelectedClient(client);
                }} className="text-xs font-semibold text-violet-600 bg-violet-50 border border-violet-100 px-3 py-1 rounded-lg hover:bg-violet-100 transition-colors shrink-0">
                          View
                        </button>}
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{client.address}</p>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                      <div className="flex items-center gap-1.5 text-xs text-gray-400">
                        <MessageCircle size={12} />
                        <span>{client.recommendations} Recommendation</span>
                      </div>
                      <span className="text-[10px] text-gray-400 tabular-nums">{client.date}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${serviceColors[client.service]}`}>
                        {client.service === 'Deep Service' ? <Star size={10} className="fill-amber-400 text-amber-400" /> : <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" aria-hidden="true" />}
                        <span>{client.service}</span>
                      </span>
                      {!ctSelectMode && <button onClick={e => {
                  e.stopPropagation();
                  ctOpenComposeForSingle(client);
                }} className="flex items-center gap-1 text-[11px] font-semibold text-violet-600 hover:text-violet-800 transition-colors">
                          <Sparkles size={11} />
                          <span>AI Compose</span>
                        </button>}
                    </div>
                  </motion.article>;
          })}
            </div>

            {ctFiltered.length === 0 && <div className="flex flex-col items-center justify-center py-20 gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                  <Search size={20} className="text-gray-300" />
                </div>
                <p className="text-sm text-gray-400 font-medium">No clients found</p>
              </div>}

            {/* Detail Drawer */}
            <AnimatePresence>
              {ctSelectedClient && !ctComposeOpen && <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} exit={{
            opacity: 0
          }} className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4" onClick={() => setCtSelectedClient(null)}>
                  <motion.div initial={{
              opacity: 0,
              y: 40,
              scale: 0.97
            }} animate={{
              opacity: 1,
              y: 0,
              scale: 1
            }} exit={{
              opacity: 0,
              y: 40,
              scale: 0.97
            }} transition={{
              duration: 0.28
            }} className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6" onClick={e => e.stopPropagation()}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{ctSelectedClient.name}</h3>
                        <p className="text-sm text-gray-400 capitalize mt-0.5">{ctSelectedClient.type}</p>
                      </div>
                      <span className={`flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${serviceColors[ctSelectedClient.service]}`}>
                        {ctSelectedClient.service === 'Deep Service' ? <Star size={10} className="fill-amber-400 text-amber-400" /> : <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" aria-hidden="true" />}
                        <span>{ctSelectedClient.service}</span>
                      </span>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 mb-4">
                      <p className="text-sm text-gray-700 leading-relaxed">{ctSelectedClient.address}</p>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-400 mb-5">
                      <span className="flex items-center gap-1.5">
                        <MessageCircle size={13} />
                        <span>{ctSelectedClient.recommendations} Recommendations</span>
                      </span>
                      <span className="tabular-nums">{ctSelectedClient.date}</span>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => {
                  setCtSelectedClient(null);
                  ctOpenComposeForSingle(ctSelectedClient);
                }} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition-colors">
                        <Sparkles size={14} />
                        <span>AI Compose</span>
                      </button>
                      <button onClick={() => setCtSelectedClient(null)} className="flex-1 py-2.5 rounded-xl bg-gray-100 text-gray-700 text-sm font-semibold hover:bg-gray-200 transition-colors">
                        Close
                      </button>
                    </div>
                  </motion.div>
                </motion.div>}
            </AnimatePresence>

            {/* Compose Modal */}
            <AnimatePresence>
              {ctComposeOpen && ctActiveClient && <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} exit={{
            opacity: 0
          }} className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setCtComposeOpen(false)}>
                  <motion.div initial={{
              opacity: 0,
              y: 30,
              scale: 0.96
            }} animate={{
              opacity: 1,
              y: 0,
              scale: 1
            }} exit={{
              opacity: 0,
              y: 30,
              scale: 0.96
            }} transition={{
              duration: 0.28,
              ease: 'easeOut'
            }} className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden" onClick={e => e.stopPropagation()}>
                    {/* Modal header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                      <div className="flex items-center gap-2">
                        <Sparkles size={16} className="text-violet-600" />
                        <h3 className="text-base font-bold text-gray-900">AI Compose</h3>
                        {ctComposeClients.length > 1 && <span className="text-xs text-violet-600 bg-violet-50 border border-violet-100 px-2 py-0.5 rounded-full font-semibold">
                            {ctComposeClients.length} clients
                          </span>}
                      </div>
                      <button onClick={() => setCtComposeOpen(false)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors">
                        <X size={15} />
                      </button>
                    </div>

                    {/* Multi-client tab switcher */}
                    {ctComposeClients.length > 1 && <div className="flex gap-1 px-6 pt-4 overflow-x-auto">
                        {ctComposeClients.map((c, i) => <button key={c.id} onClick={() => ctSwitchComposeClient(i)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${ctActiveComposeIdx === i ? 'bg-violet-600 text-white border-violet-600' : 'bg-white text-gray-500 border-gray-200 hover:border-violet-200 hover:text-violet-600'}`}>
                            <span>{c.name}</span>
                          </button>)}
                      </div>}

                    {/* Contact inputs */}
                    <div className="px-6 pt-4 pb-4 grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <label className="text-sm font-semibold text-gray-700 shrink-0 w-28">
                          <span>Client email:</span>
                        </label>
                        <input type="email" value={ctClientEmail} onChange={e => setCtClientEmail(e.target.value)} className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" placeholder="client@email.com" />
                      </div>
                      <div className="flex items-center gap-3 justify-end">
                        <button className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition-colors">
                          <List size={13} />
                          <span>Select listings</span>
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <label className="text-sm font-semibold text-gray-700 shrink-0 w-28">
                          <span>Client mobile:</span>
                        </label>
                        <input type="tel" value={ctClientMobile} onChange={e => setCtClientMobile(e.target.value)} className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" placeholder="+61 4XX XXX XXX" />
                      </div>
                      <div className="flex items-center gap-2 justify-end">
                        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
                          <button onClick={() => {
                      setCtSendMode('both');
                      ctSwitchComposeClient(ctActiveComposeIdx);
                    }} className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${ctSendMode === 'both' ? 'bg-white text-violet-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                            <span>Both</span>
                          </button>
                          <button onClick={() => {
                      setCtSendMode('email');
                      ctSwitchComposeClient(ctActiveComposeIdx);
                    }} className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${ctSendMode === 'email' ? 'bg-white text-violet-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                            <Mail size={11} />
                            <span>Email</span>
                          </button>
                          <button onClick={() => {
                      setCtSendMode('sms');
                      ctSwitchComposeClient(ctActiveComposeIdx);
                    }} className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${ctSendMode === 'sms' ? 'bg-white text-violet-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                            <MessageSquare size={11} />
                            <span>SMS</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Email + SMS panels */}
                    <div className="grid grid-cols-2 gap-0 px-6 pb-4">
                      <div className={`flex flex-col rounded-xl overflow-hidden border border-violet-200 ${ctSendMode === 'sms' ? 'opacity-40 pointer-events-none' : ''} mr-2`}>
                        <div className="bg-violet-600 px-4 py-2.5 flex items-center gap-2">
                          <Mail size={14} className="text-white" />
                          <h4 className="text-sm font-bold text-white">Email</h4>
                        </div>
                        <div className="bg-violet-50/30 flex-1">
                          <textarea value={ctEmailContent} onChange={e => setCtEmailContent(e.target.value)} rows={13} className="w-full h-full min-h-[260px] text-xs text-gray-700 leading-relaxed p-4 bg-transparent resize-none focus:outline-none" />
                        </div>
                      </div>
                      <div className={`flex flex-col rounded-xl overflow-hidden border border-violet-200 ${ctSendMode === 'email' ? 'opacity-40 pointer-events-none' : ''} ml-2`}>
                        <div className="bg-violet-600 px-4 py-2.5 flex items-center gap-2">
                          <MessageSquare size={14} className="text-white" />
                          <h4 className="text-sm font-bold text-white">SMS</h4>
                        </div>
                        <div className="bg-violet-50/30 flex-1">
                          <textarea value={ctSmsContent} onChange={e => setCtSmsContent(e.target.value)} rows={13} className="w-full h-full min-h-[260px] text-xs text-gray-700 leading-relaxed p-4 bg-transparent resize-none focus:outline-none" />
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center justify-between px-6 pb-5 pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-400">
                        {ctComposeClients.length > 1 ? `Sending to ${ctComposeClients.length} clients` : `Sending to ${ctActiveClient.name}`}
                      </p>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setCtComposeOpen(false)} className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors">
                          Cancel
                        </button>
                        <motion.button whileTap={{
                    scale: 0.97
                  }} onClick={ctHandleSaveDraft} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${ctSaveDraftSuccess ? 'bg-emerald-500 text-white' : 'bg-amber-400 hover:bg-amber-500 text-white'}`}>
                          <Save size={13} />
                          <span>{ctSaveDraftSuccess ? 'Saved!' : 'Save draft'}</span>
                        </motion.button>
                        <motion.button whileTap={{
                    scale: 0.97
                  }} onClick={ctHandleSend} className="px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-500 hover:bg-emerald-600 text-white transition-colors flex items-center gap-2 shadow-sm shadow-emerald-100">
                          <Send size={13} />
                          <span>Send</span>
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>}
            </AnimatePresence>
          </main>}
      </div>
    </div>;
};