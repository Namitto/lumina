import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, LayoutGrid, List as ListIcon, Bed, Bath, Car, Home as HomeIcon, MapPin, Lock, Clock, Users, AlertTriangle, MessageSquare, ChevronDown, ArrowUpDown, Filter, Tag, Zap, User as UserIcon } from 'lucide-react';
import { motion } from 'framer-motion';
type ListingStatus = 'On Market' | 'Under Offer' | 'Sold' | 'Leased' | 'Off Market' | 'Coming Soon' | 'On Market (Lease)';
type ListingSource = 'Internal' | 'REA' | 'Domain' | 'Gumtree';
type PropertyType = 'House' | 'Apartment' | 'Townhouse' | 'Villa' | 'Land';
type Transaction = 'Sale' | 'Lease';
type Opportunity = 'sales' | 'bd' | null;
type SortField = 'date_desc' | 'price_desc' | 'days_desc' | 'matches_desc';
type ViewMode = 'grid' | 'list';
type Listing = {
  id: string;
  address: string;
  suburb: string;
  state: string;
  postcode: string;
  price: number;
  priceLabel: string;
  beds: number;
  baths: number;
  car: number;
  propertyType: PropertyType;
  transaction: Transaction;
  status: ListingStatus;
  source: ListingSource;
  opportunity: Opportunity;
  daysOnMarket: number | null;
  matches?: number;
  enquiries?: number;
  agent?: string;
  agentInitials?: string;
  gradient: string;
  image: string;
  heroImage?: string;
};
const listings: Listing[] = [{
  id: 'l-pymble',
  address: '10/9 Pymble Ave',
  suburb: 'Pymble',
  state: 'NSW',
  postcode: '2073',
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
  enquiries: 3,
  agent: 'Sarah Li',
  agentInitials: 'SL',
  gradient: 'from-[#EDE9FF] via-[#C7BEFB] to-[#6C5CE7]',
  image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop',
  heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop'
}, {
  id: 'l-1',
  address: '28 Ray St',
  suburb: 'Turramurra',
  state: 'NSW',
  postcode: '2074',
  price: 2750000,
  priceLabel: '$2,750,000',
  beds: 4,
  baths: 3,
  car: 2,
  propertyType: 'House',
  transaction: 'Sale',
  status: 'On Market',
  source: 'Internal',
  opportunity: null,
  daysOnMarket: 8,
  matches: 5,
  enquiries: 5,
  agent: 'Sarah Li',
  agentInitials: 'SL',
  gradient: 'from-[#FFE4E6] via-[#FBCFE8] to-[#EC4899]',
  image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop',
  heroImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop'
}, {
  id: 'l-2',
  address: '6/82 Cade Way',
  suburb: 'Parramatta',
  state: 'NSW',
  postcode: '2150',
  price: 680,
  priceLabel: '$680/wk',
  beds: 2,
  baths: 1,
  car: 1,
  propertyType: 'Apartment',
  transaction: 'Lease',
  status: 'On Market (Lease)',
  source: 'Internal',
  opportunity: null,
  daysOnMarket: 5,
  matches: 4,
  enquiries: 2,
  agent: 'PM Agent',
  agentInitials: 'PM',
  gradient: 'from-[#D1FAE5] via-[#A7F3D0] to-[#10B981]',
  image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop',
  heroImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop'
}, {
  id: 'l-3',
  address: '15 Kissing Point Rd',
  suburb: 'Turramurra',
  state: 'NSW',
  postcode: '2074',
  price: 2400000,
  priceLabel: '$2,400,000',
  beds: 4,
  baths: 2,
  car: 2,
  propertyType: 'House',
  transaction: 'Sale',
  status: 'Coming Soon',
  source: 'Internal',
  opportunity: null,
  daysOnMarket: null,
  matches: 3,
  enquiries: 1,
  agent: 'Sarah Li',
  agentInitials: 'SL',
  gradient: 'from-[#FEF3C7] via-[#FDE68A] to-[#F59E0B]',
  image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop',
  heroImage: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop'
}, {
  id: 'l-4',
  address: '7 Gordon Ave',
  suburb: 'Killara',
  state: 'NSW',
  postcode: '2071',
  price: 2950000,
  priceLabel: '$2,950,000',
  beds: 5,
  baths: 3,
  car: 2,
  propertyType: 'House',
  transaction: 'Sale',
  status: 'Off Market',
  source: 'Internal',
  opportunity: null,
  daysOnMarket: null,
  enquiries: 0,
  agent: 'Sarah Li',
  agentInitials: 'SL',
  gradient: 'from-[#E5E7EB] via-[#9CA3AF] to-[#4B5563]',
  image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop',
  heroImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop'
}, {
  id: 'l-5',
  address: '22 Pacific Hwy',
  suburb: 'Wahroonga',
  state: 'NSW',
  postcode: '2076',
  price: 2200000,
  priceLabel: '$2,200,000',
  beds: 4,
  baths: 2,
  car: 2,
  propertyType: 'House',
  transaction: 'Sale',
  status: 'On Market',
  source: 'REA',
  opportunity: 'sales',
  daysOnMarket: 72,
  enquiries: 4,
  gradient: 'from-[#FEE2E2] via-[#FCA5A5] to-[#EF4444]',
  image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&h=400&fit=crop',
  heroImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&h=400&fit=crop'
}, {
  id: 'l-6',
  address: '45 Smith St',
  suburb: 'Parramatta',
  state: 'NSW',
  postcode: '2150',
  price: 650,
  priceLabel: '$650/wk',
  beds: 3,
  baths: 2,
  car: 1,
  propertyType: 'House',
  transaction: 'Lease',
  status: 'On Market (Lease)',
  source: 'Gumtree',
  opportunity: 'bd',
  daysOnMarket: 42,
  enquiries: 7,
  gradient: 'from-[#FFEDD5] via-[#FDBA74] to-[#EA580C]',
  image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&h=400&fit=crop',
  heroImage: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&h=400&fit=crop'
}, {
  id: 'l-7',
  address: '8/42 Crows Nest Rd',
  suburb: 'Crows Nest',
  state: 'NSW',
  postcode: '2065',
  price: 1200000,
  priceLabel: '$1,200,000',
  beds: 2,
  baths: 2,
  car: 1,
  propertyType: 'Apartment',
  transaction: 'Sale',
  status: 'On Market',
  source: 'REA',
  opportunity: null,
  daysOnMarket: 18,
  enquiries: 2,
  agent: 'Jason Chen',
  agentInitials: 'JC',
  gradient: 'from-[#DBEAFE] via-[#93C5FD] to-[#2563EB]',
  image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
  heroImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop'
}, {
  id: 'l-8',
  address: '14 Rosebery Avenue',
  suburb: 'Killara',
  state: 'NSW',
  postcode: '2071',
  price: 2850000,
  priceLabel: '$2,850,000',
  beds: 4,
  baths: 3,
  car: 2,
  propertyType: 'House',
  transaction: 'Sale',
  status: 'On Market',
  source: 'Internal',
  opportunity: null,
  daysOnMarket: 22,
  matches: 6,
  enquiries: 1,
  agent: 'Jason Chen',
  agentInitials: 'JC',
  gradient: 'from-[#EDE9FF] via-[#C7BEFB] to-[#6C5CE7]',
  image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop',
  heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop'
}];
const statusStyles: Record<ListingStatus, {
  bg: string;
  text: string;
  emoji: string;
}> = {
  'On Market': {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    emoji: '🟢'
  },
  'On Market (Lease)': {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    emoji: '🟢'
  },
  'Under Offer': {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    emoji: '🟡'
  },
  Sold: {
    bg: 'bg-gray-100',
    text: 'text-gray-600',
    emoji: '🔘'
  },
  Leased: {
    bg: 'bg-gray-100',
    text: 'text-gray-600',
    emoji: '🔘'
  },
  'Off Market': {
    bg: 'bg-slate-100',
    text: 'text-slate-600',
    emoji: '🔒'
  },
  'Coming Soon': {
    bg: 'bg-violet-50',
    text: 'text-[#6C5CE7]',
    emoji: '⏳'
  }
};
const sourceStyles: Record<ListingSource, {
  bg: string;
  text: string;
  icon: string;
}> = {
  Internal: {
    bg: 'bg-[#1F0942]',
    text: 'text-white',
    icon: '🏢'
  },
  REA: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    icon: ''
  },
  Domain: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    icon: ''
  },
  Gumtree: {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    icon: ''
  }
};
const oppStyles: Record<Exclude<Opportunity, null>, {
  bg: string;
  text: string;
  label: string;
}> = {
  sales: {
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    label: '⚡ Sales Opp'
  },
  bd: {
    bg: 'bg-violet-100',
    text: 'text-[#6C5CE7]',
    label: '🎯 BD Opp'
  }
};
const propertyTypePillStyles: Record<PropertyType, string> = {
  House: 'bg-violet-50 text-violet-700 border border-violet-200',
  Apartment: 'bg-sky-50 text-sky-700 border border-sky-200',
  Townhouse: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  Villa: 'bg-amber-50 text-amber-700 border border-amber-200',
  Land: 'bg-gray-100 text-gray-700 border border-gray-200'
};
const transactionOptions: ('All' | Transaction)[] = ['All', 'Sale', 'Lease'];
const typeOptions: ('All' | PropertyType)[] = ['All', 'House', 'Apartment', 'Townhouse', 'Villa', 'Land'];
const statusOptions: ('All' | ListingStatus)[] = ['All', 'On Market', 'Under Offer', 'Sold', 'Off Market', 'Coming Soon'];
const sourceOptions: ('All' | ListingSource)[] = ['All', 'Internal', 'REA', 'Domain', 'Gumtree'];
const oppOptions: ('All' | 'sales' | 'bd')[] = ['All', 'sales', 'bd'];
const sortOptions: {
  label: string;
  value: SortField;
}[] = [{
  label: 'Date Listed',
  value: 'date_desc'
}, {
  label: 'Price High–Low',
  value: 'price_desc'
}, {
  label: 'Days on Market',
  value: 'days_desc'
}, {
  label: 'Match Count',
  value: 'matches_desc'
}];
type DropdownProps = {
  label: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
};
const Dropdown = ({
  label,
  open,
  onToggle,
  children,
  icon
}: DropdownProps) => <div className="relative">
    <button onClick={onToggle} className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors">
      {icon}
      <span>{label}</span>
      <ChevronDown size={13} className={`text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
    </button>
    {open && <div className="absolute top-full mt-1 left-0 z-20 bg-white border border-gray-100 rounded-xl shadow-lg py-1 min-w-[150px]">
        {children}
      </div>}
  </div>;
type ListingPoolPageProps = {
  onSelectListing: (listing: Listing) => void;
};
export const ListingPoolPage = ({
  onSelectListing
}: ListingPoolPageProps) => {
  const [search, setSearch] = useState('');
  const [transactionFilter, setTransactionFilter] = useState<'All' | Transaction>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | PropertyType>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | ListingStatus>('All');
  const [sourceFilter, setSourceFilter] = useState<'All' | ListingSource>('All');
  const [oppFilter, setOppFilter] = useState<'All' | 'sales' | 'bd'>('All');
  const [agentFilter, setAgentFilter] = useState<string>('All');
  const [sort, setSort] = useState<SortField>('date_desc');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [transactionOpen, setTransactionOpen] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [oppOpen, setOppOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleMouseDown = (event: MouseEvent) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, []);
  const closeAll = () => {
    setTransactionOpen(false);
    setTypeOpen(false);
    setStatusOpen(false);
    setSourceOpen(false);
    setOppOpen(false);
    setAgentOpen(false);
    setSortOpen(false);
  };
  const agents = useMemo(() => ['All', ...Array.from(new Set(listings.map(l => l.agent).filter(Boolean) as string[])).sort()], []);
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = listings.filter(l => {
      if (q && !l.address.toLowerCase().includes(q) && !l.suburb.toLowerCase().includes(q)) return false;
      if (transactionFilter !== 'All' && l.transaction !== transactionFilter) return false;
      if (typeFilter !== 'All' && l.propertyType !== typeFilter) return false;
      if (statusFilter !== 'All' && l.status !== statusFilter) return false;
      if (sourceFilter !== 'All' && l.source !== sourceFilter) return false;
      if (oppFilter !== 'All' && l.opportunity !== oppFilter) return false;
      if (agentFilter !== 'All' && l.agent !== agentFilter) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      if (sort === 'price_desc') return b.price - a.price;
      if (sort === 'days_desc') return (b.daysOnMarket ?? 0) - (a.daysOnMarket ?? 0);
      if (sort === 'matches_desc') return (b.matches ?? 0) - (a.matches ?? 0);
      return 0;
    });
    return list;
  }, [search, transactionFilter, typeFilter, statusFilter, sourceFilter, oppFilter, agentFilter, sort]);
  const oppLabel = (opt: 'All' | 'sales' | 'bd') => opt === 'All' ? 'Opp' : opt === 'sales' ? '⚡ Sales' : '🎯 BD';
  return <main className="flex-1 overflow-y-auto bg-[#F4F5F9]">
      <div className="px-6 py-6 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-5">
          <h1 className="text-3xl font-bold text-[#1F0942] tracking-tight">Listing Pool</h1>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by address, suburb…" className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100 transition-all" />
          </div>

          <div className="flex items-center gap-2 ml-auto flex-wrap">
            <Dropdown label={transactionFilter === 'All' ? 'Type' : transactionFilter} open={transactionOpen} onToggle={() => {
            closeAll();
            setTransactionOpen(v => !v);
          }} icon={<Tag size={14} />}>
              {transactionOptions.map(opt => <button key={opt} onClick={() => {
              setTransactionFilter(opt);
              setTransactionOpen(false);
            }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${transactionFilter === opt ? 'text-gray-900 font-semibold bg-gray-100' : 'text-gray-600 hover:bg-gray-50'}`}>
                  {opt}
                </button>)}
            </Dropdown>

            <Dropdown label={typeFilter === 'All' ? 'Property' : typeFilter} open={typeOpen} onToggle={() => {
            closeAll();
            setTypeOpen(v => !v);
          }} icon={<HomeIcon size={14} />}>
              {typeOptions.map(opt => <button key={opt} onClick={() => {
              setTypeFilter(opt);
              setTypeOpen(false);
            }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${typeFilter === opt ? 'text-gray-900 font-semibold bg-gray-100' : 'text-gray-600 hover:bg-gray-50'}`}>
                  {opt}
                </button>)}
            </Dropdown>

            <Dropdown label={statusFilter === 'All' ? 'Status' : statusFilter} open={statusOpen} onToggle={() => {
            closeAll();
            setStatusOpen(v => !v);
          }} icon={<Filter size={14} />}>
              {statusOptions.map(opt => <button key={opt} onClick={() => {
              setStatusFilter(opt);
              setStatusOpen(false);
            }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${statusFilter === opt ? 'text-gray-900 font-semibold bg-gray-100' : 'text-gray-600 hover:bg-gray-50'}`}>
                  {opt}
                </button>)}
            </Dropdown>

            <Dropdown label={sourceFilter === 'All' ? 'Source' : sourceFilter} open={sourceOpen} onToggle={() => {
            closeAll();
            setSourceOpen(v => !v);
          }} icon={<MapPin size={14} />}>
              {sourceOptions.map(opt => <button key={opt} onClick={() => {
              setSourceFilter(opt);
              setSourceOpen(false);
            }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${sourceFilter === opt ? 'text-gray-900 font-semibold bg-gray-100' : 'text-gray-600 hover:bg-gray-50'}`}>
                  {opt}
                </button>)}
            </Dropdown>

            <Dropdown label={oppLabel(oppFilter)} open={oppOpen} onToggle={() => {
            closeAll();
            setOppOpen(v => !v);
          }} icon={<Zap size={14} />}>
              {oppOptions.map(opt => <button key={opt} onClick={() => {
              setOppFilter(opt);
              setOppOpen(false);
            }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${oppFilter === opt ? 'text-gray-900 font-semibold bg-gray-100' : 'text-gray-600 hover:bg-gray-50'}`}>
                  {oppLabel(opt)}
                </button>)}
            </Dropdown>

            <Dropdown label={agentFilter === 'All' ? 'Agent' : agentFilter} open={agentOpen} onToggle={() => {
            closeAll();
            setAgentOpen(v => !v);
          }} icon={<UserIcon size={14} />}>
              {agents.map(a => <button key={a} onClick={() => {
              setAgentFilter(a);
              setAgentOpen(false);
            }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${agentFilter === a ? 'text-gray-900 font-semibold bg-gray-100' : 'text-gray-600 hover:bg-gray-50'}`}>
                  {a}
                </button>)}
            </Dropdown>

            <div ref={sortDropdownRef} className="relative">
              <Dropdown label={sortOptions.find(s => s.value === sort)?.label ?? 'Sort'} open={sortOpen} onToggle={() => {
              closeAll();
              setSortOpen(v => !v);
            }} icon={<ArrowUpDown size={14} />}>
                {sortOptions.map(opt => <button key={opt.value} onClick={() => {
                setSort(opt.value);
                setSortOpen(false);
              }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${sort === opt.value ? 'text-gray-900 font-semibold bg-gray-100' : 'text-gray-600 hover:bg-gray-50'}`}>
                    {opt.label}
                  </button>)}
              </Dropdown>
            </div>

            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button onClick={() => setViewMode('grid')} className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`} aria-label="Card view">
                <LayoutGrid size={14} />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-2 border-l border-gray-200 transition-colors ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`} aria-label="List view">
                <ListIcon size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Grid */}
        {viewMode === 'grid' && <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(l => {
          const ss = statusStyles[l.status];
          const srcS = sourceStyles[l.source];
          const stale = (l.daysOnMarket ?? 0) > 60;
          return <motion.article key={l.id} layout initial={{
            opacity: 0,
            y: 10
          }} animate={{
            opacity: 1,
            y: 0
          }} onClick={() => onSelectListing(l)} className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm hover:shadow-md hover:border-[#6C5CE7]/30 cursor-pointer transition-all overflow-hidden">
                  {/* Image */}
                  <div className={`relative h-[150px] overflow-hidden`}>
                    <img src={l.image} alt={`${l.address}, ${l.suburb}`} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <span className={`absolute top-3 right-3 text-[10px] font-semibold px-2 py-0.5 rounded-full ${srcS.bg} ${srcS.text} backdrop-blur-sm`}>
                      {srcS.icon} {l.source}
                    </span>
                    {l.opportunity && <span className={`absolute bottom-3 left-3 text-[10px] font-semibold px-2 py-0.5 rounded-full ${oppStyles[l.opportunity].bg} ${oppStyles[l.opportunity].text}`}>
                        {oppStyles[l.opportunity].label}
                      </span>}
                    {l.enquiries != null && <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 text-xs font-medium text-gray-600 bg-white/90 border border-gray-200 rounded-full px-2 py-0.5">
                      <MessageSquare size={11} /> {l.enquiries}
                    </span>}
                    {l.status === 'Off Market' && <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Lock size={28} className="text-white/90" />
                      </div>}
                  </div>

                  <div className="p-4">
                    <h3 className="text-[15px] font-semibold text-[#1F0942] truncate">
                      {l.address}
                    </h3>
                    <p className="text-xs text-[#8A8A9A] flex items-center gap-1">
                      <MapPin size={11} /> {l.suburb}, {l.state} {l.postcode}
                    </p>

                    <div className="flex items-baseline gap-2 mt-2 flex-wrap">
                      <p className="text-lg font-bold text-[#6C5CE7]">{l.priceLabel}</p>
                      {l.daysOnMarket != null && <span className={`text-xs inline-flex items-center gap-1 ${stale ? 'text-orange-600 font-medium' : 'text-[#8A8A9A]'}`}>
                          <Clock size={11} /> {l.daysOnMarket} days
                          {stale && <AlertTriangle size={11} />}
                        </span>}
                    </div>

                    <div className="flex items-center gap-3 mt-2 text-xs text-[#3A2B6B]">
                      <span className="inline-flex items-center gap-1">
                        <Bed size={12} /> {l.beds}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Bath size={12} /> {l.baths}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Car size={12} /> {l.car}
                      </span>
                      <span className="text-[#8A8A9A]">· {l.propertyType}</span>
                    </div>

                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${ss.bg} ${ss.text}`}>
                        {ss.emoji} {l.status}
                      </span>
                      {l.matches != null && <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-[#EDE9FF] text-[#6C5CE7] inline-flex items-center gap-1">
                          <Users size={10} /> {l.matches} matches
                        </span>}
                      {l.enquiries != null && <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-gray-50 text-gray-600 border border-gray-200 inline-flex items-center gap-1">
                          <MessageSquare size={10} /> {l.enquiries} enquiries
                      </span>}
                    </div>
                  </div>
                </motion.article>;
        })}
          </div>}

        {/* List */}
        {viewMode === 'list' && <div className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#F8F8FC]">
                <tr className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#8A8A9A]">
                  <th className="px-4 py-3">Property</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Specs</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Agent</th>
                  <th className="px-4 py-3">Days</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(listing => {
              const ss = statusStyles[listing.status];
              const srcS = sourceStyles[listing.source];
              const stale = (listing.daysOnMarket ?? 0) > 60;
              return <tr key={listing.id} onClick={() => onSelectListing(listing)} className="border-t border-[#F0F0F6] hover:bg-[#F8F8FC] cursor-pointer transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img src={listing.heroImage || listing.image} alt={listing.address} className="w-16 h-12 object-cover rounded-lg flex-shrink-0 border border-gray-100" onError={e => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop';
                    }} />
                          <div>
                            <p className="text-sm font-semibold text-gray-800 leading-tight">{listing.address}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{listing.suburb} {listing.state} {listing.postcode}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-bold text-[#6C5CE7]">{listing.priceLabel}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2 flex-wrap text-xs text-[#3A2B6B]">
                          <span className="inline-flex items-center gap-1">🛏 {listing.beds}</span>
                          <span className="text-gray-300">·</span>
                          <span className="inline-flex items-center gap-1">🚿 {listing.baths}</span>
                          <span className="text-gray-300">·</span>
                          <span className="inline-flex items-center gap-1">🚗 {listing.car}</span>
                          <span className={`ml-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${propertyTypePillStyles[listing.propertyType]}`}>
                            {listing.propertyType}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${ss.bg} ${ss.text}`}>
                          {ss.emoji} {listing.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${srcS.bg} ${srcS.text}`}>
                          {listing.source}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#3A2B6B]">
                        {listing.agent || <span className="text-[#8A8A9A]">—</span>}
                      </td>
                      <td className={`px-4 py-3 text-xs ${stale ? 'text-orange-600 font-medium' : 'text-[#8A8A9A]'}`}>
                        {listing.daysOnMarket ?? '—'}
                      </td>
                    </tr>;
            })}
              </tbody>
            </table>
          </div>}

        {filtered.length === 0 && <div className="text-center py-20 text-[#8A8A9A]">
            <HomeIcon size={32} className="mx-auto mb-2 opacity-40" />
            <p className="text-sm">No listings match your filters.</p>
          </div>}
      </div>
    </main>;
};
export type { Listing };