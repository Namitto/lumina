import React, { useState } from 'react';
import { Users, Clock, Monitor, TrendingUp, Filter, Download, ChevronDown, Search, ArrowLeft, Building2, UserCheck, CalendarDays, Activity, BarChart2, ListFilter } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
type LogRecord = {
  id: number;
  name: string;
  role: string;
  department: string;
  ip: string;
  loginTime: string;
  duration: string;
  date: string;
  status: 'Active' | 'Completed' | 'Failed';
};
type Tab = 'overview' | 'by-role' | 'by-department' | 'by-time' | 'detail';
const logRecords: LogRecord[] = [{
  id: 200,
  name: 'admin 1',
  role: 'Admin',
  department: 'Management',
  ip: '219.156.86.211',
  loginTime: '09:12',
  duration: '4h 22m',
  date: '2 Apr 2026',
  status: 'Completed'
}, {
  id: 199,
  name: 'Sarah Lin',
  role: 'Sales Agent',
  department: 'Sales',
  ip: '103.45.12.88',
  loginTime: '08:47',
  duration: '7h 05m',
  date: '2 Apr 2026',
  status: 'Completed'
}, {
  id: 198,
  name: 'Tom Davies',
  role: 'Lease Agent',
  department: 'Leasing',
  ip: '58.211.33.104',
  loginTime: '09:03',
  duration: '6h 41m',
  date: '2 Apr 2026',
  status: 'Completed'
}, {
  id: 197,
  name: 'Grace Wu',
  role: 'Sales Agent',
  department: 'Sales',
  ip: '103.45.12.91',
  loginTime: '08:59',
  duration: '5h 17m',
  date: '2 Apr 2026',
  status: 'Completed'
}, {
  id: 196,
  name: 'Mark Johnson',
  role: 'Lease Agent',
  department: 'Leasing',
  ip: '210.77.43.55',
  loginTime: '10:30',
  duration: '2h 48m',
  date: '2 Apr 2026',
  status: 'Completed'
}, {
  id: 195,
  name: 'Emily Chen',
  role: 'Admin',
  department: 'Management',
  ip: '219.156.86.212',
  loginTime: '07:55',
  duration: '8h 00m',
  date: '2 Apr 2026',
  status: 'Completed'
}, {
  id: 194,
  name: 'Ryan Park',
  role: 'Sales Agent',
  department: 'Sales',
  ip: '116.52.77.200',
  loginTime: '14:20',
  duration: '3h 12m',
  date: '1 Apr 2026',
  status: 'Completed'
}, {
  id: 193,
  name: 'admin 1',
  role: 'Admin',
  department: 'Management',
  ip: '219.156.86.211',
  loginTime: '09:05',
  duration: '7h 55m',
  date: '1 Apr 2026',
  status: 'Completed'
}, {
  id: 192,
  name: 'Sarah Lin',
  role: 'Sales Agent',
  department: 'Sales',
  ip: '103.45.12.88',
  loginTime: '08:30',
  duration: '6h 58m',
  date: '1 Apr 2026',
  status: 'Completed'
}, {
  id: 191,
  name: 'Tom Davies',
  role: 'Lease Agent',
  department: 'Leasing',
  ip: '58.211.33.104',
  loginTime: '09:12',
  duration: '5h 30m',
  date: '1 Apr 2026',
  status: 'Completed'
}, {
  id: 190,
  name: 'Lisa Morgan',
  role: 'Sales Agent',
  department: 'Sales',
  ip: '103.45.19.77',
  loginTime: '11:00',
  duration: '1h 05m',
  date: '1 Apr 2026',
  status: 'Failed'
}, {
  id: 189,
  name: 'Kevin Zhao',
  role: 'Lease Agent',
  department: 'Leasing',
  ip: '202.55.88.14',
  loginTime: '08:45',
  duration: '7h 22m',
  date: '1 Apr 2026',
  status: 'Completed'
}, {
  id: 188,
  name: 'Grace Wu',
  role: 'Sales Agent',
  department: 'Sales',
  ip: '103.45.12.91',
  loginTime: '09:30',
  duration: '4h 44m',
  date: '31 Mar 2026',
  status: 'Completed'
}, {
  id: 187,
  name: 'Emily Chen',
  role: 'Admin',
  department: 'Management',
  ip: '219.156.86.212',
  loginTime: '08:00',
  duration: '8h 00m',
  date: '31 Mar 2026',
  status: 'Completed'
}, {
  id: 186,
  name: 'Mark Johnson',
  role: 'Lease Agent',
  department: 'Leasing',
  ip: '210.77.43.55',
  loginTime: '09:18',
  duration: '6h 10m',
  date: '31 Mar 2026',
  status: 'Completed'
}, {
  id: 185,
  name: 'Ryan Park',
  role: 'Sales Agent',
  department: 'Sales',
  ip: '116.52.77.200',
  loginTime: '13:00',
  duration: '4h 00m',
  date: '31 Mar 2026',
  status: 'Completed'
}, {
  id: 184,
  name: 'admin 1',
  role: 'Admin',
  department: 'Management',
  ip: '219.156.86.211',
  loginTime: '09:00',
  duration: '7h 45m',
  date: '31 Mar 2026',
  status: 'Completed'
}, {
  id: 183,
  name: 'Kevin Zhao',
  role: 'Lease Agent',
  department: 'Leasing',
  ip: '202.55.88.14',
  loginTime: '08:50',
  duration: '6h 55m',
  date: '30 Mar 2026',
  status: 'Completed'
}, {
  id: 182,
  name: 'Sarah Lin',
  role: 'Sales Agent',
  department: 'Sales',
  ip: '103.45.12.88',
  loginTime: '07:45',
  duration: '8h 15m',
  date: '30 Mar 2026',
  status: 'Completed'
}, {
  id: 181,
  name: 'Tom Davies',
  role: 'Lease Agent',
  department: 'Leasing',
  ip: '58.211.33.104',
  loginTime: '10:00',
  duration: '3h 00m',
  date: '30 Mar 2026',
  status: 'Completed'
}];
const dailyLoginData = [{
  date: 'Mar 28',
  logins: 3,
  admin: 1,
  sales: 1,
  lease: 1
}, {
  date: 'Mar 29',
  logins: 4,
  admin: 1,
  sales: 2,
  lease: 1
}, {
  date: 'Mar 30',
  logins: 5,
  admin: 1,
  sales: 2,
  lease: 2
}, {
  date: 'Mar 31',
  logins: 6,
  admin: 2,
  sales: 2,
  lease: 2
}, {
  date: 'Apr 1',
  logins: 7,
  admin: 2,
  sales: 3,
  lease: 2
}, {
  date: 'Apr 2',
  logins: 6,
  admin: 2,
  sales: 2,
  lease: 2
}];
const roleUsageData = [{
  role: 'Admin',
  sessions: 8,
  avgDuration: 7.2,
  totalHours: 57.6
}, {
  role: 'Sales Agent',
  sessions: 9,
  avgDuration: 5.8,
  totalHours: 52.2
}, {
  role: 'Lease Agent',
  sessions: 7,
  avgDuration: 5.9,
  totalHours: 41.3
}];
const deptUsageData = [{
  dept: 'Management',
  sessions: 8,
  avgDuration: 7.2
}, {
  dept: 'Sales',
  sessions: 9,
  avgDuration: 5.8
}, {
  dept: 'Leasing',
  sessions: 7,
  avgDuration: 5.9
}];
const hourlyData = [{
  hour: '07:00',
  logins: 2
}, {
  hour: '08:00',
  logins: 7
}, {
  hour: '09:00',
  logins: 9
}, {
  hour: '10:00',
  logins: 4
}, {
  hour: '11:00',
  logins: 3
}, {
  hour: '12:00',
  logins: 1
}, {
  hour: '13:00',
  logins: 3
}, {
  hour: '14:00',
  logins: 2
}, {
  hour: '15:00',
  logins: 1
}, {
  hour: '16:00',
  logins: 2
}, {
  hour: '17:00',
  logins: 0
}];
const pieData = [{
  name: 'Admin',
  value: 8,
  color: '#6366f1'
}, {
  name: 'Sales Agent',
  value: 9,
  color: '#2dd4a8'
}, {
  name: 'Lease Agent',
  value: 7,
  color: '#f59e0b'
}];
const deptPieData = [{
  name: 'Management',
  value: 8,
  color: '#6366f1'
}, {
  name: 'Sales',
  value: 9,
  color: '#2dd4a8'
}, {
  name: 'Leasing',
  value: 7,
  color: '#f59e0b'
}];
const statusColors: Record<string, string> = {
  Completed: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
  Active: 'bg-blue-50 text-blue-600 border border-blue-200',
  Failed: 'bg-red-50 text-red-600 border border-red-200'
};
const roleColors: Record<string, string> = {
  Admin: 'bg-indigo-50 text-indigo-700 border border-indigo-200',
  'Sales Agent': 'bg-teal-50 text-teal-700 border border-teal-200',
  'Lease Agent': 'bg-amber-50 text-amber-700 border border-amber-200'
};
const tabs: {
  id: Tab;
  label: string;
  icon: React.ReactNode;
}[] = [{
  id: 'overview',
  label: 'Overview',
  icon: <Activity size={15} />
}, {
  id: 'by-role',
  label: 'By Role',
  icon: <UserCheck size={15} />
}, {
  id: 'by-department',
  label: 'By Department',
  icon: <Building2 size={15} />
}, {
  id: 'by-time',
  label: 'By Time',
  icon: <Clock size={15} />
}, {
  id: 'detail',
  label: 'Login Detail',
  icon: <ListFilter size={15} />
}];
const summaryStats = [{
  label: 'Total Sessions',
  value: '24',
  sub: 'Last 7 days',
  icon: <Monitor size={20} />,
  color: 'bg-indigo-50 text-indigo-500'
}, {
  label: 'Unique Users',
  value: '7',
  sub: 'Active accounts',
  icon: <Users size={20} />,
  color: 'bg-teal-50 text-teal-500'
}, {
  label: 'Avg. Session',
  value: '5.8h',
  sub: 'Per login',
  icon: <Clock size={20} />,
  color: 'bg-amber-50 text-amber-500'
}, {
  label: 'Peak Hour',
  value: '09:00',
  sub: 'Most active',
  icon: <TrendingUp size={20} />,
  color: 'bg-rose-50 text-rose-500'
}];
type Props = {
  onBack: () => void;
};
export const UserLoginRecordsPage = ({
  onBack
}: Props) => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const filteredRecords = logRecords.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || r.role.toLowerCase().includes(searchQuery.toLowerCase()) || r.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchRole = roleFilter === 'All' || r.role === roleFilter;
    const matchStatus = statusFilter === 'All' || r.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });
  return <main className="flex-1 overflow-y-auto bg-gray-50">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors">
            <ArrowLeft size={16} />
            <span>Back</span>
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">User Login Records</h2>
            <p className="text-sm text-gray-400 mt-0.5">Platform access analytics — last 7 days</p>
          </div>
          <button className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg px-3 py-2 transition-colors">
            <Download size={15} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 px-6">
        <div className="flex gap-0 -mb-px overflow-x-auto">
          {tabs.map(tab => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id ? 'border-[#0d9373] text-[#0d9373]' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
              {tab.icon}
              <span>{tab.label}</span>
            </button>)}
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* OVERVIEW TAB */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && <motion.div key="overview" initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -8
        }} transition={{
          duration: 0.22
        }} className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {summaryStats.map((s, i) => <motion.div key={s.label} initial={{
              opacity: 0,
              y: 16
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: i * 0.07
            }} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                    <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mb-3`}>
                      {s.icon}
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                    <p className="text-xs font-semibold text-gray-700 mt-0.5">{s.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
                  </motion.div>)}
              </div>

              {/* Daily Login Trend */}
              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-sm font-bold text-gray-800">Daily Login Trend by Role</h3>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-xs text-gray-500">
                      <span className="w-3 h-1.5 rounded-full bg-indigo-400 inline-block"></span>Admin
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-gray-500">
                      <span className="w-3 h-1.5 rounded-full bg-[#2dd4a8] inline-block"></span>Sales
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-gray-500">
                      <span className="w-3 h-1.5 rounded-full bg-amber-400 inline-block"></span>Lease
                    </span>
                  </div>
                </div>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={dailyLoginData} margin={{
                  top: 10,
                  right: 10,
                  left: -10,
                  bottom: 0
                }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 11
                  }} dy={8} />
                      <YAxis axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 11
                  }} />
                      <Tooltip contentStyle={{
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    fontSize: 12
                  }} />
                      <Line type="monotone" dataKey="admin" stroke="#818cf8" strokeWidth={2} dot={{
                    r: 3,
                    fill: '#818cf8'
                  }} name="Admin" />
                      <Line type="monotone" dataKey="sales" stroke="#2dd4a8" strokeWidth={2} dot={{
                    r: 3,
                    fill: '#2dd4a8'
                  }} name="Sales" />
                      <Line type="monotone" dataKey="lease" stroke="#fbbf24" strokeWidth={2} dot={{
                    r: 3,
                    fill: '#fbbf24'
                  }} name="Lease" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Pie Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                  <h3 className="text-sm font-bold text-gray-800 mb-4">Session Share by Role</h3>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={pieData} cx="50%" cy="50%" innerRadius={52} outerRadius={80} paddingAngle={3} dataKey="value">
                          {pieData.map(entry => <Cell key={entry.name} fill={entry.color} />)}
                        </Pie>
                        <Tooltip contentStyle={{
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      fontSize: 12
                    }} />
                        <Legend iconType="circle" iconSize={9} formatter={value => <span className="text-xs text-gray-600">{value}</span>} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                  <h3 className="text-sm font-bold text-gray-800 mb-4">Session Share by Department</h3>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={deptPieData} cx="50%" cy="50%" innerRadius={52} outerRadius={80} paddingAngle={3} dataKey="value">
                          {deptPieData.map(entry => <Cell key={entry.name} fill={entry.color} />)}
                        </Pie>
                        <Tooltip contentStyle={{
                      border: '1px solid #e5e7eb',
                      borderRadius: 8,
                      fontSize: 12
                    }} />
                        <Legend iconType="circle" iconSize={9} formatter={value => <span className="text-xs text-gray-600">{value}</span>} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.div>}

          {/* BY ROLE TAB */}
          {activeTab === 'by-role' && <motion.div key="by-role" initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -8
        }} transition={{
          duration: 0.22
        }} className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {roleUsageData.map((r, i) => <motion.div key={r.role} initial={{
              opacity: 0,
              y: 16
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: i * 0.08
            }} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${roleColors[r.role] || 'bg-gray-100 text-gray-600'}`}>
                        {r.role}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs text-gray-400">Total Sessions</span>
                        <span className="text-lg font-bold text-gray-900">{r.sessions}</span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs text-gray-400">Avg. Duration</span>
                        <span className="text-sm font-semibold text-gray-700">{r.avgDuration}h</span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <span className="text-xs text-gray-400">Total Hours</span>
                        <span className="text-sm font-semibold text-gray-700">{r.totalHours}h</span>
                      </div>
                      <div className="pt-1">
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{
                      width: `${r.sessions / 9 * 100}%`,
                      backgroundColor: r.role === 'Admin' ? '#818cf8' : r.role === 'Sales Agent' ? '#2dd4a8' : '#fbbf24'
                    }} />
                        </div>
                      </div>
                    </div>
                  </motion.div>)}
              </div>

              {/* Sessions per role bar chart */}
              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-gray-800 mb-5">Session Count &amp; Avg. Duration by Role</h3>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={roleUsageData} margin={{
                  top: 0,
                  right: 10,
                  left: -10,
                  bottom: 0
                }} barGap={4}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                      <XAxis dataKey="role" axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 12
                  }} />
                      <YAxis axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 12
                  }} />
                      <Tooltip contentStyle={{
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    fontSize: 12
                  }} />
                      <Bar dataKey="sessions" name="Sessions" fill="#818cf8" radius={[4, 4, 0, 0]} maxBarSize={48} />
                      <Bar dataKey="avgDuration" name="Avg Duration (h)" fill="#2dd4a8" radius={[4, 4, 0, 0]} maxBarSize={48} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>}

          {/* BY DEPARTMENT TAB */}
          {activeTab === 'by-department' && <motion.div key="by-department" initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -8
        }} transition={{
          duration: 0.22
        }} className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {deptUsageData.map((d, i) => <motion.div key={d.dept} initial={{
              opacity: 0,
              y: 16
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: i * 0.08
            }} className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                        <Building2 size={16} className="text-gray-500" />
                      </div>
                      <p className="text-sm font-bold text-gray-800">{d.dept}</p>
                    </div>
                    <div className="space-y-2.5">
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-400">Sessions</span>
                        <span className="text-sm font-semibold text-gray-800">{d.sessions}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-400">Avg. Duration</span>
                        <span className="text-sm font-semibold text-gray-800">{d.avgDuration}h</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-400">Total Hours</span>
                        <span className="text-sm font-semibold text-gray-800">{(d.sessions * d.avgDuration).toFixed(1)}h</span>
                      </div>
                    </div>
                  </motion.div>)}
              </div>

              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-gray-800 mb-5">Department Usage Comparison</h3>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={deptUsageData} margin={{
                  top: 0,
                  right: 10,
                  left: -10,
                  bottom: 0
                }} barGap={4}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                      <XAxis dataKey="dept" axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 12
                  }} />
                      <YAxis axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 12
                  }} />
                      <Tooltip contentStyle={{
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    fontSize: 12
                  }} />
                      <Bar dataKey="sessions" name="Sessions" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={56} />
                      <Bar dataKey="avgDuration" name="Avg Duration (h)" fill="#f59e0b" radius={[4, 4, 0, 0]} maxBarSize={56} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>}

          {/* BY TIME TAB */}
          {activeTab === 'by-time' && <motion.div key="by-time" initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -8
        }} transition={{
          duration: 0.22
        }} className="space-y-5">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[{
              label: 'Peak Hour',
              value: '09:00',
              note: '9 logins',
              icon: <TrendingUp size={18} />,
              bg: 'bg-rose-50 text-rose-500'
            }, {
              label: 'Quietest Hour',
              value: '17:00',
              note: '0 logins',
              icon: <BarChart2 size={18} />,
              bg: 'bg-gray-50 text-gray-400'
            }, {
              label: 'Morning (6–12)',
              value: '25',
              note: 'logins',
              icon: <CalendarDays size={18} />,
              bg: 'bg-amber-50 text-amber-500'
            }, {
              label: 'Afternoon (12–18)',
              value: '6',
              note: 'logins',
              icon: <Clock size={18} />,
              bg: 'bg-indigo-50 text-indigo-500'
            }].map((s, i) => <motion.div key={s.label} initial={{
              opacity: 0,
              y: 14
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: i * 0.07
            }} className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
                    <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center mb-3`}>
                      {s.icon}
                    </div>
                    <p className="text-xl font-bold text-gray-900">{s.value}</p>
                    <p className="text-xs font-semibold text-gray-600 mt-0.5">{s.label}</p>
                    <p className="text-xs text-gray-400">{s.note}</p>
                  </motion.div>)}
              </div>

              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-gray-800 mb-5">Logins by Hour of Day</h3>
                <div className="h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={hourlyData} margin={{
                  top: 0,
                  right: 10,
                  left: -10,
                  bottom: 0
                }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                      <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 11
                  }} />
                      <YAxis axisLine={false} tickLine={false} tick={{
                    fill: '#9ca3af',
                    fontSize: 12
                  }} />
                      <Tooltip contentStyle={{
                    border: '1px solid #e5e7eb',
                    borderRadius: 8,
                    fontSize: 12
                  }} />
                      <Bar dataKey="logins" name="Logins" radius={[4, 4, 0, 0]} maxBarSize={36}>
                        {hourlyData.map(entry => <Cell key={entry.hour} fill={entry.logins === Math.max(...hourlyData.map(d => d.logins)) ? '#0d9373' : '#d1fae5'} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h3 className="text-sm font-bold text-gray-800 mb-2">Usage Insights</h3>
                <p className="text-xs text-gray-400 mb-4">Key observations from login time analysis</p>
                <ul className="space-y-3">
                  {[{
                dot: 'bg-[#0d9373]',
                text: 'Peak activity is between 08:00–10:00, accounting for ~65% of all daily logins.'
              }, {
                dot: 'bg-indigo-400',
                text: 'Admin users tend to log in earliest, often before 08:30.'
              }, {
                dot: 'bg-amber-400',
                text: 'Sales Agents show a secondary activity spike around 13:00–14:00 (post-lunch check-in).'
              }, {
                dot: 'bg-gray-300',
                text: 'After 17:00 there is virtually no platform activity — usage is predominantly business-hours.'
              }].map(item => <li key={item.text} className="flex items-start gap-3 text-sm text-gray-600">
                      <span className={`w-2 h-2 rounded-full ${item.dot} mt-1.5 shrink-0`} />
                      <span>{item.text}</span>
                    </li>)}
                </ul>
              </div>
            </motion.div>}

          {/* DETAIL TAB */}
          {activeTab === 'detail' && <motion.div key="detail" initial={{
          opacity: 0,
          y: 12
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -8
        }} transition={{
          duration: 0.22
        }} className="space-y-4">
              {/* Filters */}
              <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm flex flex-wrap gap-3 items-center">
                <div className="flex items-center gap-2 flex-1 min-w-[180px] border border-gray-200 rounded-lg px-3 py-2">
                  <Search size={15} className="text-gray-400 shrink-0" />
                  <input type="text" placeholder="Search name, role, department…" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="text-sm text-gray-700 flex-1 outline-none bg-transparent placeholder:text-gray-400" />
                </div>
                <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600">
                  <Filter size={13} className="text-gray-400" />
                  <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="outline-none bg-transparent text-sm text-gray-600 cursor-pointer">
                    <option value="All">All Roles</option>
                    <option value="Admin">Admin</option>
                    <option value="Sales Agent">Sales Agent</option>
                    <option value="Lease Agent">Lease Agent</option>
                  </select>
                  <ChevronDown size={13} className="text-gray-400" />
                </div>
                <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600">
                  <Filter size={13} className="text-gray-400" />
                  <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="outline-none bg-transparent text-sm text-gray-600 cursor-pointer">
                    <option value="All">All Status</option>
                    <option value="Completed">Completed</option>
                    <option value="Active">Active</option>
                    <option value="Failed">Failed</option>
                  </select>
                  <ChevronDown size={13} className="text-gray-400" />
                </div>
                <span className="text-xs text-gray-400 ml-auto">{filteredRecords.length} records</span>
              </div>

              {/* Table */}
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100 bg-gray-50/60">
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">ID</th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Name</th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Role</th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Department</th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">IP Address</th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Login</th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Duration</th>
                        <th className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRecords.map((row, idx) => <motion.tr key={row.id} initial={{
                    opacity: 0
                  }} animate={{
                    opacity: 1
                  }} transition={{
                    delay: idx * 0.03
                  }} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                          <td className="py-3.5 px-4 text-xs text-gray-400 font-mono">{row.id}</td>
                          <td className="py-3.5 px-4 text-sm font-medium text-gray-800">{row.name}</td>
                          <td className="py-3.5 px-4">
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${roleColors[row.role] || 'bg-gray-100 text-gray-600'}`}>
                              {row.role}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-sm text-gray-500">{row.department}</td>
                          <td className="py-3.5 px-4 text-xs text-gray-400 font-mono">{row.ip}</td>
                          <td className="py-3.5 px-4 text-sm text-gray-500">{row.date}</td>
                          <td className="py-3.5 px-4 text-sm text-gray-500">{row.loginTime}</td>
                          <td className="py-3.5 px-4 text-sm text-gray-600 font-medium">{row.duration}</td>
                          <td className="py-3.5 px-4">
                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[row.status]}`}>
                              {row.status}
                            </span>
                          </td>
                        </motion.tr>)}
                      {filteredRecords.length === 0 && <tr>
                          <td colSpan={9} className="py-12 text-center text-sm text-gray-400">
                            No records match your filters.
                          </td>
                        </tr>}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>
    </main>;
};