import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, ArrowUpDown, LayoutGrid, List as ListIcon, MapPin, Mail, Phone, Home, DollarSign, Clock, Building2, KeyRound, User, UserCircle2, X, Plus, AlertTriangle, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
type ClientRole = 'Buyer' | 'Vendor' | 'Landlord' | 'Tenant';
type ClientSource = 'REA' | 'Domain' | 'Gumtree' | 'Open Home' | 'Referral' | 'Manual' | 'Cold Call';
type ViewMode = 'card' | 'list';
type SortField = 'activity_desc' | 'name_asc' | 'date_added_desc';
type Client = {
  id: string;
  name: string;
  initials?: string;
  role: ClientRole;
  source: ClientSource;
  email: string;
  phone: string;
  agent?: string;
  agentInitials?: string;
  lastActiveDays: number;
  lastActiveLabel?: string;
  matches?: number;
  propertyType?: 'House' | 'Apartment' | 'Townhouse';
  targetSuburb?: string;
  targetArea?: string;
  budgetLabel?: string;
  preApproved?: boolean;
  suburb?: string;
  state?: string;
  postcode?: string;
  vendorAddress?: string;
  vendorPriceExp?: string;
  vendorTimeline?: string;
  propertyCount?: number;
  landlordArea?: string;
  leaseExpDays?: number;
  tenantBudgetWeek?: string;
  tenantMoveIn?: string;
  incomplete?: boolean;
};
const clients: Client[] = [{
  id: 'cl-wei-liu',
  name: 'Wei Liu',
  initials: 'WL',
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
  targetArea: 'North Shore',
  budgetLabel: '$2.5M–3M',
  preApproved: true,
  suburb: 'Killara',
  state: 'NSW',
  postcode: '2071'
}, {
  id: 'c2',
  name: 'Jennifer Kim',
  initials: 'JK',
  role: 'Buyer',
  source: 'Domain',
  email: 'jennifer.k@email.com',
  phone: '0413 555 902',
  agent: 'Jason Chen',
  agentInitials: 'JC',
  lastActiveDays: 3,
  lastActiveLabel: '3 days ago',
  matches: 4,
  propertyType: 'Apartment',
  targetSuburb: 'Inner West',
  targetArea: 'Inner West',
  budgetLabel: '$800K–1.1M',
  suburb: 'Waterloo',
  state: 'NSW',
  postcode: '2017'
}, {
  id: 'c3',
  name: 'David Wong',
  initials: 'DW',
  role: 'Buyer',
  source: 'REA',
  email: 'd.wong@email.com',
  phone: '0414 221 778',
  agent: 'Sarah Li',
  agentInitials: 'SL',
  lastActiveDays: 1,
  lastActiveLabel: '1 day ago',
  matches: 3,
  propertyType: 'House',
  targetSuburb: 'Upper North Shore',
  targetArea: 'Upper North Shore',
  budgetLabel: '$3M–4M',
  preApproved: true,
  suburb: 'Chatswood',
  state: 'NSW',
  postcode: '2067'
}, {
  id: 'c4',
  name: 'Lisa Nguyen',
  initials: 'LN',
  role: 'Landlord',
  source: 'Cold Call',
  email: 'lisa.n@email.com',
  phone: '0418 332 091',
  agent: 'BD Agent Tom',
  agentInitials: 'BT',
  lastActiveDays: 3,
  lastActiveLabel: '3 days ago',
  propertyCount: 2,
  landlordArea: 'Parramatta',
  targetArea: 'Parramatta',
  budgetLabel: 'Rental focus',
  leaseExpDays: 45,
  suburb: 'Parramatta',
  state: 'NSW',
  postcode: '2150'
}, {
  id: 'c5',
  name: 'Michael Chen',
  initials: 'MC',
  role: 'Landlord',
  source: 'Referral',
  email: 'michael.c@email.com',
  phone: '0419 887 552',
  agent: 'BD Agent Tom',
  agentInitials: 'BT',
  lastActiveDays: 0,
  lastActiveLabel: 'Same day',
  propertyCount: 3,
  landlordArea: 'Chatswood',
  targetArea: 'Chatswood',
  budgetLabel: 'Rental focus',
  leaseExpDays: 12,
  suburb: 'Chatswood',
  state: 'NSW',
  postcode: '2067'
}, {
  id: 'c6',
  name: 'Chris Park',
  initials: 'CP',
  role: 'Vendor',
  source: 'Open Home',
  email: 'chris.park@email.com',
  phone: '0411 002 558',
  agent: 'Sarah Li',
  agentInitials: 'SL',
  lastActiveDays: 5,
  lastActiveLabel: '5 days ago',
  vendorAddress: '22 Pacific Hwy, Wahroonga',
  vendorPriceExp: '$2.1M exp',
  vendorTimeline: '3 months',
  targetArea: 'Wahroonga',
  budgetLabel: '$2.1M exp',
  propertyType: 'House',
  suburb: 'Wahroonga',
  state: 'NSW',
  postcode: '2076'
}, {
  id: 'c7',
  name: 'Emily Zhang',
  initials: 'EZ',
  role: 'Tenant',
  source: 'REA',
  email: 'emily.z@email.com',
  phone: '0420 119 887',
  agent: 'PM Agent',
  agentInitials: 'PM',
  lastActiveDays: 2,
  lastActiveLabel: '2 days ago',
  matches: 6,
  propertyType: 'Apartment',
  targetSuburb: 'CBD/Inner West',
  targetArea: 'CBD/Inner West',
  tenantBudgetWeek: '$600–750/wk',
  budgetLabel: '$600–750/wk',
  tenantMoveIn: 'Immediate',
  suburb: 'Sydney',
  state: 'NSW',
  postcode: '2000'
}, {
  id: 'c8',
  name: 'Robert Taylor',
  initials: 'RT',
  role: 'Vendor',
  source: 'Referral',
  email: 'r.taylor@email.com',
  phone: '0422 887 100',
  agent: 'Jason Chen',
  agentInitials: 'JC',
  lastActiveDays: 12,
  lastActiveLabel: '12 days ago',
  vendorAddress: '8 Bellevue Ave, Lindfield',
  vendorPriceExp: '$1.6M exp',
  vendorTimeline: '6+ months',
  targetArea: 'Lindfield',
  budgetLabel: '$1.6M exp',
  propertyType: 'House',
  suburb: 'Lindfield',
  state: 'NSW',
  postcode: '2070'
}, {
  id: 'c9',
  name: 'Anna Wu',
  initials: 'AW',
  role: 'Buyer',
  source: 'Manual',
  email: 'a.wu@email.com',
  phone: '0413 778 220',
  agent: 'Jason Chen',
  agentInitials: 'JC',
  lastActiveDays: 18,
  lastActiveLabel: '18 days ago',
  incomplete: true,
  targetSuburb: 'any area',
  targetArea: 'any area',
  budgetLabel: 'TBD',
  suburb: 'Sydney',
  state: 'NSW',
  postcode: '2000'
}];
const roleConfig: Record<ClientRole, {
  avatarGradient: string;
  badge: string;
  cardTopBar: string;
  cardBorder: string;
  hoverBorder: string;
  icon: React.ReactNode;
}> = {
  Buyer: {
    avatarGradient: 'from-violet-400 to-violet-600',
    badge: 'text-violet-700 bg-violet-50 border-violet-200',
    cardTopBar: 'bg-gradient-to-r from-violet-500 to-violet-600',
    cardBorder: 'border-violet-100',
    hoverBorder: 'hover:border-violet-300',
    icon: <UserCircle2 size={11} />
  },
  Vendor: {
    avatarGradient: 'from-emerald-400 to-teal-600',
    badge: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    cardTopBar: 'bg-gradient-to-r from-emerald-500 to-teal-600',
    cardBorder: 'border-emerald-100',
    hoverBorder: 'hover:border-emerald-300',
    icon: <Building2 size={11} />
  },
  Landlord: {
    avatarGradient: 'from-amber-400 to-orange-500',
    badge: 'text-amber-700 bg-amber-50 border-amber-200',
    cardTopBar: 'bg-gradient-to-r from-amber-400 to-orange-500',
    cardBorder: 'border-amber-100',
    hoverBorder: 'hover:border-amber-300',
    icon: <KeyRound size={11} />
  },
  Tenant: {
    avatarGradient: 'from-sky-400 to-blue-500',
    badge: 'text-sky-700 bg-sky-50 border-sky-200',
    cardTopBar: 'bg-gradient-to-r from-sky-400 to-blue-500',
    cardBorder: 'border-sky-100',
    hoverBorder: 'hover:border-sky-300',
    icon: <User size={11} />
  }
};
const roleOptions: ('All' | ClientRole)[] = ['All', 'Buyer', 'Vendor', 'Landlord', 'Tenant'];
const sourceOptions: ('All' | ClientSource)[] = ['All', 'REA', 'Domain', 'Gumtree', 'Open Home', 'Referral', 'Manual', 'Cold Call'];
const sortOptions: {
  label: string;
  value: SortField;
}[] = [{
  label: 'Last Active',
  value: 'activity_desc'
}, {
  label: 'Name A–Z',
  value: 'name_asc'
}, {
  label: 'Date Added',
  value: 'date_added_desc'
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
type ClientPoolPageProps = {
  onSelectClient: (client: Client) => void;
};
export const ClientPoolPage = ({
  onSelectClient
}: ClientPoolPageProps) => {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'All' | ClientRole>('All');
  const [sourceFilter, setSourceFilter] = useState<'All' | ClientSource>('All');
  const [sort, setSort] = useState<SortField>('activity_desc');
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const [roleOpen, setRoleOpen] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [newRole, setNewRole] = useState<ClientRole | null>(null);
  const [newMobile, setNewMobile] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Rich New Client form state
  const [newFirstName, setNewFirstName] = useState('');
  const [newLastName, setNewLastName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newWechat, setNewWechat] = useState('');
  const [newLeadSource, setNewLeadSource] = useState<string>('');
  const [newCultural, setNewCultural] = useState<string>('Mainland China');
  const [newLanguages, setNewLanguages] = useState<Set<string>>(new Set(['English']));
  const [newIntent, setNewIntent] = useState('');
  // Buyer fields
  const [buyerPurchaseIntent, setBuyerPurchaseIntent] = useState<string>('');
  const [buyerBudgetMin, setBuyerBudgetMin] = useState('');
  const [buyerBudgetMax, setBuyerBudgetMax] = useState('');
  const [buyerSuburb, setBuyerSuburb] = useState('');
  const [buyerPropertyType, setBuyerPropertyType] = useState<string>('');
  const [buyerMinBeds, setBuyerMinBeds] = useState<string>('');
  const [buyerFinance, setBuyerFinance] = useState<string>('');
  const [buyerTimeline, setBuyerTimeline] = useState<string>('');
  const [buyerLifeStage, setBuyerLifeStage] = useState<string>('');
  const [buyerResidency, setBuyerResidency] = useState<string>('');
  const [buyerSchoolZone, setBuyerSchoolZone] = useState('');
  const [buyerSchoolNonNeg, setBuyerSchoolNonNeg] = useState(false);
  const [buyerMustHaves, setBuyerMustHaves] = useState<Set<string>>(new Set());
  // Vendor fields
  const [vendorPropertyType, setVendorPropertyType] = useState<string>('');
  const [vendorReason, setVendorReason] = useState<string>('');
  const [vendorTimeline, setVendorTimeline] = useState<string>('');
  const [vendorDecisionMaker, setVendorDecisionMaker] = useState<string>('');
  const [vendorOtherAgent, setVendorOtherAgent] = useState<string>('');
  // Landlord fields
  const [landlordPropCount, setLandlordPropCount] = useState<string>('');
  const [landlordManagement, setLandlordManagement] = useState<string>('');
  const [landlordVacancy, setLandlordVacancy] = useState<string>('');
  const [landlordLeaseMonth, setLandlordLeaseMonth] = useState<string>('Jan');
  const [landlordLeaseYear, setLandlordLeaseYear] = useState<string>('2025');
  const [landlordSwitchTimeline, setLandlordSwitchTimeline] = useState<string>('');
  // Tenant fields
  const [tenantPropertyType, setTenantPropertyType] = useState<string>('');
  const [tenantBeds, setTenantBeds] = useState<string>('');
  const [tenantMoveIn, setTenantMoveIn] = useState<string>('');
  const [tenantLeaseLength, setTenantLeaseLength] = useState<string>('');
  const [tenantPetFriendly, setTenantPetFriendly] = useState<string>('');
  const [tenantHousehold, setTenantHousehold] = useState<string>('');
  const [newInternalNotes, setNewInternalNotes] = useState('');
  const [savedToast, setSavedToast] = useState(false);
  const closeAll = () => {
    setRoleOpen(false);
    setSourceOpen(false);
    setSortOpen(false);
  };
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = clients.filter(c => {
      if (q && !c.name.toLowerCase().includes(q) && !c.email.toLowerCase().includes(q) && !c.phone.toLowerCase().includes(q)) return false;
      if (roleFilter !== 'All' && c.role !== roleFilter) return false;
      if (sourceFilter !== 'All' && c.source !== sourceFilter) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      if (sort === 'name_asc') return a.name.localeCompare(b.name);
      if (sort === 'date_added_desc') return 0;
      return a.lastActiveDays - b.lastActiveDays;
    });
    return list;
  }, [search, roleFilter, sourceFilter, sort]);
  const handleCopy = (key: string, value: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1300);
  };
  const duplicateMatch = newMobile.length >= 4 && clients.find(c => c.phone.replace(/\s/g, '').includes(newMobile.replace(/\s/g, '')));
  return <main className="flex-1 overflow-y-auto bg-[#F4F5F9]">
      <div className="px-6 py-6 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-5 flex-wrap gap-3">
          <div>
            <h1 className="text-3xl font-bold text-[#1F0942] tracking-tight">Client Pool</h1>
            <p className="text-sm text-gray-400 mt-0.5">
              <span>{filtered.length}</span>
              <span> of </span>
              <span>{clients.length}</span>
              <span> clients</span>
            </p>
          </div>
          <button onClick={() => setPanelOpen(true)} className="inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2.5 rounded-lg bg-[#1F0942] text-white hover:bg-[#2C1463] transition-colors shadow-sm">
            <Plus size={15} /> New Client
          </button>
        </div>

        {/* Controls Row */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search size={14} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search name, email or phone…" value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-gray-400 focus:ring-2 focus:ring-gray-100 transition-all" />
          </div>

          <div className="flex items-center gap-2 ml-auto flex-wrap">
            {/* Role filter */}
            <Dropdown label={roleFilter === 'All' ? 'Role' : roleFilter} open={roleOpen} onToggle={() => {
            closeAll();
            setRoleOpen(v => !v);
          }} icon={<User size={14} />}>
              {roleOptions.map(opt => <button key={opt} onClick={() => {
              setRoleFilter(opt);
              setRoleOpen(false);
            }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${roleFilter === opt ? 'text-gray-900 font-semibold bg-gray-100' : 'text-gray-600 hover:bg-gray-50'}`}>
                  {opt}
                </button>)}
            </Dropdown>

            {/* Source filter */}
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

            {/* Sort */}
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

            {/* View toggle */}
            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
              <button onClick={() => setViewMode('card')} className={`p-2 transition-colors ${viewMode === 'card' ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`} aria-label="Card view">
                <LayoutGrid size={14} />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-2 border-l border-gray-200 transition-colors ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 hover:bg-gray-50'}`} aria-label="List view">
                <ListIcon size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Card Grid View */}
        {viewMode === 'card' && <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(client => {
          const rc = roleConfig[client.role];
          return <motion.article key={client.id} initial={{
            opacity: 0,
            y: 10
          }} animate={{
            opacity: 1,
            y: 0
          }} onClick={() => onSelectClient(client)} className={`bg-white rounded-xl border shadow-sm hover:shadow-md transition-all cursor-pointer group overflow-hidden ${rc.cardBorder} ${rc.hoverBorder}`}>
                <div className="px-4 pt-4 pb-4 flex flex-col gap-3">
                  {/* Row 1: avatar + name + role badge */}
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${rc.avatarGradient} flex items-center justify-center text-white text-sm font-bold shrink-0 shadow-sm`}>
                      {client.initials || client.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-gray-900 truncate">{client.name}</h4>
                      <p className="text-xs text-gray-400 mt-0.5 truncate">{client.targetSuburb || client.suburb}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${rc.badge}`}>
                        {rc.icon}
                        <span>{client.role}</span>
                      </span>
                    </div>
                  </div>

                  {/* Row 2: contact info */}
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Mail size={11} className="text-gray-400 shrink-0" />
                      <span className="truncate">{client.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Phone size={11} className="text-gray-400 shrink-0" />
                      <span>{client.phone}</span>
                    </div>
                  </div>

                  {/* Row 3: property preference chips */}
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-50">
                    <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-lg">
                      <DollarSign size={11} className="text-gray-400" />
                      <span className="font-medium">{client.budgetLabel || '—'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-lg">
                      <Home size={11} className="text-gray-400" />
                      <span>{client.propertyType || '—'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-lg">
                      <MapPin size={11} className="text-gray-400" />
                      <span className="truncate max-w-[90px]">{client.targetSuburb || client.targetArea || '—'}</span>
                    </div>
                  </div>

                  {/* Row 4: footer */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <Clock size={10} />
                      <span>{client.lastActiveLabel || `${client.lastActiveDays}d ago`}</span>
                    </div>
                    <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md">{client.source}</span>
                  </div>
                </div>
              </motion.article>;
        })}
          </div>}

        {/* List View */}
        {viewMode === 'list' && <div className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-[#F8F8FC]">
                <tr className="text-left text-[11px] font-semibold uppercase tracking-wider text-[#8A8A9A]">
                  <th className="px-4 py-3">Client</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3 hidden md:table-cell">Budget</th>
                  <th className="px-4 py-3 hidden lg:table-cell">Contact</th>
                  <th className="px-4 py-3">Last Active</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => {
              const rc = roleConfig[c.role];
              return <tr key={c.id} onClick={() => onSelectClient(c)} className="border-t border-[#F0F0F6] hover:bg-[#F8F8FC] cursor-pointer transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${rc.avatarGradient} text-white text-xs font-bold flex items-center justify-center shrink-0`}>
                        {c.initials || c.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1F0942] truncate">{c.name}</p>
                        <p className="text-[11px] text-gray-400 truncate">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${rc.badge}`}>
                      {rc.icon}
                      <span>{c.role}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-xs text-[#3A2B6B]">{c.budgetLabel || '—'}</td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <button onClick={e => {
                    e.stopPropagation();
                    handleCopy(`${c.id}-phone`, c.phone);
                  }} className="group inline-flex items-center gap-1 text-xs text-gray-600 hover:text-violet-600 transition-colors">
                      <Phone size={11} />
                      <span>{c.phone}</span>
                      {copiedKey === `${c.id}-phone` ? <Check size={11} className="text-emerald-500" /> : <Copy size={10} className="opacity-0 group-hover:opacity-100" />}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#8A8A9A]">{c.lastActiveLabel || `${c.lastActiveDays}d ago`}</td>
                </tr>;
            })}
              </tbody>
            </table>
          </div>}

        {filtered.length === 0 && <div className="text-center py-20 text-gray-500">
            <User size={32} className="mx-auto mb-2 opacity-40" />
            <p className="text-sm">No clients match your filters.</p>
          </div>}
      </div>

      {/* New Client Modal (centered) */}
      <AnimatePresence>
        {panelOpen && <React.Fragment>
            <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => setPanelOpen(false)} className="fixed inset-0 z-40" style={{
          backgroundColor: 'rgba(0,0,0,0.4)'
        }} />
            <motion.div initial={{
          opacity: 0,
          scale: 0.96,
          y: 12
        }} animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }} exit={{
          opacity: 0,
          scale: 0.96,
          y: 12
        }} transition={{
          duration: 0.2
        }} className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-[680px] max-h-[90vh] mx-4 bg-white rounded-[12px] shadow-2xl flex flex-col overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
                <h3 className="text-base font-bold text-[#1F0942]">Add New Client</h3>
                <button onClick={() => setPanelOpen(false)} className="text-gray-400 hover:text-[#1F0942]">
                  <X size={18} />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
                {/* SECTION 1 — Basic Info */}
                <section>
                  <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Basic Info</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-gray-600 mb-1 block">First Name</label>
                      <input value={newFirstName} onChange={e => setNewFirstName(e.target.value)} placeholder="First name" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-600 mb-1 block">Last Name</label>
                      <input value={newLastName} onChange={e => setNewLastName(e.target.value)} placeholder="Last name" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                    </div>
                  </div>

                  <div className="mt-3">
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Mobile</label>
                    <input value={newMobile} onChange={e => setNewMobile(e.target.value)} placeholder="04xx xxx xxx" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                    {duplicateMatch && <p className="mt-1.5 text-xs text-amber-700 inline-flex items-center gap-1">
                      <AlertTriangle size={11} /> Possible match: {duplicateMatch.name} (same mobile)
                    </p>}
                  </div>

                  <div className="mt-3">
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Email</label>
                    <input type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)} placeholder="name@email.com" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                  </div>

                  <div className="mt-3">
                    <label className="text-xs font-medium text-gray-600 mb-1 block">WeChat ID <span className="text-gray-400 font-normal">(optional)</span></label>
                    <input value={newWechat} onChange={e => setNewWechat(e.target.value)} placeholder="WeChat ID" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                  </div>

                  <div className="mt-3">
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Lead Source</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Open Home', 'Referral', 'Cold Call', 'Enquiry', 'Other'].map(opt => {
                    const active = newLeadSource === opt;
                    return <button key={opt} onClick={() => setNewLeadSource(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-violet-500 bg-violet-50 text-violet-700' : 'border-gray-200 text-gray-700 hover:border-violet-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div className="mt-3">
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Cultural Background</label>
                    <select value={newCultural} onChange={e => setNewCultural(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-violet-400">
                      <option>Mainland China</option>
                      <option>Hong Kong</option>
                      <option>Taiwan</option>
                      <option>Korea</option>
                      <option>India</option>
                      <option>Australian Local</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="mt-3">
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Languages</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['English', 'Mandarin', 'Cantonese', 'Korean', 'Other'].map(lang => {
                    const active = newLanguages.has(lang);
                    return <button key={lang} onClick={() => {
                      setNewLanguages(prev => {
                        const next = new Set(prev);
                        if (next.has(lang)) next.delete(lang);else next.add(lang);
                        return next;
                      });
                    }} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-violet-500 bg-violet-50 text-violet-700' : 'border-gray-200 text-gray-700 hover:border-violet-300'}`}>
                          {lang}
                        </button>;
                  })}
                    </div>
                  </div>
                </section>

                {/* SECTION 2 — Role & Intent */}
                <section>
                  <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Role & Intent</p>
                  <div className="grid grid-cols-4 gap-2">
                    {(['Buyer', 'Vendor', 'Landlord', 'Tenant'] as ClientRole[]).map(r => <button key={r} onClick={() => setNewRole(r)} className={`px-3 py-2.5 text-sm font-semibold border rounded-lg transition-colors ${newRole === r ? 'border-violet-500 bg-violet-50 text-violet-700' : 'border-gray-200 text-gray-700 hover:border-violet-300'}`}>
                      {r}
                    </button>)}
                  </div>
                  <div className="mt-3">
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Client Intent</label>
                    <textarea value={newIntent} onChange={e => setNewIntent(e.target.value)} rows={2} placeholder="Any additional notes..." className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-violet-400" />
                  </div>
                </section>

                {/* SECTION 3 — Role-specific fields */}
                {newRole === 'Buyer' && <section className="bg-violet-50/40 border border-violet-100 rounded-xl p-4 space-y-3">
                  <p className="text-[11px] font-semibold text-violet-700 uppercase tracking-wider">Buyer Details</p>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Purchase Intent</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Owner-Occupier', 'Investor', 'Upsizing', 'SMSF'].map(opt => {
                    const active = buyerPurchaseIntent === opt;
                    return <button key={opt} onClick={() => setBuyerPurchaseIntent(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-violet-500 bg-violet-100 text-violet-700' : 'border-gray-200 bg-white text-gray-700 hover:border-violet-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-gray-600 mb-1 block">Min $</label>
                      <input value={buyerBudgetMin} onChange={e => setBuyerBudgetMin(e.target.value)} placeholder="800,000" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-600 mb-1 block">Max $</label>
                      <input value={buyerBudgetMax} onChange={e => setBuyerBudgetMax(e.target.value)} placeholder="1,200,000" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Target Suburb</label>
                    <input value={buyerSuburb} onChange={e => setBuyerSuburb(e.target.value)} placeholder="e.g. Chatswood" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Property Type</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['House', 'Apartment', 'Townhouse', 'Land'].map(opt => {
                    const active = buyerPropertyType === opt;
                    return <button key={opt} onClick={() => setBuyerPropertyType(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-violet-500 bg-violet-100 text-violet-700' : 'border-gray-200 bg-white text-gray-700 hover:border-violet-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Min Bedrooms</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['1+', '2+', '3+', '4+', '5+'].map(opt => {
                    const active = buyerMinBeds === opt;
                    return <button key={opt} onClick={() => setBuyerMinBeds(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-violet-500 bg-violet-100 text-violet-700' : 'border-gray-200 bg-white text-gray-700 hover:border-violet-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Finance Status</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Pre-approved', 'Not yet applied', 'No finance needed', 'Unconditional'].map(opt => {
                    const active = buyerFinance === opt;
                    return <button key={opt} onClick={() => setBuyerFinance(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-violet-500 bg-violet-100 text-violet-700' : 'border-gray-200 bg-white text-gray-700 hover:border-violet-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Timeline</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Immediate', '1–3 months', '3–6 months', '6+ months', 'Flexible'].map(opt => {
                    const active = buyerTimeline === opt;
                    return <button key={opt} onClick={() => setBuyerTimeline(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-violet-500 bg-violet-100 text-violet-700' : 'border-gray-200 bg-white text-gray-700 hover:border-violet-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Life Stage</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['First Home Buyer', 'Upsizing Family', 'Downsizer', 'Empty Nester', 'Investor'].map(opt => {
                    const active = buyerLifeStage === opt;
                    return <button key={opt} onClick={() => setBuyerLifeStage(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-violet-500 bg-violet-100 text-violet-700' : 'border-gray-200 bg-white text-gray-700 hover:border-violet-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Residency Status</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Citizen', 'PR', 'Temp Visa', 'Foreign Buyer'].map(opt => {
                    const active = buyerResidency === opt;
                    return <button key={opt} onClick={() => setBuyerResidency(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-violet-500 bg-violet-100 text-violet-700' : 'border-gray-200 bg-white text-gray-700 hover:border-violet-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">School Zone</label>
                    <div className="flex items-center gap-2">
                      <input value={buyerSchoolZone} onChange={e => setBuyerSchoolZone(e.target.value)} placeholder="e.g. Killara High" className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                      <label className="inline-flex items-center gap-1.5 text-xs text-gray-700 cursor-pointer whitespace-nowrap">
                        <input type="checkbox" checked={buyerSchoolNonNeg} onChange={e => setBuyerSchoolNonNeg(e.target.checked)} className="accent-violet-600" />
                        <span>🔒 Non-negotiable</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Must-haves</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Car Space', 'Quiet Street', 'Level Block', 'School Zone', 'No Cladding Issues', 'Lift Required'].map(opt => {
                    const active = buyerMustHaves.has(opt);
                    return <button key={opt} onClick={() => {
                      setBuyerMustHaves(prev => {
                        const next = new Set(prev);
                        if (next.has(opt)) next.delete(opt);else next.add(opt);
                        return next;
                      });
                    }} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-violet-500 bg-violet-100 text-violet-700' : 'border-gray-200 bg-white text-gray-700 hover:border-violet-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>
                </section>}

                {newRole === 'Vendor' && <section className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-4 space-y-3">
                  <p className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">Vendor Details</p>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Property Type</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['House', 'Apartment', 'Townhouse'].map(opt => {
                    const active = vendorPropertyType === opt;
                    return <button key={opt} onClick={() => setVendorPropertyType(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-emerald-500 bg-emerald-100 text-emerald-700' : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Reason for selling</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Upsizing', 'Downsizing', 'Relocating', 'Investment', 'Other'].map(opt => {
                    const active = vendorReason === opt;
                    return <button key={opt} onClick={() => setVendorReason(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-emerald-500 bg-emerald-100 text-emerald-700' : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Timeline</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Immediate', '1–3 months', '3–6 months', 'Flexible'].map(opt => {
                    const active = vendorTimeline === opt;
                    return <button key={opt} onClick={() => setVendorTimeline(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-emerald-500 bg-emerald-100 text-emerald-700' : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Decision Maker</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Individual', 'Couple', 'Family', 'Other'].map(opt => {
                    const active = vendorDecisionMaker === opt;
                    return <button key={opt} onClick={() => setVendorDecisionMaker(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-emerald-500 bg-emerald-100 text-emerald-700' : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Already with another agent?</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Yes', 'No'].map(opt => {
                    const active = vendorOtherAgent === opt;
                    return <button key={opt} onClick={() => setVendorOtherAgent(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-emerald-500 bg-emerald-100 text-emerald-700' : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>
                </section>}

                {newRole === 'Landlord' && <section className="bg-amber-50/40 border border-amber-100 rounded-xl p-4 space-y-3">
                  <p className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider">Landlord Details</p>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Number of investment properties</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['1', '2', '3', '4+'].map(opt => {
                    const active = landlordPropCount === opt;
                    return <button key={opt} onClick={() => setLandlordPropCount(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-amber-500 bg-amber-100 text-amber-700' : 'border-gray-200 bg-white text-gray-700 hover:border-amber-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Current management</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Self-managed', 'Agent-managed', 'Mixed'].map(opt => {
                    const active = landlordManagement === opt;
                    return <button key={opt} onClick={() => setLandlordManagement(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-amber-500 bg-amber-100 text-amber-700' : 'border-gray-200 bg-white text-gray-700 hover:border-amber-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Vacancy status</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Fully Tenanted', 'Partially Vacant', 'Fully Vacant'].map(opt => {
                    const active = landlordVacancy === opt;
                    return <button key={opt} onClick={() => setLandlordVacancy(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-amber-500 bg-amber-100 text-amber-700' : 'border-gray-200 bg-white text-gray-700 hover:border-amber-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Lease expiry</label>
                    <div className="grid grid-cols-2 gap-2">
                      <select value={landlordLeaseMonth} onChange={e => setLandlordLeaseMonth(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
                        {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => <option key={m}>{m}</option>)}
                      </select>
                      <select value={landlordLeaseYear} onChange={e => setLandlordLeaseYear(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
                        {['2025', '2026', '2027', '2028'].map(y => <option key={y}>{y}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">PM Switch timeline</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Immediate', '1–3 months', '3–6 months', 'Not decided'].map(opt => {
                    const active = landlordSwitchTimeline === opt;
                    return <button key={opt} onClick={() => setLandlordSwitchTimeline(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-amber-500 bg-amber-100 text-amber-700' : 'border-gray-200 bg-white text-gray-700 hover:border-amber-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>
                </section>}

                {newRole === 'Tenant' && <section className="bg-sky-50/40 border border-sky-100 rounded-xl p-4 space-y-3">
                  <p className="text-[11px] font-semibold text-sky-700 uppercase tracking-wider">Tenant Details</p>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Property Type</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Apartment', 'House', 'Townhouse', 'Studio'].map(opt => {
                    const active = tenantPropertyType === opt;
                    return <button key={opt} onClick={() => setTenantPropertyType(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-sky-500 bg-sky-100 text-sky-700' : 'border-gray-200 bg-white text-gray-700 hover:border-sky-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Bedrooms needed</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Studio', '1br', '2br', '3br', '4br+'].map(opt => {
                    const active = tenantBeds === opt;
                    return <button key={opt} onClick={() => setTenantBeds(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-sky-500 bg-sky-100 text-sky-700' : 'border-gray-200 bg-white text-gray-700 hover:border-sky-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Move-in</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Within 1 month', '1–2 months', '3+ months', 'Flexible'].map(opt => {
                    const active = tenantMoveIn === opt;
                    return <button key={opt} onClick={() => setTenantMoveIn(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-sky-500 bg-sky-100 text-sky-700' : 'border-gray-200 bg-white text-gray-700 hover:border-sky-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Lease length preference</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['6 months', '12 months', '2 years', 'Flexible'].map(opt => {
                    const active = tenantLeaseLength === opt;
                    return <button key={opt} onClick={() => setTenantLeaseLength(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-sky-500 bg-sky-100 text-sky-700' : 'border-gray-200 bg-white text-gray-700 hover:border-sky-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Pet-friendly required</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Yes', 'No'].map(opt => {
                    const active = tenantPetFriendly === opt;
                    return <button key={opt} onClick={() => setTenantPetFriendly(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-sky-500 bg-sky-100 text-sky-700' : 'border-gray-200 bg-white text-gray-700 hover:border-sky-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1.5 block">Household</label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Individual', 'Couple', 'Family', 'Housemates'].map(opt => {
                    const active = tenantHousehold === opt;
                    return <button key={opt} onClick={() => setTenantHousehold(opt)} className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${active ? 'border-sky-500 bg-sky-100 text-sky-700' : 'border-gray-200 bg-white text-gray-700 hover:border-sky-300'}`}>
                          {opt}
                        </button>;
                  })}
                    </div>
                  </div>
                </section>}

                {/* SECTION 4 — Internal Notes */}
                <section>
                  <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-3">Internal Notes</p>
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Internal notes <span className="text-gray-400 font-normal">(optional)</span></label>
                    <textarea value={newInternalNotes} onChange={e => setNewInternalNotes(e.target.value)} rows={2} placeholder="Visible to your team only..." className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-violet-400" />
                  </div>
                </section>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between gap-2 shrink-0">
                <button onClick={() => setPanelOpen(false)} className="text-sm font-medium px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button onClick={() => {
              setPanelOpen(false);
              setSavedToast(true);
              window.setTimeout(() => setSavedToast(false), 2200);
            }} className="text-sm font-semibold px-4 py-2 rounded-lg bg-[#6C5CE7] text-white hover:bg-violet-700 transition-colors shadow-sm">
                  Save Client
                </button>
              </div>
            </motion.div>
          </React.Fragment>}
      </AnimatePresence>

      {/* Saved toast */}
      <AnimatePresence>
        {savedToast && <motion.div initial={{
        opacity: 0,
        y: 16
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0,
        y: 16
      }} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-[#1F0942] text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg inline-flex items-center gap-2">
          <Check size={14} className="text-emerald-300" /> Client saved
        </motion.div>}
      </AnimatePresence>
    </main>;
};
export type { Client };