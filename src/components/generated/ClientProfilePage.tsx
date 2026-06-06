import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, Mail, Phone, MessageSquare, Copy, Check, ChevronDown, Edit2, Send, Plus, Star, X, Home as HomeIcon, Lock, Clock, ChevronLeft, ChevronRight, Sparkles, ScanLine, MapPin, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import type { Client } from './ClientPoolPage';
import { SendRecommendationModal, type Recipient } from './SendRecommendationModal';
import { Toast } from './Toast';
type ClientRole = 'Buyer' | 'Vendor' | 'Landlord' | 'Tenant';
type Note = {
  id: string;
  author: string;
  initials: string;
  stars: number;
  text: string;
  time: string;
};
type MatchedListing = {
  id: string;
  address: string;
  price: string;
  beds: number;
  baths: number;
  car: number;
  status: 'On-market' | 'Coming Soon' | 'Off-market';
  matchScore: number;
  nonNegotiables: string[];
  reasons: string[];
  image: string;
};
type InterestedListing = {
  id: string;
  address: string;
  price: string;
  beds: number;
  baths: number;
  status: 'On-market' | 'Coming Soon';
  image: string;
};
type EnquiryItem = {
  id: string;
  listingId: string;
  listingAddress: string;
  body: React.ReactNode;
  time: string;
};
type SecondaryTab = 'portfolio' | 'contact';
type AgentInfo = {
  id: string;
  name: string;
  initials: string;
  role: string;
  email: string;
  gradient: string;
};
type ContactRecord = {
  id: string;
  contactDate: string;
  listingsSent: string;
  opened: boolean;
  linkClicked: boolean;
  emailSubject: string;
  emailBody: string;
  listings: {
    id: string;
    address: string;
    price: string;
    beds: number;
    baths: number;
    cars: number;
    imageUrl: string;
  }[];
};
const contactRecords: ContactRecord[] = [{
  id: 'cr-1',
  contactDate: '12 Jan 2025',
  listingsSent: '3 listings',
  opened: true,
  linkClicked: true,
  emailSubject: 'Property Recommendations — 6 New Listings Matched for You',
  emailBody: 'Hi Sarah,\n\nBased on your search criteria (4-bed house in Upper North Shore, budget $3M–$3.5M), we have selected 6 properties that closely match your requirements. Please find the recommended listings below.\n\nWe look forward to arranging inspections at your convenience.\n\nBest regards,\nLumina Property Team',
  listings: [{
    id: 'cr1-l1',
    address: '14 Burrawong Ave, Pymble NSW 2073',
    price: '$3,100,000',
    beds: 4,
    baths: 2,
    cars: 2,
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400'
  }, {
    id: 'cr1-l2',
    address: '7 Highland Ave, Killara NSW 2071',
    price: '$2,950,000',
    beds: 4,
    baths: 2,
    cars: 2,
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400'
  }]
}, {
  id: 'cr-2',
  contactDate: '9 Jan 2025',
  listingsSent: '2 listings',
  opened: true,
  linkClicked: false,
  emailSubject: 'New Listing Alert — 4 Properties You May Like',
  emailBody: 'Hi Sarah,\n\nWe have identified 4 properties that match your profile. These listings are newly on market and we recommend acting quickly.\n\nPlease let us know if you would like to schedule a private inspection.\n\nKind regards,\nLumina Property Team',
  listings: [{
    id: 'cr2-l1',
    address: '22 Fox Valley Rd, Wahroonga NSW 2076',
    price: '$3,250,000',
    beds: 4,
    baths: 3,
    cars: 2,
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400'
  }, {
    id: 'cr2-l2',
    address: '5 Duneba Ave, West Pymble NSW 2073',
    price: '$2,880,000',
    beds: 4,
    baths: 3,
    cars: 2,
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400'
  }]
}];
const budgetChartData = [{
  label: 'Min Budget',
  value: 2500000,
  fill: '#c4b5fd'
}, {
  label: 'Max Budget',
  value: 3000000,
  fill: '#7c3aed'
}, {
  label: 'Suburb Median',
  value: 2650000,
  fill: '#e5e7eb'
}];
const initialNotes: Note[] = [{
  id: 'n1',
  author: 'Sarah Li',
  initials: 'SL',
  stars: 5,
  text: 'Very serious buyer, kids start high school next year so Killara High is non-negotiable. Pre-approval from CBA, $3M limit. Will move fast if the right property appears.',
  time: '3 days ago'
}, {
  id: 'n2',
  author: 'Tom (TL)',
  initials: 'TT',
  stars: 4,
  text: 'Good quality lead. Keep the Pymble property in mind for private inspection.',
  time: '5 days ago'
}];
const interestedListings: InterestedListing[] = [{
  id: 'il1',
  address: '10/9 Pymble Ave',
  price: '$1,850,000',
  beds: 3,
  baths: 2,
  status: 'On-market',
  image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop'
}, {
  id: 'il2',
  address: '8 Bellevue Rd, Lindfield',
  price: '$2,200,000',
  beds: 4,
  baths: 2,
  status: 'Coming Soon',
  image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop'
}];
const matchedListings: MatchedListing[] = [{
  id: 'l-pymble',
  address: '10/9 Pymble Ave',
  price: '$1,850,000',
  beds: 4,
  baths: 2,
  car: 2,
  status: 'On-market',
  matchScore: 87,
  nonNegotiables: ['Killara High Catchment', '4br House'],
  reasons: ['North-facing', 'Within budget', '8 min walk to station'],
  image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop'
}, {
  id: 'm2',
  address: '28 Ray St, Turramurra',
  price: '$2,750,000',
  beds: 4,
  baths: 3,
  car: 2,
  status: 'On-market',
  matchScore: 79,
  nonNegotiables: ['St Ives High'],
  reasons: ['North Shore', 'Within budget', 'Level block'],
  image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop'
}, {
  id: 'm3',
  address: '15 Kissing Point Rd, Turramurra',
  price: '$2,400,000',
  beds: 4,
  baths: 2,
  car: 2,
  status: 'Coming Soon',
  matchScore: 74,
  nonNegotiables: ['Killara High'],
  reasons: ['Premium street', 'Level block'],
  image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&h=400&fit=crop'
}, {
  id: 'm4',
  address: '7 Gordon Ave, Killara',
  price: '$2,950,000',
  beds: 5,
  baths: 3,
  car: 2,
  status: 'Off-market',
  matchScore: 68,
  nonNegotiables: ['Killara High'],
  reasons: ['Prestige area', 'Large block'],
  image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop'
}];
const pipelineStagesByRole: Record<ClientRole, string[]> = {
  Buyer: ['New Enquiry', 'Contacted', 'Inspecting', 'Offer Made', 'Under Contract', 'Settled'],
  Vendor: ['Prospect', 'Appraisal Booked', 'Appraisal Completed', 'Listed', 'Under Offer', 'Sold/Settled'],
  Landlord: ['Prospect', 'First Contact', 'Relationship Building', 'Proposal Sent', 'Agreement Signed', 'Managing'],
  Tenant: ['New Enquiry', 'Inspection Scheduled', 'Application Submitted', 'Application Approved', 'Move-in']
};
const allAgents: AgentInfo[] = [{
  id: 'a1',
  name: 'Sarah Li',
  initials: 'SL',
  role: 'Sales Agent',
  email: 'sarah.li@mb.com.au',
  gradient: 'from-violet-400 to-violet-600'
}, {
  id: 'a2',
  name: 'Jason Chen',
  initials: 'JC',
  role: 'Sales Agent',
  email: 'j.chen@mb.com.au',
  gradient: 'from-indigo-400 to-blue-600'
}, {
  id: 'a3',
  name: 'Tom Wang',
  initials: 'TW',
  role: 'Sales TL',
  email: 'tom.wang@mb.com.au',
  gradient: 'from-emerald-400 to-teal-600'
}, {
  id: 'a4',
  name: 'Amy Zhao',
  initials: 'AZ',
  role: 'BD Agent',
  email: 'amy.zhao@mb.com.au',
  gradient: 'from-pink-400 to-rose-600'
}];
const BudgetTooltip = ({
  active,
  payload,
  label
}: Record<string, unknown>) => {
  if (active && (payload as Array<Record<string, unknown>>)?.length) {
    const data = payload as Array<{
      value: number;
    }>;
    return <div className="bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 shadow-lg">
        <p className="text-[10px] text-gray-500 mb-0.5">{label as string}</p>
        <p className="text-xs font-semibold text-[#1F0942]">${(data[0].value / 1000000).toFixed(2)}M</p>
      </div>;
  }
  return null;
};
type ClientProfilePageProps = {
  client: Client;
  onBack: () => void;
  onOpenListing?: (listingId: string) => void;
};

// CHANGE 1: secondary tab order — Activity Timeline first, then Portfolio, then Contact Record
const secondaryTabs: Array<{
  id: SecondaryTab;
  label: string;
}> = [{
  id: 'portfolio',
  label: 'Portfolio'
}, {
  id: 'contact',
  label: 'Contact Record'
}];
const portfolioProperties: Array<{
  id: string;
  address: string;
  price: number;
  beds: number;
  baths: number;
  cars: number;
  image: string;
}> = [{
  id: 'pp1',
  address: '14 Burrawong Ave, Pymble NSW 2073',
  price: 3100000,
  beds: 4,
  baths: 2,
  cars: 2,
  image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600'
}, {
  id: 'pp2',
  address: '7 Highland Ave, Killara NSW 2071',
  price: 2950000,
  beds: 4,
  baths: 2,
  cars: 2,
  image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600'
}, {
  id: 'pp3',
  address: '22 Fox Valley Rd, Wahroonga NSW 2076',
  price: 3250000,
  beds: 5,
  baths: 3,
  cars: 2,
  image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600'
}, {
  id: 'pp4',
  address: '5 Duneba Ave, West Pymble NSW 2073',
  price: 2880000,
  beds: 4,
  baths: 3,
  cars: 2,
  image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600'
}, {
  id: 'pp5',
  address: '3 Koola Ave, East Killara NSW 2071',
  price: 3400000,
  beds: 5,
  baths: 3,
  cars: 3,
  image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600'
}];
const TypewriterText: React.FC<{
  text: string;
  onDone?: () => void;
}> = ({
  text,
  onDone
}) => {
  const [chars, setChars] = useState<Array<{
    char: string;
    coloured: boolean;
  }>>([]);
  const idxRef = useRef(0);
  useEffect(() => {
    idxRef.current = 0;
    setChars([]);
    const interval = setInterval(() => {
      const i = idxRef.current;
      if (i >= text.length) {
        clearInterval(interval);
        onDone?.();
        return;
      }
      idxRef.current += 1;
      const newChar = {
        char: text[i],
        coloured: true
      };
      setChars(prev => {
        const next = [...prev, newChar];
        // after 600ms, fade this character to normal colour
        setTimeout(() => {
          setChars(c => c.map((ch, idx) => idx === i ? {
            ...ch,
            coloured: false
          } : ch));
        }, 600);
        return next;
      });
    }, 18);
    return () => clearInterval(interval);
  }, [text]);
  return <span>
      <span className="text-[#5b21b6] font-bold mr-1">✦</span>
      {chars.map((c, i) => <span key={i} style={{
      color: c.coloured ? '#7c3aed' : '#1A1A19',
      transition: 'color 0.5s ease'
    }}>{c.char}</span>)}
      {chars.length < text.length && <span className="inline-block w-[2px] h-[13px] bg-violet-500 ml-0.5 animate-pulse align-middle" />}
    </span>;
};
export const ClientProfilePage = ({
  client,
  onBack,
  onOpenListing
}: ClientProfilePageProps) => {
  const role: ClientRole = client?.role as ClientRole || 'Buyer';
  const pipelineStages = pipelineStagesByRole[role];
  const [pipelineOpen, setPipelineOpen] = useState(false);
  const [pipelineStage, setPipelineStage] = useState<string>(pipelineStages[2] || pipelineStages[0]);
  const [sendModalOpen, setSendModalOpen] = useState(false);
  const [matchFilter, setMatchFilter] = useState<'All' | 'House' | 'Apartment'>('All');
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteRating, setNoteRating] = useState(5);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showAllEnquiries, setShowAllEnquiries] = useState(false);
  // CHANGE 1: default tab is 'timeline'
  const [secondaryTab, setSecondaryTab] = useState<SecondaryTab>('portfolio');
  const [assignedAgentIds, setAssignedAgentIds] = useState<string[]>(['a1', 'a2']);
  const [agentPickerOpen, setAgentPickerOpen] = useState(false);
  const [sendRecipients, setSendRecipients] = useState<Recipient[]>([]);
  const [sendListing, setSendListing] = useState<MatchedListing | null>(null);
  const [sentListings, setSentListings] = useState<Set<string>>(new Set());
  const [toastShow, setToastShow] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [viewRecord, setViewRecord] = useState<ContactRecord | null>(null);

  // ---- Client Requirements: role-based ----
  const [reqEditMode, setReqEditMode] = useState(false);

  // Buyer fields
  const [buyerPurchaseIntent, setBuyerPurchaseIntent] = useState('Owner-Occupier');
  const [buyerBudgetMin, setBuyerBudgetMin] = useState('2,800,000');
  const [buyerBudgetMax, setBuyerBudgetMax] = useState('3,500,000');
  const [buyerSuburbs, setBuyerSuburbs] = useState<string[]>(['Killara', 'Pymble', 'Turramurra']);
  const [buyerSuburbInput, setBuyerSuburbInput] = useState('');
  const [buyerPropertyType, setBuyerPropertyType] = useState('House');
  const [buyerBedrooms, setBuyerBedrooms] = useState('4+');
  const [buyerPreApproval, setBuyerPreApproval] = useState('Approved');
  const [buyerTimeline, setBuyerTimeline] = useState('Within 3 months');
  const [buyerLifeStage, setBuyerLifeStage] = useState('Family with Kids');
  const [buyerSchoolPrimary, setBuyerSchoolPrimary] = useState('Killara Public');
  const [buyerSchoolPrimaryNN, setBuyerSchoolPrimaryNN] = useState(true);
  const [buyerSchoolHigh, setBuyerSchoolHigh] = useState('Killara High');
  const [buyerSchoolHighNN, setBuyerSchoolHighNN] = useState(true);
  const [buyerFirb, setBuyerFirb] = useState('Citizen');
  const [buyerMustHaves, setBuyerMustHaves] = useState<string[]>(['School Catchment', 'Quiet Street', 'Parking']);
  const [buyerMustHaveInput, setBuyerMustHaveInput] = useState('');
  // dropdowns open state
  const [buyerIntentOpen, setBuyerIntentOpen] = useState(false);
  const [buyerPropTypeOpen, setBuyerPropTypeOpen] = useState(false);
  const [buyerBedsOpen, setBuyerBedsOpen] = useState(false);
  const [buyerPreApprovalOpen, setBuyerPreApprovalOpen] = useState(false);
  const [buyerTimelineOpen, setBuyerTimelineOpen] = useState(false);
  const [buyerLifeStageOpen, setBuyerLifeStageOpen] = useState(false);
  const [buyerFirbOpen, setBuyerFirbOpen] = useState(false);

  // Tenant fields
  const [tenantBudgetMin, setTenantBudgetMin] = useState('800');
  const [tenantBudgetMax, setTenantBudgetMax] = useState('1,200');
  const [tenantSuburbs, setTenantSuburbs] = useState<string[]>(['Chatswood', 'Gordon']);
  const [tenantSuburbInput, setTenantSuburbInput] = useState('');
  const [tenantPropertyType, setTenantPropertyType] = useState('Apartment');
  const [tenantBedrooms, setTenantBedrooms] = useState('2+');
  const [tenantMoveInDate, setTenantMoveInDate] = useState('');
  const [tenantMoveInFlexible, setTenantMoveInFlexible] = useState(true);
  const [tenantLeaseTerm, setTenantLeaseTerm] = useState('12 Months');
  const [tenantLifeStage, setTenantLifeStage] = useState('Couple');
  const [tenantPets, setTenantPets] = useState('No Pets');
  const [tenantFurnished, setTenantFurnished] = useState('Unfurnished');
  const [tenantVisa, setTenantVisa] = useState('PR');
  const [tenantMustHaves, setTenantMustHaves] = useState<string[]>(['Parking', 'Built-in Wardrobes', 'Air Conditioning']);
  const [tenantMustHaveInput, setTenantMustHaveInput] = useState('');
  const [tenantPropTypeOpen, setTenantPropTypeOpen] = useState(false);
  const [tenantBedsOpen, setTenantBedsOpen] = useState(false);
  const [tenantLeaseOpen, setTenantLeaseOpen] = useState(false);
  const [tenantLifeStageOpen, setTenantLifeStageOpen] = useState(false);
  const [tenantPetsOpen, setTenantPetsOpen] = useState(false);
  const [tenantFurnishedOpen, setTenantFurnishedOpen] = useState(false);
  const [tenantVisaOpen, setTenantVisaOpen] = useState(false);

  // Vendor fields
  const [vendorAddress, setVendorAddress] = useState('12 Pymble Ave, Pymble NSW 2073');
  const [vendorReason, setVendorReason] = useState('Upsizing');
  const [vendorPriceMin, setVendorPriceMin] = useState('2,800,000');
  const [vendorPriceMax, setVendorPriceMax] = useState('3,200,000');
  const [vendorSaleMethod, setVendorSaleMethod] = useState('Auction');
  const [vendorTimeline, setVendorTimeline] = useState('Within 3 months');
  const [vendorMortgage, setVendorMortgage] = useState('Yes');
  const [vendorPrevAgent, setVendorPrevAgent] = useState('');
  const [vendorConcerns, setVendorConcerns] = useState<string[]>(['Price', 'Privacy']);
  const [vendorConcernInput, setVendorConcernInput] = useState('');
  const [vendorReasonOpen, setVendorReasonOpen] = useState(false);
  const [vendorSaleMethodOpen, setVendorSaleMethodOpen] = useState(false);
  const [vendorTimelineOpen, setVendorTimelineOpen] = useState(false);
  const [vendorMortgageOpen, setVendorMortgageOpen] = useState(false);

  // Landlord fields
  const [landlordAddress, setLandlordAddress] = useState('5 Duneba Ave, West Pymble NSW 2073');
  const [landlordRent, setLandlordRent] = useState('1,100');
  const [landlordAvailableDate, setLandlordAvailableDate] = useState('');
  const [landlordAvailableFlexible, setLandlordAvailableFlexible] = useState(false);
  const [landlordLeaseTerm, setLandlordLeaseTerm] = useState('12 Months');
  const [landlordPets, setLandlordPets] = useState('No');
  const [landlordFurnished, setLandlordFurnished] = useState('Unfurnished');
  const [landlordTenantStatus, setLandlordTenantStatus] = useState('Vacant');
  const [landlordLeaseExpiry, setLandlordLeaseExpiry] = useState('');
  const [landlordReason, setLandlordReason] = useState('Investment');
  const [landlordPMPref, setLandlordPMPref] = useState('Full Management');
  const [landlordConcerns, setLandlordConcerns] = useState<string[]>(['Reliable Tenant', 'Rent Price']);
  const [landlordConcernInput, setLandlordConcernInput] = useState('');
  const [landlordLeaseTermOpen, setLandlordLeaseTermOpen] = useState(false);
  const [landlordPetsOpen, setLandlordPetsOpen] = useState(false);
  const [landlordFurnishedOpen, setLandlordFurnishedOpen] = useState(false);
  const [landlordTenantStatusOpen, setLandlordTenantStatusOpen] = useState(false);
  const [landlordReasonOpen, setLandlordReasonOpen] = useState(false);
  const [landlordPMPrefOpen, setLandlordPMPrefOpen] = useState(false);

  // CHANGE 6 — Portfolio pagination
  const [portfolioPage, setPortfolioPage] = useState(0);

  // AI Match Analysis state
  const [matchInsights, setMatchInsights] = useState<Record<string, string>>({});
  const [matchLoading, setMatchLoading] = useState<Record<string, boolean>>({});
  const [analysingAll, setAnalysingAll] = useState(false);
  const [animatingIds, setAnimatingIds] = useState<Set<string>>(new Set());
  const aiInsightTexts: Record<string, string> = {
    'l-pymble': 'Built 2003 (22 yrs), renovated kitchen 2021. Killara High catchment confirmed — client non-negotiable met. Walk score 91, 380m to Pymble station. Median annual capital growth 6.8% over 10 yrs. Strata-free land title. At $1.85M, priced 4% below current suburb median — strong value entry. High conversion probability this weekend.',
    'm2': 'Built 1987 (38 yrs), original condition — renovation budget should be factored in ($80K–$120K est). St Ives High catchment aligns with secondary school brief. Land 712m², north-east rear. Suburb CAGR 5.9% (10 yr). Level block ideal for family upsizing profile. Budget at ceiling — vendor flexibility or bridging finance may be needed.',
    'm3': 'New build completed 2023 — premium finishes, no immediate capex required. Pre-listing phase creates first-mover advantage with low buyer competition. Turramurra High catchment (acceptable secondary option). 600m to Turramurra station. Projected rental yield 3.1% if held as investment. List price expected $2.4M–$2.6M range — monitor closely.',
    'm4': 'Off-market, built 1995, solid brick — low maintenance profile. Block 890m², development potential STCA noted in council zoning. 1.2km to Wahroonga station. Suburb median growth 7.2% p.a. — strong investment case. Owner-occupier client profile may undervalue land opportunity. Recommend agent conversation to reframe as long-term hold.'
  };
  const handleTypewriterDone = useCallback((id: string) => {
    setAnimatingIds(prev => {
      const n = new Set(prev);
      n.delete(id);
      return n;
    });
  }, []);
  const triggerAnalyse = (id: string) => {
    if (matchInsights[id] || matchLoading[id]) return;
    setMatchLoading(prev => ({
      ...prev,
      [id]: true
    }));
    const delay = 1500 + Math.random() * 1200;
    setTimeout(() => {
      // Step 1: mark as animating and stop loading in one batch
      setMatchLoading(prev => ({
        ...prev,
        [id]: false
      }));
      setAnimatingIds(prev => new Set([...prev, id]));
      // Step 2: set the insight text in a SEPARATE microtask so animatingIds
      // is guaranteed to be committed before the result panel renders
      setTimeout(() => {
        setMatchInsights(prev => ({
          ...prev,
          [id]: aiInsightTexts[id] ?? 'Strong alignment detected across key criteria, investment potential confirmed.'
        }));
      }, 0);
    }, delay);
  };
  const handleAnalyseAll = () => {
    if (analysingAll) return;
    setAnalysingAll(true);
    const ids = matchedListings.map(m => m.id).filter(id => !matchInsights[id]);
    ids.forEach((id, i) => {
      setTimeout(() => triggerAnalyse(id), i * 800);
    });
    const totalTime = ids.length * 800 + 4000;
    setTimeout(() => setAnalysingAll(false), totalTime);
  };
  const displayName = client?.name || 'Wei Liu';
  const displayInitials = client?.initials || 'WL';
  const handleCopy = (key: string, value: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1300);
  };
  const addNote = () => {
    if (!noteDraft.trim()) return;
    setNotes(prev => [{
      id: `n-${Date.now()}`,
      author: 'You',
      initials: 'YO',
      stars: noteRating,
      text: noteDraft.trim(),
      time: 'just now'
    }, ...prev]);
    setNoteDraft('');
    setNoteRating(5);
  };
  const openSendForListing = (m: MatchedListing) => {
    setSendRecipients([{
      id: client?.id || 'cl-wei-liu',
      name: displayName,
      initials: displayInitials,
      role,
      avatarGradient: 'from-violet-400 to-violet-600'
    }]);
    setSendListing(m);
    setSendModalOpen(true);
  };
  const openSendForClient = () => {
    setSendRecipients([{
      id: client?.id || 'cl-wei-liu',
      name: displayName,
      initials: displayInitials,
      role,
      avatarGradient: 'from-violet-400 to-violet-600'
    }]);
    setSendListing(matchedListings[0]);
    setSendModalOpen(true);
  };
  const handleSent = (recipients: Recipient[]) => {
    if (sendListing) {
      setSentListings(prev => {
        const next = new Set(prev);
        next.add(sendListing.id);
        return next;
      });
    }
    setSendModalOpen(false);
    const names = recipients.map(r => r.name).join(', ');
    setToastMessage(`Recommendation sent to ${names}`);
    setToastShow(true);
    window.setTimeout(() => setToastShow(false), 3000);
  };
  const assignedAgents = allAgents.filter(a => assignedAgentIds.includes(a.id));
  const enquiries: EnquiryItem[] = [{
    id: 'enq1',
    listingId: 'l-pymble',
    listingAddress: '10/9 Pymble Ave',
    body: <blockquote className="text-sm text-[#3A2B6B] leading-relaxed">
      Hi, I came across this property at the open home. We have two kids and school catchment is really important for us. Our budget is $2.5–$3M and we're looking specifically in North Shore. Pre-approval is sorted and we want to move within 2–3 months.
    </blockquote>,
    time: '14 Jan 2025, 10:23 AM'
  }, {
    id: 'enq2',
    listingId: 'l-1',
    listingAddress: '28 Ray St, Turramurra',
    body: <blockquote className="text-sm text-[#3A2B6B] leading-relaxed">
      Following up — could we book a private inspection this Saturday? We've spoken to the bank and pre-approval is confirmed.
    </blockquote>,
    time: '10 Jan 2025, 9:02 AM'
  }];
  const renderEnquiryCard = (e: EnquiryItem) => <article key={e.id} className="border-l-4 border-blue-500 bg-blue-50/30 rounded-r-lg p-4">
    <div className="flex items-center gap-2 mb-2 text-xs">
      <span className="font-bold text-blue-700">REA</span>
      <span className="text-gray-400">·</span>
      <span className="text-[#3A2B6B]">
        Interested in:{' '}
        <button onClick={() => onOpenListing?.(e.listingId)} className="text-violet-600 hover:underline font-medium">
          {e.listingAddress}
        </button>
      </span>
    </div>
    {e.body}
    <p className="text-[11px] text-gray-400 mt-3">{e.time}</p>
  </article>;

  // ---- Requirement field helper ----
  const EMPTY_VAL = <span className="text-[#B4B2A9]">—</span>;
  const ReqLabel = ({
    label
  }: {
    label: string;
  }) => <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">{label}</span>;
  const ReqValue = ({
    val
  }: {
    val: string;
  }) => <span className="text-sm font-medium text-[#1F0942]">{val || EMPTY_VAL}</span>;
  const RoleDropdown = ({
    value,
    options,
    open,
    onToggle,
    onSelect,
    disabled
  }: {
    value: string;
    options: string[];
    open: boolean;
    onToggle: () => void;
    onSelect: (v: string) => void;
    disabled?: boolean;
  }) => <div className="relative">
      {disabled || !reqEditMode ? <ReqValue val={value} /> : <>
            <button onClick={onToggle} className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm flex items-center gap-2 cursor-pointer hover:border-violet-400 text-[#1F0942] font-medium bg-white min-w-[140px] justify-between">
              <span>{value}</span>
              <ChevronDown size={13} className={`text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && <div className="absolute z-30 top-full left-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg py-1 min-w-[190px]">
                {options.map(opt => <button key={opt} onClick={() => {
          onSelect(opt);
          onToggle();
        }} className="w-full text-left px-3 py-2 text-sm hover:bg-violet-50 flex items-center justify-between text-[#1F0942]">
                    <span>{opt}</span>
                    {value === opt && <Check size={13} className="text-violet-600" />}
                  </button>)}
              </div>}
          </>}
    </div>;
  const TagInput = ({
    tags,
    input,
    presets,
    onAdd,
    onRemove,
    onInputChange,
    placeholder
  }: {
    tags: string[];
    input: string;
    presets: string[];
    onAdd: (v: string) => void;
    onRemove: (v: string) => void;
    onInputChange: (v: string) => void;
    placeholder: string;
  }) => reqEditMode ? <div>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {tags.map(t => <span key={t} className="inline-flex items-center gap-1 bg-violet-50 text-violet-700 px-2.5 py-1 rounded-full text-xs font-medium">
                {t}
                <button onClick={() => onRemove(t)} className="text-violet-400 hover:text-violet-700 ml-0.5"><X size={10} /></button>
              </span>)}
            <input value={input} onChange={e => onInputChange(e.target.value)} onKeyDown={e => {
        if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
          e.preventDefault();
          onAdd(input.trim());
          onInputChange('');
        }
      }} placeholder={placeholder} className="text-xs border-none outline-none bg-transparent min-w-[100px] py-0.5 text-[#1F0942] placeholder:text-gray-400" />
          </div>
          <div className="flex flex-wrap gap-1">
            {presets.filter(p => !tags.includes(p)).map(p => <button key={p} onClick={() => onAdd(p)} className="text-[10px] px-2 py-0.5 rounded-full border border-dashed border-gray-300 text-gray-500 hover:border-violet-400 hover:text-violet-600 transition-colors">
                + {p}
              </button>)}
          </div>
        </div> : <div className="flex flex-wrap gap-1.5">
          {tags.length > 0 ? tags.map(t => <span key={t} className="bg-violet-50 text-violet-700 px-2.5 py-1 rounded-full text-xs font-medium">{t}</span>) : EMPTY_VAL}
        </div>;
  const SuburbInput = ({
    suburbs,
    input,
    onAdd,
    onRemove,
    onInputChange
  }: {
    suburbs: string[];
    input: string;
    onAdd: (v: string) => void;
    onRemove: (v: string) => void;
    onInputChange: (v: string) => void;
  }) => reqEditMode ? <div className="flex flex-wrap gap-1.5 items-center border border-gray-200 rounded-lg px-2.5 py-1.5 bg-white min-h-[36px]">
          {suburbs.map(s => <span key={s} className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs font-medium">
              {s}<button onClick={() => onRemove(s)} className="text-gray-400 hover:text-gray-600 ml-0.5"><X size={9} /></button>
            </span>)}
          <input value={input} onChange={e => onInputChange(e.target.value)} onKeyDown={e => {
      if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
        e.preventDefault();
        onAdd(input.trim());
        onInputChange('');
      }
    }} placeholder="Add suburb…" className="text-xs border-none outline-none bg-transparent flex-1 min-w-[80px] text-[#1F0942] placeholder:text-gray-400" />
        </div> : <div className="flex flex-wrap gap-1.5">
          {suburbs.length > 0 ? suburbs.map(s => <span key={s} className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs font-medium">{s}</span>) : EMPTY_VAL}
        </div>;
  const SchoolRow = ({
    label,
    value,
    nn,
    onValueChange,
    onNNChange
  }: {
    label: string;
    value: string;
    nn: boolean;
    onValueChange: (v: string) => void;
    onNNChange: (v: boolean) => void;
  }) => <div>
      <ReqLabel label={label} />
      <div className="mt-1 flex items-center gap-2 flex-wrap">
        {reqEditMode ? <input value={value} onChange={e => onValueChange(e.target.value)} className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-[#1F0942] bg-white outline-none focus:border-violet-400 flex-1 min-w-[140px]" /> : <span className="text-sm font-medium text-[#1F0942]">{value || '—'}</span>}
        {reqEditMode ? <label className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer">
              <input type="checkbox" checked={nn} onChange={e => onNNChange(e.target.checked)} className="accent-violet-600 w-3.5 h-3.5" />
              Non-negotiable
            </label> : nn ? <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Non-negotiable ✓</span> : null}
      </div>
    </div>;
  return <main className="flex-1 overflow-y-auto bg-[#F4F5F9]">
      <div className="max-w-[1400px] mx-auto px-6 py-6">
        {/* Breadcrumb */}
        <button onClick={onBack} className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-violet-600 mb-3 transition-colors">
          <ArrowLeft size={13} />
          <span>Client Pool</span>
          <span className="text-gray-300">/</span>
          <span className="text-[#3A2B6B] font-medium">{displayName}</span>
        </button>

        {/* CHANGE 3: Restructured Header Card */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-4">
          {/* Top row: avatar + name/contact left, badges right */}
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 text-white text-lg font-bold flex items-center justify-center shrink-0 shadow-sm">
                {displayInitials}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#1F0942] tracking-tight">{displayName}</h1>
                <p className="text-xs text-gray-500 mt-0.5">North Shore · Last active 1 day ago · Enquiry · REA</p>
                <div className="flex items-center gap-3 mt-2 flex-wrap text-xs">
                  <button onClick={() => handleCopy('email', 'wei.liu@email.com')} className="group inline-flex items-center gap-1 text-[#3A2B6B] hover:text-violet-600 transition-colors">
                    <Mail size={12} />
                    <span>wei.liu@email.com</span>
                    {copiedKey === 'email' ? <Check size={11} className="text-emerald-500" /> : <Copy size={10} className="opacity-0 group-hover:opacity-100" />}
                  </button>
                  <button onClick={() => handleCopy('phone', '0412 888 234')} className="group inline-flex items-center gap-1 text-[#3A2B6B] hover:text-violet-600 transition-colors">
                    <Phone size={12} />
                    <span>0412 888 234</span>
                    {copiedKey === 'phone' ? <Check size={11} className="text-emerald-500" /> : <Copy size={10} className="opacity-0 group-hover:opacity-100" />}
                  </button>
                  <span className="inline-flex items-center gap-1 text-[#3A2B6B]">
                    <MessageSquare size={12} />
                    WeChat: weiliu88
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-semibold px-2 py-1 rounded-full border border-violet-200 bg-violet-50 text-violet-700">{role}</span>
              <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Pre-approved ✓</span>
            </div>
          </div>

          {/* CHANGE 3: Full-width action bar below the top row */}
          <div className="mt-5 flex items-center justify-between gap-4 flex-wrap border-t border-gray-50 pt-4">
            {/* LEFT: Pipeline Stage */}
            <div className="relative">
              <p className="text-xs text-gray-400 mb-1">Pipeline Stage</p>
              <button onClick={() => setPipelineOpen(o => !o)} className="inline-flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 bg-white hover:border-violet-400 transition-colors font-medium">
                <span>{pipelineStage}</span>
                <ChevronDown size={14} className="text-gray-400" />
              </button>
              {pipelineOpen && <div className="absolute top-full mt-1 left-0 z-30 min-w-[200px] bg-white border border-gray-100 rounded-xl shadow-lg py-1">
                {pipelineStages.map(stage => <button key={stage} onClick={() => {
                setPipelineStage(stage);
                setPipelineOpen(false);
              }} className={`block w-full text-left px-4 py-2 text-sm hover:bg-violet-50 transition-colors ${pipelineStage === stage ? 'text-violet-700 font-semibold' : 'text-gray-700'}`}>{stage}</button>)}
              </div>}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
          {/* LEFT MAIN */}
          <div className="space-y-5 min-w-0">
            {/* Client Requirements — role-driven */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-base font-bold text-[#1F0942]">
                  {role === 'Buyer' ? 'Client Requirements' : role === 'Tenant' ? 'Tenant Requirements' : role === 'Vendor' ? 'Vendor Information' : 'Landlord Information'}
                </h2>
                {!reqEditMode ? <button onClick={() => setReqEditMode(true)} className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-[#1F0942] hover:bg-violet-50 hover:border-violet-300 transition-colors inline-flex items-center gap-1.5">
                      <Edit2 size={11} /> Edit
                    </button> : <div className="flex items-center gap-2">
                      <button onClick={() => setReqEditMode(false)} className="text-xs font-medium px-3 py-1.5 rounded-lg text-gray-500 hover:text-gray-700 transition-colors">Cancel</button>
                      <button onClick={() => setReqEditMode(false)} className="text-xs font-semibold px-4 py-1.5 rounded-lg bg-[#1F0942] text-white hover:bg-[#2C1463] transition-colors">Save</button>
                    </div>}
              </div>

              {/* ---- BUYER ---- */}
              {role === 'Buyer' && <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                  <div><ReqLabel label="Purchase Intent" /><div className="mt-1"><RoleDropdown value={buyerPurchaseIntent} options={['Owner-Occupier', 'Investor']} open={buyerIntentOpen} onToggle={() => setBuyerIntentOpen(o => !o)} onSelect={setBuyerPurchaseIntent} /></div></div>
                  <div><ReqLabel label="Property Type" /><div className="mt-1"><RoleDropdown value={buyerPropertyType} options={['House', 'Apartment', 'Townhouse', 'Unit', 'Terrace', 'Villa', 'Duplex', 'Others']} open={buyerPropTypeOpen} onToggle={() => setBuyerPropTypeOpen(o => !o)} onSelect={setBuyerPropertyType} /></div></div>
                  <div><ReqLabel label="Budget" />
                    {reqEditMode ? <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-400">$</span>
                          <input value={buyerBudgetMin} onChange={e => setBuyerBudgetMin(e.target.value)} className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm text-[#1F0942] w-28 outline-none focus:border-violet-400" placeholder="Min" />
                          <span className="text-xs text-gray-400">–</span>
                          <input value={buyerBudgetMax} onChange={e => setBuyerBudgetMax(e.target.value)} className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm text-[#1F0942] w-28 outline-none focus:border-violet-400" placeholder="Max" />
                        </div> : <p className="text-sm font-medium text-[#1F0942] mt-1">${buyerBudgetMin} – ${buyerBudgetMax}</p>}
                  </div>
                  <div><ReqLabel label="Bedrooms" /><div className="mt-1"><RoleDropdown value={buyerBedrooms} options={['1+', '2+', '3+', '4+', '5+', '6+', '7+', '8+', '9+', 'Others']} open={buyerBedsOpen} onToggle={() => setBuyerBedsOpen(o => !o)} onSelect={setBuyerBedrooms} /></div></div>
                  <div className="col-span-2"><ReqLabel label="Target Suburbs" /><div className="mt-1"><SuburbInput suburbs={buyerSuburbs} input={buyerSuburbInput} onAdd={v => setBuyerSuburbs(p => [...p, v])} onRemove={v => setBuyerSuburbs(p => p.filter(s => s !== v))} onInputChange={setBuyerSuburbInput} /></div></div>
                  <div><ReqLabel label="Pre-Approval" /><div className="mt-1"><RoleDropdown value={buyerPreApproval} options={['Approved', 'In Progress', 'Not Started']} open={buyerPreApprovalOpen} onToggle={() => setBuyerPreApprovalOpen(o => !o)} onSelect={setBuyerPreApproval} /></div></div>
                  <div><ReqLabel label="Timeline" /><div className="mt-1"><RoleDropdown value={buyerTimeline} options={['Within 1 month', 'Within 3 months', 'Within 6 months', '6+ months', 'Just browsing']} open={buyerTimelineOpen} onToggle={() => setBuyerTimelineOpen(o => !o)} onSelect={setBuyerTimeline} /></div></div>
                  <div><ReqLabel label="Life Stage" /><div className="mt-1"><RoleDropdown value={buyerLifeStage} options={['Single', 'Couple', 'Family with Kids', 'Empty Nester', 'Sharehousing', 'Others']} open={buyerLifeStageOpen} onToggle={() => setBuyerLifeStageOpen(o => !o)} onSelect={setBuyerLifeStage} /></div></div>
                  <div><ReqLabel label="FIRB" /><div className="mt-1"><RoleDropdown value={buyerFirb} options={['Citizen', 'PR', 'Student Visa', 'Work Visa', 'Foreign', 'Temporary Visa Holder', 'Offshore Foreign Investor', 'Others']} open={buyerFirbOpen} onToggle={() => setBuyerFirbOpen(o => !o)} onSelect={setBuyerFirb} /></div></div>
                  <div><SchoolRow label="School (Primary)" value={buyerSchoolPrimary} nn={buyerSchoolPrimaryNN} onValueChange={setBuyerSchoolPrimary} onNNChange={setBuyerSchoolPrimaryNN} /></div>
                  <div><SchoolRow label="School (High)" value={buyerSchoolHigh} nn={buyerSchoolHighNN} onValueChange={setBuyerSchoolHigh} onNNChange={setBuyerSchoolHighNN} /></div>
                  <div className="col-span-2">
                    <ReqLabel label="Must-haves" />
                    <div className="mt-1">
                      <TagInput tags={buyerMustHaves} input={buyerMustHaveInput} placeholder="Add must-have…" presets={['School Catchment', 'Quiet Street', 'Parking', 'North-Facing', 'Level Block', 'Corner Block', 'Near Train Station', 'Newly Renovated']} onAdd={v => setBuyerMustHaves(p => [...p, v])} onRemove={v => setBuyerMustHaves(p => p.filter(t => t !== v))} onInputChange={setBuyerMustHaveInput} />
                    </div>
                  </div>
                </div>}

              {/* ---- TENANT ---- */}
              {role === 'Tenant' && <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                  <div><ReqLabel label="Rental Budget ($/week)" />
                    {reqEditMode ? <div className="flex items-center gap-2 mt-1">
                          <input value={tenantBudgetMin} onChange={e => setTenantBudgetMin(e.target.value)} className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm w-24 outline-none focus:border-violet-400" placeholder="Min" />
                          <span className="text-xs text-gray-400">–</span>
                          <input value={tenantBudgetMax} onChange={e => setTenantBudgetMax(e.target.value)} className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm w-24 outline-none focus:border-violet-400" placeholder="Max" />
                        </div> : <p className="text-sm font-medium text-[#1F0942] mt-1">${tenantBudgetMin} – ${tenantBudgetMax}/wk</p>}
                  </div>
                  <div><ReqLabel label="Property Type" /><div className="mt-1"><RoleDropdown value={tenantPropertyType} options={['House', 'Apartment', 'Townhouse', 'Unit', 'Terrace', 'Villa', 'Duplex', 'Others']} open={tenantPropTypeOpen} onToggle={() => setTenantPropTypeOpen(o => !o)} onSelect={setTenantPropertyType} /></div></div>
                  <div className="col-span-2"><ReqLabel label="Target Suburbs" /><div className="mt-1"><SuburbInput suburbs={tenantSuburbs} input={tenantSuburbInput} onAdd={v => setTenantSuburbs(p => [...p, v])} onRemove={v => setTenantSuburbs(p => p.filter(s => s !== v))} onInputChange={setTenantSuburbInput} /></div></div>
                  <div><ReqLabel label="Bedrooms" /><div className="mt-1"><RoleDropdown value={tenantBedrooms} options={['1+', '2+', '3+', '4+', '5+', '6+', '7+', '8+', '9+', 'Others']} open={tenantBedsOpen} onToggle={() => setTenantBedsOpen(o => !o)} onSelect={setTenantBedrooms} /></div></div>
                  <div><ReqLabel label="Move-in Date" />
                    {reqEditMode ? <div className="flex items-center gap-2 mt-1">
                          <input type="date" value={tenantMoveInDate} onChange={e => setTenantMoveInDate(e.target.value)} disabled={tenantMoveInFlexible} className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm outline-none focus:border-violet-400 disabled:opacity-40" />
                          <label className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer">
                            <input type="checkbox" checked={tenantMoveInFlexible} onChange={e => setTenantMoveInFlexible(e.target.checked)} className="accent-violet-600 w-3.5 h-3.5" /> Flexible
                          </label>
                        </div> : <p className="text-sm font-medium text-[#1F0942] mt-1">{tenantMoveInFlexible ? 'Flexible' : tenantMoveInDate || '—'}</p>}
                  </div>
                  <div><ReqLabel label="Lease Term" /><div className="mt-1"><RoleDropdown value={tenantLeaseTerm} options={['6 Months', '12 Months', 'Month-to-month']} open={tenantLeaseOpen} onToggle={() => setTenantLeaseOpen(o => !o)} onSelect={setTenantLeaseTerm} /></div></div>
                  <div><ReqLabel label="Life Stage" /><div className="mt-1"><RoleDropdown value={tenantLifeStage} options={['Single', 'Couple', 'Family with Kids', 'Empty Nester', 'Sharehousing', 'Others']} open={tenantLifeStageOpen} onToggle={() => setTenantLifeStageOpen(o => !o)} onSelect={setTenantLifeStage} /></div></div>
                  <div><ReqLabel label="Pets" /><div className="mt-1"><RoleDropdown value={tenantPets} options={['No Pets', 'Has Pets']} open={tenantPetsOpen} onToggle={() => setTenantPetsOpen(o => !o)} onSelect={setTenantPets} /></div></div>
                  <div><ReqLabel label="Furnished" /><div className="mt-1"><RoleDropdown value={tenantFurnished} options={['Furnished', 'Unfurnished', 'Either']} open={tenantFurnishedOpen} onToggle={() => setTenantFurnishedOpen(o => !o)} onSelect={setTenantFurnished} /></div></div>
                  <div><ReqLabel label="Visa Status" /><div className="mt-1"><RoleDropdown value={tenantVisa} options={['Citizen', 'PR', 'Student Visa', 'Work Visa', 'Foreign', 'Temporary Visa Holder', 'Offshore Foreign Investor', 'Others']} open={tenantVisaOpen} onToggle={() => setTenantVisaOpen(o => !o)} onSelect={setTenantVisa} /></div></div>
                  <div className="col-span-2"><ReqLabel label="Must-haves" /><div className="mt-1"><TagInput tags={tenantMustHaves} input={tenantMustHaveInput} placeholder="Add must-have…" presets={['Parking', 'Internal Laundry', 'Built-in Wardrobes', 'Air Conditioning', 'Dishwasher', 'Balcony', 'Lock-up Garage', 'Pet-friendly Building', 'Elevator', 'Storage Cage']} onAdd={v => setTenantMustHaves(p => [...p, v])} onRemove={v => setTenantMustHaves(p => p.filter(t => t !== v))} onInputChange={setTenantMustHaveInput} /></div></div>
                </div>}

              {/* ---- VENDOR ---- */}
              {role === 'Vendor' && <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                  <div className="col-span-2"><ReqLabel label="Property Address" />
                    {reqEditMode ? <input value={vendorAddress} onChange={e => setVendorAddress(e.target.value)} className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-[#1F0942] outline-none focus:border-violet-400" placeholder="Enter property address…" /> : <p className="text-sm font-medium text-[#1F0942] mt-1">{vendorAddress || '—'}</p>}
                  </div>
                  <div><ReqLabel label="Reason for Selling" /><div className="mt-1"><RoleDropdown value={vendorReason} options={['Upsizing', 'Downsizing', 'Relocation', 'Investment Exit', 'Divorce', 'Estate Sale', 'Others']} open={vendorReasonOpen} onToggle={() => setVendorReasonOpen(o => !o)} onSelect={setVendorReason} /></div></div>
                  <div><ReqLabel label="Sale Method" /><div className="mt-1"><RoleDropdown value={vendorSaleMethod} options={['Auction', 'Private Treaty', 'EOI', 'Off-market']} open={vendorSaleMethodOpen} onToggle={() => setVendorSaleMethodOpen(o => !o)} onSelect={setVendorSaleMethod} /></div></div>
                  <div><ReqLabel label="Expected Price" />
                    {reqEditMode ? <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-400">$</span>
                          <input value={vendorPriceMin} onChange={e => setVendorPriceMin(e.target.value)} className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm w-28 outline-none focus:border-violet-400" placeholder="Min" />
                          <span className="text-xs text-gray-400">–</span>
                          <input value={vendorPriceMax} onChange={e => setVendorPriceMax(e.target.value)} className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm w-28 outline-none focus:border-violet-400" placeholder="Max" />
                        </div> : <p className="text-sm font-medium text-[#1F0942] mt-1">${vendorPriceMin} – ${vendorPriceMax}</p>}
                  </div>
                  <div><ReqLabel label="Timeline to List" /><div className="mt-1"><RoleDropdown value={vendorTimeline} options={['Immediately', 'Within 1 month', 'Within 3 months', 'Within 6 months', '6+ months', 'Just browsing']} open={vendorTimelineOpen} onToggle={() => setVendorTimelineOpen(o => !o)} onSelect={setVendorTimeline} /></div></div>
                  <div><ReqLabel label="Current Mortgage" /><div className="mt-1"><RoleDropdown value={vendorMortgage} options={['Yes', 'No', 'Paid Off']} open={vendorMortgageOpen} onToggle={() => setVendorMortgageOpen(o => !o)} onSelect={setVendorMortgage} /></div></div>
                  <div><ReqLabel label="Previous Agent" />
                    {reqEditMode ? <input value={vendorPrevAgent} onChange={e => setVendorPrevAgent(e.target.value)} className="mt-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-[#1F0942] outline-none focus:border-violet-400 w-full" placeholder="Enter previous agency name if re-listing" /> : <p className="text-sm font-medium text-[#1F0942] mt-1">{vendorPrevAgent || '—'}</p>}
                  </div>
                  <div className="col-span-2"><ReqLabel label="Key Concerns" /><div className="mt-1"><TagInput tags={vendorConcerns} input={vendorConcernInput} placeholder="Add concern…" presets={['Price', 'Speed', 'Privacy', 'Minimal Disruption', 'Confidentiality']} onAdd={v => setVendorConcerns(p => [...p, v])} onRemove={v => setVendorConcerns(p => p.filter(t => t !== v))} onInputChange={setVendorConcernInput} /></div></div>
                </div>}

              {/* ---- LANDLORD ---- */}
              {role === 'Landlord' && <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                  <div className="col-span-2"><ReqLabel label="Property Address" />
                    {reqEditMode ? <input value={landlordAddress} onChange={e => setLandlordAddress(e.target.value)} className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-[#1F0942] outline-none focus:border-violet-400" placeholder="Enter property address…" /> : <p className="text-sm font-medium text-[#1F0942] mt-1">{landlordAddress || '—'}</p>}
                  </div>
                  <div><ReqLabel label="Expected Rent ($/week)" />
                    {reqEditMode ? <div className="flex items-center gap-1.5 mt-1"><span className="text-xs text-gray-400">$</span><input value={landlordRent} onChange={e => setLandlordRent(e.target.value)} className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm w-28 outline-none focus:border-violet-400" /><span className="text-xs text-gray-400">/week</span></div> : <p className="text-sm font-medium text-[#1F0942] mt-1">${landlordRent}/week</p>}
                  </div>
                  <div><ReqLabel label="Available From" />
                    {reqEditMode ? <div className="flex items-center gap-2 mt-1">
                          <input type="date" value={landlordAvailableDate} onChange={e => setLandlordAvailableDate(e.target.value)} disabled={landlordAvailableFlexible} className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm outline-none focus:border-violet-400 disabled:opacity-40" />
                          <label className="flex items-center gap-1.5 text-xs cursor-pointer">
                            <input type="checkbox" checked={landlordAvailableFlexible} onChange={e => setLandlordAvailableFlexible(e.target.checked)} className="accent-violet-600 w-3.5 h-3.5" /> Flexible
                          </label>
                        </div> : <p className="text-sm font-medium text-[#1F0942] mt-1">{landlordAvailableFlexible ? 'Flexible' : landlordAvailableDate || '—'}</p>}
                  </div>
                  <div><ReqLabel label="Lease Term Preference" /><div className="mt-1"><RoleDropdown value={landlordLeaseTerm} options={['6 Months', '12 Months', 'Month-to-month']} open={landlordLeaseTermOpen} onToggle={() => setLandlordLeaseTermOpen(o => !o)} onSelect={setLandlordLeaseTerm} /></div></div>
                  <div><ReqLabel label="Pets Allowed" /><div className="mt-1"><RoleDropdown value={landlordPets} options={['Yes', 'No', 'Case by Case']} open={landlordPetsOpen} onToggle={() => setLandlordPetsOpen(o => !o)} onSelect={setLandlordPets} /></div></div>
                  <div><ReqLabel label="Furnished" /><div className="mt-1"><RoleDropdown value={landlordFurnished} options={['Furnished', 'Unfurnished']} open={landlordFurnishedOpen} onToggle={() => setLandlordFurnishedOpen(o => !o)} onSelect={setLandlordFurnished} /></div></div>
                  <div>
                    <ReqLabel label="Current Tenant Status" />
                    <div className="mt-1"><RoleDropdown value={landlordTenantStatus} options={['Vacant', 'Tenant in Place', 'Others']} open={landlordTenantStatusOpen} onToggle={() => setLandlordTenantStatusOpen(o => !o)} onSelect={setLandlordTenantStatus} /></div>
                    {landlordTenantStatus === 'Tenant in Place' && <div className="mt-2">
                        <ReqLabel label="Lease Expiry Date" />
                        {reqEditMode ? <input type="date" value={landlordLeaseExpiry} onChange={e => setLandlordLeaseExpiry(e.target.value)} className="mt-1 border border-gray-200 rounded-lg px-2.5 py-1.5 text-sm outline-none focus:border-violet-400" /> : <p className="text-sm font-medium text-[#1F0942] mt-1">{landlordLeaseExpiry || '—'}</p>}
                      </div>}
                  </div>
                  <div><ReqLabel label="Reason for Renting" /><div className="mt-1"><RoleDropdown value={landlordReason} options={['Investment', 'Relocating', 'Temporary', 'Estate', 'Others']} open={landlordReasonOpen} onToggle={() => setLandlordReasonOpen(o => !o)} onSelect={setLandlordReason} /></div></div>
                  <div><ReqLabel label="Property Manager Preference" /><div className="mt-1"><RoleDropdown value={landlordPMPref} options={['Full Management', 'Letting Only']} open={landlordPMPrefOpen} onToggle={() => setLandlordPMPrefOpen(o => !o)} onSelect={setLandlordPMPref} /></div></div>
                  <div className="col-span-2"><ReqLabel label="Key Concerns" /><div className="mt-1"><TagInput tags={landlordConcerns} input={landlordConcernInput} placeholder="Add concern…" presets={['Reliable Tenant', 'Rent Price', 'Quick Lease', 'Minimal Vacancy', 'Low Maintenance']} onAdd={v => setLandlordConcerns(p => [...p, v])} onRemove={v => setLandlordConcerns(p => p.filter(t => t !== v))} onInputChange={setLandlordConcernInput} /></div></div>
                </div>}
            </section>

            {/* Enquiry Messages */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm p-6">
              <h2 className="text-base font-bold text-[#1F0942] mb-4">
                Enquiry Messages
              </h2>

              {renderEnquiryCard(enquiries[0])}

              <AnimatePresence initial={false}>
                {showAllEnquiries && enquiries.length > 1 && <motion.div initial={{
                opacity: 0,
                height: 0
              }} animate={{
                opacity: 1,
                height: 'auto'
              }} exit={{
                opacity: 0,
                height: 0
              }} className="overflow-hidden">
                  <div className="mt-3 space-y-3">
                    {enquiries.slice(1).map(e => renderEnquiryCard(e))}
                  </div>
                </motion.div>}
              </AnimatePresence>

              {enquiries.length > 1 && <button onClick={() => setShowAllEnquiries(v => !v)} className="mt-3 text-xs text-violet-600 hover:underline font-medium">
                {showAllEnquiries ? 'Show less' : `+ ${enquiries.length - 1} more enquiries`}
              </button>}
            </section>

            {/* Interested Listings */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm p-6">
              <h2 className="text-base font-bold text-[#1F0942] mb-1">Interested Listings</h2>
              <p className="text-xs text-gray-500 mb-4">Listings {displayName} has expressed interest in</p>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {interestedListings.map(il => <button key={il.id} onClick={() => onOpenListing?.(il.id === 'il1' ? 'l-pymble' : il.id)} className="min-w-[240px] border border-gray-100 rounded-xl overflow-hidden shrink-0 text-left cursor-pointer transition-all duration-200 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-violet-100/60 hover:border-violet-200 group bg-white" style={{
                transform: 'translateY(0)'
              }}>
                  <div className="h-24 overflow-hidden">
                    <img src={il.image} alt={il.address} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-[#1F0942]">{il.address}</p>
                    <p className="text-sm font-bold text-violet-700 mt-0.5">{il.price}</p>
                    <p className="text-xs text-[#3A2B6B] mt-1">{il.beds}bd · {il.baths}ba</p>
                    <div className="mt-2">
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${il.status === 'On-market' ? 'bg-emerald-50 text-emerald-700' : 'bg-violet-50 text-violet-700'}`}>
                        {il.status === 'On-market' ? '🟢' : '⏳'} {il.status}
                      </span>
                    </div>
                  </div>
                </button>)}
              </div>
            </section>

            {/* Matched Listings */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm p-6">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                <h2 className="text-base font-bold text-[#1F0942] inline-flex items-center gap-2">
                  Matched Listings
                  <span className="text-violet-600">★</span>
                </h2>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-gray-500">Last updated: today</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-50 text-violet-700">
                    {matchedListings.length} matches found
                  </span>
                  <button onClick={handleAnalyseAll} disabled={analysingAll} className="ai-gradient-btn inline-flex items-center gap-1.5 text-[#2d1b69] font-semibold rounded-full px-4 disabled:opacity-50 disabled:cursor-not-allowed" style={{
                  fontSize: '12px',
                  height: '28px'
                }}>
                    {analysingAll ? <><span className="inline-block w-2.5 h-2.5 rounded-full border-2 border-white border-t-transparent animate-spin" />Analysing...</> : <>✦ Analyse All</>}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                {(['All', 'House', 'Apartment'] as const).map(f => <button key={f} onClick={() => setMatchFilter(f)} className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${matchFilter === f ? 'bg-[#1F0942] text-white' : 'bg-gray-100 text-gray-700 hover:bg-violet-50'}`}>
                  {f}
                </button>)}
              </div>

              <div className="space-y-3">
                {matchedListings.map(m => {
                const isSent = sentListings.has(m.id);
                const scoreTextColor = m.matchScore >= 80 ? 'text-emerald-600' : m.matchScore >= 60 ? 'text-amber-500' : 'text-gray-400';
                const scoreBarColor = m.matchScore >= 80 ? 'bg-emerald-500' : m.matchScore >= 60 ? 'bg-amber-400' : 'bg-gray-300';
                return <article key={m.id} className="border border-gray-100 rounded-xl p-4 hover:border-violet-200 transition-colors">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="w-full md:w-32 h-24 rounded-lg overflow-hidden shrink-0 relative">
                        <img src={m.image} alt={m.address} className="w-full h-full object-cover" />
                        {m.status === 'Off-market' && <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <Lock size={18} className="text-white/90" />
                        </div>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <button onClick={() => onOpenListing?.(m.id)} className="text-sm font-semibold text-[#1F0942] hover:text-violet-600 text-left transition-colors">{m.address}</button>
                        <p className="text-sm font-bold text-violet-700 mt-0.5">{m.price}</p>
                        <p className="text-xs text-[#3A2B6B] mt-1">{m.beds}bd · {m.baths}ba · {m.car}car</p>
                        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                          {m.nonNegotiables.map(nn => <span key={nn} className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                            ✅ {nn}
                          </span>)}
                          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${m.status === 'On-market' ? 'bg-emerald-50 text-emerald-700' : m.status === 'Coming Soon' ? 'bg-violet-50 text-violet-700' : 'bg-slate-100 text-slate-600'}`}>
                            {m.status === 'On-market' ? '🟢' : m.status === 'Coming Soon' ? '⏳' : '🔒'} {m.status}
                          </span>
                        </div>
                      </div>

                      <div className="w-36 shrink-0 flex flex-col items-end gap-3">
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Match Score</span>
                          <span className={`text-2xl font-bold tabular-nums ${scoreTextColor}`}>{m.matchScore}<span className="text-base font-medium text-gray-300">%</span></span>
                          <div className="w-24 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                            <div className={`h-full rounded-full ${scoreBarColor}`} style={{
                            width: `${m.matchScore}%`
                          }} />
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5 w-full">
                          {isSent ? <span className="inline-flex items-center justify-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 w-full">Sent ✓</span> : <button onClick={() => openSendForListing(m)} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#1F0942] text-white hover:bg-[#2C1463] hover:-translate-y-0.5 hover:shadow-md hover:shadow-violet-200/60 transition-all duration-150 inline-flex items-center justify-center gap-1 w-full">
                              <Send size={11} /> Send
                            </button>}
                          <button onClick={() => onOpenListing?.(m.id)} className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-md hover:shadow-gray-200/80 transition-all duration-150 w-full">
                            View
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* AI Analysis fold-out */}
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      {/* Default state: gradient capsule button */}
                      {!matchInsights[m.id] && !matchLoading[m.id] && <button onClick={() => triggerAnalyse(m.id)} className="ai-gradient-btn inline-flex items-center gap-1.5 text-[#2d1b69] font-semibold rounded-full px-3" style={{
                      fontSize: '12px',
                      height: '26px'
                    }}>
                          ✦ AI Insight
                        </button>}
                      {/* Loading state: shimmer button */}
                      {matchLoading[m.id] && <button disabled className="ai-shimmer inline-flex items-center gap-1.5 text-[#2d1b69] font-semibold rounded-full px-3 opacity-80 cursor-not-allowed" style={{
                      fontSize: '12px',
                      height: '26px'
                    }}>
                          ✦ Analysing...
                        </button>}
                      {/* Done state: result panel + static tag */}
                      <AnimatePresence>
                        {matchInsights[m.id] && !matchLoading[m.id] && <motion.div initial={{
                        opacity: 0,
                        height: 0
                      }} animate={{
                        opacity: 1,
                        height: 'auto'
                      }} exit={{
                        opacity: 0,
                        height: 0
                      }} transition={{
                        duration: 0.35
                      }} className="overflow-hidden">
                            {/* Static done tag */}
                            <div className="mb-2">
                              <span className="ai-done-tag inline-flex items-center gap-1 text-[11px] font-semibold rounded-full px-3" style={{
                            height: '22px'
                          }}>
                                ✦ AI Insight
                              </span>
                            </div>
                            {/* Result panel */}
                            <div className="rounded-lg px-4 py-3 flex gap-3" style={{
                          background: 'linear-gradient(135deg, rgba(237,233,254,0.7) 0%, rgba(245,243,255,0.9) 50%, rgba(252,231,243,0.5) 100%)'
                        }}>
                              {/* Left gradient bar */}
                              <div className="w-[2px] rounded-full shrink-0 self-stretch" style={{
                            background: 'linear-gradient(180deg, #4c1d95, #a855f7, #d946ef)'
                          }} />
                              <p className="text-[13px] leading-relaxed" style={{
                            color: '#1A1A19'
                          }}>
                                {animatingIds.has(m.id) ? <TypewriterText text={matchInsights[m.id]} onDone={() => handleTypewriterDone(m.id)} /> : <><span className="text-[#5b21b6] font-bold mr-1">✦</span>{matchInsights[m.id]}</>}
                              </p>
                            </div>
                          </motion.div>}
                      </AnimatePresence>
                    </div>
                  </article>;
              })}
              </div>
            </section>

            {/* Team Notes */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm p-6">
              <h2 className="text-base font-bold text-[#1F0942] mb-4">Team Notes & Comments</h2>

              {/* CHANGE 2: Textarea + Post Comment button (right-aligned) + star rating */}
              <div className="border border-gray-200 rounded-xl p-4">
                <textarea value={noteDraft} onChange={e => setNoteDraft(e.target.value)} placeholder={`Add a note about ${displayName}...`} rows={3} className="w-full text-sm bg-transparent border-0 focus:outline-none resize-none text-[#1F0942] placeholder:text-gray-400" />
              </div>
              {/* Post Comment button outside the bordered div */}
              <div className="flex justify-end mt-2">
                <button onClick={addNote} disabled={!noteDraft.trim()} className="bg-[#1F0942] text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[#2C1463] transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                  Post Comment
                </button>
              </div>

              {/* Star rating row stays below the bordered card */}
              <div className="flex items-center gap-2 mt-3">
                <span className="text-xs text-gray-400 font-medium">Your rating:</span>
                {[1, 2, 3, 4, 5].map(star => <button key={star} onClick={() => setNoteRating(star)} className="hover:scale-110 transition-transform">
                  <Star size={18} className={star <= noteRating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} />
                </button>)}
              </div>

              <div className="space-y-3 mt-6">
                {notes.map(n => <article key={n.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1F0942] to-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {n.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-[#1F0942]">{n.author}</span>
                      <span className="text-amber-400 text-xs">
                        {'★'.repeat(n.stars)}
                        <span className="text-gray-200">{'★'.repeat(5 - n.stars)}</span>
                      </span>
                      <span className="text-[11px] text-gray-400">· {n.time}</span>
                    </div>
                    <p className="text-sm text-[#3A2B6B] leading-relaxed mt-1">{n.text}</p>
                  </div>
                </article>)}
              </div>
            </section>

            {/* CHANGE 1: Secondary Tab Card with reordered tabs */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm overflow-hidden">
              <div className="px-6 pt-5">
                <div className="inline-flex items-center gap-1 p-1 bg-gray-100 rounded-lg flex-wrap">
                  {secondaryTabs.map(t => <button key={t.id} onClick={() => setSecondaryTab(t.id)} className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${secondaryTab === t.id ? 'bg-white text-violet-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}>
                    {t.label}
                  </button>)}
                </div>
              </div>
              <div className="p-6">
                {secondaryTab === 'portfolio' && (() => {
                const perPage = 3;
                const totalPages = Math.max(1, Math.ceil(portfolioProperties.length / perPage));
                const start = portfolioPage * perPage;
                const visible = portfolioProperties.slice(start, start + perPage);
                return <div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {visible.map(p => <div key={p.id} onClick={() => onOpenListing?.(p.id)} className="rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md hover:border-violet-200 transition-all cursor-pointer bg-white">
                        <div className="h-40 w-full overflow-hidden">
                          <img src={p.image} alt={p.address} className="h-40 w-full object-cover" />
                        </div>
                        <div className="p-4">
                          <p className="text-lg font-bold text-[#1F0942]">${p.price.toLocaleString()}</p>
                          <p className="text-xs text-gray-500 mt-1">{p.address}</p>
                          <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">{p.beds} bd</span>
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">{p.baths} ba</span>
                            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">{p.cars} car</span>
                          </div>
                        </div>
                      </div>)}
                    </div>
                    <div className="flex items-center justify-end gap-2 mt-4">
                      <button onClick={() => setPortfolioPage(p => Math.max(0, p - 1))} disabled={portfolioPage === 0} className="p-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-violet-400 hover:text-violet-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                        <ChevronLeft size={14} />
                      </button>
                      <span className="text-xs text-gray-500 tabular-nums">{portfolioPage + 1} / {totalPages}</span>
                      <button onClick={() => setPortfolioPage(p => Math.min(totalPages - 1, p + 1))} disabled={portfolioPage >= totalPages - 1} className="p-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-violet-400 hover:text-violet-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>;
              })()}
                {secondaryTab === 'contact' && <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-[11px] font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-100">
                        <th className="py-2 px-2">Date</th>
                        <th className="py-2 px-2">Listings Sent</th>
                        <th className="py-2 px-2">Opened</th>
                        <th className="py-2 px-2">Link Clicked</th>
                        <th className="py-2 px-2"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {contactRecords.map((record, idx) => <tr key={record.id} className={idx < contactRecords.length - 1 ? 'border-b border-gray-50' : ''}>
                        <td className="py-3 px-2 text-gray-700">{record.contactDate}</td>
                        <td className="py-3 px-2 text-gray-700">{record.listingsSent}</td>
                        <td className={`py-3 px-2 font-medium ${record.opened ? 'text-emerald-600' : 'text-red-600'}`}>{record.opened ? 'Yes' : 'No'}</td>
                        <td className={`py-3 px-2 font-medium ${record.linkClicked ? 'text-emerald-600' : 'text-red-600'}`}>{record.linkClicked ? 'Yes' : 'No'}</td>
                        <td className="py-3 px-2 text-right">
                          <button onClick={() => setViewRecord(record)} className="text-xs text-violet-600 hover:underline font-medium">View</button>
                        </td>
                      </tr>)}
                    </tbody>
                  </table>
                </div>}
              </div>
            </section>
          </div>

          {/* RIGHT SIDEBAR — CHANGE 3: No Actions card */}
          <aside className="space-y-5">
            {/* Profile Score */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm p-5">
              <h3 className="text-sm font-bold text-[#1F0942] mb-3">Client Persona</h3>
              <div className="mb-1">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-gray-500">Profile Score</span>
                  <span className="font-semibold text-violet-700">85/100</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div initial={{
                  width: 0
                }} animate={{
                  width: '85%'
                }} transition={{
                  duration: 0.8
                }} className="h-full bg-gradient-to-r from-violet-400 to-violet-600 rounded-full" />
                </div>
              </div>
            </section>

            {/* Budget Analysis chart */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm p-5">
              <h3 className="text-sm font-bold text-[#1F0942] mb-1">Budget Analysis</h3>
              <p className="text-[11px] text-gray-500 mb-3">Client range vs suburb median</p>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={budgetChartData} margin={{
                  top: 8,
                  right: 8,
                  left: -10,
                  bottom: 0
                }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                    <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{
                    fill: '#8A8A9A',
                    fontSize: 10
                  }} interval={0} />
                    <YAxis axisLine={false} tickLine={false} tick={{
                    fill: '#8A8A9A',
                    fontSize: 10
                  }} tickFormatter={(v: number) => `$${(v / 1000000).toFixed(1)}M`} />
                    <Tooltip content={<BudgetTooltip />} cursor={{
                    fill: '#F4F5F9'
                  }} />
                    <ReferenceLine y={2650000} stroke="#9CA3AF" strokeDasharray="4 4" />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                      {budgetChartData.map(d => <Cell key={d.label} fill={d.fill} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* Assigned Agents */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-sm font-bold text-[#1F0942]">Assigned Agents</h3>
                  <p className="text-[10px] text-gray-400 mt-0.5">Select up to 2 agents</p>
                </div>
              </div>
              <div className="space-y-3">
                {assignedAgents.map(a => <div key={a.id} className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${a.gradient} text-white text-sm font-bold flex items-center justify-center shrink-0`}>
                    {a.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#1F0942]">{a.name}</p>
                    <p className="text-xs text-gray-500">{a.role}</p>
                    <p className="text-xs text-[#3A2B6B] truncate">{a.email}</p>
                  </div>
                </div>)}
              </div>
              {agentPickerOpen && <div className="border border-gray-200 rounded-xl bg-white shadow-lg p-3 mt-2 space-y-1 max-h-[220px] overflow-y-auto">
                {allAgents.map(a => {
                const checked = assignedAgentIds.includes(a.id);
                const atLimit = !checked && assignedAgentIds.length >= 2;
                return <div key={a.id} onClick={() => {
                  if (checked) {
                    setAssignedAgentIds(prev => prev.filter(id => id !== a.id));
                  } else if (assignedAgentIds.length < 2) {
                    setAssignedAgentIds(prev => [...prev, a.id]);
                  }
                }} className={`flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer transition-colors ${atLimit ? 'opacity-50 hover:bg-gray-50' : 'hover:bg-gray-50'}`}>
                    <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${a.gradient} text-white text-[10px] font-bold flex items-center justify-center shrink-0`}>
                      {a.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#1F0942] truncate">{a.name}</p>
                      <p className="text-[10px] text-gray-500 truncate">{a.role}</p>
                    </div>
                    <input type="checkbox" readOnly checked={checked} className="accent-violet-600 w-3.5 h-3.5 shrink-0 cursor-pointer" />
                  </div>;
              })}
                <button onClick={() => setAgentPickerOpen(false)} className="w-full text-xs font-semibold py-1.5 bg-[#1F0942] text-white rounded-lg mt-2 hover:bg-[#2C1463] transition-colors">
                  Done
                </button>
              </div>}
              <div className="flex justify-end mt-3">
                <button onClick={() => setAgentPickerOpen(o => !o)} className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-[#1F0942] hover:bg-violet-50 hover:border-violet-300 transition-colors inline-flex items-center gap-1.5">
                  <Edit2 size={11} /> Edit
                </button>
              </div>
            </section>
            {/* Actions card removed per CHANGE 3 */}
          </aside>
        </div>
      </div>

      {/* Send Recommendation modal */}
      <AnimatePresence>
        {sendModalOpen && sendListing && <SendRecommendationModal open={sendModalOpen} onClose={() => setSendModalOpen(false)} onSent={handleSent} recipients={sendRecipients} listing={{
        address: sendListing.address,
        price: sendListing.price,
        beds: sendListing.beds,
        baths: sendListing.baths,
        car: sendListing.car,
        image: sendListing.image
      }} />}
      </AnimatePresence>

      {/* Contact Record — Email Preview Modal */}
      <AnimatePresence>
        {viewRecord !== null && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setViewRecord(null)}>
            <motion.div initial={{
          opacity: 0,
          y: 24,
          scale: 0.97
        }} animate={{
          opacity: 1,
          y: 0,
          scale: 1
        }} exit={{
          opacity: 0,
          y: 24,
          scale: 0.97
        }} transition={{
          duration: 0.25
        }} className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between items-center p-5 border-b border-gray-100">
                <h3 className="text-base font-bold text-[#1F0942]">Email Preview</h3>
                <button onClick={() => setViewRecord(null)} className="text-gray-400 hover:text-[#1F0942] transition-colors">
                  <X size={18} />
                </button>
              </div>

              <div className="mx-5 mt-4 bg-gray-50 border border-gray-200 rounded-xl p-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-semibold text-gray-500 shrink-0">Subject:</span>
                  <span className="text-sm text-gray-800">{viewRecord.emailSubject}</span>
                </div>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-xs font-semibold text-gray-500 shrink-0">To:</span>
                  <span className="text-sm text-gray-800">Sarah Li</span>
                </div>
                <hr className="my-3 border-gray-200" />
                <p className="whitespace-pre-line text-sm text-gray-700 leading-relaxed">{viewRecord.emailBody}</p>
              </div>

              <div className="mx-5 mt-4 mb-5">
                <h4 className="text-sm font-semibold text-gray-800 mb-3">Recommended</h4>
                <div className="grid grid-cols-2 gap-3">
                  {viewRecord.listings.map(listing => <div key={listing.id} className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                    <img src={listing.imageUrl} alt={listing.address} className="w-full h-32 object-cover" />
                    <div className="p-3">
                      <p className="font-bold text-gray-900">{listing.price}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{listing.address}</p>
                      <div className="flex items-center gap-1.5 mt-2">
                        <span className="text-xs bg-gray-100 rounded px-1.5 py-0.5">{listing.beds} bd</span>
                        <span className="text-xs bg-gray-100 rounded px-1.5 py-0.5">{listing.baths} ba</span>
                        <span className="text-xs bg-gray-100 rounded px-1.5 py-0.5">{listing.cars} car</span>
                      </div>
                    </div>
                  </div>)}
                </div>
              </div>

              <div className="px-5 pb-5 flex justify-end">
                <button onClick={() => setViewRecord(null)} className="px-5 py-2 rounded-xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition-colors">
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>}
      </AnimatePresence>

      <Toast show={toastShow} message={toastMessage} />
    </main>;
};