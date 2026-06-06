import React, { useState } from 'react';
import { Home, Users, FileText, HelpCircle, Bell, ChevronDown, MoreHorizontal, Mail, Home as HomeIcon, TrendingUp, TrendingDown, CheckCircle, Search, Phone, MessageSquare, ArrowUpRight, ArrowDownRight, Filter, Download, Calendar, BarChart2, PieChart, Activity, Star, MapPin, Clock, User, ChevronRight, ArrowUp, ArrowDown, RefreshCw, Eye, Send, Inbox, AlertCircle, List, ArrowUpDown, UserCheck, X, CheckCircle2, Save, Sparkles, Check, MessageCircle, LogOut } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart as RechartsPie, Pie, Cell, AreaChart, Area, Legend } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types ---
type TabType = 'home' | 'clientTouch' | 'report';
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

// --- Mock Data ---
const chartData = [{
  name: '5k',
  value: 20
}, {
  name: '10k',
  value: 45
}, {
  name: '15k',
  value: 30
}, {
  name: '20k',
  value: 80
}, {
  name: '25k',
  value: 40
}, {
  name: '30k',
  value: 35
}, {
  name: '35k',
  value: 50
}, {
  name: '40k',
  value: 15
}, {
  name: '45k',
  value: 60
}, {
  name: '50k',
  value: 55
}, {
  name: '55k',
  value: 40
}, {
  name: '60k',
  value: 45
}] as any[];
const tableData = [{
  id: 'r1',
  name: 'Yi',
  type: 'mobile',
  viewed: 'f',
  responsed: '-',
  recs: 6,
  suburb: '-',
  date: '2025-11-28',
  clientType: 'Buyer'
}, {
  id: 'r2',
  name: 'Peter Nam',
  type: 'mobile',
  viewed: 'f',
  responsed: '-',
  recs: 6,
  suburb: '-',
  date: '2025-11-28',
  clientType: 'Buyer'
}, {
  id: 'r3',
  name: 'Anita Edwards',
  type: 'mobile',
  viewed: 'f',
  responsed: '-',
  recs: 6,
  suburb: '-',
  date: '2025-11-28',
  clientType: 'Buyer'
}, {
  id: 'r4',
  name: 'Vinuk',
  type: 'mobile',
  viewed: 'f',
  responsed: '-',
  recs: 6,
  suburb: '-',
  date: '2025-11-29',
  clientType: 'Other'
}, {
  id: 'r5',
  name: 'Vinuk',
  type: 'email',
  viewed: 'f',
  responsed: '-',
  recs: 6,
  suburb: '-',
  date: '2025-11-29',
  clientType: 'Other'
}, {
  id: 'r6',
  name: 'Nafi',
  type: 'mobile',
  viewed: 'f',
  responsed: '-',
  recs: 6,
  suburb: '-',
  date: '2025-11-29',
  clientType: 'Other'
}, {
  id: 'r7',
  name: 'Nafi',
  type: 'email',
  viewed: 'f',
  responsed: '-',
  recs: 6,
  suburb: '-',
  date: '2025-11-29',
  clientType: 'Other'
}, {
  id: 'r8',
  name: 'Peter Ninnes',
  type: 'mobile',
  viewed: 'f',
  responsed: '-',
  recs: 6,
  suburb: '-',
  date: '2025-11-30',
  clientType: 'Buyer'
}, {
  id: 'r9',
  name: 'Peter Ninnes',
  type: 'email',
  viewed: 'f',
  responsed: '-',
  recs: 6,
  suburb: '-',
  date: '2025-11-30',
  clientType: 'Buyer'
}, {
  id: 'r10',
  name: 'Liz Slater',
  type: 'mobile',
  viewed: 'f',
  responsed: '-',
  recs: 6,
  suburb: '-',
  date: '2025-11-30',
  clientType: 'Buyer'
}] as any[];
const tasks = [{
  id: 't1',
  num: 1,
  text: 'Send recommendation message to ndeniskim@gmail.com clients.'
}, {
  id: 't2',
  num: 2,
  text: 'Provide services to Zhang June of a Lease'
}, {
  id: 't3',
  num: 3,
  text: 'Provide services to Daniel Bello of a Lease'
}, {
  id: 't4',
  num: 4,
  text: 'Provide services to Aaron James of a Lease'
}, {
  id: 't5',
  num: 5,
  text: 'Provide services to Seojin Lim of a Lease'
}] as any[];
const newListingsRanking = [{
  id: 'nl1',
  rank: 1,
  name: 'Suburb name',
  value: '1.6%',
  color: 'bg-orange-500'
}, {
  id: 'nl2',
  rank: 2,
  name: 'Suburb name',
  value: '1.6%',
  color: 'bg-yellow-400'
}, {
  id: 'nl3',
  rank: 3,
  name: 'Suburb name',
  value: '1.6%',
  color: 'bg-lime-400'
}, {
  id: 'nl4',
  rank: 4,
  name: 'Suburb name',
  value: '1.6%',
  color: 'bg-cyan-400'
}, {
  id: 'nl5',
  rank: 5,
  name: 'Suburb name',
  value: '1.6%',
  color: 'bg-blue-700'
}, {
  id: 'nl6',
  rank: 6,
  name: 'Suburb name',
  value: '1.6%',
  color: 'bg-purple-700'
}] as any[];
const transactionsRanking = [{
  id: 'tr1',
  rank: 1,
  name: 'Suburb name',
  value: '103',
  color: 'bg-orange-500'
}, {
  id: 'tr2',
  rank: 2,
  name: 'Suburb name',
  value: '85',
  color: 'bg-yellow-400'
}, {
  id: 'tr3',
  rank: 3,
  name: 'Suburb name',
  value: '74',
  color: 'bg-lime-400'
}] as any[];

// --- Client Touch Data (Reference) ---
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
  address: '6/6-8 Culworth Avenue, Killara NSW 2071 Postcode: 2011',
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

// --- Report Data ---
const reportSummaryCards = [{
  id: 'rep1',
  label: 'Total Leases',
  value: '1,284',
  icon: FileText,
  color: 'bg-indigo-50',
  iconColor: 'text-indigo-600',
  trend: '+14.2%',
  up: true
}, {
  id: 'rep2',
  label: 'Avg. Rent/wk',
  value: '$620',
  icon: TrendingUp,
  color: 'bg-blue-50',
  iconColor: 'text-blue-600',
  trend: '+2.8%',
  up: true
}, {
  id: 'rep3',
  label: 'Vacancy Rate',
  value: '3.4%',
  icon: HomeIcon,
  color: 'bg-rose-50',
  iconColor: 'text-rose-600',
  trend: '-0.6%',
  up: false
}, {
  id: 'rep4',
  label: 'New Enquiries',
  value: '892',
  icon: Inbox,
  color: 'bg-emerald-50',
  iconColor: 'text-emerald-600',
  trend: '+22.1%',
  up: true
}] as any[];
const monthlyData = [{
  month: 'Jan',
  leases: 89,
  enquiries: 134,
  revenue: 55200
}, {
  month: 'Feb',
  leases: 102,
  enquiries: 156,
  revenue: 63240
}, {
  month: 'Mar',
  leases: 118,
  enquiries: 178,
  revenue: 73160
}, {
  month: 'Apr',
  leases: 97,
  enquiries: 143,
  revenue: 60140
}, {
  month: 'May',
  leases: 134,
  enquiries: 201,
  revenue: 83080
}, {
  month: 'Jun',
  leases: 121,
  enquiries: 189,
  revenue: 75020
}, {
  month: 'Jul',
  leases: 143,
  enquiries: 215,
  revenue: 88660
}, {
  month: 'Aug',
  leases: 138,
  enquiries: 208,
  revenue: 85560
}, {
  month: 'Sep',
  leases: 156,
  enquiries: 234,
  revenue: 96720
}, {
  month: 'Oct',
  leases: 149,
  enquiries: 224,
  revenue: 92380
}, {
  month: 'Nov',
  leases: 162,
  enquiries: 243,
  revenue: 100440
}, {
  month: 'Dec',
  leases: 175,
  enquiries: 261,
  revenue: 108500
}] as any[];
const suburbPerformance = [{
  id: 'sp1',
  suburb: 'Surry Hills',
  leases: 87,
  avgRent: '$680',
  vacancy: '2.1%',
  trend: 'up'
}, {
  id: 'sp2',
  suburb: 'Newtown',
  leases: 74,
  avgRent: '$620',
  vacancy: '3.4%',
  trend: 'up'
}, {
  id: 'sp3',
  suburb: 'Glebe',
  leases: 68,
  avgRent: '$590',
  vacancy: '4.2%',
  trend: 'down'
}, {
  id: 'sp4',
  suburb: 'Pyrmont',
  leases: 93,
  avgRent: '$750',
  vacancy: '1.8%',
  trend: 'up'
}, {
  id: 'sp5',
  suburb: 'Chippendale',
  leases: 61,
  avgRent: '$610',
  vacancy: '3.9%',
  trend: 'down'
}, {
  id: 'sp6',
  suburb: 'Redfern',
  leases: 79,
  avgRent: '$640',
  vacancy: '2.7%',
  trend: 'up'
}] as any[];
const pieData = [{
  name: 'Buyer',
  value: 38,
  color: '#6366F1'
}, {
  name: 'Tenant',
  value: 45,
  color: '#06B6D4'
}, {
  name: 'Other',
  value: 17,
  color: '#A78BFA'
}] as any[];

// --- Sub-components ---
const StatCard = ({
  title,
  value,
  trend,
  isUp,
  icon: Icon,
  iconBg
}: any) => <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col justify-between h-36">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm text-slate-500 font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
      </div>
      <div className={`p-3 rounded-full ${iconBg}`}>
        <Icon size={20} className={isUp ? 'text-indigo-600' : 'text-emerald-600'} />
      </div>
    </div>
    <div className="flex items-center text-sm">
      {isUp ? <TrendingUp size={16} className="text-emerald-500 mr-1" /> : <TrendingDown size={16} className="text-rose-500 mr-1" />}
      <span className={isUp ? 'text-emerald-500 font-medium' : 'text-rose-500 font-medium'}>{trend}</span>
      <span className="text-slate-400 ml-1">From last week</span>
    </div>
  </div>;
const ChartSection = ({
  title
}: {
  title: string;
}) => <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-6">
    <h3 className="text-lg font-semibold text-slate-800 mb-6">{title}</h3>
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{
        top: 5,
        right: 20,
        left: -20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{
          fill: '#94A3B8',
          fontSize: 12
        }} dy={10} />
          <YAxis axisLine={false} tickLine={false} tick={{
          fill: '#94A3B8',
          fontSize: 12
        }} tickFormatter={val => `${val}%`} />
          <Tooltip contentStyle={{
          borderRadius: '8px',
          border: 'none',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
        }} />
          <Line type="monotone" dataKey="value" stroke="#6366F1" strokeWidth={2} dot={{
          r: 4,
          fill: '#fff',
          stroke: '#6366F1',
          strokeWidth: 2
        }} activeDot={{
          r: 6,
          fill: '#6366F1',
          stroke: '#fff'
        }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>;

// @component: LeaseAgentDashboard
export const LeaseAgentDashboard = ({
  onLogout,
  roleLabel
}: {
  onLogout?: () => void;
  roleLabel?: string;
} = {}) => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [clientSearch, setClientSearch] = useState('');
  const [reportPeriod, setReportPeriod] = useState('This Year');

  // Client Touch state (from reference)
  const [search, setSearch] = useState('');
  const [txFilter, setTxFilter] = useState<TransactionType>('All');
  const [serviceFilter, setServiceFilter] = useState<'All' | ServiceLevel>('All');
  const [sortField, setSortField] = useState<SortField>('Deadline');
  const [txOpen, setTxOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [selectedClient, setSelectedClient] = useState<ClientCard | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);
  const [composeClients, setComposeClients] = useState<ClientCard[]>([]);
  const [activeComposeIdx, setActiveComposeIdx] = useState(0);
  const [clientEmail, setClientEmail] = useState('');
  const [clientMobile, setClientMobile] = useState('');
  const [emailContent, setEmailContent] = useState('');
  const [smsContent, setSmsContent] = useState('');
  const [sendMode, setSendMode] = useState<'both' | 'email' | 'sms'>('both');
  const [saveDraftSuccess, setSaveDraftSuccess] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };
  const enterSelectMode = () => {
    setSelectMode(true);
    setSelectedIds(new Set());
  };
  const exitSelectMode = () => {
    setSelectMode(false);
    setSelectedIds(new Set());
  };
  const toggleSelect = (id: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };
  const openComposeForSelected = () => {
    const clients = clientCards.filter(c => selectedIds.has(c.id));
    if (clients.length === 0) return;
    setComposeClients(clients);
    setActiveComposeIdx(0);
    const first = clients[0];
    setClientEmail(first.email);
    setClientMobile(first.mobile);
    setEmailContent(generateEmailContent(first.name));
    setSmsContent(generateSmsContent(first.name));
    setSendMode('both');
    setSaveDraftSuccess(false);
    setComposeOpen(true);
    setSelectMode(false);
  };
  const openComposeForSingle = (client: ClientCard) => {
    setComposeClients([client]);
    setActiveComposeIdx(0);
    setClientEmail(client.email);
    setClientMobile(client.mobile);
    setEmailContent(generateEmailContent(client.name));
    setSmsContent(generateSmsContent(client.name));
    setSendMode('both');
    setSaveDraftSuccess(false);
    setComposeOpen(true);
  };
  const switchComposeClient = (idx: number) => {
    const client = composeClients[idx];
    setActiveComposeIdx(idx);
    setClientEmail(client.email);
    setClientMobile(client.mobile);
    setEmailContent(generateEmailContent(client.name));
    setSmsContent(generateSmsContent(client.name));
  };
  const handleSend = () => {
    setComposeOpen(false);
    showToast(`Message sent to ${composeClients.length > 1 ? `${composeClients.length} clients` : composeClients[0]?.name}`);
  };
  const handleSaveDraft = () => {
    setSaveDraftSuccess(true);
    showToast('Draft saved successfully');
    setTimeout(() => setSaveDraftSuccess(false), 2000);
  };
  const filteredClients = clientCards.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.address.toLowerCase().includes(search.toLowerCase());
    const matchesTx = txFilter === 'All' || c.type === txFilter;
    const matchesService = serviceFilter === 'All' || c.service === serviceFilter;
    return matchesSearch && matchesTx && matchesService;
  }).sort((a, b) => {
    if (sortField === 'Name') return a.name.localeCompare(b.name);
    return b.date.localeCompare(a.date);
  });
  const activeClient = composeClients[activeComposeIdx] ?? null;
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <div className="flex flex-col gap-6">
            {/* Top row: Stats + Tasks side by side */}
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Stats + Charts column */}
              <div className="flex-1 flex flex-col min-w-0">
                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <StatCard title="Client requests" value="40,689" trend="8.5% Up" isUp={true} icon={Users} iconBg="bg-indigo-50" />
                  <StatCard title="New listings" value="40,689" trend="8.5% Up" isUp={true} icon={HomeIcon} iconBg="bg-blue-50" />
                  <StatCard title="Upcoming task" value="40,689" trend="4.3% Down" isUp={false} icon={CheckCircle} iconBg="bg-emerald-50" />
                </div>

                {/* Charts */}
                <ChartSection title="Trend of requests" />
                <ChartSection title="Trends in rental amounts" />
                <ChartSection title="Trends in transaction" />
              </div>

              {/* Right Sidebar Column */}
              <div className="w-full lg:w-80 flex flex-col gap-6 shrink-0">
                {/* Tasks Card */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-semibold text-slate-800">Today's Follow-up Schedule</h3>
                    <button className="text-slate-400 hover:text-slate-600"><MoreHorizontal size={18} /></button>
                  </div>
                  <div className="border-b border-slate-100 mb-4 pb-2">
                    <span className="text-sm text-slate-500">Detail Task</span>
                  </div>
                  <ul className="space-y-4 mb-6">
                    {tasks.map(task => <li key={task.id} className="flex gap-3 items-start">
                        <span className="w-6 h-6 rounded bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-medium shrink-0 mt-0.5">
                          {task.num}
                        </span>
                        <span className="text-sm text-slate-600 leading-snug">{task.text}</span>
                      </li>)}
                  </ul>
                  <button className="w-full py-2.5 bg-[#5A67D8] hover:bg-[#4C51BF] text-white rounded-lg font-medium transition-colors shadow-sm">
                    Go To Detail
                  </button>
                </div>

                {/* Ranking Card 1 */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                  <h3 className="text-sm font-semibold text-slate-800 mb-4">Ranking of new listing ratio(by suburb)</h3>
                  <ul className="space-y-3">
                    {newListingsRanking.map(item => <li key={item.id} className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium text-white ${item.color}`}>
                            {item.rank}
                          </span>
                          <span className="text-sm text-slate-600">{item.name}</span>
                        </div>
                        <span className="text-sm font-medium text-slate-700">{item.value}</span>
                      </li>)}
                  </ul>
                </div>

                {/* Ranking Card 2 — fills remaining space */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex-1">
                  <h3 className="text-sm font-semibold text-slate-800 mb-4">Ranking of transactions number(by suburb)</h3>
                  <ul className="space-y-3">
                    {transactionsRanking.map(item => <li key={item.id} className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium text-white ${item.color}`}>
                            {item.rank}
                          </span>
                          <span className="text-sm text-slate-600">{item.name}</span>
                        </div>
                        <span className="text-sm font-medium text-slate-700">{item.value}</span>
                      </li>)}
                  </ul>
                </div>
              </div>
            </div>

            {/* Message Sent — full width below */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 overflow-hidden">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-slate-800">Message Sent</h3>
                <div className="flex gap-3">
                  <button className="flex items-center px-3 py-1.5 border border-slate-200 rounded-md text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
                    <Mail size={16} className="mr-2" />
                    <span>Contact Type</span>
                    <ChevronDown size={14} className="ml-2" />
                  </button>
                  <button className="flex items-center px-3 py-1.5 border border-slate-200 rounded-md text-sm text-slate-600 bg-white hover:bg-slate-50 transition-colors">
                    <span>Sorted By: Sent Date</span>
                    <TrendingDown size={14} className="ml-2" />
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F8F5FF] text-slate-700 font-medium">
                    <tr>
                      <th className="px-4 py-3 rounded-l-lg">Client Name</th>
                      <th className="px-4 py-3">Contact Type</th>
                      <th className="px-4 py-3">Is Viewed</th>
                      <th className="px-4 py-3">Is Responsed</th>
                      <th className="px-4 py-3 text-center">Recomended Number</th>
                      <th className="px-4 py-3">Suburb</th>
                      <th className="px-4 py-3">Sent Date</th>
                      <th className="px-4 py-3">Client Type</th>
                      <th className="px-4 py-3 rounded-r-lg">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.map(row => <tr key={row.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-4 text-slate-700 font-medium">{row.name}</td>
                        <td className="px-4 py-4 text-slate-500">{row.type}</td>
                        <td className="px-4 py-4 text-slate-500">{row.viewed}</td>
                        <td className="px-4 py-4 text-slate-500">{row.responsed}</td>
                        <td className="px-4 py-4 text-slate-500 text-center">{row.recs}</td>
                        <td className="px-4 py-4 text-slate-500">{row.suburb}</td>
                        <td className="px-4 py-4 text-slate-500">{row.date}</td>
                        <td className="px-4 py-4 text-slate-500">{row.clientType}</td>
                        <td className="px-4 py-4">
                          <button className="px-4 py-1.5 bg-emerald-100 text-emerald-700 rounded-md text-xs font-medium hover:bg-emerald-200 transition-colors">
                            View
                          </button>
                        </td>
                      </tr>)}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex justify-between items-center text-sm text-slate-500">
                <span>Showing 1-10 of 224</span>
                <div className="flex gap-1">
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50">
                    <span>&lt;</span>
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50">
                    <span>&gt;</span>
                  </button>
                </div>
              </div>
            </div>
          </div>;
      case 'clientTouch':
        return <div className="flex-1 overflow-y-auto p-6">
            {/* Page header */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Client Touch</h2>
              <p className="text-sm text-gray-400 mt-0.5">{clientCards.length} total client enquiries</p>
            </div>

            {/* Controls row */}
            <div className="flex items-center gap-3 mb-6 flex-wrap">
              <div className="relative flex-1 min-w-[200px] max-w-sm">
                <Search size={14} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" placeholder="Search Client/Listings" value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" />
              </div>

              <div className="flex items-center gap-2 ml-auto flex-wrap">
                {/* Transaction Type Filter */}
                <div className="relative">
                  <button onClick={() => {
                  setTxOpen(v => !v);
                  setServiceOpen(false);
                  setSortOpen(false);
                }} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors">
                    <List size={14} />
                    <span>Transaction Type{txFilter !== 'All' ? `: ${txFilter}` : ''}</span>
                    <ChevronDown size={12} className={`transition-transform ${txOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {txOpen && <motion.div initial={{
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
                      setTxFilter(opt);
                      setTxOpen(false);
                    }} className={`w-full text-left px-4 py-2 text-sm capitalize transition-colors ${txFilter === opt ? 'text-violet-600 font-semibold bg-violet-50' : 'text-gray-600 hover:bg-gray-50'}`}>{opt}</button>)}
                      </motion.div>}
                  </AnimatePresence>
                </div>

                {/* Service Type Filter */}
                <div className="relative">
                  <button onClick={() => {
                  setServiceOpen(v => !v);
                  setTxOpen(false);
                  setSortOpen(false);
                }} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors">
                    <MessageSquare size={14} />
                    <span>Service Type{serviceFilter !== 'All' ? `: ${serviceFilter}` : ''}</span>
                    <ChevronDown size={12} className={`transition-transform ${serviceOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {serviceOpen && <motion.div initial={{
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
                      setServiceFilter(opt);
                      setServiceOpen(false);
                    }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${serviceFilter === opt ? 'text-violet-600 font-semibold bg-violet-50' : 'text-gray-600 hover:bg-gray-50'}`}>{opt}</button>)}
                      </motion.div>}
                  </AnimatePresence>
                </div>

                {/* Sort By */}
                <div className="relative">
                  <button onClick={() => {
                  setSortOpen(v => !v);
                  setTxOpen(false);
                  setServiceOpen(false);
                }} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors">
                    <ArrowUpDown size={14} />
                    <span>Sort By: {sortField}</span>
                    <ChevronDown size={12} className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {sortOpen && <motion.div initial={{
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
                      setSortField(opt);
                      setSortOpen(false);
                    }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${sortField === opt ? 'text-violet-600 font-semibold bg-violet-50' : 'text-gray-600 hover:bg-gray-50'}`}>{opt}</button>)}
                      </motion.div>}
                  </AnimatePresence>
                </div>

                {/* Select Client / Confirm / Cancel */}
                {!selectMode ? <motion.button whileTap={{
                scale: 0.97
              }} onClick={enterSelectMode} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold shadow-sm shadow-violet-200 transition-colors">
                    <UserCheck size={15} />
                    <span>Select Client</span>
                  </motion.button> : <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500 font-medium">
                      {selectedIds.size > 0 ? `${selectedIds.size} selected` : 'Tap cards to select'}
                    </span>
                    <motion.button whileTap={{
                  scale: 0.97
                }} onClick={openComposeForSelected} disabled={selectedIds.size === 0} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 disabled:bg-violet-300 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-sm shadow-violet-200 transition-all">
                      <Sparkles size={15} />
                      <span>AI Compose</span>
                    </motion.button>
                    <button onClick={exitSelectMode} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-200 text-gray-500 text-sm font-medium hover:bg-gray-50 transition-colors">
                      <X size={14} />
                      <span>Cancel</span>
                    </button>
                  </div>}
              </div>
            </div>

            {/* Selection mode banner */}
            <AnimatePresence>
              {selectMode && <motion.div initial={{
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
              {filteredClients.map((client, idx) => {
              const isSelected = selectedIds.has(client.id);
              return <motion.article key={client.id} initial={{
                opacity: 0,
                y: 16
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                delay: idx * 0.04,
                duration: 0.3
              }} onClick={() => selectMode ? toggleSelect(client.id) : setSelectedClient(client)} className={`bg-white rounded-xl border shadow-sm transition-all p-5 flex flex-col gap-3 cursor-pointer group ${selectMode ? isSelected ? 'border-violet-400 ring-2 ring-violet-200 shadow-md' : 'border-gray-100 hover:border-violet-200 hover:shadow-md' : 'border-gray-100 hover:shadow-md hover:border-violet-100'}`}>
                    {/* Selection checkbox */}
                    {selectMode && <div className={`absolute top-3 right-3 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-violet-600 border-violet-600' : 'border-gray-300 bg-white'}`}>
                        {isSelected && <Check size={11} className="text-white" strokeWidth={3} />}
                      </div>}

                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className={`text-sm font-bold transition-colors truncate ${isSelected ? 'text-violet-700' : 'text-gray-900 group-hover:text-violet-700'}`}>
                          {client.name}
                        </h4>
                        <p className="text-xs text-gray-400 mt-0.5 capitalize">{client.type}</p>
                      </div>
                      {!selectMode && <button onClick={e => {
                    e.stopPropagation();
                    setSelectedClient(client);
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
                      <span className={`flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${serviceColors[client.service]}`}>
                        {client.service === 'Deep Service' ? <Star size={10} className="fill-amber-400 text-amber-400" /> : <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" aria-hidden="true" />}
                        <span>{client.service}</span>
                      </span>
                      {!selectMode && <button onClick={e => {
                    e.stopPropagation();
                    openComposeForSingle(client);
                  }} className="flex items-center gap-1 text-[11px] font-semibold text-violet-600 hover:text-violet-800 transition-colors">
                          <Sparkles size={11} />
                          <span>AI Compose</span>
                        </button>}
                    </div>
                  </motion.article>;
            })}
            </div>

            {filteredClients.length === 0 && <div className="flex flex-col items-center justify-center py-20 gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                  <Search size={20} className="text-gray-300" />
                </div>
                <p className="text-sm text-gray-400 font-medium">No clients found</p>
              </div>}

            {/* Detail Drawer */}
            <AnimatePresence>
              {selectedClient && !composeOpen && <motion.div initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} exit={{
              opacity: 0
            }} className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4" onClick={() => setSelectedClient(null)}>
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
                duration: 0.25
              }} className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6" onClick={e => e.stopPropagation()}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{selectedClient.name}</h3>
                        <p className="text-sm text-gray-400 capitalize mt-0.5">{selectedClient.type}</p>
                      </div>
                      <span className={`flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${serviceColors[selectedClient.service]}`}>
                        {selectedClient.service === 'Deep Service' ? <Star size={10} className="fill-amber-400 text-amber-400" /> : <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" aria-hidden="true" />}
                        <span>{selectedClient.service}</span>
                      </span>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-4 mb-4">
                      <p className="text-sm text-gray-700 leading-relaxed">{selectedClient.address}</p>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-400 mb-5">
                      <span className="flex items-center gap-1.5">
                        <MessageCircle size={13} />
                        <span>{selectedClient.recommendations} Recommendations</span>
                      </span>
                      <span className="tabular-nums">{selectedClient.date}</span>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => {
                    setSelectedClient(null);
                    openComposeForSingle(selectedClient);
                  }} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition-colors">
                        <Sparkles size={14} />
                        <span>AI Compose</span>
                      </button>
                      <button onClick={() => setSelectedClient(null)} className="flex-1 py-2.5 rounded-xl bg-gray-100 text-gray-700 text-sm font-semibold hover:bg-gray-200 transition-colors">
                        Close
                      </button>
                    </div>
                  </motion.div>
                </motion.div>}
            </AnimatePresence>

            {/* Compose Modal */}
            <AnimatePresence>
              {composeOpen && activeClient && <motion.div initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} exit={{
              opacity: 0
            }} className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setComposeOpen(false)}>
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
                        {composeClients.length > 1 && <span className="text-xs text-violet-600 bg-violet-50 border border-violet-100 px-2 py-0.5 rounded-full font-semibold">
                            {composeClients.length} clients
                          </span>}
                      </div>
                      <button onClick={() => setComposeOpen(false)} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors">
                        <X size={15} />
                      </button>
                    </div>

                    {/* Multi-client tab switcher */}
                    {composeClients.length > 1 && <div className="flex gap-1 px-6 pt-4 overflow-x-auto">
                        {composeClients.map((c, i) => <button key={c.id} onClick={() => switchComposeClient(i)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${activeComposeIdx === i ? 'bg-violet-600 text-white border-violet-600' : 'bg-white text-gray-500 border-gray-200 hover:border-violet-200 hover:text-violet-600'}`}>
                            <span>{c.name}</span>
                          </button>)}
                      </div>}

                    {/* Contact inputs */}
                    <div className="px-6 pt-4 pb-3 grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <label className="text-sm font-semibold text-gray-700 shrink-0 w-28">
                          <span>Client email:</span>
                        </label>
                        <input type="email" value={clientEmail} onChange={e => setClientEmail(e.target.value)} className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" placeholder="client@email.com" />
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
                        <input type="tel" value={clientMobile} onChange={e => setClientMobile(e.target.value)} className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" placeholder="+61 4XX XXX XXX" />
                      </div>
                      <div className="flex items-center gap-2 justify-end">
                        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
                          <button onClick={() => setSendMode('both')} className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${sendMode === 'both' ? 'bg-white text-violet-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                            <span>Both</span>
                          </button>
                          <button onClick={() => setSendMode('email')} className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${sendMode === 'email' ? 'bg-white text-violet-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                            <Mail size={11} />
                            <span>Email</span>
                          </button>
                          <button onClick={() => setSendMode('sms')} className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${sendMode === 'sms' ? 'bg-white text-violet-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                            <MessageSquare size={11} />
                            <span>SMS</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Email + SMS panels */}
                    <div className="grid grid-cols-2 gap-0 px-6 pb-4">
                      <div className={`flex flex-col rounded-xl overflow-hidden border border-violet-200 ${sendMode === 'sms' ? 'opacity-40 pointer-events-none' : ''} mr-2`}>
                        <div className="bg-violet-600 px-4 py-2.5 flex items-center gap-2">
                          <Mail size={14} className="text-white" />
                          <h4 className="text-sm font-bold text-white">Email</h4>
                        </div>
                        <div className="bg-violet-50/30 flex-1">
                          <textarea value={emailContent} onChange={e => setEmailContent(e.target.value)} rows={13} className="w-full h-full min-h-[260px] text-xs text-gray-700 leading-relaxed p-4 bg-transparent resize-none focus:outline-none" />
                        </div>
                      </div>
                      <div className={`flex flex-col rounded-xl overflow-hidden border border-violet-200 ${sendMode === 'email' ? 'opacity-40 pointer-events-none' : ''} ml-2`}>
                        <div className="bg-violet-600 px-4 py-2.5 flex items-center gap-2">
                          <MessageSquare size={14} className="text-white" />
                          <h4 className="text-sm font-bold text-white">SMS</h4>
                        </div>
                        <div className="bg-violet-50/30 flex-1">
                          <textarea value={smsContent} onChange={e => setSmsContent(e.target.value)} rows={13} className="w-full h-full min-h-[260px] text-xs text-gray-700 leading-relaxed p-4 bg-transparent resize-none focus:outline-none" />
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center justify-between px-6 pb-5 pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-400">
                        {composeClients.length > 1 ? `Sending to ${composeClients.length} clients` : `Sending to ${activeClient.name}`}
                      </p>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setComposeOpen(false)} className="px-4 py-2 rounded-xl text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors">
                          Cancel
                        </button>
                        <motion.button whileTap={{
                      scale: 0.97
                    }} onClick={handleSaveDraft} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${saveDraftSuccess ? 'bg-emerald-500 text-white' : 'bg-amber-400 hover:bg-amber-500 text-white'}`}>
                          <Save size={13} />
                          <span>{saveDraftSuccess ? 'Saved!' : 'Save draft'}</span>
                        </motion.button>
                        <motion.button whileTap={{
                      scale: 0.97
                    }} onClick={handleSend} className="px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-500 hover:bg-emerald-600 text-white transition-colors flex items-center gap-2 shadow-sm shadow-emerald-100">
                          <Send size={13} />
                          <span>Send</span>
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>}
            </AnimatePresence>
          </div>;
      case 'report':
        return <div className="flex flex-col gap-6">
            {/* Header Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 shadow-sm">
                  <Calendar size={15} className="text-slate-400" />
                  <span>{reportPeriod}</span>
                  <ChevronDown size={14} className="text-slate-400" />
                </div>
                <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
                  <RefreshCw size={14} />
                  <span>Refresh</span>
                </button>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#5A67D8] text-white rounded-lg text-sm font-medium hover:bg-[#4C51BF] transition-colors">
                <Download size={14} />
                <span>Export Report</span>
              </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {reportSummaryCards.map(card => <div key={card.id} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
                  <div className="flex justify-between items-start mb-3">
                    <p className="text-sm text-slate-500 font-medium">{card.label}</p>
                    <div className={`p-2 rounded-full ${card.color}`}>
                      <card.icon size={16} className={card.iconColor} />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-slate-800 mb-2">{card.value}</p>
                  <div className="flex items-center text-xs">
                    {card.up ? <ArrowUpRight size={13} className="text-emerald-500 mr-1" /> : <ArrowDownRight size={13} className="text-rose-500 mr-1" />}
                    <span className={card.up ? 'text-emerald-500 font-medium' : 'text-rose-500 font-medium'}>{card.trend}</span>
                    <span className="text-slate-400 ml-1">vs last year</span>
                  </div>
                </div>)}
            </div>

            {/* Main Charts Row */}
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Monthly Leases Area Chart */}
              <div className="flex-1 bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-base font-semibold text-slate-800">Lease & Enquiry Trends</h3>
                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#6366F1] inline-block"></span>
                      <span>Leases</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4] inline-block"></span>
                      <span>Enquiries</span>
                    </span>
                  </div>
                </div>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyData} margin={{
                    top: 5,
                    right: 10,
                    left: -20,
                    bottom: 0
                  }}>
                      <defs>
                        <linearGradient id="leaseGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366F1" stopOpacity={0.15} />
                          <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="enquiryGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.15} />
                          <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                      fill: '#94A3B8',
                      fontSize: 11
                    }} />
                      <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#94A3B8',
                      fontSize: 11
                    }} />
                      <Tooltip contentStyle={{
                      borderRadius: '8px',
                      border: 'none',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }} />
                      <Area type="monotone" dataKey="leases" stroke="#6366F1" strokeWidth={2} fill="url(#leaseGrad)" dot={{
                      r: 3,
                      fill: '#fff',
                      stroke: '#6366F1',
                      strokeWidth: 2
                    }} />
                      <Area type="monotone" dataKey="enquiries" stroke="#06B6D4" strokeWidth={2} fill="url(#enquiryGrad)" dot={{
                      r: 3,
                      fill: '#fff',
                      stroke: '#06B6D4',
                      strokeWidth: 2
                    }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Revenue Bar Chart */}
              <div className="w-full lg:w-72 bg-white rounded-xl p-6 shadow-sm border border-slate-100 shrink-0">
                <h3 className="text-base font-semibold text-slate-800 mb-2">Monthly Revenue</h3>
                <p className="text-xs text-slate-400 mb-5">Gross lease revenue (AUD)</p>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData.slice(-6)} margin={{
                    top: 0,
                    right: 0,
                    left: -25,
                    bottom: 0
                  }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                      fill: '#94A3B8',
                      fontSize: 11
                    }} />
                      <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#94A3B8',
                      fontSize: 10
                    }} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                      <Tooltip contentStyle={{
                      borderRadius: '8px',
                      border: 'none',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }} formatter={(v: any) => [`$${v.toLocaleString()}`, 'Revenue']} />
                      <Bar dataKey="revenue" fill="#6366F1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Suburb Performance Table */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-base font-semibold text-slate-800">Suburb Performance</h3>
                <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                  <Filter size={14} />
                  <span>Filter</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F8F5FF] text-slate-700 font-medium">
                    <tr>
                      <th className="px-4 py-3 rounded-l-lg">Suburb</th>
                      <th className="px-4 py-3 text-center">Total Leases</th>
                      <th className="px-4 py-3 text-center">Avg. Rent/wk</th>
                      <th className="px-4 py-3 text-center">Vacancy Rate</th>
                      <th className="px-4 py-3 text-center rounded-r-lg">Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {suburbPerformance.map(row => <tr key={row.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <MapPin size={14} className="text-slate-400" />
                            <span className="font-medium text-slate-700">{row.suburb}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center text-slate-600">{row.leases}</td>
                        <td className="px-4 py-4 text-center font-medium text-slate-700">{row.avgRent}</td>
                        <td className="px-4 py-4 text-center">
                          <span className={`px-2 py-1 rounded text-xs font-medium
                            ${parseFloat(row.vacancy) < 3 ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                            {row.vacancy}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          {row.trend === 'up' ? <span className="inline-flex items-center gap-1 text-emerald-500 text-xs font-medium">
                                <ArrowUpRight size={14} />
                                <span>Up</span>
                              </span> : <span className="inline-flex items-center gap-1 text-rose-500 text-xs font-medium">
                                <ArrowDownRight size={14} />
                                <span>Down</span>
                              </span>}
                        </td>
                      </tr>)}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex justify-between items-center text-sm text-slate-500">
                <span>Showing 6 of 48 suburbs</span>
                <div className="flex gap-1">
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50">
                    <span>&lt;</span>
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-50">
                    <span>&gt;</span>
                  </button>
                </div>
              </div>
            </div>
          </div>;
    }
  };

  // @return
  return <div className="flex h-screen bg-[#F8FAFC] font-sans overflow-hidden">
      {/* Toast notification */}
      <AnimatePresence>
        {toastVisible && <motion.div initial={{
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
            <span>{toastMessage}</span>
          </motion.div>}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <div className="h-20 flex items-center px-6">
          <h1 className="text-sm font-bold tracking-[0.2em] text-slate-800 uppercase">
            McConnell Bourn
          </h1>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-2">
          <button onClick={() => setActiveTab('home')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
              ${activeTab === 'home' ? 'bg-[#F8F5FF] text-[#5A67D8]' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Home size={20} className={activeTab === 'home' ? 'text-[#5A67D8]' : 'text-slate-400'} />
            <span>Home</span>
          </button>

          <button onClick={() => setActiveTab('clientTouch')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
              ${activeTab === 'clientTouch' ? 'bg-[#F8F5FF] text-[#5A67D8]' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Users size={20} className={activeTab === 'clientTouch' ? 'text-[#5A67D8]' : 'text-slate-400'} />
            <span>Client Touch</span>
          </button>

          <button onClick={() => setActiveTab('report')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors
              ${activeTab === 'report' ? 'bg-[#F8F5FF] text-[#5A67D8]' : 'text-slate-600 hover:bg-slate-50'}`}>
            <FileText size={20} className={activeTab === 'report' ? 'text-[#5A67D8]' : 'text-slate-400'} />
            <span>Reports</span>
          </button>
        </nav>

        <div className="p-4">
          <div className="bg-slate-900 rounded-xl p-5 text-center text-white relative overflow-hidden">
            <div className="w-10 h-10 bg-black/30 rounded-full flex items-center justify-center mx-auto mb-3 border border-white/10">
              <HelpCircle size={20} className="text-white" />
            </div>
            <h4 className="font-semibold text-sm mb-2">Help Center</h4>
            <p className="text-xs text-slate-300 mb-4 px-2">Having Trouble in Learning. Please contact us for more questions.</p>
            <button className="w-full py-2 bg-white text-slate-900 text-xs font-semibold rounded-lg hover:bg-slate-100 transition-colors">
              Go To Help Center
            </button>
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 flex flex-col min-w-0 h-full">
        {/* Top Header */}
        <header className="h-20 bg-[#F8FAFC] flex items-center justify-between px-8 shrink-0">
          <h2 className="text-2xl font-bold text-slate-800">
            {activeTab === 'home' && <span>Dashboard</span>}
            {activeTab === 'clientTouch' && <span>Client Touch</span>}
            {activeTab === 'report' && <span>Reports</span>}
          </h2>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-100">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center">
              <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=f8fafc" alt="User avatar" className="w-full h-full object-cover" />
            </div>
            {roleLabel && <span className="text-sm font-medium text-slate-600">{roleLabel}</span>}
            {onLogout && <button onClick={onLogout} className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-red-500 transition-colors" title="Sign out">
                <LogOut size={17} />
              </button>}
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-8 pt-0">
          {renderContent()}
        </div>
      </main>
    </div>;
};