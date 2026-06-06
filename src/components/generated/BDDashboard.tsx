import React, { useState } from 'react';
import { Home, Bell, TrendingUp, TrendingDown, Users, Building2, ChevronDown, ChevronRight, LogOut, ExternalLink, MapPin, Clock, DollarSign, CheckCircle2, Mail, Phone, BarChart2, ClipboardList, ArrowUpRight, X, UserCheck, HelpCircle, FileText, ChevronUp, Flame, ListChecks, UserPlus, Send, CalendarDays, CircleDot, Users2, Activity, AlertTriangle, Inbox, Eye, RefreshCw, Zap, Map } from 'lucide-react';
import { AreaChart, Area, BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ComposedChart } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Types ────────────────────────────────────────────────────────────────

type BDRole = 'bd' | 'bd-team-leader' | 'bd-manager';
type Page = 'home' | 'task-list' | 'assign' | 'market';
type DateRange = '7d' | '30d';
type TaskCategory = 'external' | 'internal' | 'property' | 'owner-nurture';
type TaskPriority = 'high' | 'medium' | 'low';
type TaskStatus = 'pending' | 'in-progress' | 'done';
type Task = {
  id: string;
  category: TaskCategory;
  subType: string;
  landlordName: string;
  address: string;
  suburb: string;
  detail: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  source: string;
  buyerName?: string;
  occupancyType?: 'owner-occupier' | 'investment';
  emailEngagement?: 'high' | 'medium' | 'none';
  daysOnMarket?: number;
  assignedTo?: string;
};
type BDAgent = {
  id: string;
  name: string;
  avatar: string;
  office: string;
  weeklyApproaches: number;
  weeklyConversions: number;
  weeklyEmails: number;
  weeklyTasks: number;
  trend: 'up' | 'down' | 'flat';
  conversionTarget: number;
};
type MarketMetric = {
  label: string;
  value: string;
  change: string;
  changeType: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
};
type TrendPoint = {
  month: string;
  rent: number;
  dom: number;
  listings: number;
};
type OfficePoint = {
  month: string;
  listings: number;
  conversions: number;
  approaches: number;
};
type SuburbStat = {
  suburb: string;
  medianRent: number;
  dom: number;
  listings: number;
  rentChange: number;
  domChange: number;
  listingsChange: number;
};
type OfficeStat = {
  office: string;
  listings: number;
  conversions: number;
  avgDom: number;
  convRate: number;
  trend: 'up' | 'down' | 'flat';
};
type DailyPoint = {
  day: string;
  newListings: number;
  rentedOut: number;
  avgRent: number;
};

// ─── Static Data ────────────────────────────────────────────────────────

const marketTrendData: TrendPoint[] = [{
  month: 'Nov',
  rent: 620,
  dom: 18,
  listings: 42
}, {
  month: 'Dec',
  rent: 615,
  dom: 20,
  listings: 38
}, {
  month: 'Jan',
  rent: 630,
  dom: 17,
  listings: 45
}, {
  month: 'Feb',
  rent: 645,
  dom: 15,
  listings: 51
}, {
  month: 'Mar',
  rent: 658,
  dom: 14,
  listings: 58
}, {
  month: 'Apr',
  rent: 670,
  dom: 13,
  listings: 63
}];
const officeTrendData: OfficePoint[] = [{
  month: 'Nov',
  listings: 12,
  conversions: 4,
  approaches: 28
}, {
  month: 'Dec',
  listings: 10,
  conversions: 3,
  approaches: 22
}, {
  month: 'Jan',
  listings: 14,
  conversions: 5,
  approaches: 31
}, {
  month: 'Feb',
  listings: 16,
  conversions: 6,
  approaches: 35
}, {
  month: 'Mar',
  listings: 18,
  conversions: 7,
  approaches: 38
}, {
  month: 'Apr',
  listings: 21,
  conversions: 9,
  approaches: 41
}];
const last30DaysDailyData: DailyPoint[] = [{
  day: 'Mar 15',
  newListings: 3,
  rentedOut: 2,
  avgRent: 648
}, {
  day: 'Mar 16',
  newListings: 1,
  rentedOut: 3,
  avgRent: 652
}, {
  day: 'Mar 17',
  newListings: 4,
  rentedOut: 1,
  avgRent: 650
}, {
  day: 'Mar 18',
  newListings: 2,
  rentedOut: 2,
  avgRent: 655
}, {
  day: 'Mar 19',
  newListings: 5,
  rentedOut: 4,
  avgRent: 658
}, {
  day: 'Mar 20',
  newListings: 3,
  rentedOut: 3,
  avgRent: 660
}, {
  day: 'Mar 21',
  newListings: 2,
  rentedOut: 1,
  avgRent: 657
}, {
  day: 'Mar 22',
  newListings: 6,
  rentedOut: 2,
  avgRent: 662
}, {
  day: 'Mar 23',
  newListings: 4,
  rentedOut: 5,
  avgRent: 664
}, {
  day: 'Mar 24',
  newListings: 3,
  rentedOut: 3,
  avgRent: 661
}, {
  day: 'Mar 25',
  newListings: 5,
  rentedOut: 2,
  avgRent: 665
}, {
  day: 'Mar 26',
  newListings: 2,
  rentedOut: 4,
  avgRent: 668
}, {
  day: 'Mar 27',
  newListings: 4,
  rentedOut: 3,
  avgRent: 666
}, {
  day: 'Mar 28',
  newListings: 3,
  rentedOut: 2,
  avgRent: 670
}, {
  day: 'Mar 29',
  newListings: 1,
  rentedOut: 4,
  avgRent: 672
}, {
  day: 'Mar 30',
  newListings: 5,
  rentedOut: 3,
  avgRent: 669
}, {
  day: 'Mar 31',
  newListings: 4,
  rentedOut: 2,
  avgRent: 673
}, {
  day: 'Apr 1',
  newListings: 6,
  rentedOut: 5,
  avgRent: 675
}, {
  day: 'Apr 2',
  newListings: 3,
  rentedOut: 3,
  avgRent: 671
}, {
  day: 'Apr 3',
  newListings: 4,
  rentedOut: 4,
  avgRent: 674
}, {
  day: 'Apr 4',
  newListings: 2,
  rentedOut: 3,
  avgRent: 676
}, {
  day: 'Apr 5',
  newListings: 5,
  rentedOut: 2,
  avgRent: 678
}, {
  day: 'Apr 6',
  newListings: 3,
  rentedOut: 4,
  avgRent: 675
}, {
  day: 'Apr 7',
  newListings: 4,
  rentedOut: 3,
  avgRent: 679
}, {
  day: 'Apr 8',
  newListings: 6,
  rentedOut: 4,
  avgRent: 680
}, {
  day: 'Apr 9',
  newListings: 2,
  rentedOut: 5,
  avgRent: 677
}, {
  day: 'Apr 10',
  newListings: 5,
  rentedOut: 3,
  avgRent: 682
}, {
  day: 'Apr 11',
  newListings: 4,
  rentedOut: 4,
  avgRent: 684
}, {
  day: 'Apr 12',
  newListings: 3,
  rentedOut: 2,
  avgRent: 681
}, {
  day: 'Apr 13',
  newListings: 5,
  rentedOut: 5,
  avgRent: 685
}];
const suburbStats: SuburbStat[] = [{
  suburb: 'St Ives',
  medianRent: 720,
  dom: 11,
  listings: 18,
  rentChange: 2.3,
  domChange: -1.5,
  listingsChange: 12.5
}, {
  suburb: 'Killara',
  medianRent: 695,
  dom: 13,
  listings: 12,
  rentChange: 1.8,
  domChange: -0.8,
  listingsChange: 9.1
}, {
  suburb: 'Gordon',
  medianRent: 670,
  dom: 14,
  listings: 10,
  rentChange: 1.2,
  domChange: -0.5,
  listingsChange: 7.4
}, {
  suburb: 'Pymble',
  medianRent: 680,
  dom: 12,
  listings: 9,
  rentChange: 2.0,
  domChange: -1.2,
  listingsChange: 15.2
}, {
  suburb: 'Turramurra',
  medianRent: 650,
  dom: 16,
  listings: 8,
  rentChange: 0.9,
  domChange: 0.3,
  listingsChange: -2.1
}, {
  suburb: 'Wahroonga',
  medianRent: 665,
  dom: 15,
  listings: 6,
  rentChange: 1.5,
  domChange: -0.2,
  listingsChange: 4.8
}];
const officeStats: OfficeStat[] = [{
  office: 'St Ives',
  listings: 21,
  conversions: 9,
  avgDom: 11,
  convRate: 42.9,
  trend: 'up'
}, {
  office: 'Chatswood',
  listings: 17,
  conversions: 7,
  avgDom: 14,
  convRate: 41.2,
  trend: 'up'
}, {
  office: 'Hurstville',
  listings: 13,
  conversions: 4,
  avgDom: 16,
  convRate: 30.8,
  trend: 'down'
}, {
  office: 'Zetland',
  listings: 11,
  conversions: 3,
  avgDom: 18,
  convRate: 27.3,
  trend: 'flat'
}];
const officeRadarData = [{
  metric: 'Listings',
  Chatswood: 71,
  Hurstville: 54,
  Zetland: 46
}, {
  metric: 'Conv. Rate',
  Chatswood: 82,
  Hurstville: 62,
  Zetland: 55
}, {
  metric: 'Approaches',
  Chatswood: 70,
  Hurstville: 58,
  Zetland: 44
}, {
  metric: 'Avg DOM',
  Chatswood: 72,
  Hurstville: 60,
  Zetland: 50
}, {
  metric: 'Emails',
  Chatswood: 68,
  Hurstville: 55,
  Zetland: 60
}];
const areaMetrics: MarketMetric[] = [{
  label: 'Median Weekly Rent',
  value: '$670 / wk',
  change: '+1.8% MoM',
  changeType: 'up',
  icon: <DollarSign size={14} />
}, {
  label: 'Avg. Days on Market',
  value: '13 days',
  change: '−1 day MoM',
  changeType: 'up',
  icon: <Clock size={14} />
}, {
  label: 'Active Listings',
  value: '63',
  change: '+5 from Mar',
  changeType: 'up',
  icon: <BarChart2 size={14} />
}, {
  label: 'Vacancy Rate',
  value: '1.4%',
  change: '−0.2% MoM',
  changeType: 'up',
  icon: <Building2 size={14} />
}];
const areaMetrics7d: MarketMetric[] = [{
  label: 'Median Weekly Rent',
  value: '$675 / wk',
  change: '+0.7% vs prev 7d',
  changeType: 'up',
  icon: <DollarSign size={14} />
}, {
  label: 'Avg. Days on Market',
  value: '12 days',
  change: '−1 day vs prev 7d',
  changeType: 'up',
  icon: <Clock size={14} />
}, {
  label: 'Active Listings',
  value: '19',
  change: '+2 vs prev 7d',
  changeType: 'up',
  icon: <BarChart2 size={14} />
}, {
  label: 'Vacancy Rate',
  value: '1.3%',
  change: '−0.1% vs prev 7d',
  changeType: 'up',
  icon: <Building2 size={14} />
}];
const officeMetrics: MarketMetric[] = [{
  label: 'Office Listings',
  value: '21',
  change: '+3 from Mar',
  changeType: 'up',
  icon: <ClipboardList size={14} />
}, {
  label: 'Landlord Conversions',
  value: '9',
  change: '+2 from Mar',
  changeType: 'up',
  icon: <UserCheck size={14} />
}, {
  label: 'Avg. BD Approaches',
  value: '34 / wk',
  change: '−2 from Mar',
  changeType: 'down',
  icon: <Users size={14} />
}, {
  label: 'Conversion Rate',
  value: '26.5%',
  change: '+3.1% MoM',
  changeType: 'up',
  icon: <TrendingUp size={14} />
}];
const officeMetrics7d: MarketMetric[] = [{
  label: 'Office Listings',
  value: '7',
  change: '+1 vs prev 7d',
  changeType: 'up',
  icon: <ClipboardList size={14} />
}, {
  label: 'Landlord Conversions',
  value: '3',
  change: '+1 vs prev 7d',
  changeType: 'up',
  icon: <UserCheck size={14} />
}, {
  label: 'Avg. BD Approaches',
  value: '38 / wk',
  change: '+4 vs prev 7d',
  changeType: 'up',
  icon: <Users size={14} />
}, {
  label: 'Conversion Rate',
  value: '28.6%',
  change: '+2.1% vs prev 7d',
  changeType: 'up',
  icon: <TrendingUp size={14} />
}];
const allTasks: Task[] = [{
  id: 't1',
  category: 'external',
  subType: 'New Listing — REA',
  landlordName: 'James Huang',
  address: '22 Rosedale Rd, St Ives NSW 2075',
  suburb: 'St Ives',
  detail: 'New 4BR house listed today on realestate.com.au. Asking $3.1M. First day on market — ideal approach window.',
  priority: 'high',
  status: 'pending',
  dueDate: 'Today',
  source: 'realestate.com.au',
  daysOnMarket: 1
}, {
  id: 't2',
  category: 'external',
  subType: 'New Listing — Domain',
  landlordName: 'Linda Zhang',
  address: '7/45 Miller St, North Sydney NSW 2060',
  suburb: 'North Sydney',
  detail: 'New 2BR apartment listed on Domain. $920K. Owner inquired about PM options last year.',
  priority: 'high',
  status: 'pending',
  dueDate: 'Today',
  source: 'domain.com.au',
  daysOnMarket: 2
}, {
  id: 't3',
  category: 'external',
  subType: '90+ Days — No Sale',
  landlordName: 'Robert Chen',
  address: '88 Boundary Rd, Killara NSW 2071',
  suburb: 'Killara',
  detail: 'Listed 94 days. No offers accepted. Vendor showing signs of frustration — good moment to introduce letting as alternative.',
  priority: 'high',
  status: 'in-progress',
  dueDate: 'Tomorrow',
  source: 'realestate.com.au',
  daysOnMarket: 94
}, {
  id: 't4',
  category: 'external',
  subType: '90+ Days — No Sale',
  landlordName: 'Mary Wu',
  address: '14 Pacific Hwy, Gordon NSW 2072',
  suburb: 'Gordon',
  detail: 'Listed 102 days. Price has been reduced twice. Strong letting candidate — 4BR home, sought-after suburb.',
  priority: 'medium',
  status: 'pending',
  dueDate: 'This week',
  source: 'domain.com.au',
  daysOnMarket: 102
}, {
  id: 't5',
  category: 'internal',
  subType: 'Buyer Enquiry',
  landlordName: 'William Park',
  address: '305/15 Joynton Ave, Zetland NSW 2017',
  suburb: 'Zetland',
  detail: 'Purchased 2BR investment apartment. Buyer confirmed investment intent. Follow up on PM sign-on.',
  priority: 'high',
  status: 'pending',
  dueDate: 'Today',
  source: 'Internal CRM',
  buyerName: 'William Park',
  occupancyType: 'investment'
}, {
  id: 't6',
  category: 'internal',
  subType: 'Sale Enquiry',
  landlordName: 'Fiona Ho',
  address: '3 Woniora Rd, Hurstville NSW 2220',
  suburb: 'Hurstville',
  detail: 'Seller considering holding property post-sale as rental. May need PM. Warm lead — has asked about rental yields.',
  priority: 'medium',
  status: 'pending',
  dueDate: 'This week',
  source: 'Internal CRM'
}, {
  id: 't7',
  category: 'internal',
  subType: 'Sold Checklist',
  landlordName: 'Alice Wong',
  address: '12 Kingsland Rd, Hurstville NSW 2220',
  suburb: 'Hurstville',
  detail: 'Sold 4 Apr. Buyer: Tom Ng. Investment purchase. BD must engage for PM. Awaiting team leader assignment.',
  priority: 'high',
  status: 'pending',
  dueDate: 'This week',
  source: 'Internal CRM',
  buyerName: 'Tom Ng',
  occupancyType: 'investment',
  assignedTo: undefined
}, {
  id: 't8',
  category: 'internal',
  subType: 'Sold Checklist',
  landlordName: 'Kevin Lim',
  address: '14/10 Rainbow St, Kingsford NSW 2032',
  suburb: 'Kingsford',
  detail: 'Sold 4 Apr. Buyer: Sarah Tan. Owner-occupier. Monitor for 6 months then trigger owner-nurture email sequence.',
  priority: 'low',
  status: 'pending',
  dueDate: '6 months',
  source: 'Internal CRM',
  buyerName: 'Sarah Tan',
  occupancyType: 'owner-occupier'
}, {
  id: 't9',
  category: 'internal',
  subType: 'Potential Landlord',
  landlordName: 'Patricia Wong',
  address: '18 Beechworth Rd, Pymble NSW 2073',
  suburb: 'Pymble',
  detail: 'Owns 3 IPs. Currently reviewing PM arrangements across all. Strong conversion potential — warm relationship.',
  priority: 'medium',
  status: 'in-progress',
  dueDate: 'This week',
  source: 'Internal CRM'
}, {
  id: 't10',
  category: 'internal',
  subType: 'Potential Landlord',
  landlordName: 'Marcus Jiang',
  address: '56 Victoria Ave, Chatswood NSW 2067',
  suburb: 'Chatswood',
  detail: 'New landlord referred by existing client. 2 properties, looking to transfer management. High priority.',
  priority: 'high',
  status: 'pending',
  dueDate: 'Tomorrow',
  source: 'Internal CRM'
}, {
  id: 't11',
  category: 'property',
  subType: 'PM Landlord Review',
  landlordName: 'James & Cathy Nguyen',
  address: '42/1 Dunning Ave, Rosebery NSW 2018',
  suburb: 'Rosebery',
  detail: 'Annual review updated in PM system. Lease renewal due next quarter. Low conversion priority — stable account.',
  priority: 'low',
  status: 'pending',
  dueDate: 'Quarterly',
  source: 'PM System'
}, {
  id: 't12',
  category: 'property',
  subType: 'PM Landlord Review',
  landlordName: 'Daniel Lee',
  address: '6 Gilroy Rd, St Ives Chase NSW 2075',
  suburb: 'St Ives Chase',
  detail: 'PM data refreshed. Lease renewal due Q3. Data only — no action required at this stage.',
  priority: 'low',
  status: 'pending',
  dueDate: 'Quarterly',
  source: 'PM System'
}, {
  id: 't13',
  category: 'owner-nurture',
  subType: 'Owner-Occupier Follow-up',
  landlordName: 'Ryan & Kate Murphy',
  address: '8 Forest Rd, Hurstville NSW 2220',
  suburb: 'Hurstville',
  detail: '6 months since move-in. Automated email sent re: rental interest. Opened twice, clicked rental yield link once — HIGH engagement. Follow up with a personalised call this week.',
  priority: 'medium',
  status: 'in-progress',
  dueDate: 'Tomorrow',
  source: 'Email Automation',
  emailEngagement: 'high',
  occupancyType: 'owner-occupier'
}, {
  id: 't14',
  category: 'owner-nurture',
  subType: 'Owner-Occupier Follow-up',
  landlordName: 'Sophie Tan',
  address: '12 Rosedale Rd, St Ives NSW 2075',
  suburb: 'St Ives',
  detail: '8 months post move-in. Two email sends — no opens. Next automated send scheduled in 2 weeks. Monitor engagement before calling.',
  priority: 'low',
  status: 'pending',
  dueDate: 'In 2 weeks',
  source: 'Email Automation',
  emailEngagement: 'none',
  occupancyType: 'owner-occupier'
}, {
  id: 't15',
  category: 'owner-nurture',
  subType: 'Owner-Occupier Follow-up',
  landlordName: 'David Chen',
  address: '3/22 Union St, Pyrmont NSW 2009',
  suburb: 'Pyrmont',
  detail: 'Exactly 6 months since settlement. First nurture email sent today. Track open within 48hrs to determine next step.',
  priority: 'medium',
  status: 'pending',
  dueDate: 'Today',
  source: 'Email Automation',
  emailEngagement: 'none',
  occupancyType: 'owner-occupier'
}];
const bdAgents: BDAgent[] = [{
  id: 'bd1',
  name: 'Sophie Liu',
  avatar: 'SL',
  office: 'St Ives',
  weeklyApproaches: 38,
  weeklyConversions: 4,
  weeklyEmails: 22,
  weeklyTasks: 11,
  trend: 'up',
  conversionTarget: 5
}, {
  id: 'bd2',
  name: 'Marcus Yuen',
  avatar: 'MY',
  office: 'Hurstville',
  weeklyApproaches: 29,
  weeklyConversions: 2,
  weeklyEmails: 17,
  weeklyTasks: 8,
  trend: 'down',
  conversionTarget: 4
}, {
  id: 'bd3',
  name: 'Priya Nair',
  avatar: 'PN',
  office: 'Chatswood',
  weeklyApproaches: 41,
  weeklyConversions: 5,
  weeklyEmails: 28,
  weeklyTasks: 14,
  trend: 'up',
  conversionTarget: 5
}, {
  id: 'bd4',
  name: 'Tom Fletcher',
  avatar: 'TF',
  office: 'Zetland',
  weeklyApproaches: 22,
  weeklyConversions: 1,
  weeklyEmails: 14,
  weeklyTasks: 6,
  trend: 'flat',
  conversionTarget: 3
}];
const insightData = [{
  id: 'i1',
  title: 'Rent Growth Accelerating',
  body: 'St Ives median rent is up 2.3% in 30 days — the fastest pace this year. Use this as a compelling pitch to undecided landlords: holding costs are decreasing, yield is improving.',
  badge: 'Pitch Opportunity',
  badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  borderColor: 'border-emerald-200',
  iconBg: 'bg-emerald-50',
  iconColor: 'text-emerald-600',
  iconType: 'trending'
}, {
  id: 'i2',
  title: 'Killara Supply Shortage',
  body: 'Killara is showing only 12 active listings with 13-day avg DOM — significantly below market average. Proactively target property owners in this pocket for new management conversions.',
  badge: 'Target Zone',
  badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
  borderColor: 'border-sky-200',
  iconBg: 'bg-sky-50',
  iconColor: 'text-sky-600',
  iconType: 'map'
}, {
  id: 'i3',
  title: 'Turramurra DOM Increasing',
  body: 'Turramurra avg DOM has ticked up to 16 days (+0.3d), the only suburb showing deterioration. Landlords in this area may be open to reconsidering their current PM arrangements.',
  badge: 'Watch Closely',
  badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
  borderColor: 'border-amber-200',
  iconBg: 'bg-amber-50',
  iconColor: 'text-amber-600',
  iconType: 'alert'
}];
const marketKPIs = [{
  id: 'mk1',
  label: 'Median Weekly Rent',
  value: '$678',
  sublabel: 'vs $659 same period last month',
  changeVal: '+4.1% vs prev 30d',
  changePositive: true,
  iconType: 'dollar',
  accent: '#0ea5e9'
}, {
  id: 'mk2',
  label: 'Avg. Days on Market',
  value: '12.4 days',
  sublabel: 'Fastest pace in 8 months',
  changeVal: '+1.8d vs prev 30d',
  changePositive: true,
  iconType: 'clock',
  accent: '#f59e0b'
}, {
  id: 'mk3',
  label: 'New Listings (30d)',
  value: '113',
  sublabel: '63 active · 50 leased',
  changeVal: '+18 vs prev 30d',
  changePositive: true,
  iconType: 'bar',
  accent: '#8b5cf6'
}, {
  id: 'mk4',
  label: 'Absorption Rate',
  value: '79.4%',
  sublabel: 'New listings leased within 30d',
  changeVal: '+4.1% vs prev 30d',
  changePositive: true,
  iconType: 'trending',
  accent: '#10b981'
}];

// ─── Config ────────────────────────────────────────────────────────────

const categoryConfig: Record<TaskCategory, {
  label: string;
  color: string;
  bg: string;
  border: string;
  icon: React.ReactNode;
  pushable: boolean;
}> = {
  external: {
    label: 'External',
    color: '#b45309',
    bg: '#fffbeb',
    border: '#fcd34d',
    icon: <ExternalLink size={12} />,
    pushable: true
  },
  internal: {
    label: 'Internal',
    color: '#0369a1',
    bg: '#eff6ff',
    border: '#93c5fd',
    icon: <Building2 size={12} />,
    pushable: true
  },
  property: {
    label: 'Property Mgmt',
    color: '#7c3aed',
    bg: '#f5f3ff',
    border: '#c4b5fd',
    icon: <ClipboardList size={12} />,
    pushable: false
  },
  'owner-nurture': {
    label: 'Owner Nurture',
    color: '#059669',
    bg: '#ecfdf5',
    border: '#6ee7b7',
    icon: <Mail size={12} />,
    pushable: true
  }
};
const priorityConfig: Record<TaskPriority, {
  label: string;
  color: string;
  dot: string;
  bg: string;
}> = {
  high: {
    label: 'High',
    color: 'text-red-600',
    dot: 'bg-red-500',
    bg: 'bg-red-50 text-red-600'
  },
  medium: {
    label: 'Medium',
    color: 'text-amber-600',
    dot: 'bg-amber-400',
    bg: 'bg-amber-50 text-amber-600'
  },
  low: {
    label: 'Low',
    color: 'text-gray-400',
    dot: 'bg-gray-300',
    bg: 'bg-gray-100 text-gray-500'
  }
};

// ─── Shared Sub-components ─────────────────────────────────────────────

const ChartTooltip = ({
  active,
  payload,
  label
}: Record<string, unknown>) => {
  if (!active || !(payload as unknown[])?.length) return null;
  const items = payload as Array<{
    name: string;
    value: number;
    color: string;
  }>;
  return <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-xl text-xs">
      <p className="text-gray-500 font-semibold mb-1.5">{label as string}</p>
      {items.map(item => <p key={item.name} className="font-semibold leading-5" style={{
      color: item.color
    }}>
          {item.name}: <span>{item.value}</span>
        </p>)}
    </div>;
};
const MetricCard = ({
  metric
}: {
  metric: MarketMetric;
}) => <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center justify-between mb-2">
      <span className="text-gray-400">{metric.icon}</span>
      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${metric.changeType === 'up' ? 'bg-emerald-50 text-emerald-600' : metric.changeType === 'down' ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400'}`}>
        {metric.change}
      </span>
    </div>
    <p className="text-xl font-bold text-gray-900 leading-none mb-1">{metric.value}</p>
    <p className="text-xs text-gray-400 font-medium">{metric.label}</p>
  </div>;
const TaskRow = ({
  task,
  onOpen,
  onAssign,
  assignedAgent,
  readonly
}: {
  task: Task;
  onOpen: () => void;
  onAssign?: () => void;
  assignedAgent?: string;
  readonly?: boolean;
}) => {
  const cat = categoryConfig[task.category];
  const pri = priorityConfig[task.priority];
  return <motion.div initial={{
    opacity: 0,
    y: 6
  }} animate={{
    opacity: 1,
    y: 0
  }} className={`bg-white rounded-xl border flex items-start gap-3 px-4 py-3.5 transition-all ${readonly ? 'cursor-default border-gray-100 opacity-60' : 'cursor-pointer border-gray-100 hover:border-sky-200 hover:shadow-sm'}`} onClick={readonly ? undefined : onOpen}>
      <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{
      backgroundColor: cat.bg,
      color: cat.color
    }}>
        {cat.icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-0.5">
          <p className="text-sm font-bold text-gray-900">{task.landlordName}</p>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full border" style={{
          backgroundColor: cat.bg,
          color: cat.color,
          borderColor: cat.border
        }}>
            {task.subType}
          </span>
          {task.occupancyType === 'investment' && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-600 border border-orange-200">Investment</span>}
          {task.occupancyType === 'owner-occupier' && <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-600 border border-sky-200">Owner-Occ.</span>}
          {task.emailEngagement === 'high' && <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
              <Eye size={9} />
              <span>Email Engaged</span>
            </span>}
          {assignedAgent && <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              → {assignedAgent}
            </span>}
        </div>
        <p className="text-xs text-gray-500 truncate mb-0.5">{task.address}</p>
        <p className="text-xs text-gray-400 line-clamp-1">{task.detail}</p>
      </div>
      <div className="shrink-0 flex flex-col items-end gap-1.5 ml-2">
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${pri.bg}`}>{task.dueDate}</span>
        {task.daysOnMarket && task.daysOnMarket >= 90 && <span className="text-[10px] font-semibold text-red-500 flex items-center gap-0.5">
            <AlertTriangle size={9} />
            <span>{task.daysOnMarket}d</span>
          </span>}
        {onAssign && !readonly && <button onClick={e => {
        e.stopPropagation();
        onAssign();
      }} className="text-[10px] font-semibold text-white bg-sky-600 hover:bg-sky-700 px-2 py-1 rounded-md transition-colors flex items-center gap-1">
            <UserCheck size={10} />
            <span>Assign</span>
          </button>}
        {readonly && <span className="text-[10px] text-gray-400 italic">Ref only</span>}
      </div>
    </motion.div>;
};
const TaskDetailModal = ({
  task,
  isLeader,
  onClose,
  onMarkDone,
  onAssign
}: {
  task: Task;
  isLeader: boolean;
  onClose: () => void;
  onMarkDone: (id: string) => void;
  onAssign?: () => void;
}) => {
  const cat = categoryConfig[task.category];
  const pri = priorityConfig[task.priority];
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div initial={{
      opacity: 0,
      y: 20,
      scale: 0.96
    }} animate={{
      opacity: 1,
      y: 0,
      scale: 1
    }} exit={{
      opacity: 0,
      y: 12,
      scale: 0.96
    }} transition={{
      duration: 0.22
    }} className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{
            backgroundColor: cat.bg,
            color: cat.color
          }}>
              {cat.icon}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">{task.subType}</p>
              <p className="text-xs text-gray-400">{cat.label} · {task.source}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-400 transition-colors">
            <X size={14} />
          </button>
        </div>
        <div className="px-5 py-4 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{task.landlordName}</h3>
            <p className="text-sm text-gray-500 mt-0.5 flex items-center gap-1">
              <MapPin size={12} />
              <span>{task.address}</span>
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${pri.bg}`}>{pri.label} priority</span>
            {task.occupancyType && <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${task.occupancyType === 'investment' ? 'bg-orange-50 text-orange-600 border-orange-200' : 'bg-sky-50 text-sky-600 border-sky-200'}`}>
                {task.occupancyType === 'investment' ? 'Investment' : 'Owner-Occupier'}
              </span>}
            {task.daysOnMarket && <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-200">
                {task.daysOnMarket}d on market
              </span>}
          </div>
          <div className="bg-gray-50 rounded-xl p-3.5">
            <p className="text-sm text-gray-700 leading-relaxed">{task.detail}</p>
          </div>
          {task.buyerName && <div className="flex items-center gap-3 bg-blue-50 rounded-xl p-3">
              <UserPlus size={16} className="text-blue-600 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-blue-800">New Buyer: {task.buyerName}</p>
                <p className="text-xs text-blue-600">
                  {task.occupancyType === 'investment' ? 'Investment buyer — BD to engage for PM' : 'Owner-occupier — 6-month nurture sequence will be triggered'}
                </p>
              </div>
            </div>}
          {task.category === 'owner-nurture' && <div className={`flex items-center gap-3 rounded-xl p-3 ${task.emailEngagement === 'high' ? 'bg-emerald-50' : 'bg-gray-50'}`}>
              <Mail size={16} className={task.emailEngagement === 'high' ? 'text-emerald-600' : 'text-gray-400'} />
              <div>
                <p className={`text-xs font-semibold ${task.emailEngagement === 'high' ? 'text-emerald-800' : 'text-gray-600'}`}>
                  Email Engagement: {task.emailEngagement === 'high' ? 'High — Call Now' : task.emailEngagement === 'medium' ? 'Medium' : 'No engagement yet'}
                </p>
                <p className="text-xs text-gray-500">Dynamic drip sequence active</p>
              </div>
            </div>}
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span className="flex items-center gap-1.5">
              <Clock size={11} />
              <span>Due: <strong className="text-gray-700">{task.dueDate}</strong></span>
            </span>
          </div>
        </div>
        <div className="flex gap-2 px-5 pb-5">
          {task.category !== 'property' && <button onClick={() => onMarkDone(task.id)} className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2">
              <CheckCircle2 size={14} />
              <span>Mark Done</span>
            </button>}
          {isLeader && task.occupancyType === 'investment' && onAssign && <button onClick={() => {
          onClose();
          onAssign();
        }} className="flex-1 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2">
              <UserCheck size={14} />
              <span>Assign BD</span>
            </button>}
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold transition-colors">
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>;
};
const AssignModal = ({
  task,
  agents,
  assignedAgent,
  onAssign,
  onClose
}: {
  task: Task;
  agents: BDAgent[];
  assignedAgent?: string;
  onAssign: (agentName: string) => void;
  onClose: () => void;
}) => <motion.div initial={{
  opacity: 0
}} animate={{
  opacity: 1
}} exit={{
  opacity: 0
}} className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
    <motion.div initial={{
    opacity: 0,
    y: 20,
    scale: 0.96
  }} animate={{
    opacity: 1,
    y: 0,
    scale: 1
  }} exit={{
    opacity: 0,
    y: 12,
    scale: 0.96
  }} transition={{
    duration: 0.22
  }} className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden" onClick={e => e.stopPropagation()}>
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <UserCheck size={16} className="text-sky-600" />
          <h3 className="text-base font-bold text-gray-900">Assign BD Agent</h3>
        </div>
        <button onClick={onClose} className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-400 transition-colors">
          <X size={14} />
        </button>
      </div>
      <div className="px-5 py-3 bg-amber-50 border-b border-amber-100">
        <p className="text-xs font-bold text-amber-800">{task.landlordName}</p>
        <p className="text-xs text-amber-600">{task.address}</p>
        {task.buyerName && <p className="text-xs text-amber-700 mt-0.5">Buyer: {task.buyerName} · Investment</p>}
      </div>
      <div className="px-5 py-4 space-y-2">
        {agents.map(agent => <button key={agent.id} onClick={() => onAssign(agent.name)} className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-sky-200 hover:bg-sky-50 transition-all text-left">
            <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
              <span className="text-indigo-700 text-[10px] font-bold">{agent.avatar}</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">{agent.name}</p>
              <p className="text-xs text-gray-400">{agent.office} · {agent.weeklyTasks} tasks this week</p>
              <div className="flex items-center gap-2 mt-0.5">
                <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full bg-sky-400 rounded-full transition-all ${agent.weeklyTasks >= 20 ? 'bg-emerald-400' : agent.weeklyTasks >= 10 ? 'bg-amber-400' : 'bg-red-400'}`} style={{
                width: `${Math.min(100, agent.weeklyTasks / 20 * 100)}%`
              }} />
                </div>
                <span className="text-[10px] text-gray-400">workload</span>
              </div>
            </div>
            {assignedAgent === agent.name && <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />}
          </button>)}
      </div>
    </motion.div>
  </motion.div>;

// ─── Main Component ────────────────────────────────────────────────────────────

export const BDDashboard = ({
  onLogout,
  bdRole = 'bd'
}: {
  onLogout?: () => void;
  bdRole?: BDRole;
}) => {
  const isLeader = bdRole === 'bd-team-leader' || bdRole === 'bd-manager';
  const isManager = bdRole === 'bd-manager';
  const [activePage, setActivePage] = useState<Page>('home');
  const [dateRange, setDateRange] = useState<DateRange>('30d');
  const [taskFilter, setTaskFilter] = useState<'all' | TaskCategory>('all');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [assignTarget, setAssignTarget] = useState<Task | null>(null);
  const [assignedAgents, setAssignedAgents] = useState<Record<string, string>>({});
  const [expandedAgents, setExpandedAgents] = useState<Set<string>>(new Set());
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [helpOpen, setHelpOpen] = useState(false);
  const [taskSearch, setTaskSearch] = useState('');
  const toggleAgentExpand = (id: string) => {
    setExpandedAgents(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };
  const markDone = (id: string) => {
    setCompletedTasks(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setSelectedTask(null);
  };
  const doAssign = (agentName: string) => {
    if (!assignTarget) return;
    setAssignedAgents(prev => ({
      ...prev,
      [assignTarget.id]: agentName
    }));
    setAssignTarget(null);
  };
  const liveTasks = allTasks.filter(t => !completedTasks.has(t.id));
  const filteredTasks = liveTasks.filter(t => {
    const matchCat = taskFilter === 'all' || t.category === taskFilter;
    const q = taskSearch.toLowerCase();
    const matchSearch = !q || t.landlordName.toLowerCase().includes(q) || t.address.toLowerCase().includes(q) || t.suburb.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });
  const taskCountByCategory = (cat: TaskCategory) => liveTasks.filter(t => t.category === cat).length;
  const urgentTasks = liveTasks.filter(t => t.priority === 'high' && categoryConfig[t.category].pushable);
  const navItems: {
    id: Page;
    icon: React.ReactNode;
    label: string;
    badge?: number;
  }[] = [{
    id: 'home',
    icon: <Home size={18} />,
    label: 'Dashboard'
  }, {
    id: 'task-list',
    icon: <ListChecks size={18} />,
    label: 'Task List',
    badge: urgentTasks.length
  }, {
    id: 'market',
    icon: <Map size={18} />,
    label: 'Market Intel'
  }, ...(isLeader ? [{
    id: 'assign' as Page,
    icon: <Users2 size={18} />,
    label: 'Assign Tasks'
  }] : [])];
  const roleLabel = isManager ? 'BD Manager' : isLeader ? 'BD Team Leader' : 'BD';
  const roleInitials = isManager ? 'MGR' : isLeader ? 'TL' : 'BD';
  return <div className="flex h-screen w-full bg-[#f8fafc] overflow-hidden" style={{
    fontFamily: '"Inter", sans-serif'
  }}>

      {/* ── Sidebar ── */}
      <aside className="w-[210px] min-w-[210px] bg-white border-r border-gray-100 flex flex-col h-full">
        <div className="px-5 py-5 border-b border-gray-100">
          <h1 className="text-[11px] font-bold tracking-[0.3em] text-gray-900 uppercase">MCCONNELL BOURN</h1>
          <p className="text-[10px] text-sky-600 font-bold mt-1 uppercase tracking-widest">{roleLabel}</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(item => <motion.button key={item.id} whileHover={{
          x: 2
        }} whileTap={{
          scale: 0.98
        }} onClick={() => setActivePage(item.id)} className={`flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors relative ${activePage === item.id ? 'bg-sky-50 text-sky-700 border border-sky-200' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'}`}>
              <span className={activePage === item.id ? 'text-sky-600' : 'text-gray-400'}>{item.icon}</span>
              <span>{item.label}</span>
              {item.badge && item.badge > 0 && <span className="ml-auto w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {item.badge}
                </span>}
            </motion.button>)}
        </nav>

        <div className="px-3 pb-5">
          <AnimatePresence>
            {helpOpen && <motion.div initial={{
            opacity: 0,
            y: 8,
            scale: 0.96
          }} animate={{
            opacity: 1,
            y: 0,
            scale: 1
          }} exit={{
            opacity: 0,
            y: 8,
            scale: 0.96
          }} className="bg-gray-900 text-white rounded-2xl p-4 mb-3">
                <div className="flex items-center gap-2 mb-1.5">
                  <HelpCircle size={14} />
                  <span className="text-sm font-semibold">Help Center</span>
                </div>
                <p className="text-xs text-gray-400 mb-3 leading-relaxed">Browse guides, FAQs and platform docs.</p>
                <button className="w-full bg-white text-gray-900 text-xs font-semibold py-2 rounded-lg hover:bg-gray-100 transition-colors">
                  Open Help Center
                </button>
              </motion.div>}
          </AnimatePresence>
          <button onClick={() => setHelpOpen(!helpOpen)} className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-md hover:bg-gray-800 transition-colors">
            <HelpCircle size={18} />
          </button>
        </div>
      </aside>

      {/* ── Main Area ── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top Header */}
        <header className="h-14 bg-white border-b border-gray-100 flex items-center justify-end px-6 gap-3 shrink-0">
          {isLeader && <button onClick={() => setActivePage('assign')} className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-colors shadow-md">
              <Zap size={13} />
              <span>Assign Tasks</span>
            </button>}
          <button className="relative text-gray-400 hover:text-gray-600 transition-colors">
            <Bell size={20} />
            {urgentTasks.length > 0 && <span className="w-2 h-2 bg-red-500 rounded-full absolute -top-0.5 -right-0.5" />}
          </button>
          <div className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1.5">
            <div className="w-7 h-7 rounded-full bg-sky-100 flex items-center justify-center">
              <span className="text-sky-700 text-[9px] font-black">{roleInitials}</span>
            </div>
            <span className="text-sm font-semibold text-gray-700">{roleLabel}</span>
          </div>
          {onLogout && <button onClick={onLogout} className="text-gray-400 hover:text-red-500 transition-colors" title="Sign out">
              <LogOut size={17} />
            </button>}
        </header>

        {/* ══════════════════════════════════════════════════
            PAGE: Dashboard Home
         ══════════════════════════════════════════════════ */}
        {activePage === 'home' && <main className="flex-1 overflow-y-auto p-6 space-y-7">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">BD Dashboard</h2>
                <p className="text-sm text-gray-400 mt-0.5">
                  {isManager ? 'Manager View — All Offices' : isLeader ? 'Team Leader View — St Ives Office' : 'Your performance snapshot — St Ives Office'}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
                <button onClick={() => setDateRange('7d')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${dateRange === '7d' ? 'bg-sky-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                  <CalendarDays size={12} />
                  <span>Last 7 days</span>
                </button>
                <button onClick={() => setDateRange('30d')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${dateRange === '30d' ? 'bg-sky-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                  <CalendarDays size={12} />
                  <span>Last 30 days</span>
                </button>
              </div>
            </div>

            {/* Section 1: Area Market Trends */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-sky-100 flex items-center justify-center">
                    <MapPin size={13} className="text-sky-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Area Market Trends</h3>
                    <p className="text-xs text-gray-400">St Ives & surrounds · Apr 2025</p>
                  </div>
                </div>
                <button onClick={() => setActivePage('market')} className="text-xs font-bold text-sky-600 bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-xl hover:bg-sky-100 transition-colors flex items-center gap-1.5">
                  <span>Full Intel</span>
                  <ChevronRight size={11} />
                </button>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                {(dateRange === '7d' ? areaMetrics7d : areaMetrics).map(m => <MetricCard key={m.label} metric={m} />)}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-bold text-gray-800">Weekly Rent Trend</h4>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">↑ 8.1% YTD</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">6-month rolling median ($/wk)</p>
                  <div className="h-[130px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={marketTrendData} margin={{
                    top: 4,
                    right: 8,
                    left: -22,
                    bottom: 0
                  }}>
                        <defs>
                          <linearGradient id="rentGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 10
                    }} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 9
                    }} tickFormatter={(v: number) => `$${v}`} domain={[590, 690]} />
                        <Tooltip content={<ChartTooltip />} />
                        <Area type="monotone" dataKey="rent" name="Rent/wk" stroke="#0ea5e9" strokeWidth={2} fill="url(#rentGrad)" dot={{
                      r: 3,
                      fill: '#0ea5e9',
                      stroke: '#fff',
                      strokeWidth: 2
                    }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-bold text-gray-800">Days on Market</h4>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">↓ 5 days</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">Avg. days from listing to rental</p>
                  <div className="h-[130px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={marketTrendData} margin={{
                    top: 4,
                    right: 8,
                    left: -22,
                    bottom: 0
                  }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 10
                    }} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 9
                    }} domain={[10, 24]} />
                        <Tooltip content={<ChartTooltip />} />
                        <Line type="monotone" dataKey="dom" name="Days" stroke="#f59e0b" strokeWidth={2.5} dot={{
                      r: 3,
                      fill: '#f59e0b',
                      stroke: '#fff',
                      strokeWidth: 2
                    }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-bold text-gray-800">Active Listings</h4>
                    <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full">+50% MoM</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">Total active listings in area</p>
                  <div className="h-[130px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <ReBarChart data={marketTrendData} margin={{
                    top: 4,
                    right: 8,
                    left: -22,
                    bottom: 0
                  }} barSize={14}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 10
                    }} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 9
                    }} />
                        <Tooltip content={<ChartTooltip />} />
                        <Bar dataKey="listings" name="Listings" fill="#818cf8" radius={[4, 4, 0, 0]} />
                      </ReBarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Office Market Trends */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
                    <Building2 size={13} className="text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Office Market Trends</h3>
                    <p className="text-xs text-gray-400">St Ives Office · Internal metrics</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                {(dateRange === '7d' ? officeMetrics7d : officeMetrics).map(m => <MetricCard key={m.label} metric={m} />)}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-bold text-gray-800">Listings vs Conversions</h4>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">↑ 50% MoM</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">Office-level monthly performance</p>
                  <div className="h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <ReBarChart data={officeTrendData} margin={{
                    top: 4,
                    right: 8,
                    left: -22,
                    bottom: 0
                  }} barSize={12} barGap={3}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 10
                    }} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 9
                    }} />
                        <Tooltip content={<ChartTooltip />} />
                        <Bar dataKey="listings" name="Listings" fill="#818cf8" radius={[3, 3, 0, 0]} />
                        <Bar dataKey="conversions" name="Conversions" fill="#34d399" radius={[3, 3, 0, 0]} />
                      </ReBarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-bold text-gray-800">Urgent Tasks</h4>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">+50% MoM</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">Total active listings per month</p>
                  <div className="h-[130px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={marketTrendData} margin={{
                    top: 4,
                    right: 8,
                    left: -22,
                    bottom: 0
                  }}>
                        <defs>
                          <linearGradient id="rentGrad2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 10
                    }} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 9
                    }} tickFormatter={(v: number) => `$${v}`} domain={[590, 690]} />
                        <Tooltip content={<ChartTooltip />} />
                        <Area type="monotone" dataKey="rent" name="Rent/wk" stroke="#0ea5e9" strokeWidth={2} fill="url(#rentGrad2)" dot={{
                      r: 3,
                      fill: '#0ea5e9',
                      stroke: '#fff',
                      strokeWidth: 2
                    }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: BD Performance Summary (Team Leader / Manager only) */}
            {isLeader && <section>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-violet-100 flex items-center justify-center">
                      <Activity size={13} className="text-violet-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">BD Weekly Performance</h3>
                      <p className="text-xs text-gray-400">Week of Apr 7–13, 2025</p>
                    </div>
                  </div>
                  <button className="text-xs text-violet-600 font-bold hover:underline flex items-center gap-1.5 bg-violet-50 border border-violet-100 px-3 py-1.5 rounded-lg transition-colors hover:bg-violet-100">
                    <FileText size={12} />
                    <span>Full Report</span>
                    <ArrowUpRight size={11} />
                  </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  {bdAgents.map(agent => <motion.div key={agent.id} initial={{
              opacity: 0,
              y: 8
            }} animate={{
              opacity: 1,
              y: 0
            }} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                      <button onClick={() => toggleAgentExpand(agent.id)} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center shrink-0 shadow-sm">
                          <span className="text-white text-[10px] font-black">{agent.avatar}</span>
                        </div>
                        <div className="flex-1 min-w-0 text-left">
                          <p className="text-sm font-bold text-gray-900">{agent.name}</p>
                          <p className="text-xs text-gray-400">{agent.office} Office</p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full bg-sky-400 rounded-full transition-all ${agent.weeklyTasks >= 20 ? 'bg-emerald-400' : agent.weeklyTasks >= 10 ? 'bg-amber-400' : 'bg-red-400'}`} style={{
                      width: `${Math.min(100, agent.weeklyTasks / 20 * 100)}%`
                    }} />
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-black text-gray-900">{agent.weeklyApproaches}</p>
                            <p className="text-[10px] text-gray-400">approaches</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-black text-emerald-600">{agent.weeklyConversions}</p>
                            <p className="text-[10px] text-gray-400">converts</p>
                          </div>
                          <div className={`flex items-center ${agent.trend === 'up' ? 'text-emerald-500' : agent.trend === 'down' ? 'text-red-500' : 'text-gray-300'}`}>
                            {agent.trend === 'up' ? <TrendingUp size={14} /> : agent.trend === 'down' ? <TrendingDown size={14} /> : <CircleDot size={14} />}
                          </div>
                          {expandedAgents.has(agent.id) ? <ChevronUp size={14} className="text-gray-300" /> : <ChevronDown size={14} className="text-gray-300" />}
                        </div>
                      </button>
                      <div className="px-4 pb-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] text-gray-400">Conversion target progress</span>
                          <span className="text-[10px] font-semibold text-gray-600">{agent.weeklyConversions}/{agent.conversionTarget}</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full transition-all ${agent.weeklyConversions >= agent.conversionTarget ? 'bg-emerald-400' : agent.weeklyConversions >= agent.conversionTarget * 0.6 ? 'bg-amber-400' : 'bg-red-400'}`} style={{
                    width: `${Math.min(100, agent.weeklyConversions / agent.conversionTarget * 100)}%`
                  }} />
                        </div>
                      </div>
                      <AnimatePresence>
                        {expandedAgents.has(agent.id) && <motion.div initial={{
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
                            <div className="px-4 pb-4 border-t border-gray-50 pt-3">
                              <div className="grid grid-cols-4 gap-2">
                                {[{
                        label: 'Approaches',
                        value: agent.weeklyApproaches,
                        icon: <Phone size={11} />,
                        cls: 'text-sky-600 bg-sky-50'
                      }, {
                        label: 'Conversions',
                        value: agent.weeklyConversions,
                        icon: <CheckCircle2 size={11} />,
                        cls: 'text-emerald-600 bg-emerald-50'
                      }, {
                        label: 'Emails',
                        value: agent.weeklyEmails,
                        icon: <Mail size={11} />,
                        cls: 'text-violet-600 bg-violet-50'
                      }, {
                        label: 'Tasks Done',
                        value: agent.weeklyTasks,
                        icon: <ListChecks size={11} />,
                        cls: 'text-amber-600 bg-amber-50'
                      }].map(stat => <div key={stat.label} className="text-center">
                                    <div className={`w-7 h-7 rounded-xl ${stat.cls} flex items-center justify-center mx-auto mb-1`}>
                                      {stat.icon}
                                    </div>
                                    <p className="text-sm font-black text-gray-900">{stat.value}</p>
                                    <p className="text-xs text-gray-400 leading-tight">{stat.label}</p>
                                  </div>)}
                              </div>
                              <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50">
                                <span className="text-xs text-gray-500">
                                  Conv. rate: <strong className="text-gray-800">{(agent.weeklyConversions / agent.weeklyApproaches * 100).toFixed(0)}%</strong>
                                </span>
                                <button className="text-xs font-bold text-violet-600 hover:underline flex items-center gap-1">
                                  <FileText size={10} />
                                  <span>Full report</span>
                                  <ArrowUpRight size={10} />
                                </button>
                              </div>
                            </div>
                          </motion.div>}
                      </AnimatePresence>
                    </motion.div>)}
                </div>
              </section>}
          </main>}

        {/* ══════════════════════════════════════════════════
            PAGE: Market Intelligence (NEW)
         ══════════════════════════════════════════════════ */}
        {activePage === 'market' && <main className="flex-1 overflow-y-auto p-6 space-y-8">

            {/* Page header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Market Intelligence</h2>
                <p className="text-sm text-gray-400 mt-0.5">St Ives & surrounding suburbs · Last 30 days ending 13 Apr 2025</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 text-xs text-gray-500 bg-white border border-gray-200 rounded-xl px-3.5 py-2 shadow-sm">
                  <CalendarDays size={13} className="text-sky-500" />
                  <span className="font-semibold">Mar 15 – Apr 13</span>
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-xl">Live Data</span>
              </div>
            </div>

            {/* Section A: 30-Day Regional KPIs */}
            <section>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-6 h-6 rounded-lg bg-sky-100 flex items-center justify-center">
                  <MapPin size={13} className="text-sky-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Regional Market Overview</h3>
                  <p className="text-xs text-gray-400">Upper North Shore area · 30-day snapshot</p>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                {marketKPIs.map(kpi => <div key={kpi.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{
                  backgroundColor: kpi.accent + '18',
                  color: kpi.accent
                }}>
                        {kpi.iconType === 'dollar' && <DollarSign size={18} />}
                        {kpi.iconType === 'clock' && <Clock size={18} />}
                        {kpi.iconType === 'bar' && <BarChart2 size={18} />}
                        {kpi.iconType === 'trending' && <TrendingUp size={18} />}
                      </div>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${kpi.changePositive ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                        {kpi.changeVal}
                      </span>
                    </div>
                    <p className="text-2xl font-black text-gray-900 leading-none mb-1">{kpi.value}</p>
                    <p className="text-xs font-semibold text-gray-700 mb-0.5">{kpi.label}</p>
                    <p className="text-[11px] text-gray-400">{kpi.sublabel}</p>
                  </div>)}
              </div>

              {/* Daily activity chart */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-xs font-bold text-gray-800">Daily Listing Activity & Rent Movement</h4>
                  <div className="flex items-center gap-3 text-[10px] font-semibold">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 inline-block" />
                      <span className="text-gray-500">New Listings</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                      <span className="text-gray-500">Rented Out</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
                      <span className="text-gray-500">Avg Rent $/wk</span>
                    </span>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mb-4">Mar 15 – Apr 13, 2025</p>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={last30DaysDailyData} margin={{
                  top: 4,
                  right: 20,
                  left: -16,
                  bottom: 0
                }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                      <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{
                    fill: '#94a3b8',
                    fontSize: 9
                  }} interval={4} />
                      <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{
                    fill: '#94a3b8',
                    fontSize: 9
                  }} />
                      <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{
                    fill: '#94a3b8',
                    fontSize: 9
                  }} tickFormatter={(v: number) => `$${v}`} domain={[630, 700]} />
                      <Tooltip content={<ChartTooltip />} />
                      <Bar yAxisId="left" dataKey="newListings" name="New Listings" fill="#818cf8" radius={[3, 3, 0, 0]} barSize={8} />
                      <Bar yAxisId="left" dataKey="rentedOut" name="Rented Out" fill="#34d399" radius={[3, 3, 0, 0]} barSize={8} />
                      <Line yAxisId="right" type="monotone" dataKey="avgRent" name="Avg Rent $/wk" stroke="#0ea5e9" strokeWidth={2} dot={false} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Rent / DOM / Listings trio */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-bold text-gray-800">Weekly Rent Trend</h4>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">↑ 8.1% YTD</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">6-month rolling median ($/wk)</p>
                  <div className="h-[130px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={marketTrendData} margin={{
                    top: 4,
                    right: 8,
                    left: -22,
                    bottom: 0
                  }}>
                        <defs>
                          <linearGradient id="rentGrad2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 10
                    }} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 9
                    }} tickFormatter={(v: number) => `$${v}`} domain={[590, 690]} />
                        <Tooltip content={<ChartTooltip />} />
                        <Area type="monotone" dataKey="rent" name="Rent/wk" stroke="#0ea5e9" strokeWidth={2} fill="url(#rentGrad2)" dot={{
                      r: 3,
                      fill: '#0ea5e9',
                      stroke: '#fff',
                      strokeWidth: 2
                    }} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-bold text-gray-800">Days on Market</h4>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">↓ 5 days</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">6-month rolling average</p>
                  <div className="h-[130px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={marketTrendData} margin={{
                    top: 4,
                    right: 8,
                    left: -22,
                    bottom: 0
                  }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 10
                    }} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 9
                    }} domain={[10, 24]} />
                        <Tooltip content={<ChartTooltip />} />
                        <Line type="monotone" dataKey="dom" name="Days" stroke="#f59e0b" strokeWidth={2.5} dot={{
                      r: 3,
                      fill: '#f59e0b',
                      stroke: '#fff',
                      strokeWidth: 2
                    }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-xs font-bold text-gray-800">Active Listings Volume</h4>
                    <span className="text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full">+50% MoM</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">Total area listings per month</p>
                  <div className="h-[130px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <ReBarChart data={marketTrendData} margin={{
                    top: 4,
                    right: 8,
                    left: -22,
                    bottom: 0
                  }} barSize={14}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 10
                    }} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 9
                    }} />
                        <Tooltip content={<ChartTooltip />} />
                        <Bar dataKey="listings" name="Listings" fill="#818cf8" radius={[4, 4, 0, 0]} />
                      </ReBarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </section>

            {/* Section B: Suburb Breakdown */}
            <section>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-6 h-6 rounded-lg bg-violet-100 flex items-center justify-center">
                  <MapPin size={13} className="text-violet-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Suburb-Level Breakdown</h3>
                  <p className="text-xs text-gray-400">Rent · Days on Market · Listing count — last 30 days</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="grid grid-cols-7 px-5 py-3 bg-gray-50 border-b border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-wider">
                  <span className="col-span-2">Suburb</span>
                  <span className="text-right">Median Rent</span>
                  <span className="text-right">Rent Δ</span>
                  <span className="text-right">Avg DOM</span>
                  <span className="text-right">DOM Δ</span>
                  <span className="text-right">Listings</span>
                </div>
                {suburbStats.map((s, idx) => <div key={s.suburb} className={`grid grid-cols-7 px-5 py-3.5 items-center border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${idx === suburbStats.length - 1 ? 'border-b-0' : ''}`}>
                    <div className="col-span-2 flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center shrink-0">
                        <span className="text-white text-[9px] font-black">{s.suburb.slice(0, 2).toUpperCase()}</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">{s.suburb}</span>
                    </div>
                    <span className="text-sm font-black text-gray-900 text-right">${s.medianRent}/wk</span>
                    <span className={`text-xs font-bold text-right ${s.rentChange >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                      {s.rentChange >= 0 ? '+' : ''}{s.rentChange}%
                    </span>
                    <span className="text-sm font-semibold text-gray-700 text-right">{s.dom}d</span>
                    <span className={`text-xs font-bold text-right ${s.domChange <= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                      {s.domChange > 0 ? '+' : ''}{s.domChange}d
                    </span>
                    <div className="text-right flex items-center justify-end gap-2">
                      <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-400 rounded-full" style={{
                    width: `${s.listings / 18 * 100}%`
                  }} />
                      </div>
                      <span className="text-sm font-bold text-gray-800 w-5 text-right">{s.listings}</span>
                    </div>
                  </div>)}
              </div>
            </section>

            {/* Section C: Office-Level Trends */}
            <section>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <Building2 size={13} className="text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">Office-by-Office Market Performance</h3>
                  <p className="text-xs text-gray-400">Internal BD metrics · McConnell Bourn network · Last 30 days</p>
                </div>
              </div>

              {/* Office KPI table */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-5">
                <div className="grid grid-cols-6 px-5 py-3 bg-gray-50 border-b border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-wider">
                  <span className="col-span-2">Office</span>
                  <span className="text-right">Listings</span>
                  <span className="text-right">Conversions</span>
                  <span className="text-right">Avg DOM</span>
                  <span className="text-right">Conv. Rate</span>
                </div>
                {officeStats.map((o, idx) => <div key={o.office} className={`grid grid-cols-6 px-5 py-4 items-center border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${idx === officeStats.length - 1 ? 'border-b-0' : ''}`}>
                    <div className="col-span-2 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center shrink-0">
                        <span className="text-white text-[9px] font-black">{o.office.slice(0, 2).toUpperCase()}</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{o.office}</p>
                        <div className={`flex items-center gap-1 text-[10px] font-bold ${o.trend === 'up' ? 'text-emerald-600' : o.trend === 'down' ? 'text-red-500' : 'text-gray-400'}`}>
                          {o.trend === 'up' ? <TrendingUp size={10} /> : o.trend === 'down' ? <TrendingDown size={10} /> : <CircleDot size={10} />}
                          <span>{o.trend === 'up' ? 'Trending up' : o.trend === 'down' ? 'Declining' : 'Stable'}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-gray-900">{o.listings}</p>
                      <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden mt-1">
                        <div className="h-full bg-indigo-400 rounded-full" style={{
                    width: `${o.listings / 21 * 100}%`
                  }} />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-emerald-600">{o.conversions}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs font-black px-2.5 py-1 rounded-full ${o.convRate >= 40 ? 'bg-emerald-50 text-emerald-700' : o.convRate >= 30 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-600'}`}>
                        {o.convRate}%
                      </span>
                    </div>
                  </div>)}
              </div>

              {/* Office charts row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <h4 className="text-xs font-bold text-gray-800 mb-1">Listings vs Conversions by Office</h4>
                  <p className="text-xs text-gray-400 mb-4">Current period comparison</p>
                  <div className="h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <ReBarChart data={officeStats} margin={{
                    top: 4,
                    right: 8,
                    left: -22,
                    bottom: 0
                  }} barSize={16} barGap={4}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis dataKey="office" axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 10
                    }} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                      fill: '#94a3b8',
                      fontSize: 9
                    }} />
                        <Tooltip content={<ChartTooltip />} />
                        <Bar dataKey="listings" name="Listings" fill="#818cf8" radius={[3, 3, 0, 0]} />
                        <Bar dataKey="conversions" name="Conversions" fill="#34d399" radius={[3, 3, 0, 0]} />
                      </ReBarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                  <h4 className="text-xs font-bold text-gray-800 mb-1">Office Performance Radar</h4>
                  <p className="text-xs text-gray-400 mb-2">Normalised scores across key BD metrics</p>
                  <div className="h-[190px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={officeRadarData} margin={{
                    top: 0,
                    right: 20,
                    left: 20,
                    bottom: 0
                  }}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="metric" tick={{
                      fill: '#94a3b8',
                      fontSize: 9
                    }} />
                        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                        <Tooltip content={<ChartTooltip />} />
                        <Radar name="St Ives" dataKey="St Ives" stroke="#6366f1" fill="#6366f1" fillOpacity={0.18} strokeWidth={1.5} />
                        <Radar name="Chatswood" dataKey="Chatswood" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.12} strokeWidth={1.5} />
                        <Radar name="Hurstville" dataKey="Hurstville" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.10} strokeWidth={1.5} />
                        <Radar name="Zetland" dataKey="Zetland" stroke="#10b981" fill="#10b981" fillOpacity={0.10} strokeWidth={1.5} />
                        <Legend wrapperStyle={{
                      fontSize: '9px',
                      color: '#6b7280'
                    }} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* St Ives 6-month trend */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm mt-4">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-xs font-bold text-gray-800">St Ives Office — 6-Month Activity Trend</h4>
                  <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full">Your Office</span>
                </div>
                <p className="text-xs text-gray-400 mb-4">Monthly listings, conversions, and BD approaches</p>
                <div className="h-[160px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ReBarChart data={officeTrendData} margin={{
                  top: 4,
                  right: 8,
                  left: -22,
                  bottom: 0
                }} barSize={10} barGap={3}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                    fill: '#94a3b8',
                    fontSize: 10
                  }} />
                      <YAxis axisLine={false} tickLine={false} tick={{
                    fill: '#94a3b8',
                    fontSize: 9
                  }} />
                      <Tooltip content={<ChartTooltip />} />
                      <Legend wrapperStyle={{
                    fontSize: '10px',
                    color: '#6b7280',
                    paddingTop: '4px'
                  }} />
                      <Bar dataKey="listings" name="Listings" fill="#818cf8" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="conversions" name="Conversions" fill="#34d399" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="approaches" name="Approaches" fill="#f59e0b" radius={[3, 3, 0, 0]} />
                    </ReBarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>

            {/* Section D: BD Opportunity Insights */}
            <section>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-6 h-6 rounded-lg bg-amber-100 flex items-center justify-center">
                  <Zap size={13} className="text-amber-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">BD Opportunity Insights</h3>
                  <p className="text-xs text-gray-400">Market signals to guide your BD focus this month</p>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                {insightData.map(insight => <div key={insight.id} className={`bg-white rounded-2xl border ${insight.borderColor} p-5 shadow-sm hover:shadow-md transition-all`}>
                    <div className="flex items-center gap-2.5 mb-3">
                      <div className={`w-8 h-8 rounded-xl ${insight.iconBg} ${insight.iconColor} flex items-center justify-center`}>
                        {insight.iconType === 'trending' && <TrendingUp size={14} />}
                        {insight.iconType === 'map' && <MapPin size={14} />}
                        {insight.iconType === 'alert' && <AlertTriangle size={14} />}
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${insight.badgeColor}`}>
                        {insight.badge}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-gray-900 mb-2">{insight.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{insight.body}</p>
                  </div>)}
              </div>
            </section>

          </main>}

        {/* ══════════════════════════════════════════════════
            PAGE: Task List
         ══════════════════════════════════════════════════ */}
        {activePage === 'task-list' && <main className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Task List</h2>
                <p className="text-sm text-gray-400 mt-0.5">
                  {filteredTasks.filter(t => categoryConfig[t.category].pushable).length} actionable · {filteredTasks.length} total
                </p>
              </div>
              <div className="relative">
                <input type="text" placeholder="Search landlord, suburb…" value={taskSearch} onChange={e => setTaskSearch(e.target.value)} className="w-52 bg-white border border-gray-200 rounded-xl pl-3 pr-8 py-2 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-sky-400 transition-colors" />
                {taskSearch && <button onClick={() => setTaskSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    <X size={13} />
                  </button>}
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap mb-6">
              <button onClick={() => setTaskFilter('all')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${taskFilter === 'all' ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}>
                <Inbox size={11} />
                <span>All</span>
                <span className={`rounded-full px-1.5 ${taskFilter === 'all' ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {liveTasks.filter(t => categoryConfig[t.category].pushable).length}
                </span>
              </button>
              {(Object.entries(categoryConfig) as [TaskCategory, typeof categoryConfig[TaskCategory]][]).map(([cat, cfg]) => <button key={cat} onClick={() => setTaskFilter(cat)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${taskFilter === cat ? 'ring-2 ring-offset-1 shadow-sm' : 'opacity-70 hover:opacity-100 bg-white'}`} style={{
            backgroundColor: taskFilter === cat ? cfg.bg : undefined,
            color: cfg.color,
            borderColor: cfg.border
          }}>
                  {cfg.icon}
                  <span>{cfg.label}</span>
                  <span className="rounded-full px-1.5" style={{
              backgroundColor: cfg.bg
            }}>{taskCountByCategory(cat)}</span>
                  {!cfg.pushable && <span className="text-[9px] italic opacity-60">ref only</span>}
                </button>)}
            </div>

            {(taskFilter === 'all' || taskFilter === 'external') && <div className="mb-7">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                  <h3 className="text-xs font-black text-gray-700 uppercase tracking-wider">External</h3>
                  <span className="text-xs text-gray-400">REA / Domain new listings & 90-day stale properties</span>
                </div>
                <div className="space-y-2">
                  {filteredTasks.filter(t => t.category === 'external').map(task => <TaskRow key={task.id} task={task} onOpen={() => setSelectedTask(task)} assignedAgent={assignedAgents[task.id]} />)}
                  {filteredTasks.filter(t => t.category === 'external').length === 0 && <p className="text-xs text-gray-400 italic pl-4">No external tasks match your filter.</p>}
                </div>
              </div>}

            {(taskFilter === 'all' || taskFilter === 'internal') && <div className="mb-7">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-sky-500 shrink-0" />
                  <h3 className="text-xs font-black text-gray-700 uppercase tracking-wider">Internal</h3>
                  <span className="text-xs text-gray-400">Buyer/sale enquiries · Sold checklist · Potential landlords</span>
                </div>
                <div className="space-y-2">
                  {filteredTasks.filter(t => t.category === 'internal').map(task => <TaskRow key={task.id} task={task} onOpen={() => setSelectedTask(task)} onAssign={isLeader && task.occupancyType === 'investment' ? () => setAssignTarget(task) : undefined} assignedAgent={assignedAgents[task.id]} />)}
                  {filteredTasks.filter(t => t.category === 'internal').length === 0 && <p className="text-xs text-gray-400 italic pl-4">No internal tasks match your filter.</p>}
                </div>
              </div>}

            {(taskFilter === 'all' || taskFilter === 'owner-nurture') && <div className="mb-7">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <h3 className="text-xs font-black text-gray-700 uppercase tracking-wider">Owner Nurture</h3>
                  <span className="text-xs text-gray-400">Owner-occupiers (6mo+) — automated email with engagement tracking</span>
                </div>
                <div className="flex items-start gap-2.5 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 mb-3">
                  <Send size={14} className="text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    <strong>How it works:</strong> 6 months after an owner-occupier moves in, an automated email is sent asking if they're considering renting out. Email open/click data is tracked and used to dynamically adjust follow-up frequency and content.
                  </p>
                </div>
                <div className="space-y-2">
                  {filteredTasks.filter(t => t.category === 'owner-nurture').map(task => <TaskRow key={task.id} task={task} onOpen={() => setSelectedTask(task)} />)}
                  {filteredTasks.filter(t => t.category === 'owner-nurture').length === 0 && <p className="text-xs text-gray-400 italic pl-4">No owner nurture tasks match your filter.</p>}
                </div>
              </div>}

            {(taskFilter === 'all' || taskFilter === 'property') && <div className="mb-7">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-violet-400 shrink-0" />
                  <h3 className="text-xs font-black text-gray-700 uppercase tracking-wider">Property Management</h3>
                  <span className="text-xs text-gray-400 italic">Reference data only — not pushed as BD tasks</span>
                </div>
                <div className="flex items-start gap-2.5 bg-violet-50 border border-violet-100 rounded-xl px-4 py-3 mb-3">
                  <RefreshCw size={13} className="text-violet-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-violet-700 leading-relaxed">
                    PM landlord data is updated periodically. These accounts have low conversion priority — they are shown here for awareness only and do not generate BD tasks.
                  </p>
                </div>
                <div className="space-y-2 opacity-55">
                  {allTasks.filter(t => t.category === 'property').map(task => <TaskRow key={task.id} task={task} onOpen={() => setSelectedTask(task)} readonly />)}
                </div>
              </div>}

            {filteredTasks.filter(t => categoryConfig[t.category].pushable).length === 0 && taskFilter !== 'property' && <div className="flex flex-col items-center justify-center py-20 gap-3">
                <CheckCircle2 size={40} className="text-emerald-300" />
                <p className="text-sm font-semibold text-gray-400">All caught up!</p>
                <p className="text-xs text-gray-300">No pending tasks.</p>
              </div>}
          </main>}

        {/* ══════════════════════════════════════════════════
            PAGE: Assign Tasks (Team Leader / Manager)
         ══════════════════════════════════════════════════ */}
        {activePage === 'assign' && isLeader && <main className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Task Assignment</h2>
                <p className="text-sm text-gray-400 mt-0.5">Assign investment property tasks to BD agents</p>
              </div>
            </div>

            <section className="mb-8">
              <div className="flex items-center gap-2 mb-3">
                <Flame size={15} className="text-orange-500" />
                <h3 className="text-sm font-bold text-gray-900">Investment Properties — Pending Assignment</h3>
                <span className="text-xs text-gray-400">(Sold checklist — investment buyers)</span>
              </div>
              <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 mb-4">
                <AlertTriangle size={14} className="text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800 leading-relaxed">
                  Investment properties that have been signed are collected here. Team Leaders must assign each to a BD agent before they become actionable in the agent's Task List.
                </p>
              </div>
              <div className="space-y-3">
                {allTasks.filter(t => t.subType === 'Sold Checklist' && t.occupancyType === 'investment' && !completedTasks.has(t.id)).map(task => <div key={task.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                      <Building2 size={18} className="text-orange-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <p className="text-sm font-bold text-gray-900">{task.landlordName}</p>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-50 text-orange-600 border border-orange-200">Investment</span>
                        <span className="text-[10px] font-semibold text-sky-600 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full">Sold Checklist</span>
                      </div>
                      <p className="text-xs text-gray-500 mb-1">{task.address}</p>
                      <p className="text-xs text-gray-400 leading-relaxed">{task.detail}</p>
                    </div>
                    <div className="shrink-0 flex flex-col items-end gap-2">
                      {assignedAgents[task.id] ? <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg flex items-center gap-1">
                          <CheckCircle2 size={11} />
                          <span>{assignedAgents[task.id]}</span>
                        </span> : <span className="text-xs text-gray-400 italic bg-gray-50 px-3 py-1.5 rounded-lg">Unassigned</span>}
                      <button onClick={() => setAssignTarget(task)} className="text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1.5 shadow-sm">
                        <UserCheck size={12} />
                        <span>{assignedAgents[task.id] ? 'Reassign' : 'Assign'}</span>
                      </button>
                    </div>
                  </div>)}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <Users2 size={15} className="text-indigo-600" />
                <h3 className="text-sm font-bold text-gray-900">BD Agent Workloads</h3>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {bdAgents.map(agent => <div key={agent.id} className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center shrink-0 shadow-sm">
                        <span className="text-white text-[10px] font-black">{agent.avatar}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-gray-900">{agent.name}</p>
                        <p className="text-xs text-gray-400">{agent.office} Office</p>
                      </div>
                      <div className={`flex items-center gap-1 text-xs font-bold ${agent.trend === 'up' ? 'text-emerald-600' : agent.trend === 'down' ? 'text-red-500' : 'text-gray-400'}`}>
                        {agent.trend === 'up' ? <TrendingUp size={14} /> : agent.trend === 'down' ? <TrendingDown size={14} /> : <CircleDot size={14} />}
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      {[{
                  label: 'Tasks',
                  value: agent.weeklyTasks
                }, {
                  label: 'Approaches',
                  value: agent.weeklyApproaches
                }, {
                  label: 'Conversions',
                  value: agent.weeklyConversions
                }].map(s => <div key={s.label} className="bg-gray-50 rounded-xl py-2">
                          <p className="text-base font-black text-gray-900">{s.value}</p>
                          <p className="text-[10px] text-gray-400">{s.label}</p>
                        </div>)}
                    </div>
                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] text-gray-400">Conversion target</span>
                        <span className="text-[10px] font-bold text-gray-600">{agent.weeklyConversions}/{agent.conversionTarget}</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${agent.weeklyConversions >= agent.conversionTarget ? 'bg-emerald-400' : agent.weeklyConversions >= agent.conversionTarget * 0.6 ? 'bg-amber-400' : 'bg-red-400'}`} style={{
                    width: `${Math.min(100, agent.weeklyConversions / agent.conversionTarget * 100)}%`
                  }} />
                      </div>
                    </div>
                  </div>)}
              </div>
            </section>
          </main>}

      </div>

      {/* ── Modals ── */}
      <AnimatePresence>
        {selectedTask && <TaskDetailModal task={selectedTask} isLeader={isLeader} onClose={() => setSelectedTask(null)} onMarkDone={markDone} onAssign={isLeader ? () => {
        setSelectedTask(null);
        setAssignTarget(selectedTask);
      } : undefined} />}
      </AnimatePresence>

      <AnimatePresence>
        {assignTarget && <AssignModal task={assignTarget} agents={bdAgents} assignedAgent={assignedAgents[assignTarget.id]} onAssign={doAssign} onClose={() => setAssignTarget(null)} />}
      </AnimatePresence>

    </div>;
};