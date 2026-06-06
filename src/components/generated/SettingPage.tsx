import React, { useState } from 'react';
import { Search, Plus, Trash2, Eye, Edit2, ChevronLeft, ChevronRight, ChevronDown, ChevronRight as ChevronRightIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
type SettingTab = 'User' | 'Menu' | 'Role' | 'Organization';
type UserRow = {
  id: number;
  name: string;
  contact: string;
  role: string;
};
type MenuRow = {
  id: number;
  menuName: string;
  url: string;
  roleName: string;
};
type RoleRow = {
  id: number;
  roleName: string;
  roleTag: string;
  status: 'Active' | 'Inactive';
};
type OrgRow = {
  id: string;
  departmentName: string;
  status: 'Active' | 'Inactive';
  isParent: boolean;
  expanded?: boolean;
  indent: number;
};
const userRows: UserRow[] = [{
  id: 120,
  name: 'Triston Lim',
  contact: '0413027079',
  role: 'Sales Team Leader'
}, {
  id: 119,
  name: 'Tom Gu',
  contact: '0413027079',
  role: 'Sales'
}, {
  id: 118,
  name: 'Jenny chu',
  contact: '0412334562',
  role: 'Leasing Agent'
}, {
  id: 112,
  name: 'Lumina',
  contact: '',
  role: 'Sales'
}, {
  id: 102,
  name: 'Aries Wu',
  contact: '1234567890',
  role: 'Sales'
}, {
  id: 100,
  name: 'Leo Liu',
  contact: '1234567890',
  role: 'Sales Team Leader'
}, {
  id: 96,
  name: 'Sofia Qu',
  contact: '1234567890',
  role: 'Sales'
}, {
  id: 95,
  name: 'Kee Li',
  contact: '1234567890',
  role: 'Sales Team Leader'
}, {
  id: 94,
  name: 'JJ Luo',
  contact: '1234567890',
  role: 'Sales'
}, {
  id: 92,
  name: 'Hugh Cullen',
  contact: '1234567890',
  role: 'BD Manager'
}];
const menuRows: MenuRow[] = [{
  id: 1,
  menuName: 'Home',
  url: '/home',
  roleName: 'Boss, Admin, Sales Manager, Sales, Sale...'
}, {
  id: 2,
  menuName: 'Report',
  url: '/report',
  roleName: 'Super Admin, Boss, Admin, Sales Manag...'
}, {
  id: 3,
  menuName: 'Data Process',
  url: '/dataProcess',
  roleName: 'Boss, Admin, BD Manager, BD'
}, {
  id: 4,
  menuName: 'Client Touch',
  url: '/clientTouch',
  roleName: 'Boss, Admin, Sales Manager, Sales, Sale...'
}, {
  id: 5,
  menuName: 'Setting',
  url: '/setting',
  roleName: 'Admin'
}];
const roleRows: RoleRow[] = [{
  id: 1,
  roleName: 'Super Admin',
  roleTag: 'admin',
  status: 'Active'
}, {
  id: 2,
  roleName: 'Boss',
  roleTag: 'boss',
  status: 'Active'
}, {
  id: 3,
  roleName: 'Admin',
  roleTag: 'admin',
  status: 'Active'
}, {
  id: 4,
  roleName: 'Sales Manager',
  roleTag: 'sales_manager',
  status: 'Active'
}, {
  id: 5,
  roleName: 'Sales',
  roleTag: 'sales',
  status: 'Active'
}, {
  id: 6,
  roleName: 'Sales Team Leader',
  roleTag: 'sales_team_leader',
  status: 'Active'
}, {
  id: 7,
  roleName: 'Leasing Manager',
  roleTag: 'property_manager',
  status: 'Active'
}, {
  id: 8,
  roleName: 'Leasing Agent',
  roleTag: 'leasing_agent',
  status: 'Active'
}, {
  id: 9,
  roleName: 'Leasing Team Leader',
  roleTag: 'pm_team_leader',
  status: 'Active'
}, {
  id: 10,
  roleName: 'CST Manager',
  roleTag: 'other',
  status: 'Active'
}];
const orgRows: OrgRow[] = [{
  id: '00001',
  departmentName: 'Lumina',
  status: 'Active',
  isParent: true,
  expanded: true,
  indent: 0
}, {
  id: '00021',
  departmentName: 'Boss',
  status: 'Active',
  isParent: true,
  expanded: true,
  indent: 0
}, {
  id: '00002',
  departmentName: 'Sales',
  status: 'Active',
  isParent: true,
  expanded: true,
  indent: 0
}, {
  id: '00016',
  departmentName: 'Cathy Team',
  status: 'Active',
  isParent: false,
  indent: 1
}, {
  id: '00019',
  departmentName: 'Leo Team',
  status: 'Active',
  isParent: false,
  indent: 1
}, {
  id: '00023',
  departmentName: 'Kee Team',
  status: 'Active',
  isParent: false,
  indent: 1
}, {
  id: '00024',
  departmentName: 'Triston Team',
  status: 'Active',
  isParent: false,
  indent: 1
}, {
  id: '00003',
  departmentName: 'CST',
  status: 'Active',
  isParent: true,
  expanded: false,
  indent: 0
}, {
  id: '00004',
  departmentName: 'Property Management',
  status: 'Active',
  isParent: true,
  expanded: false,
  indent: 0
}];
const roleColors: Record<string, string> = {
  'Sales Team Leader': 'text-violet-600 bg-violet-50 border-violet-100',
  Sales: 'text-blue-600 bg-blue-50 border-blue-100',
  'Leasing Agent': 'text-teal-600 bg-teal-50 border-teal-100',
  'BD Manager': 'text-amber-600 bg-amber-50 border-amber-100',
  Admin: 'text-gray-700 bg-gray-100 border-gray-200'
};
const USER_TOTAL = 98;
const ROLE_TOTAL = 22;
const settingTabs: SettingTab[] = ['User', 'Menu', 'Role', 'Organization'];
const PaginationBar = ({
  total,
  page,
  perPage,
  onPageChange,
  onPerPageChange
}: {
  total: number;
  page: number;
  perPage: number;
  onPageChange: (p: number) => void;
  onPerPageChange: (n: number) => void;
}) => {
  const [gotoVal, setGotoVal] = useState('1');
  const totalPages = Math.ceil(total / perPage);
  const pageNums: number[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pageNums.push(i);
  } else {
    pageNums.push(1, 2, 3, 4, 5);
  }
  return <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100 flex-wrap gap-3">
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-400">Total {total}</span>
        <select value={perPage} onChange={e => {
        onPerPageChange(Number(e.target.value));
        onPageChange(1);
      }} className="text-sm border border-gray-200 rounded-lg px-2 py-1 text-gray-600 focus:outline-none focus:border-violet-300">
          {[10, 20, 50].map(n => <option key={n} value={n}>{n}/page</option>)}
        </select>
      </div>

      <div className="flex items-center gap-1">
        <button onClick={() => onPageChange(Math.max(1, page - 1))} disabled={page === 1} className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 disabled:opacity-30 transition-colors">
          <ChevronLeft size={13} />
        </button>

        {pageNums.map(p => <button key={p} onClick={() => onPageChange(p)} className={`w-7 h-7 rounded-lg text-xs font-semibold border transition-colors ${page === p ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}>
            {p}
          </button>)}

        {totalPages > 7 && <span className="text-gray-400 text-xs px-1">…</span>}
        {totalPages > 7 && <button onClick={() => onPageChange(totalPages)} className={`w-7 h-7 rounded-lg text-xs font-semibold border transition-colors ${page === totalPages ? 'bg-gray-900 text-white border-gray-900' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}>
            {totalPages}
          </button>}

        <button onClick={() => onPageChange(Math.min(totalPages, page + 1))} disabled={page === totalPages} className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 disabled:opacity-30 transition-colors">
          <ChevronRight size={13} />
        </button>
      </div>

      <div className="flex items-center gap-2 text-sm text-gray-400">
        <span>Go to</span>
        <input type="text" value={gotoVal} onChange={e => setGotoVal(e.target.value)} onKeyDown={e => {
        if (e.key === 'Enter') {
          const n = parseInt(gotoVal);
          if (!isNaN(n) && n >= 1 && n <= totalPages) onPageChange(n);
        }
      }} className="w-12 text-center text-sm border border-gray-200 rounded-lg py-1 focus:outline-none focus:border-violet-300" />
      </div>
    </div>;
};
const ActionButtons = ({
  showView = true
}: {
  showView?: boolean;
}) => <div className="flex items-center gap-2">
    <button className="flex items-center gap-1 text-xs font-semibold text-red-500 bg-red-50 border border-red-100 px-2.5 py-1 rounded-lg hover:bg-red-100 transition-colors">
      <Trash2 size={11} />
      <span>Delete</span>
    </button>
    {showView && <button className="flex items-center gap-1 text-xs font-semibold text-teal-600 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-lg hover:bg-teal-100 transition-colors">
        <Eye size={11} />
        <span>View</span>
      </button>}
    <button className="flex items-center gap-1 text-xs font-semibold text-violet-600 bg-violet-50 border border-violet-100 px-2.5 py-1 rounded-lg hover:bg-violet-100 transition-colors">
      <Edit2 size={11} />
      <span>Edit</span>
    </button>
  </div>;
export const SettingPage = () => {
  const [activeTab, setActiveTab] = useState<SettingTab>('User');
  const [userSearch, setUserSearch] = useState('');
  const [menuSearch, setMenuSearch] = useState('');
  const [roleSearch, setRoleSearch] = useState('');
  const [orgSearch, setOrgSearch] = useState('');
  const [userPage, setUserPage] = useState(1);
  const [userPerPage, setUserPerPage] = useState(10);
  const [rolePage, setRolePage] = useState(1);
  const [rolePerPage, setRolePerPage] = useState(10);
  const filteredUsers = userRows.filter(u => u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.role.toLowerCase().includes(userSearch.toLowerCase()));
  const filteredMenus = menuRows.filter(m => m.menuName.toLowerCase().includes(menuSearch.toLowerCase()) || m.url.toLowerCase().includes(menuSearch.toLowerCase()));
  const filteredRoles = roleRows.filter(r => r.roleName.toLowerCase().includes(roleSearch.toLowerCase()) || r.roleTag.toLowerCase().includes(roleSearch.toLowerCase()));
  const filteredOrgs = orgRows.filter(o => o.departmentName.toLowerCase().includes(orgSearch.toLowerCase()));
  return <main className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Setting</h2>
        <p className="text-sm text-gray-400 mt-0.5">Manage users, roles, menus and organisation</p>
      </div>

      {/* Tab bar + content */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Tab bar */}
        <div className="flex border-b border-gray-100">
          {settingTabs.map(tab => <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-3.5 text-sm font-semibold transition-all relative ${activeTab === tab ? 'text-gray-900 bg-white' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50/50'}`}>
              {tab}
              {activeTab === tab && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900 rounded-full" />}
            </button>)}
        </div>

        <div className="p-6">

          {/* ── USER TAB ── */}
          {activeTab === 'User' && <div>
              <div className="flex items-center justify-between mb-5">
                <div className="relative w-64">
                  <Search size={14} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" placeholder="Search User" value={userSearch} onChange={e => setUserSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" />
                </div>
                <motion.button whileTap={{
              scale: 0.97
            }} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-colors shadow-sm">
                  <Plus size={15} />
                  <span>+ Add</span>
                </motion.button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      {['Id', 'Name', 'Contact', 'Role', 'Action'].map(col => <th key={col} className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">{col}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((row, idx) => <motion.tr key={row.id} initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} transition={{
                  delay: idx * 0.04
                }} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                        <td className="py-3.5 px-4 text-sm text-gray-500 text-center">{row.id}</td>
                        <td className="py-3.5 px-4 text-sm font-medium text-gray-800 text-center">{row.name}</td>
                        <td className="py-3.5 px-4 text-sm text-gray-500 text-center tabular-nums">{row.contact || '—'}</td>
                        <td className="py-3.5 px-4 text-center">
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${roleColors[row.role] || 'text-gray-500 bg-gray-50 border-gray-100'}`}>
                            {row.role}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="flex items-center gap-1 text-xs font-semibold text-red-500 bg-red-50 border border-red-100 px-2.5 py-1 rounded-lg hover:bg-red-100 transition-colors">
                              <Trash2 size={11} /><span>Delete</span>
                            </button>
                            <button className="flex items-center gap-1 text-xs font-semibold text-teal-600 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-lg hover:bg-teal-100 transition-colors">
                              <Eye size={11} /><span>View</span>
                            </button>
                            <button className="flex items-center gap-1 text-xs font-semibold text-violet-600 bg-violet-50 border border-violet-100 px-2.5 py-1 rounded-lg hover:bg-violet-100 transition-colors">
                              <Edit2 size={11} /><span>Edit</span>
                            </button>
                          </div>
                        </td>
                      </motion.tr>)}
                  </tbody>
                </table>
              </div>

              <PaginationBar total={USER_TOTAL} page={userPage} perPage={userPerPage} onPageChange={setUserPage} onPerPageChange={setUserPerPage} />
            </div>}

          {/* ── MENU TAB ── */}
          {activeTab === 'Menu' && <div>
              <div className="flex items-center justify-between mb-5">
                <div className="relative w-64">
                  <Search size={14} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" placeholder="Search Menu" value={menuSearch} onChange={e => setMenuSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" />
                </div>
                <motion.button whileTap={{
              scale: 0.97
            }} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-colors shadow-sm">
                  <Plus size={15} />
                  <span>+ Add</span>
                </motion.button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      {['Id', 'Menu Name', 'Url', 'Role Name', 'Action'].map(col => <th key={col} className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">{col}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMenus.map((row, idx) => <motion.tr key={row.id} initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} transition={{
                  delay: idx * 0.05
                }} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                        <td className="py-3.5 px-4 text-sm text-gray-500 text-center">{row.id}</td>
                        <td className="py-3.5 px-4 text-sm font-medium text-gray-800 text-center">{row.menuName}</td>
                        <td className="py-3.5 px-4 text-sm text-gray-400 font-mono text-center">{row.url}</td>
                        <td className="py-3.5 px-4 text-sm text-gray-500 text-center max-w-[200px] truncate">{row.roleName}</td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="flex items-center gap-1 text-xs font-semibold text-red-500 bg-red-50 border border-red-100 px-2.5 py-1 rounded-lg hover:bg-red-100 transition-colors">
                              <Trash2 size={11} /><span>Delete</span>
                            </button>
                            <button className="flex items-center gap-1 text-xs font-semibold text-teal-600 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-lg hover:bg-teal-100 transition-colors">
                              <Eye size={11} /><span>View</span>
                            </button>
                            <button className="flex items-center gap-1 text-xs font-semibold text-violet-600 bg-violet-50 border border-violet-100 px-2.5 py-1 rounded-lg hover:bg-violet-100 transition-colors">
                              <Edit2 size={11} /><span>Edit</span>
                            </button>
                          </div>
                        </td>
                      </motion.tr>)}
                  </tbody>
                </table>
              </div>

              {/* Menu pagination */}
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100 flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">Total {filteredMenus.length}</span>
                  <select className="text-sm border border-gray-200 rounded-lg px-2 py-1 text-gray-600 focus:outline-none focus:border-violet-300">
                    <option>10/page</option>
                  </select>
                </div>
                <div className="flex items-center gap-1">
                  <button className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 disabled:opacity-30" disabled><ChevronLeft size={13} /></button>
                  <button className="w-7 h-7 rounded-lg text-xs font-semibold border bg-gray-900 text-white border-gray-900">1</button>
                  <button className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 disabled:opacity-30" disabled><ChevronRight size={13} /></button>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <span>Go to</span>
                  <input type="text" defaultValue="1" className="w-12 text-center text-sm border border-gray-200 rounded-lg py-1 focus:outline-none focus:border-violet-300" />
                </div>
              </div>
            </div>}

          {/* ── ROLE TAB ── */}
          {activeTab === 'Role' && <div>
              <div className="flex items-center justify-between mb-5">
                <div className="relative w-64">
                  <Search size={14} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" placeholder="Search Role" value={roleSearch} onChange={e => setRoleSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" />
                </div>
                <motion.button whileTap={{
              scale: 0.97
            }} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-colors shadow-sm">
                  <Plus size={15} />
                  <span>+ Add</span>
                </motion.button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      {['Id', 'Role Name', 'Role Tag', 'Status', 'Action'].map(col => <th key={col} className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">{col}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRoles.map((row, idx) => <motion.tr key={row.id} initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} transition={{
                  delay: idx * 0.04
                }} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                        <td className="py-3.5 px-4 text-sm text-gray-500 text-center">{row.id}</td>
                        <td className="py-3.5 px-4 text-sm font-medium text-gray-800 text-center">{row.roleName}</td>
                        <td className="py-3.5 px-4 text-sm text-gray-400 font-mono text-center">{row.roleTag}</td>
                        <td className="py-3.5 px-4 text-center">
                          <span className="text-sm font-semibold text-emerald-500">{row.status}</span>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="flex items-center gap-1 text-xs font-semibold text-red-500 bg-red-50 border border-red-100 px-2.5 py-1 rounded-lg hover:bg-red-100 transition-colors">
                              <Trash2 size={11} /><span>Delete</span>
                            </button>
                            <button className="flex items-center gap-1 text-xs font-semibold text-teal-600 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-lg hover:bg-teal-100 transition-colors">
                              <Eye size={11} /><span>View</span>
                            </button>
                            <button className="flex items-center gap-1 text-xs font-semibold text-violet-600 bg-violet-50 border border-violet-100 px-2.5 py-1 rounded-lg hover:bg-violet-100 transition-colors">
                              <Edit2 size={11} /><span>Edit</span>
                            </button>
                          </div>
                        </td>
                      </motion.tr>)}
                  </tbody>
                </table>
              </div>

              <PaginationBar total={ROLE_TOTAL} page={rolePage} perPage={rolePerPage} onPageChange={setRolePage} onPerPageChange={setRolePerPage} />
            </div>}

          {/* ── ORGANIZATION TAB ── */}
          {activeTab === 'Organization' && <div>
              <div className="flex items-center justify-between mb-5">
                <div className="relative w-64">
                  <Search size={14} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" placeholder="Search Department" value={orgSearch} onChange={e => setOrgSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" />
                </div>
                <motion.button whileTap={{
              scale: 0.97
            }} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-colors shadow-sm">
                  <Plus size={15} />
                  <span>+ Add</span>
                </motion.button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      {['Id', 'Department Name', 'Status', 'Action'].map(col => <th key={col} className="text-center py-3 px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">{col}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrgs.map((row, idx) => <motion.tr key={row.id} initial={{
                  opacity: 0
                }} animate={{
                  opacity: 1
                }} transition={{
                  delay: idx * 0.04
                }} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                        <td className="py-3.5 px-4 text-sm text-gray-500 text-center tabular-nums">{row.id}</td>
                        <td className="py-3.5 px-4 text-sm text-center">
                          <div className="flex items-center gap-1.5 justify-start" style={{
                      paddingLeft: row.indent * 24
                    }}>
                            {row.isParent ? row.expanded ? <ChevronDown size={14} className="text-violet-500 shrink-0" /> : <ChevronRightIcon size={14} className="text-violet-500 shrink-0" /> : <span className="w-3.5 shrink-0" aria-hidden="true" />}
                            <span className={`font-medium ${row.isParent ? 'text-gray-900' : 'text-gray-600'}`}>
                              {row.departmentName}
                            </span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <span className="text-sm font-semibold text-emerald-500">{row.status}</span>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button className="flex items-center gap-1 text-xs font-semibold text-red-500 bg-red-50 border border-red-100 px-2.5 py-1 rounded-lg hover:bg-red-100 transition-colors">
                              <Trash2 size={11} /><span>Delete</span>
                            </button>
                            <button className="flex items-center gap-1 text-xs font-semibold text-teal-600 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-lg hover:bg-teal-100 transition-colors">
                              <Eye size={11} /><span>View</span>
                            </button>
                            <button className="flex items-center gap-1 text-xs font-semibold text-violet-600 bg-violet-50 border border-violet-100 px-2.5 py-1 rounded-lg hover:bg-violet-100 transition-colors">
                              <Edit2 size={11} /><span>Edit</span>
                            </button>
                          </div>
                        </td>
                      </motion.tr>)}
                  </tbody>
                </table>
              </div>

              {/* Org pagination */}
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100 flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-400">Total {filteredOrgs.length}</span>
                  <select className="text-sm border border-gray-200 rounded-lg px-2 py-1 text-gray-600 focus:outline-none focus:border-violet-300">
                    <option>10/page</option>
                  </select>
                </div>
                <div className="flex items-center gap-1">
                  <button className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 disabled:opacity-30" disabled><ChevronLeft size={13} /></button>
                  <button className="w-7 h-7 rounded-lg text-xs font-semibold border bg-gray-900 text-white border-gray-900">1</button>
                  <button className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 disabled:opacity-30" disabled><ChevronRight size={13} /></button>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <span>Go to</span>
                  <input type="text" defaultValue="1" className="w-12 text-center text-sm border border-gray-200 rounded-lg py-1 focus:outline-none focus:border-violet-300" />
                </div>
              </div>
            </div>}

        </div>
      </div>
    </main>;
};