import React, { useState } from 'react';
import { Home, FileText, Database, Settings, Bell, HelpCircle, Users, BarChart3, ChevronDown, Megaphone, Layers, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ReportPage } from './ReportPage';
import { DataProcessPage } from './DataProcessPage';
import { SettingPage } from './SettingPage';
import { TemplateCenterPage } from './TemplateCenterPage';
import { EMarketingPage } from './EMarketingPage';
import { ListingPoolPage } from './ListingPoolPage';
import { ListingProfilePage } from './ListingProfilePage';
import type { Listing } from './ListingPoolPage';
import { ClientPoolPage } from './ClientPoolPage';
import { ClientProfilePage } from './ClientProfilePage';
import type { Client } from './ClientPoolPage';
import { HelpCenterPage } from './HelpCenterPage';
import { UserLoginRecordsPage } from './UserLoginRecordsPage';
import { BossHomePage } from './BossHomePage';
type Page = 'home' | 'business-intelligence' | 'report' | 'promotion' | 'emarketing' | 'listing-pool' | 'client-pool' | 'template-center' | 'data-process' | 'setting' | 'help-center' | 'login-records';
type NavItem = {
  id: Page;
  icon: React.ReactNode;
  label: string;
  children?: NavItem[];
};
const navItems: NavItem[] = [{
  id: 'home',
  icon: <Home size={18} />,
  label: 'Home'
}, {
  id: 'promotion',
  icon: <Megaphone size={18} />,
  label: 'Promotion',
  children: [{
    id: 'emarketing',
    icon: <Megaphone size={16} />,
    label: 'eMarketing'
  }]
}, {
  id: 'listing-pool',
  icon: <Layers size={18} />,
  label: 'Listing Pool'
}, {
  id: 'client-pool',
  icon: <Users size={18} />,
  label: 'Client Pool'
}, {
  id: 'data-process',
  icon: <Database size={18} />,
  label: 'Data Process'
}, {
  id: 'setting',
  icon: <Settings size={18} />,
  label: 'Setting'
}, {
  id: 'help-center',
  icon: <HelpCircle size={18} />,
  label: 'Help Center'
}];
export const AdminDashboard = ({
  onLogout,
  roleLabel
}: {
  onLogout?: () => void;
  roleLabel?: string;
} = {}) => {
  const [activePage, setActivePage] = useState<Page>('home');
  const [helpOpen, setHelpOpen] = useState(false);
  // Track which parent nav groups are expanded
  const [expandedGroups, setExpandedGroups] = useState<Set<Page>>(new Set(['business-intelligence', 'promotion']));
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  // Lightweight fallback records so navigation from Home works even before pools mount.
  const fallbackListing = (id: string): Listing => ({
    id,
    address: id === 'l-pymble' ? '10/9 Pymble Ave' : 'Listing',
    suburb: id === 'l-pymble' ? 'Pymble' : 'Sydney',
    state: 'NSW',
    postcode: id === 'l-pymble' ? '2073' : '2000',
    price: 1850000,
    priceLabel: '$1,850,000',
    beds: 4,
    baths: 2,
    car: 2,
    propertyType: 'House',
    transaction: 'Sale',
    status: 'On Market',
    source: 'Internal',
    opportunity: null,
    daysOnMarket: 12,
    matches: 8,
    agent: 'Sarah Li',
    agentInitials: 'SL',
    gradient: 'from-[#EDE9FF] via-[#C7BEFB] to-[#6C5CE7]',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop'
  });
  const fallbackClient = (id: string): Client => ({
    id,
    name: id === 'cl-wei-liu' ? 'Wei Liu' : 'Client',
    initials: id === 'cl-wei-liu' ? 'WL' : 'CL',
    role: 'Buyer',
    source: 'REA',
    email: 'wei.liu@email.com',
    phone: '0412 888 234',
    agent: 'Sarah Li',
    agentInitials: 'SL',
    lastActiveDays: 1,
    lastActiveLabel: '1 day ago',
    matches: 7,
    propertyType: 'House',
    targetSuburb: 'North Shore',
    budgetLabel: '$2.5M–3M',
    preApproved: true
  });
  const openListingById = (listingId: string) => {
    setSelectedListing(fallbackListing(listingId));
    setSelectedClient(null);
    setActivePage('listing-pool');
  };
  const openClientById = (clientId: string) => {
    setSelectedClient(fallbackClient(clientId));
    setSelectedListing(null);
    setActivePage('client-pool');
  };
  const toggleGroup = (id: Page) => {
    setExpandedGroups(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };
  const handleNavClick = (item: NavItem) => {
    if (item.children && item.children.length > 0) {
      toggleGroup(item.id);
    } else {
      setActivePage(item.id);
    }
  };
  const isActive = (id: Page) => activePage === id;
  const isParentActive = (item: NavItem) => {
    if (!item.children) return false;
    return item.children.some(c => c.id === activePage);
  };
  return <div className="flex h-screen w-full bg-gray-50 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-[224px] min-w-[224px] bg-white border-r border-gray-100 flex flex-col h-full">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-gray-100">
          <h1 className="text-[12px] font-bold tracking-[0.22em] text-gray-900 uppercase leading-snug">
            MCCONNELL BOURN
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map(item => {
          const hasChildren = item.children && item.children.length > 0;
          const expanded = expandedGroups.has(item.id);
          const parentActive = isParentActive(item);
          return <div key={item.id}>
                <motion.button whileHover={{
              x: 2
            }} whileTap={{
              scale: 0.98
            }} onClick={() => handleNavClick(item)} className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive(item.id) || hasChildren && parentActive ? 'bg-[#2dd4a8]/10 text-[#0d9373] border border-[#2dd4a8]/30' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
                  <span className={`shrink-0 ${isActive(item.id) || hasChildren && parentActive ? 'text-[#0d9373]' : 'text-gray-400'}`}>
                    {item.icon}
                  </span>
                  <span className="flex-1 text-left truncate">{item.label}</span>
                  {hasChildren && <ChevronDown size={13} className={`text-gray-400 transition-transform duration-200 shrink-0 ${expanded ? 'rotate-180' : ''}`} />}
                </motion.button>

                {/* Sub-items */}
                <AnimatePresence initial={false}>
                  {hasChildren && expanded && <motion.div initial={{
                height: 0,
                opacity: 0
              }} animate={{
                height: 'auto',
                opacity: 1
              }} exit={{
                height: 0,
                opacity: 0
              }} transition={{
                duration: 0.18
              }} className="overflow-hidden">
                      <div className="ml-5 pl-3 border-l border-gray-100 mt-1 space-y-0.5 pb-1.5">
                        {item.children!.map(child => <motion.button key={child.id} whileHover={{
                    x: 2
                  }} whileTap={{
                    scale: 0.98
                  }} onClick={() => setActivePage(child.id)} className={`flex items-center gap-2.5 w-full px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${isActive(child.id) ? 'bg-[#2dd4a8]/10 text-[#0d9373] border border-[#2dd4a8]/30' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'}`}>
                            <span className={`shrink-0 ${isActive(child.id) ? 'text-[#0d9373]' : 'text-gray-400'}`}>
                              {child.icon}
                            </span>
                            <span className="truncate">{child.label}</span>
                          </motion.button>)}
                      </div>
                    </motion.div>}
                </AnimatePresence>
              </div>;
        })}
        </nav>

        {/* Help Center */}
        <div className="px-3 pb-5 relative">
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
                <button onClick={() => {
              setActivePage('help-center');
              setHelpOpen(false);
            }} className="w-full bg-white text-gray-900 text-xs font-semibold py-2 rounded-lg hover:bg-gray-100 transition-colors">
                  Go To Help Center
                </button>
              </motion.div>}
          </AnimatePresence>
          <button onClick={() => setHelpOpen(!helpOpen)} className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-lg hover:bg-gray-800 transition-colors">
            <HelpCircle size={20} />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-14 bg-white border-b border-gray-100 flex items-center justify-end px-6 gap-4 shrink-0">
          <button className="relative text-gray-400 hover:text-gray-600 transition-colors">
            <Bell size={20} />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center overflow-hidden">
              <Users size={18} className="text-white" />
            </div>
            <span className="text-sm font-medium text-gray-700">{roleLabel || 'Admin'}</span>
          </div>
          {onLogout && <button onClick={onLogout} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-500 transition-colors ml-1" title="Sign out">
              <LogOut size={17} />
            </button>}
        </header>

        {/* Page Router */}
        {activePage === 'report' ? <ReportPage /> : activePage === 'data-process' ? <DataProcessPage /> : activePage === 'setting' ? <SettingPage /> : activePage === 'emarketing' ? <EMarketingPage /> : activePage === 'template-center' ? <TemplateCenterPage /> : activePage === 'listing-pool' ? selectedListing ? <ListingProfilePage listing={selectedListing} onBack={() => setSelectedListing(null)} onOpenClient={openClientById} /> : <ListingPoolPage onSelectListing={l => setSelectedListing(l)} /> : activePage === 'client-pool' ? selectedClient ? <ClientProfilePage client={selectedClient} onBack={() => setSelectedClient(null)} onOpenListing={openListingById} /> : <ClientPoolPage onSelectClient={c => setSelectedClient(c)} /> : activePage === 'help-center' ? <HelpCenterPage /> : activePage === 'login-records' ? <UserLoginRecordsPage onBack={() => setActivePage('home')} /> : activePage === 'home' ? <BossHomePage onNavigateClientPool={() => setActivePage('client-pool')} onNavigateListingPool={() => setActivePage('listing-pool')} onNavigateLoginRecords={() => setActivePage('login-records')} onOpenListing={openListingById} onOpenClient={openClientById} /> : (/* Placeholder for unimplemented pages */
      <main className="flex-1 overflow-y-auto p-6 flex items-center justify-center">
            <div className="text-center">
              <p className="text-lg font-semibold text-gray-400">Coming Soon</p>
              <p className="text-sm text-gray-300 mt-1">This section is under construction.</p>
            </div>
          </main>)}
      </div>
    </div>;
};