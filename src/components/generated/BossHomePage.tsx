import React, { useState } from 'react';
import { TrendingUp, Users, Zap, Shield, BarChart3, ChevronRight, ChevronDown, ChevronLeft, Mail, Bed, Bath, Car, Copy, Check, AlertTriangle, Sparkles, Send, Eye, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { Toast } from './Toast';
type Platform = 'REA' | 'Domain' | 'Gumtree' | '今日悉尼';
type StatCard = {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  iconBg: string;
};
type Enquiry = {
  id: string;
  platform: Platform;
  name: string;
  email: string;
  listing: string;
  listingId: string;
  message: string;
  time: string;
  profileScore: number;
  clientId: string;
};
type LeadRole = 'Buyer' | 'Vendor' | 'Landlord' | 'Tenant';
type Lead = {
  id: string;
  clientId: string;
  name: string;
  initials: string;
  role: LeadRole;
  source: string;
  matches?: number;
  entered: string;
  warning?: string;
};
type AlertType = 'new-listing' | 'sales-opp' | 'bd-opp';
type ListingAlert = {
  id: string;
  listingId: string;
  type: AlertType;
  address: string;
  price: string;
  beds: number;
  baths: number;
  car: number;
  description: string;
  metric?: string;
  image: string;
};
type RecentDataRow = {
  id: number;
  name: string;
  address: string;
  date: string;
  type: string;
  status: 'Completed' | 'Pending' | 'Failed';
};
type TabId = 'inbox' | 'overview';
const statCards: StatCard[] = [{
  title: 'Daily Active Users',
  value: '24',
  change: '+12% vs yesterday',
  icon: <Users size={22} className="text-indigo-500" />,
  iconBg: 'bg-indigo-100'
}, {
  title: 'AI Engine Calls',
  value: '847',
  change: '+18% this week',
  icon: <Zap size={22} className="text-amber-500" />,
  iconBg: 'bg-amber-100'
}, {
  title: 'Data Source Status',
  value: '4/4',
  change: 'All connected',
  icon: <Shield size={22} className="text-emerald-500" />,
  iconBg: 'bg-emerald-100'
}, {
  title: 'Pipeline Health',
  value: 'Healthy',
  change: '0 blocked jobs',
  icon: <BarChart3 size={22} className="text-teal-500" />,
  iconBg: 'bg-teal-100'
}];
const chartData = [{
  date: 'Mar 28',
  value: 12
}, {
  date: 'Mar 29',
  value: 15
}, {
  date: 'Mar 30',
  value: 11
}, {
  date: 'Mar 31',
  value: 18
}, {
  date: 'Apr 1',
  value: 22
}, {
  date: 'Apr 2',
  value: 19
}, {
  date: 'Apr 3',
  value: 24
}, {
  date: 'Apr 4',
  value: 21
}, {
  date: 'Apr 5',
  value: 26
}, {
  date: 'Apr 6',
  value: 24
}];
const enquiries: Enquiry[] = [{
  id: 'e1',
  platform: 'REA',
  name: 'Wei Liu',
  email: 'wei.liu@email.com',
  listing: '10/9 Pymble Avenue, Pymble',
  listingId: 'l-pymble',
  message: "Hi, I'd love to know more about this property. We have two kids and school catchment is very important for us. Budget is $2.5–$3M and we're pre-approved.",
  time: '2 hours ago',
  profileScore: 72,
  clientId: 'cl-wei-liu'
}, {
  id: 'e2',
  platform: 'Domain',
  name: 'James Park',
  email: 'j.park@outlook.com',
  listing: '8/42 Crows Nest Rd',
  listingId: 'l-7',
  message: 'Hello, I am an investor looking for properties in the Lower North Shore area. My budget is around $1.2M.',
  time: '5 hours ago',
  profileScore: 45,
  clientId: 'c-james-park'
}, {
  id: 'e3',
  platform: 'Gumtree',
  name: 'Michael Chen',
  email: 'm.chen@email.com',
  listing: '45 Smith St, Parramatta',
  listingId: 'l-6',
  message: 'Private landlord rental enquiry — is the property still available for the listed date?',
  time: '14 hours ago',
  profileScore: 30,
  clientId: 'c5'
}];
const leads: Lead[] = [{
  id: 'l1',
  clientId: 'cl-wei-liu',
  name: 'Wei Liu',
  initials: 'WL',
  role: 'Buyer',
  source: '📋 Enquiry · REA',
  matches: 4,
  entered: 'Added 1 day ago'
}, {
  id: 'l2',
  clientId: 'c3',
  name: 'David Wong',
  initials: 'DW',
  role: 'Buyer',
  source: '📋 Enquiry · REA',
  matches: 3,
  entered: 'Added 2 days ago'
}, {
  id: 'l3',
  clientId: 'c4',
  name: 'Lisa Nguyen',
  initials: 'LN',
  role: 'Landlord',
  source: '✏️ Cold Call',
  entered: 'Added 3 days ago'
}, {
  id: 'l4',
  clientId: 'c5',
  name: 'Michael Chen',
  initials: 'MC',
  role: 'Landlord',
  source: '📋 Referral',
  matches: 2,
  entered: 'Added 1 day ago'
}, {
  id: 'l5',
  clientId: 'c6',
  name: 'Chris Park',
  initials: 'CP',
  role: 'Vendor',
  source: '📋 Open Home',
  matches: 5,
  entered: 'Added 4 days ago'
}, {
  id: 'l6',
  clientId: 'c7',
  name: 'Emily Zhang',
  initials: 'EZ',
  role: 'Tenant',
  source: '📋 Enquiry · REA',
  matches: 6,
  entered: 'Added 2 days ago'
}, {
  id: 'l7',
  clientId: 'c8',
  name: 'Robert Taylor',
  initials: 'RT',
  role: 'Vendor',
  source: '📋 Referral',
  matches: 1,
  entered: 'Added 6 days ago'
}];
const leadAddresses: Record<string, string> = {
  'l1': '10/9 Pymble Ave, Pymble',
  'l2': '28 Ray St, Turramurra',
  'l3': '—',
  'l4': '45 Smith St, Parramatta',
  'l5': '22 Pacific Hwy, Wahroonga',
  'l6': '6/82 Cade Way, Parramatta',
  'l7': '—'
};
const leadListingIds: Record<string, string> = {
  'l1': 'l-pymble',
  'l2': 'l-1',
  'l3': '',
  'l4': 'l-6',
  'l5': 'l-5',
  'l6': 'l-2',
  'l7': ''
};
const getLeadChannel = (source: string): string => {
  // Strip leading emoji chars + whitespace, then optional 'Enquiry · ' prefix
  let s = source.replace(/^[\p{Extended_Pictographic}\p{Emoji_Component}\s]+/u, '').trim();
  if (s.startsWith('Enquiry · ')) s = s.slice('Enquiry · '.length).trim();
  return s || 'Manual';
};
const listingAlerts: ListingAlert[] = [{
  id: 'a1',
  listingId: 'l-pymble',
  type: 'new-listing',
  address: '10/9 Pymble Avenue, Pymble',
  price: '$1,850,000',
  beds: 4,
  baths: 2,
  car: 2,
  description: 'System matched 8 buyers/tenants based on suburb + budget + must-haves.',
  metric: '8 matched buyers',
  image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop'
}, {
  id: 'a2',
  listingId: 'l-5',
  type: 'sales-opp',
  address: '22 Pacific Hwy, Wahroonga',
  price: '$2,200,000',
  beds: 4,
  baths: 2,
  car: 2,
  description: 'On market 72 days · 2 price drops · REA',
  metric: '72 days on market',
  image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&h=400&fit=crop'
}, {
  id: 'a3',
  listingId: 'l-6',
  type: 'bd-opp',
  address: '45 Smith St, Parramatta',
  price: '$650/wk',
  beds: 3,
  baths: 2,
  car: 1,
  description: 'Private landlord · No agent · Posted 42 days · Gumtree',
  metric: '42 days · no agent',
  image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&h=400&fit=crop'
}, {
  id: 'a4',
  listingId: 'l-8',
  type: 'new-listing',
  address: '14 Mona Vale Rd, St Ives',
  price: '$2,450,000',
  beds: 5,
  baths: 3,
  car: 2,
  description: 'System matched 12 buyers based on school catchment + budget alignment.',
  metric: '12 matched buyers',
  image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&h=400&fit=crop'
}, {
  id: 'a5',
  listingId: 'l-9',
  type: 'sales-opp',
  address: '6/118 Mowbray Rd, Lane Cove',
  price: '$1,395,000',
  beds: 3,
  baths: 2,
  car: 1,
  description: 'On market 58 days · 1 price drop · Domain',
  metric: '58 days on market',
  image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop'
}, {
  id: 'a6',
  listingId: 'l-10',
  type: 'bd-opp',
  address: '88 Victoria Rd, Gladesville',
  price: '$780/wk',
  beds: 4,
  baths: 2,
  car: 2,
  description: 'Private landlord · Self-listed · Posted 36 days · 今日悉尼',
  metric: '36 days · self-listed',
  image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop'
}];
const recentData: RecentDataRow[] = [{
  id: 200,
  name: 'admin 1',
  address: '219.156.86.211',
  date: '2 Apr 2026',
  type: 'background user',
  status: 'Completed'
}, {
  id: 199,
  name: 'admin 1',
  address: '219.156.86.211',
  date: '2 Apr 2026',
  type: 'background user',
  status: 'Completed'
}, {
  id: 198,
  name: 'admin 1',
  address: '219.156.86.211',
  date: '1 Apr 2026',
  type: 'background user',
  status: 'Completed'
}, {
  id: 197,
  name: 'admin 1',
  address: '219.156.86.211',
  date: '1 Apr 2026',
  type: 'background user',
  status: 'Completed'
}, {
  id: 196,
  name: 'admin 1',
  address: '219.156.86.211',
  date: '31 Mar 2026',
  type: 'background user',
  status: 'Pending'
}];
const statusColors: Record<RecentDataRow['status'], string> = {
  Completed: 'text-emerald-500',
  Pending: 'text-amber-500',
  Failed: 'text-red-500'
};
const platformStyles: Record<Platform, {
  bg: string;
  text: string;
  label: string;
}> = {
  REA: {
    bg: 'bg-blue-600',
    text: 'text-white',
    label: 'REA'
  },
  Domain: {
    bg: 'bg-green-600',
    text: 'text-white',
    label: 'Domain'
  },
  Gumtree: {
    bg: 'bg-orange-500',
    text: 'text-white',
    label: 'Gumtree'
  },
  '今日悉尼': {
    bg: 'bg-red-600',
    text: 'text-white',
    label: '今日悉尼'
  }
};
const roleStyles: Record<LeadRole, string> = {
  Buyer: 'bg-violet-50 text-violet-700 border border-violet-200',
  Vendor: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  Landlord: 'bg-amber-50 text-amber-700 border border-amber-200',
  Tenant: 'bg-sky-50 text-sky-700 border border-sky-200'
};
const roleAvatars: Record<LeadRole, string> = {
  Buyer: 'from-violet-400 to-violet-600',
  Vendor: 'from-emerald-400 to-teal-600',
  Landlord: 'from-amber-400 to-orange-500',
  Tenant: 'from-sky-400 to-blue-500'
};
const alertTypeMeta: Record<AlertType, {
  label: string;
  emoji: string;
  bg: string;
  text: string;
  ring: string;
}> = {
  'new-listing': {
    label: 'New Listing',
    emoji: '🆕',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    ring: 'ring-emerald-100'
  },
  'sales-opp': {
    label: 'Sales Opportunity',
    emoji: '⚡',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    ring: 'ring-amber-100'
  },
  'bd-opp': {
    label: 'BD Opportunity',
    emoji: '🎯',
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    ring: 'ring-violet-100'
  }
};
const CustomDot = (props: Record<string, unknown>) => {
  const {
    cx,
    cy
  } = props as {
    cx: number;
    cy: number;
  };
  return <circle cx={cx} cy={cy} r={3.5} fill="#7B5CF0" stroke="#fff" strokeWidth={2} />;
};
const ChartTooltip = ({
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
        <p className="text-sm font-semibold text-gray-800">{data[0].value} active users</p>
      </div>;
  }
  return null;
};
type BossHomePageProps = {
  onOpenListing?: (listingId: string) => void;
  onOpenClient?: (clientId: string) => void;
  onCreateClientFromEnquiry?: (data: {
    name: string;
    email: string;
    platform: string;
    listing: string;
  }) => void;
  onSendRecommendation?: (clientId: string) => void;
  onBulkSendForListing?: (listingId: string) => void;
  onCreateSalesFollowUp?: (listingId: string, address: string) => void;
  onCreateBDFollowUp?: (listingId: string, address: string) => void;
  onNavigateClientPool?: () => void;
  onNavigateListingPool?: () => void;
  onNavigateLoginRecords?: () => void;
};
export const BossHomePage = ({
  onOpenListing,
  onOpenClient,
  onCreateClientFromEnquiry,
  onSendRecommendation,
  onCreateSalesFollowUp,
  onCreateBDFollowUp,
  onNavigateLoginRecords
}: BossHomePageProps = {}) => {
  const [activeTab, setActiveTab] = useState<TabId>('inbox');
  const [expandedEnquiries, setExpandedEnquiries] = useState<Set<string>>(new Set());
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [ignoredEnquiries, setIgnoredEnquiries] = useState<Set<string>>(new Set());
  const [createModalFor, setCreateModalFor] = useState<Enquiry | null>(null);
  const [sendRecOpen, setSendRecOpen] = useState<Lead | null>(null);
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());
  const ALERTS_PER_PAGE = 4;
  const [alertPage, setAlertPage] = useState(0);
  const totalAlertPages = Math.max(1, Math.ceil(leads.length / ALERTS_PER_PAGE));
  const currentAlertSlice = leads.slice(alertPage * ALERTS_PER_PAGE, (alertPage + 1) * ALERTS_PER_PAGE);
  const ALERTS_PAGE_SIZE = 5;
  const [alertsPage, setAlertsPage] = useState(0);
  const totalAlertsPages = Math.max(1, Math.ceil(listingAlerts.length / ALERTS_PAGE_SIZE));
  const currentAlertsSlice = listingAlerts.slice(alertsPage * ALERTS_PAGE_SIZE, (alertsPage + 1) * ALERTS_PAGE_SIZE);
  const [createForm, setCreateForm] = useState({
    name: '',
    email: '',
    mobile: '',
    role: '' as '' | LeadRole
  });
  const [toastShow, setToastShow] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [hoveredProfileBtn, setHoveredProfileBtn] = useState<string | null>(null);
  const toggleExpand = (id: string) => {
    setExpandedEnquiries(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);else next.add(id);
      return next;
    });
  };
  const toggleSection = (id: string) => {
    setCollapsedSections(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);else next.add(id);
      return next;
    });
  };
  const handleCopy = (key: string, value: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1400);
  };
  const openCreateModal = (e: Enquiry) => {
    setCreateForm({
      name: e.name,
      email: e.email,
      mobile: '',
      role: ''
    });
    setCreateModalFor(e);
  };
  const handleSaveClient = () => {
    if (onCreateClientFromEnquiry && createModalFor) {
      onCreateClientFromEnquiry({
        name: createForm.name,
        email: createForm.email,
        platform: createModalFor.platform,
        listing: createModalFor.listing
      });
    }
    setCreateModalFor(null);
    setToastMessage('Client profile created');
    setToastShow(true);
    window.setTimeout(() => setToastShow(false), 3000);
  };
  // Escape close
  React.useEffect(() => {
    if (!createModalFor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCreateModalFor(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [createModalFor]);
  const getAlertSource = (description: string): {
    bg: string;
    text: string;
    label: string;
  } => {
    if (description.includes('REA')) return platformStyles['REA'];
    if (description.includes('Domain')) return platformStyles['Domain'];
    if (description.includes('Gumtree')) return platformStyles['Gumtree'];
    if (description.includes('今日悉尼')) return platformStyles['今日悉尼'];
    return {
      bg: 'bg-gray-100',
      text: 'text-gray-600',
      label: 'Internal'
    };
  };
  return <main className="flex-1 overflow-y-auto bg-[#F4F5F9]">
      <div className="px-6 py-6 space-y-6 max-w-[1400px] mx-auto">
        {/* Page Header */}
        <div className="flex items-end justify-between">
          <h1 className="text-3xl font-bold text-[#1F0942] tracking-tight">Home</h1>
          <div className="hidden sm:flex items-center gap-2 text-xs text-[#3A2B6B] bg-white border border-[#E2E2EE] rounded-full px-3 py-1.5">
            <Sparkles size={13} className="text-violet-600" />
            <span>AI sync · 2 min ago</span>
          </div>
        </div>

        {/* Pill-style tab bar */}
        <div className="flex items-center gap-1 bg-white border border-[#E2E2EE] rounded-full p-1 shadow-sm w-fit">
          <button onClick={() => setActiveTab('inbox')} className={`text-sm font-medium rounded-full px-4 py-1.5 transition-colors ${activeTab === 'inbox' ? 'bg-violet-700 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
            Inbox
          </button>
          <button onClick={() => setActiveTab('overview')} className={`text-sm font-medium rounded-full px-4 py-1.5 transition-colors ${activeTab === 'overview' ? 'bg-violet-700 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
            Overview
          </button>
        </div>

        {activeTab === 'overview' && <React.Fragment>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map((card, idx) => <motion.div key={card.title} initial={{
            opacity: 0,
            y: 16
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: idx * 0.06,
            duration: 0.35
          }} className="bg-white rounded-xl border border-[#E2E2EE] p-5 flex items-start justify-between shadow-sm hover:shadow-md transition-shadow">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 mb-2 font-medium">{card.title}</p>
                  <p className="text-2xl font-bold text-[#1F0942] mb-2">{card.value}</p>
                  <div className="flex items-center gap-1.5">
                    <TrendingUp size={14} className="text-emerald-500" />
                    <span className="text-xs text-emerald-600 font-medium truncate">{card.change}</span>
                  </div>
                </div>
                <div className={`w-11 h-11 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0`}>
                  {card.icon}
                </div>
              </motion.div>)}
          </div>

          {/* User Activity Trend */}
          <motion.div initial={{
          opacity: 0,
          y: 16
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.25,
          duration: 0.4
        }} className="bg-white rounded-xl border border-[#E2E2EE] p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-base font-bold text-[#1F0942]">User Activity Trend</h3>
                <p className="text-xs text-gray-500 mt-0.5">Past 10 days · all agents</p>
              </div>
              <span className="text-xs text-violet-700 bg-violet-50 px-2.5 py-1 rounded-full font-medium">+9.4% WoW</span>
            </div>
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{
                top: 16,
                right: 20,
                left: 0,
                bottom: 0
              }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{
                  fill: '#9ca3af',
                  fontSize: 12
                }} dy={8} />
                  <YAxis axisLine={false} tickLine={false} tick={{
                  fill: '#9ca3af',
                  fontSize: 12
                }} domain={[0, 30]} />
                  <Tooltip content={<ChartTooltip />} />
                  <Line type="monotone" dataKey="value" stroke="#7B5CF0" strokeWidth={2.5} dot={<CustomDot />} activeDot={{
                  r: 6,
                  fill: '#6C5CE7',
                  stroke: '#fff',
                  strokeWidth: 2
                }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Recent Data table */}
          <div className="bg-white rounded-xl border border-[#E2E2EE] p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-[#1F0942]">Recent Data</h3>
              <button onClick={onNavigateLoginRecords} className="text-sm font-medium text-[#0d9373] hover:opacity-80 flex items-center gap-1 transition-opacity">
                <span>View All</span>
                <ChevronRight size={14} />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-[11px] font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-100">
                    <th className="py-2 px-2">Id</th>
                    <th className="py-2 px-2">Name</th>
                    <th className="py-2 px-2">Address</th>
                    <th className="py-2 px-2">Date</th>
                    <th className="py-2 px-2">Type</th>
                    <th className="py-2 px-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentData.map((row, idx) => <motion.tr key={row.id} initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} transition={{
                  delay: idx * 0.06,
                  duration: 0.3
                }} className="border-b border-gray-50 last:border-0">
                      <td className="py-3 px-2 text-gray-700 tabular-nums">{row.id}</td>
                      <td className="py-3 px-2 text-[#1F0942] font-medium">{row.name}</td>
                      <td className="py-3 px-2 text-gray-700">{row.address}</td>
                      <td className="py-3 px-2 text-gray-700">{row.date}</td>
                      <td className="py-3 px-2 text-gray-700">{row.type}</td>
                      <td className={`py-3 px-2 font-medium ${statusColors[row.status]}`}>{row.status}</td>
                    </motion.tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </React.Fragment>}

        {activeTab === 'inbox' && <React.Fragment>
        {/* SECTION A — New Enquiries */}
        <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm overflow-hidden">
          <header className="flex items-center justify-between px-6 py-4 border-b border-[#E2E2EE]">
            <button onClick={() => toggleSection('enquiries')} className="flex items-center gap-3 text-left">
              <ChevronDown size={16} className={`text-gray-400 transition-transform ${collapsedSections.has('enquiries') ? '-rotate-90' : ''}`} />
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-base font-bold text-[#1F0942]">New Enquiries</h3>
                  <span className="text-xs font-semibold text-white bg-violet-600 px-2 py-0.5 rounded-full">
                    {enquiries.length}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">Past 48 hours</p>
              </div>
            </button>
          </header>

          <AnimatePresence initial={false}>
            {!collapsedSections.has('enquiries') && <motion.div initial={{
              height: 0,
              opacity: 0
            }} animate={{
              height: 'auto',
              opacity: 1
            }} exit={{
              height: 0,
              opacity: 0
            }} transition={{
              duration: 0.2
            }} className="overflow-hidden">
              <div className="p-5 space-y-3">
                <AnimatePresence initial={false}>
                  {enquiries.filter(e => !ignoredEnquiries.has(e.id)).map(e => {
                    const ps2 = platformStyles[e.platform];
                    const expanded = expandedEnquiries.has(e.id);
                    const scoreClass = e.profileScore >= 70 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : e.profileScore >= 40 ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-red-50 text-red-600 border-red-200';
                    return <motion.article key={e.id} layout initial={{
                      opacity: 1
                    }} exit={{
                      opacity: 0,
                      x: 40
                    }} transition={{
                      duration: 0.25
                    }} className="border border-gray-100 rounded-xl p-5 hover:border-violet-200 transition-colors bg-white">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className={`text-[11px] font-bold ${ps2.bg} ${ps2.text} px-2.5 py-1 rounded-full tracking-wide`}>
                            {ps2.label}
                          </span>
                          <h4 className="text-[15px] font-semibold text-[#1F0942]">{e.name}</h4>
                          <button onClick={() => handleCopy(`${e.id}-email`, e.email)} className="group inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-violet-600 transition-colors" title="Copy email">
                            <Mail size={12} />
                            <span>{e.email}</span>
                            {copiedKey === `${e.id}-email` ? <Check size={12} className="text-emerald-500" /> : <Copy size={11} className="opacity-0 group-hover:opacity-100" />}
                          </button>
                        </div>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${scoreClass}`}>
                          Profile Score {e.profileScore}
                        </span>
                      </div>

                      <div className="text-sm text-[#3A2B6B] mb-2">
                        <span className="text-gray-400 mr-1.5">Interested in:</span>
                        <button onClick={() => onOpenListing?.(e.listingId)} className="font-medium text-violet-600 hover:underline">
                          {e.listing}
                        </button>
                      </div>

                      <blockquote className="text-sm text-[#3A2B6B] leading-relaxed bg-gray-50 border-l-2 border-violet-200 pl-3 py-2 rounded-r-md">
                        {expanded ? e.message : `${e.message.slice(0, 100)}${e.message.length > 100 ? '…' : ''}`}
                        {e.message.length > 100 && <button onClick={() => toggleExpand(e.id)} className="ml-2 text-xs text-violet-600 font-medium hover:underline">
                          {expanded ? 'Read less' : 'Read more'}
                        </button>}
                      </blockquote>

                      <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between gap-3">
                        <span className="text-xs text-gray-400">{e.time}</span>
                        <div className="relative">
                          <AnimatePresence>
                            {hoveredProfileBtn === e.id && <motion.div initial={{
                              opacity: 0,
                              y: 4
                            }} animate={{
                              opacity: 1,
                              y: 0
                            }} exit={{
                              opacity: 0,
                              y: 4
                            }} transition={{
                              duration: 0.15
                            }} role="tooltip" className="absolute bottom-full right-0 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-xs text-gray-600 max-w-[220px] z-50 pointer-events-none">
                              <span>View and complete this client profile to improve their match score and unlock personalized insights.</span>
                              <span aria-hidden="true" className="absolute -bottom-1.5 right-5 w-3 h-3 bg-white border-r border-b border-gray-200 rotate-45" />
                            </motion.div>}
                          </AnimatePresence>
                          <button onMouseEnter={() => setHoveredProfileBtn(e.id)} onMouseLeave={() => setHoveredProfileBtn(prev => prev === e.id ? null : prev)} onFocus={() => setHoveredProfileBtn(e.id)} onBlur={() => setHoveredProfileBtn(prev => prev === e.id ? null : prev)} onClick={() => onOpenClient?.(e.clientId)} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#1F0942] text-white hover:bg-[#2C1463] transition-colors">
                            <span>Complete Client Profile</span>
                          </button>
                        </div>
                      </div>
                    </motion.article>;
                  })}
                </AnimatePresence>
              </div>
            </motion.div>}
          </AnimatePresence>
        </section>

        {/* SECTION B — Latest Leads (lead cards carousel) */}
        <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm overflow-hidden">
          <header className="flex items-center justify-between px-6 py-4 border-b border-[#E2E2EE]">
            <button onClick={() => toggleSection('leads')} className="flex items-center gap-3 text-left">
              <ChevronDown size={16} className={`text-gray-400 transition-transform ${collapsedSections.has('leads') ? '-rotate-90' : ''}`} />
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-base font-bold text-[#1F0942]">Latest Leads</h3>
                  <span className="text-xs font-semibold text-white bg-violet-600 px-2 py-0.5 rounded-full">
                    {leads.length}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">Leads and Prospects</p>
              </div>
            </button>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-gray-400">{alertPage + 1} / {totalAlertPages}</span>
              <button disabled={alertPage === 0} onClick={() => setAlertPage(p => Math.max(0, p - 1))} className="p-1.5 rounded-lg border border-gray-200 disabled:opacity-30 hover:bg-gray-50 transition-colors" aria-label="Previous page"><ChevronLeft size={13} /></button>
              <button disabled={alertPage >= totalAlertPages - 1} onClick={() => setAlertPage(p => Math.min(totalAlertPages - 1, p + 1))} className="p-1.5 rounded-lg border border-gray-200 disabled:opacity-30 hover:bg-gray-50 transition-colors" aria-label="Next page"><ChevronRight size={13} /></button>
            </div>
          </header>

          <AnimatePresence initial={false}>
            {!collapsedSections.has('leads') && <motion.div initial={{
              height: 0,
              opacity: 0
            }} animate={{
              height: 'auto',
              opacity: 1
            }} exit={{
              height: 0,
              opacity: 0
            }} transition={{
              duration: 0.2
            }} className="overflow-hidden">
              <div className="p-5">
                <div className="grid grid-cols-4 gap-4">
                  {currentAlertSlice.map(lead => {
                    const channelLabel = getLeadChannel(lead.source);
                    const matchedListingId = leadListingIds[lead.id] ?? '';
                    return <article key={lead.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-violet-100 transition-all duration-200 p-4 flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${roleAvatars[lead.role]} text-white text-sm font-bold flex items-center justify-center shrink-0 shadow-sm`}>
                          {lead.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <button onClick={() => onOpenClient?.(lead.clientId)} className="text-sm font-bold text-[#1F0942] hover:text-violet-600 truncate text-left transition-colors block w-full">
                            {lead.name}
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${roleStyles[lead.role]}`}>
                          {lead.role}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                          {channelLabel}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <p className="text-xs text-[#3A2B6B] font-medium truncate">{leadAddresses[lead.id] ?? '—'}</p>
                        <p className="text-[11px] text-gray-400">{lead.entered}</p>
                        {lead.warning && <p className="text-xs text-amber-700 inline-flex items-center gap-1">
                          <AlertTriangle size={11} /> {lead.warning}
                        </p>}
                      </div>

                      <button onClick={() => {
                        if (matchedListingId) {
                          onOpenListing?.(matchedListingId);
                        } else {
                          onOpenClient?.(lead.clientId);
                        }
                      }} className="w-full mt-auto py-2 text-xs font-semibold rounded-xl bg-[#F4F5F9] text-[#1F0942] hover:bg-violet-50 hover:text-violet-700 transition-colors border border-gray-200 hover:border-violet-200">
                        View
                      </button>
                    </article>;
                  })}
                </div>
              </div>
            </motion.div>}
          </AnimatePresence>
        </section>

        {/* SECTION C — Listing Matching Alerts */}
        <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm overflow-hidden">
          <header className="flex items-center justify-between px-6 py-4 border-b border-[#E2E2EE]">
            <button onClick={() => toggleSection('alerts')} className="flex items-center gap-3 text-left">
              <ChevronDown size={16} className={`text-gray-400 transition-transform ${collapsedSections.has('alerts') ? '-rotate-90' : ''}`} />
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-base font-bold text-[#1F0942]">Listing Matching Alerts</h3>
                  <span className="text-xs font-semibold text-white bg-violet-600 px-2 py-0.5 rounded-full">
                    {listingAlerts.length}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">Auto-detected opportunities · system-matched</p>
              </div>
            </button>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-gray-400">{alertsPage + 1} / {totalAlertsPages}</span>
              <button disabled={alertsPage === 0} onClick={() => setAlertsPage(p => Math.max(0, p - 1))} className="p-1.5 rounded-lg border border-gray-200 disabled:opacity-30 hover:bg-gray-50 transition-colors" aria-label="Previous page"><ChevronLeft size={13} /></button>
              <button disabled={alertsPage >= totalAlertsPages - 1} onClick={() => setAlertsPage(p => Math.min(totalAlertsPages - 1, p + 1))} className="p-1.5 rounded-lg border border-gray-200 disabled:opacity-30 hover:bg-gray-50 transition-colors" aria-label="Next page"><ChevronRight size={13} /></button>
            </div>
          </header>

          <AnimatePresence initial={false}>
            {!collapsedSections.has('alerts') && <motion.div initial={{
              height: 0,
              opacity: 0
            }} animate={{
              height: 'auto',
              opacity: 1
            }} exit={{
              height: 0,
              opacity: 0
            }} transition={{
              duration: 0.2
            }} className="overflow-hidden">
              <div className="p-5 space-y-3">
                {currentAlertsSlice.map(a => {
                  const meta = alertTypeMeta[a.type];
                  const matchedStyle = getAlertSource(a.description);
                  const matchedLabel = matchedStyle.label;
                  return <article key={a.id} className="border border-gray-100 rounded-xl p-4 bg-white hover:border-violet-200 transition-colors flex flex-col md:flex-row gap-4">
                    <div className="w-full md:w-36 h-24 md:h-auto rounded-lg overflow-hidden shrink-0">
                      <img src={a.image} alt={a.address} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className={`text-[11px] font-bold ${meta.bg} ${meta.text} px-2 py-0.5 rounded-full ring-1 ${meta.ring}`}>
                          {meta.emoji} {meta.label}
                        </span>
                      </div>
                      <button onClick={() => onOpenListing?.(a.listingId)} className="text-[15px] font-semibold text-[#1F0942] hover:text-violet-600 transition-colors text-left">
                        {a.address}
                      </button>
                      <p className="text-sm text-violet-700 font-bold mt-0.5">{a.price}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-500 mt-1.5">
                        <span className="inline-flex items-center gap-1"><Bed size={12} /> {a.beds}</span>
                        <span className="inline-flex items-center gap-1"><Bath size={12} /> {a.baths}</span>
                        <span className="inline-flex items-center gap-1"><Car size={12} /> {a.car}</span>
                      </div>
                      <div className="mt-2 flex items-center gap-1.5">
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${matchedStyle.bg} ${matchedStyle.text}`}>
                          {matchedLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex md:flex-col items-stretch gap-2 md:w-44 shrink-0">
                      {a.type === 'new-listing' && <button onClick={() => onOpenListing?.(a.listingId)} className="text-xs font-medium px-3 py-2 rounded-lg bg-[#1F0942] text-white hover:bg-[#2C1463] transition-colors inline-flex items-center justify-center gap-1.5">
                        <Eye size={12} /> View Matched Clients
                      </button>}
                      {a.type === 'sales-opp' && <button onClick={() => onOpenListing?.(a.listingId)} className="text-xs font-medium px-3 py-2 rounded-lg bg-[#1F0942] text-white hover:bg-[#2C1463] transition-colors">
                        View Listing
                      </button>}
                      {a.type === 'bd-opp' && <button onClick={() => onOpenListing?.(a.listingId)} className="text-xs font-medium px-3 py-2 rounded-lg bg-[#1F0942] text-white hover:bg-[#2C1463] transition-colors">
                        View Listing
                      </button>}
                    </div>
                  </article>;
                })}
              </div>
            </motion.div>}
          </AnimatePresence>
        </section>
        </React.Fragment>}
      </div>

      {/* Create Client Profile MODAL */}
      <AnimatePresence>
        {createModalFor && <React.Fragment>
            <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => setCreateModalFor(null)} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center" />
            <motion.div initial={{
          opacity: 0,
          scale: 0.95,
          y: 10
        }} animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }} exit={{
          opacity: 0,
          scale: 0.95,
          y: 10
        }} className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[51] bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
                <h3 className="text-base font-bold text-[#1F0942]">Create Client Profile</h3>
                <button onClick={() => setCreateModalFor(null)} className="text-gray-400 hover:text-[#1F0942]">
                  <X size={18} />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <p className="text-xs text-gray-500">Pre-filled from {createModalFor.platform} enquiry</p>
                <div>
                  <label className="text-xs font-medium text-gray-700 mb-1 block">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input value={createForm.name} onChange={e => setCreateForm({
                ...createForm,
                name: e.target.value
              })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-700 mb-1 block">
                    Mobile <span className="text-red-500">*</span>
                  </label>
                  <input value={createForm.mobile} onChange={e => setCreateForm({
                ...createForm,
                mobile: e.target.value
              })} placeholder="04xx xxx xxx" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-700 mb-1 block">
                    Role <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Buyer', 'Vendor', 'Landlord', 'Tenant'] as LeadRole[]).map(r => <button key={r} onClick={() => setCreateForm({
                  ...createForm,
                  role: r
                })} className={`px-3 py-2 text-xs font-medium border rounded-lg transition-colors ${createForm.role === r ? 'border-violet-500 bg-violet-50 text-violet-700' : 'border-gray-200 text-gray-700 hover:border-violet-300'}`}>
                      {r}
                    </button>)}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-700 mb-1 block">Email</label>
                  <input value={createForm.email} onChange={e => setCreateForm({
                ...createForm,
                email: e.target.value
              })} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-700 mb-1 block">Interested Listing</label>
                  <input defaultValue={createModalFor.listing} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                </div>
              </div>
              <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-end gap-2 sticky bottom-0 bg-white">
                <button onClick={() => setCreateModalFor(null)} className="text-sm font-medium px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button onClick={handleSaveClient} className="bg-[#1F0942] text-white rounded-xl px-6 py-2.5 font-semibold text-sm hover:bg-[#2C1463] transition-colors">
                  Save Client
                </button>
              </div>
            </motion.div>
          </React.Fragment>}
      </AnimatePresence>

      {/* Send Recommendation modal (local fallback) */}
      <AnimatePresence>
        {sendRecOpen && <React.Fragment>
            <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => setSendRecOpen(null)} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" />
            <motion.div initial={{
          opacity: 0,
          scale: 0.95
        }} animate={{
          opacity: 1,
          scale: 1
        }} exit={{
          opacity: 0,
          scale: 0.95
        }} className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[460px] max-w-[95vw] bg-white rounded-2xl shadow-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-[#1F0942]">Send Recommendation</h3>
                <button onClick={() => setSendRecOpen(null)} className="text-gray-400 hover:text-[#1F0942]"><X size={18} /></button>
              </div>
              <p className="text-sm text-[#3A2B6B] mb-4">
                Send {sendRecOpen.matches} matching listing{sendRecOpen.matches === 1 ? '' : 's'} to <span className="font-semibold text-violet-600">{sendRecOpen.name}</span> via email?
              </p>
              <div className="flex items-center gap-2">
                <button onClick={() => setSendRecOpen(null)} className="flex-1 text-sm font-medium px-3 py-2.5 rounded-lg bg-[#1F0942] text-white hover:bg-[#2C1463] transition-colors inline-flex items-center justify-center gap-2">
                  <Send size={13} /> Send Now
                </button>
                <button onClick={() => setSendRecOpen(null)} className="text-sm font-medium px-3 py-2.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
              </div>
            </motion.div>
          </React.Fragment>}
      </AnimatePresence>

      <Toast show={toastShow} message={toastMessage} />
    </main>;
};