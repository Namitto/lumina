import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Bed, Bath, Car, Home as HomeIcon, Send, ChevronDown, Star, Mail, Phone, X, Eye, MapPin, Award, Shield, User, Copy, Check, AlignLeft, Edit2, Link as LinkIcon, Sparkles } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import type { Listing } from './ListingPoolPage';
import { SendRecommendationModal, type Recipient } from './SendRecommendationModal';
import { Toast } from './Toast';
type SecondaryTab = 'enquiries' | 'price';
type MatchedClient = {
  id: string;
  name: string;
  initials: string;
  suburb: string;
  matchScore: number;
  intent: number;
  preApproved?: boolean;
};
type ListingEnquiry = {
  id: string;
  platform: 'REA' | 'Domain' | 'Gumtree';
  name: string;
  email: string;
  phone: string;
  message: string;
  time: string;
  linked: boolean;
};
type ListingComment = {
  id: string;
  author: string;
  initials: string;
  stars: number;
  text: string;
  time: string;
};
type PropertyTag = {
  label: string;
  icon: string;
  color: string;
};
type AgentInfo = {
  id: string;
  name: string;
  initials: string;
  role: string;
  email: string;
  gradient: string;
};
const galleryImages = ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=800&fit=crop', 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop', 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&h=800&fit=crop', 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&h=800&fit=crop'];
const secondaryTabs: {
  id: SecondaryTab;
  label: string;
}[] = [{
  id: 'enquiries',
  label: 'Enquiries'
}, {
  id: 'price',
  label: 'Price History'
}];
const propertyTags: PropertyTag[] = [{
  label: 'Top School Zone',
  icon: '🎓',
  color: 'bg-blue-50 text-blue-700 border-blue-200'
}, {
  label: 'North-Facing',
  icon: '☀️',
  color: 'bg-amber-50 text-amber-700 border-amber-200'
}, {
  label: 'Near Train Station',
  icon: '🚉',
  color: 'bg-indigo-50 text-indigo-700 border-indigo-200'
}, {
  label: 'Newly Renovated',
  icon: '✨',
  color: 'bg-violet-50 text-violet-700 border-violet-200'
}, {
  label: 'Quiet Street',
  icon: '🌿',
  color: 'bg-green-50 text-green-700 border-green-200'
}, {
  label: 'Level Block',
  icon: '📐',
  color: 'bg-gray-100 text-gray-700 border-gray-200'
}];
const priceHistory = [{
  date: 'Nov 1',
  value: 1950000,
  event: 'Listed'
}, {
  date: 'Nov 17',
  value: 1950000
}, {
  date: 'Nov 24',
  value: 1950000
}, {
  date: 'Dec 5',
  value: 1890000,
  event: 'Reduced'
}, {
  date: 'Dec 20',
  value: 1890000
}, {
  date: 'Jan 2',
  value: 1850000,
  event: 'Relisted'
}, {
  date: 'Jan 12',
  value: 1850000
}];
const matchedClients: MatchedClient[] = [{
  id: 'cl-wei-liu',
  name: 'Wei Liu',
  initials: 'WL',
  suburb: 'North Shore',
  matchScore: 87,
  intent: 92,
  preApproved: true
}, {
  id: 'mc2',
  name: 'David Wong',
  initials: 'DW',
  suburb: 'Upper North Shore',
  matchScore: 79,
  intent: 85,
  preApproved: true
}, {
  id: 'mc3',
  name: 'Jennifer Kim',
  initials: 'JK',
  suburb: 'Chatswood',
  matchScore: 74,
  intent: 68
}, {
  id: 'mc4',
  name: 'Sarah Chen',
  initials: 'SC',
  suburb: 'Wahroonga',
  matchScore: 65,
  intent: 62
}, {
  id: 'mc5',
  name: 'Michael Li',
  initials: 'ML',
  suburb: 'North Shore',
  matchScore: 52,
  intent: 45
}];
const listingEnquiries: ListingEnquiry[] = [{
  id: 'le1',
  platform: 'REA',
  name: 'Wei Liu',
  email: 'wei.liu@email.com',
  phone: '0412 888 234',
  message: 'Hi, I was at the open home and would like a private inspection.',
  time: 'Jan 14',
  linked: true
}, {
  id: 'le2',
  platform: 'REA',
  name: 'Priya Sharma',
  email: 'priya@gmail.com',
  phone: '0423 456 789',
  message: "I'm interested in this property — could you confirm the school catchment details?",
  time: 'Jan 13',
  linked: false
}, {
  id: 'le3',
  platform: 'Domain',
  name: 'Marcus Taylor',
  email: 'm.taylor@email.com',
  phone: '0411 123 456',
  message: 'Could you send me more details on the council rates and strata?',
  time: 'Jan 11',
  linked: false
}];
const initialComments: ListingComment[] = [{
  id: 'lc1',
  author: 'Sarah Li',
  initials: 'SL',
  stars: 5,
  text: 'This is a premium property in a great school zone. Vendors are motivated but realistic about price. A further small reduction may unlock more offers.',
  time: 'Jan 10, 2025'
}, {
  id: 'lc2',
  author: 'Jason Chen',
  initials: 'JC',
  stars: 4,
  text: 'Had two buyers from my pool inspect last week — both liked it but price is the issue. Consider $1.79M guide.',
  time: 'Jan 8, 2025'
}];
const allAgents: AgentInfo[] = [{
  id: 'ag1',
  name: 'Sarah Li',
  initials: 'SL',
  role: 'Sales Agent',
  email: 'sarah.li@mb.com.au',
  gradient: 'from-violet-400 to-violet-600'
}, {
  id: 'ag2',
  name: 'Jason Chen',
  initials: 'JC',
  role: 'Sales Agent',
  email: 'j.chen@mb.com.au',
  gradient: 'from-indigo-400 to-blue-600'
}, {
  id: 'ag3',
  name: 'Tom Wang',
  initials: 'TW',
  role: 'Sales TL',
  email: 'tom.wang@mb.com.au',
  gradient: 'from-emerald-400 to-teal-600'
}, {
  id: 'ag4',
  name: 'Amy Zhao',
  initials: 'AZ',
  role: 'BD Agent',
  email: 'amy.zhao@mb.com.au',
  gradient: 'from-pink-400 to-rose-600'
}];
const platformBadges: Record<ListingEnquiry['platform'], string> = {
  REA: 'bg-blue-600 text-white',
  Domain: 'bg-green-600 text-white',
  Gumtree: 'bg-orange-500 text-white'
};
const statuses = ['Pre-Listing', 'Sneak Preview', 'Off Market', 'On Market', 'Under Offer', 'Under Contract', 'Pre-Sold', 'Withdrawn', 'Sold', 'Settled'];
const getStatusStyle = (s: string): string => {
  if (['On Market', 'Sneak Preview'].includes(s)) return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
  if (['Under Offer', 'Under Contract', 'Pre-Sold'].includes(s)) return 'bg-amber-50 text-amber-700 border border-amber-200';
  if (['Withdrawn', 'Pre-Listing', 'Off Market'].includes(s)) return 'bg-gray-100 text-gray-600 border border-gray-200';
  if (['Sold', 'Settled'].includes(s)) return 'bg-gray-900 text-white border border-gray-900';
  return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
};
const getStatusOptionTextStyle = (s: string): string => {
  if (['On Market', 'Sneak Preview'].includes(s)) return 'text-emerald-700';
  if (['Under Offer', 'Under Contract', 'Pre-Sold'].includes(s)) return 'text-amber-700';
  if (['Withdrawn', 'Pre-Listing', 'Off Market'].includes(s)) return 'text-gray-600';
  if (['Sold', 'Settled'].includes(s)) return 'text-gray-900';
  return 'text-gray-700';
};
const PriceTooltip = ({
  active,
  payload,
  label
}: Record<string, unknown>) => {
  if (active && (payload as Array<Record<string, unknown>>)?.length) {
    const data = payload as Array<{
      value: number;
      payload: {
        event?: string;
      };
    }>;
    return <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-lg">
        <p className="text-xs text-gray-500 mb-1">{label as string}</p>
        <p className="text-sm font-semibold text-[#1F0942]">
          ${data[0].value.toLocaleString()}
        </p>
        {data[0].payload.event && <p className="text-[11px] text-[#6C5CE7] mt-0.5">{data[0].payload.event}</p>}
      </div>;
  }
  return null;
};
type ListingProfilePageProps = {
  listing: Listing;
  onBack: () => void;
  onOpenClient?: (clientId: string) => void;
};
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
export const ListingProfilePage = ({
  listing,
  onBack,
  onOpenClient
}: ListingProfilePageProps) => {
  const [tab, setTab] = useState<SecondaryTab>('enquiries');
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
  const [status, setStatus] = useState(listing?.status || 'On Market');
  const [readMore, setReadMore] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [comments, setComments] = useState<ListingComment[]>(initialComments);
  const [commentDraft, setCommentDraft] = useState('');
  const [commentRating, setCommentRating] = useState(5);
  const [enquiries, setEnquiries] = useState<ListingEnquiry[]>(listingEnquiries);
  const [tags, setTags] = useState<PropertyTag[]>(propertyTags);
  const [newTag, setNewTag] = useState('');
  const [showAddTag, setShowAddTag] = useState(false);
  const [assignedAgentIds, setAssignedAgentIds] = useState<string[]>(['ag1', 'ag2']);
  const [agentPickerOpen, setAgentPickerOpen] = useState(false);
  const [sendModalOpen, setSendModalOpen] = useState(false);
  const [sendRecipients, setSendRecipients] = useState<Recipient[]>([]);
  const [sentClients, setSentClients] = useState<Set<string>>(new Set());
  const [toastMessage, setToastMessage] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const [vendorCopied, setVendorCopied] = useState<string | null>(null);

  // AI Match Analysis state
  const [matchInsights, setMatchInsights] = useState<Record<string, string>>({});
  const [matchLoading, setMatchLoading] = useState<Record<string, boolean>>({});
  const [analysingAll, setAnalysingAll] = useState(false);
  const [animatingIds, setAnimatingIds] = useState<Set<string>>(new Set());
  const aiInsightTexts: Record<string, string> = {
    'cl-wei-liu': 'Pre-approved $2.1M (CBA, valid 90 days). Intent score 92 — highest in pool. Killara High non-negotiable confirmed in brief. Inspected 3 comparable properties in past 6 weeks with no offer, indicating selectivity not hesitancy. 380m school walk directly matches this listing. Recommend private inspection within 48 hrs — conversion window is narrow.',
    'mc2': 'Pre-approved $2.3M (Westpac). Strong North Shore suburb alignment. Attended 2 open homes for comparable properties — no offer yet (price sensitivity flagged by agent). Beds and baths match brief exactly. Suggest scheduling a weekday private showing to reduce open-home decision pressure. Likely to transact within 30 days if price guide holds.',
    'mc3': 'No pre-approval on file — financial readiness unconfirmed. School zone is compelling secondary motivator. Chatswood-based buyer — commute improvement is a noted lifestyle driver (18 min vs 34 min current). Built 2003 property aligns with preference for newer stock. Intent score 68 indicates active but unpressured search. Mid-term pipeline candidate.',
    'mc4': 'Intent score 62 — moderate urgency. Wahroonga base suggests openness to this suburb as a lateral move. No pre-approval on record; agent to qualify finance readiness. Property age (22 yrs) and land size (560m²) fit brief but pool competition is stronger. Keep warm via e-marketing; targeted follow-up recommended at 4-week mark.',
    'mc5': 'Intent score 45 — early research phase. Last active engagement 18 days ago. Budget ceiling $1.65M — sits $200K below listing guide. School zone not flagged as a priority in brief. Low short-term conversion probability. Retain in matched pool for future price adjustment or if vendor softens guide. No immediate agent action required.'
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
    const ids = matchedClients.map(c => c.id).filter(id => !matchInsights[id]);
    ids.forEach((id, i) => {
      setTimeout(() => triggerAnalyse(id), i * 800);
    });
    const totalTime = ids.length * 800 + 4000;
    setTimeout(() => setAnalysingAll(false), totalTime);
  };
  const addComment = () => {
    if (!commentDraft.trim()) return;
    setComments(prev => [{
      id: `lc-${Date.now()}`,
      author: 'You',
      initials: 'YO',
      stars: commentRating,
      text: commentDraft.trim(),
      time: 'just now'
    }, ...prev]);
    setCommentDraft('');
    setCommentRating(5);
  };
  const linkEnquiry = (id: string) => {
    setEnquiries(prev => prev.map(e => e.id === id ? {
      ...e,
      linked: true
    } : e));
  };
  const removeTag = (label: string) => setTags(prev => prev.filter(t => t.label !== label));
  const addTag = () => {
    if (!newTag.trim()) return;
    setTags(prev => [...prev, {
      label: newTag.trim(),
      icon: '🏷️',
      color: 'bg-violet-50 text-violet-700 border-violet-200'
    }]);
    setNewTag('');
    setShowAddTag(false);
  };
  const openSendForClient = (c: MatchedClient) => {
    setSendRecipients([{
      id: c.id,
      name: c.name,
      initials: c.initials,
      role: 'Buyer',
      avatarGradient: 'from-violet-400 to-violet-600'
    }]);
    setSendModalOpen(true);
  };
  const handleSent = (recipients: Recipient[]) => {
    setSentClients(prev => {
      const next = new Set(prev);
      recipients.forEach(r => next.add(r.id));
      return next;
    });
    setSendModalOpen(false);
    const names = recipients.map(r => r.name).join(', ');
    setToastMessage(`Recommendation sent to ${names}`);
    setToastShow(true);
    window.setTimeout(() => setToastShow(false), 3000);
  };
  const nextImage = () => setCurrentImageIndex(i => (i + 1) % galleryImages.length);
  const prevImage = () => setCurrentImageIndex(i => (i - 1 + galleryImages.length) % galleryImages.length);
  const address = listing?.address || '10/9 Pymble Avenue';
  const suburb = listing?.suburb || 'Pymble';
  const postcode = listing?.postcode || '2073';
  const priceLabel = listing?.priceLabel || '$1,850,000';
  const assignedAgents = allAgents.filter(a => assignedAgentIds.includes(a.id));
  return <main className="flex-1 overflow-y-auto bg-[#F4F5F9]">
      <div className="max-w-[1400px] mx-auto px-6 py-6 space-y-4">
        {/* Top bar: back + tags */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-800 transition-colors">
            <ChevronLeft size={16} />
            <span>Back to Listings</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-[#1F0942] text-white">
              🏢 Internal
            </span>
            <div className="relative">
              <button onClick={() => setStatusDropdownOpen(v => !v)} className={`${getStatusStyle(status)} text-[11px] font-semibold px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 cursor-pointer hover:opacity-90 transition-opacity`}>
                <span>{status}</span>
                <ChevronDown size={11} />
              </button>
              {statusDropdownOpen && <div className="absolute right-0 top-full mt-1 z-30 bg-white border border-gray-200 rounded-xl shadow-lg py-1.5 min-w-[180px]">
                {statuses.map(s => <div key={s} onClick={() => {
                setStatus(s as typeof status);
                setStatusDropdownOpen(false);
              }} className={`px-3 py-2 text-xs font-medium cursor-pointer hover:bg-gray-50 flex items-center justify-between ${getStatusOptionTextStyle(s)}`}>
                  <span>{s}</span>
                  {status === s && <Check size={11} className="text-violet-600" />}
                </div>)}
              </div>}
            </div>
          </div>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
          {/* LEFT column */}
          <div className="space-y-4 min-w-0">
            {/* 1. Image gallery */}
            <div className="space-y-3">
              <div className="relative h-[320px] rounded-2xl overflow-hidden bg-gray-100">
                <img src={galleryImages[currentImageIndex]} alt={`${address} - image ${currentImageIndex + 1}`} className="w-full h-full object-cover" />
                <button onClick={prevImage} className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md cursor-pointer z-10 transition-colors">
                  <ChevronLeft size={18} className="text-gray-700" />
                </button>
                <button onClick={nextImage} className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md cursor-pointer z-10 transition-colors">
                  <ChevronRight size={18} className="text-gray-700" />
                </button>
                <div className="absolute bottom-3 right-3 bg-black/60 text-white text-[11px] font-medium px-2.5 py-1 rounded-full backdrop-blur-sm">
                  {currentImageIndex + 1} / {galleryImages.length}
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {galleryImages.slice(0, 4).map((src, idx) => <button key={src} onClick={() => setCurrentImageIndex(idx)} className={`h-16 rounded-lg overflow-hidden border-2 transition-all ${currentImageIndex === idx ? 'border-violet-500 ring-2 ring-violet-200' : 'border-transparent hover:border-gray-200'}`}>
                  <img src={src} alt={`${address} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>)}
              </div>
            </div>

            {/* 2. Description */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
              <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                <AlignLeft size={14} className="text-gray-400" />
                <span>Description</span>
              </h3>
              <p className="text-sm text-[#3A2B6B] leading-relaxed">
                <span>Beautifully positioned in one of Pymble's most sought-after streets, this immaculately renovated </span>
                <span>newly renovated</span>
                <span> family home offers privacy, light, and walking distance to </span>
                <span>Killara High</span>
                <span> and primary schools. </span>
                {readMore && <span>
                    <span>The level block backs onto bushland, with </span>
                    <span>8 min walk to Pymble Station</span>
                    <span> and easy access to the M2. Recent renovations include a new kitchen, bathrooms, and outdoor entertaining area. North-facing rear gardens provide all-day sun.</span>
                  </span>}
                <button onClick={() => setReadMore(v => !v)} className="ml-1 text-violet-600 hover:underline font-medium">
                  {readMore ? 'Show less' : 'Read more'}
                </button>
              </p>
            </div>

            {/* 3. Matched Clients */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm p-5">
              <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                <div>
                  <h2 className="text-base font-bold text-[#1F0942] inline-flex items-center gap-2">
                    <span>Matched Clients</span>
                    <span className="text-violet-600">★</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-50 text-violet-700">
                      {matchedClients.length} matches
                    </span>
                    <span className="text-xs text-gray-400 font-normal ml-1">Ranked by overall fit score</span>
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={handleAnalyseAll} disabled={analysingAll} className="ai-gradient-btn inline-flex items-center gap-1.5 text-[#2d1b69] font-semibold rounded-full px-4 disabled:opacity-50 disabled:cursor-not-allowed" style={{
                  fontSize: '12px',
                  height: '28px'
                }}>
                    {analysingAll ? <><span className="inline-block w-2.5 h-2.5 rounded-full border-2 border-white border-t-transparent animate-spin" />Analysing...</> : <>✦ Analyse All</>}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {matchedClients.map(c => {
                const isSent = sentClients.has(c.id);
                const scoreBarBg = c.matchScore >= 80 ? 'bg-emerald-500' : c.matchScore >= 60 ? 'bg-amber-400' : 'bg-gray-300';
                const scoreTextColor = c.matchScore >= 80 ? 'text-emerald-600' : c.matchScore >= 60 ? 'text-amber-500' : 'text-gray-400';
                const hitTags: string[] = [];
                if (c.preApproved) hitTags.push('Budget Aligned');
                if (c.suburb) hitTags.push('North Shore');
                hitTags.push('School Catchment Match');
                const summaryParts: string[] = [];
                if (c.preApproved) summaryParts.push('Pre-approved');
                summaryParts.push('Family with Kids');
                summaryParts.push('Within 3 months');
                return <React.Fragment key={c.id}>
                      <div className="bg-white rounded-xl border border-gray-100 p-4 flex gap-4" style={{
                    boxShadow: '0 1px 4px rgba(0,0,0,0.08)'
                  }}>
                        {/* LEFT col ~40% */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
                              {c.initials}
                            </div>
                            <div className="min-w-0">
                              <button onClick={() => onOpenClient?.(c.id)} className="text-sm font-semibold text-[#1F0942] hover:text-violet-600 transition-colors text-left leading-tight">
                                {c.name}
                              </button>
                              <p className="text-[11px] text-gray-400 mt-0.5 truncate">
                                {c.suburb}{c.preApproved ? ' · Pre-approved' : ''}
                              </p>
                            </div>
                          </div>

                          {/* Match hit tags */}
                          <div className="flex flex-wrap gap-1.5 mb-2">
                            {hitTags.map(tag => <span key={tag} className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                                ✅ {tag}
                              </span>)}
                          </div>

                          {/* Summary line */}
                          <p className="text-[11px] text-gray-400 mb-2">{summaryParts.join(' · ')}</p>

                          {/* AI Insight button — inside card, below tags */}
                          {!matchInsights[c.id] && !matchLoading[c.id] && <button onClick={() => triggerAnalyse(c.id)} className="ai-gradient-btn inline-flex items-center gap-1.5 text-[#2d1b69] font-semibold rounded-full px-3" style={{
                        fontSize: '12px',
                        height: '26px'
                      }}>
                              ✦ AI Insight
                            </button>}
                          {matchLoading[c.id] && <button disabled className="ai-shimmer inline-flex items-center gap-1.5 text-[#2d1b69] font-semibold rounded-full px-3 opacity-80 cursor-not-allowed" style={{
                        fontSize: '12px',
                        height: '26px'
                      }}>
                              ✦ Analysing...
                            </button>}
                          <AnimatePresence>
                            {matchInsights[c.id] && !matchLoading[c.id] && <motion.div initial={{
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
                        }} className="overflow-hidden mt-2">
                                <div className="mb-1.5">
                                  <span className="ai-done-tag inline-flex items-center gap-1 text-[11px] font-semibold rounded-full px-3" style={{
                              height: '22px'
                            }}>
                                    ✦ AI Insight
                                  </span>
                                </div>
                                <div className="rounded-lg px-4 py-3 flex gap-3" style={{
                            background: 'linear-gradient(135deg, rgba(237,233,254,0.7) 0%, rgba(245,243,255,0.9) 50%, rgba(252,231,243,0.5) 100%)'
                          }}>
                                  <div className="w-[2px] rounded-full shrink-0 self-stretch" style={{
                              background: 'linear-gradient(180deg, #4c1d95, #a855f7, #d946ef)'
                            }} />
                                  <p className="text-[13px] leading-relaxed" style={{
                              color: '#1A1A19'
                            }}>
                                    {animatingIds.has(c.id) ? <TypewriterText text={matchInsights[c.id]} onDone={() => handleTypewriterDone(c.id)} /> : <><span className="text-[#5b21b6] font-bold mr-1">✦</span>{matchInsights[c.id]}</>}
                                  </p>
                                </div>
                              </motion.div>}
                          </AnimatePresence>
                        </div>

                        {/* MIDDLE col: match score */}
                        <div className="flex flex-col items-center justify-center gap-1.5 w-28 shrink-0">
                          <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Match Score</span>
                          <span className={`text-3xl font-bold tabular-nums ${scoreTextColor}`}>{c.matchScore}<span className="text-base font-medium text-gray-300">%</span></span>
                          <div className="w-[100px] h-1.5 rounded-full bg-gray-100 overflow-hidden">
                            <div className={`h-full rounded-full ${scoreBarBg}`} style={{
                          width: `${c.matchScore}%`
                        }} />
                          </div>
                        </div>

                        {/* RIGHT col: actions */}
                        <div className="flex flex-col gap-1.5 w-28 shrink-0 justify-center">
                          {isSent ? <span className="inline-flex items-center justify-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 w-full">Sent ✓</span> : <button onClick={() => openSendForClient(c)} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#1F0942] text-white hover:bg-[#2C1463] hover:-translate-y-0.5 hover:shadow-md hover:shadow-violet-200/60 transition-all duration-150 inline-flex items-center justify-center gap-1 w-full">
                                <Send size={11} /> Send
                              </button>}
                          <button onClick={() => onOpenClient?.(c.id)} className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 hover:-translate-y-0.5 hover:shadow-md hover:shadow-gray-200/80 transition-all duration-150 w-full">
                            View
                          </button>
                        </div>
                      </div>
                    </React.Fragment>;
              })}
              </div>
            </section>

            {/* 4. Secondary tabs */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm">
              <div className="px-5 pt-5">
                <div className="inline-flex items-center gap-1 p-1 bg-gray-100 rounded-lg overflow-x-auto">
                  {secondaryTabs.map(t => <button key={t.id} onClick={() => setTab(t.id)} className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${tab === t.id ? 'bg-white text-violet-600 shadow-sm' : 'text-gray-500 hover:text-gray-800'}`}>
                    {t.label}
                  </button>)}
                </div>
              </div>

              <div className="p-5">
                {tab === 'enquiries' && <div className="space-y-3">
                  {enquiries.map(e => {
                  const pb = platformBadges[e.platform];
                  return <article key={e.id} className="border border-gray-100 rounded-xl p-4 hover:border-violet-200 transition-colors">
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${pb}`}>
                              {e.platform}
                            </span>
                            <span className="text-sm font-semibold text-[#1F0942]">{e.name}</span>
                            <span className="text-[11px] text-gray-400">· {e.time}</span>
                          </div>
                          <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-700 flex-wrap">
                            <span className="inline-flex items-center gap-1"><Mail size={11} /> {e.email}</span>
                            <span className="inline-flex items-center gap-1"><Phone size={11} /> {e.phone}</span>
                          </div>
                          <p className="text-sm text-gray-700 mt-2 leading-relaxed">{e.message}</p>
                        </div>
                        <div className="shrink-0">
                          {e.linked ? <button onClick={() => onOpenClient?.('cl-wei-liu')} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors inline-flex items-center gap-1.5">
                            <Eye size={11} /> View Profile
                          </button> : <button onClick={() => linkEnquiry(e.id)} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#1F0942] text-white hover:bg-[#2C1463] transition-colors">
                            Create Profile
                          </button>}
                        </div>
                      </div>
                    </article>;
                })}
                </div>}

                {tab === 'price' && <div className="space-y-5">
                  <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={priceHistory} margin={{
                      top: 16,
                      right: 20,
                      left: 20,
                      bottom: 0
                    }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{
                        fill: '#9ca3af',
                        fontSize: 12
                      }} />
                        <YAxis axisLine={false} tickLine={false} tick={{
                        fill: '#9ca3af',
                        fontSize: 11
                      }} domain={[1800000, 2000000]} tickFormatter={v => `$${(v / 1000000).toFixed(2)}M`} />
                        <Tooltip content={<PriceTooltip />} />
                        <Line type="monotone" dataKey="value" stroke="#6C5CE7" strokeWidth={2.5} dot={{
                        r: 4,
                        fill: '#6C5CE7',
                        stroke: '#fff',
                        strokeWidth: 2
                      }} />
                        <ReferenceDot x="Nov 1" y={1950000} r={6} fill="#10B981" stroke="#fff" strokeWidth={2} />
                        <ReferenceDot x="Dec 5" y={1890000} r={6} fill="#EF4444" stroke="#fff" strokeWidth={2} />
                        <ReferenceDot x="Jan 2" y={1850000} r={6} fill="#6C5CE7" stroke="#fff" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>

                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-[11px] font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-100">
                        <th className="py-2 px-2">Date</th>
                        <th className="py-2 px-2">Event</th>
                        <th className="py-2 px-2">Price</th>
                        <th className="py-2 px-2">Change</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-50">
                        <td className="py-3 px-2 text-gray-700">Jan 2</td>
                        <td className="py-3 px-2 text-gray-700">Relisted</td>
                        <td className="py-3 px-2 font-semibold text-[#1F0942]">$1,850,000</td>
                        <td className="py-3 px-2 text-gray-400">—</td>
                      </tr>
                      <tr className="border-b border-gray-50">
                        <td className="py-3 px-2 text-gray-700">Dec 5</td>
                        <td className="py-3 px-2 text-gray-700">Price Reduction</td>
                        <td className="py-3 px-2 font-semibold text-[#1F0942]">$1,890,000</td>
                        <td className="py-3 px-2 text-red-600 font-medium">↓ -$60,000 (-3.1%)</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-2 text-gray-700">Nov 1</td>
                        <td className="py-3 px-2 text-gray-700">Listed</td>
                        <td className="py-3 px-2 font-semibold text-[#1F0942]">$1,950,000</td>
                        <td className="py-3 px-2 text-gray-400">—</td>
                      </tr>
                    </tbody>
                  </table>
                </div>}
              </div>
            </section>

            {/* 5. Team Comments & Notes */}
            <section className="bg-white rounded-xl border border-[#E2E2EE] shadow-sm p-5">
              <h2 className="text-base font-bold text-[#1F0942] mb-4 flex items-center gap-2">
                <span>Team Comments & Notes</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-50 text-violet-700">{comments.length}</span>
              </h2>

              {/* Add comment input */}
              <div className="mb-4">
                <div className="flex items-start gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0">YO</div>
                  <textarea value={commentDraft} onChange={e => setCommentDraft(e.target.value)} placeholder="Add a team note or comment..." rows={3} className="flex-1 text-sm px-3 py-2 border border-gray-200 rounded-xl resize-none focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-200" />
                </div>
                {/* Star rating row — below the textarea */}
                <div className="flex items-center gap-1 mt-2">
                  {[1, 2, 3, 4, 5].map(star => <button key={star} onClick={() => setCommentRating(star)} className={`text-lg transition-transform hover:scale-110 ${star <= commentRating ? 'text-amber-400' : 'text-gray-200'}`}>
                      ★
                    </button>)}
                </div>
                <div className="flex justify-end mt-2">
                  <button onClick={addComment} disabled={!commentDraft.trim()} className="text-xs font-semibold px-4 py-1.5 rounded-lg bg-[#6C5CE7] text-white hover:bg-violet-700 transition-colors disabled:opacity-40">
                    Post Comment
                  </button>
                </div>
              </div>

              {/* Existing comments */}
              <div className="space-y-3">
                {comments.map(c => <div key={c.id} className="border border-gray-100 rounded-xl p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">{c.initials}</div>
                        <div>
                          <p className="text-xs font-semibold text-[#1F0942]">{c.author}</p>
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map(s => <span key={s} className={`text-[11px] ${s <= c.stars ? 'text-amber-400' : 'text-gray-200'}`}>★</span>)}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11px] text-gray-400">{c.time}</span>
                    </div>
                    <p className="text-sm text-gray-700 mt-2 leading-relaxed">{c.text}</p>
                  </div>)}
              </div>
            </section>
          </div>

          {/* RIGHT column — sticky */}
          <aside className="lg:sticky lg:top-6 flex flex-col gap-3 min-w-0">
            {/* Property Basics card */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h1 className="text-xl font-bold text-gray-900 tracking-tight leading-tight truncate">
                  {address}
                </h1>
                <a href="https://www.realestate.com.au" target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-violet-600 hover:text-violet-800 hover:underline transition-colors">
                  <LinkIcon size={11} />
                  View
                </a>
              </div>
              <p className="text-xs text-gray-400 mb-2">
                {suburb} NSW {postcode}
              </p>
              <p className="text-3xl font-bold text-violet-700 mb-1 mt-3">{priceLabel}</p>
              <p className="text-xs text-gray-400 mb-4">
                Listed 12 days ago · 147 days total (relisted)
              </p>

              {/* Specs grid */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-2">
                  <Bed size={16} className="text-violet-600 shrink-0" />
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase">Beds</p>
                    <p className="text-sm font-semibold text-gray-800">4</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-2">
                  <Bath size={16} className="text-violet-600 shrink-0" />
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase">Baths</p>
                    <p className="text-sm font-semibold text-gray-800">2</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-2">
                  <Car size={16} className="text-violet-600 shrink-0" />
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase">Cars</p>
                    <p className="text-sm font-semibold text-gray-800">2</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-2">
                  <MapPin size={16} className="text-violet-600 shrink-0" />
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase">Area</p>
                    <p className="text-sm font-semibold text-gray-800">650 m²</p>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-2 col-span-2">
                  <HomeIcon size={16} className="text-violet-600 shrink-0" />
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase">Type</p>
                    <p className="text-sm font-semibold text-gray-800">House · Built 2018</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Property Highlights */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
              <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <Award size={14} className="text-gray-400" />
                  <span>Property Highlights</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-violet-100 text-violet-700 border border-violet-200">
                  <Sparkles size={9} /> AI Generated
                </span>
              </h3>
              <div className="flex flex-wrap items-center gap-1.5">
                {tags.map(t => <span key={t.label} className={`group inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium ${t.color}`}>
                  <span>{t.icon}</span>
                  <span>{t.label}</span>
                  <button onClick={() => removeTag(t.label)} className="ml-0.5 opacity-0 group-hover:opacity-100 transition-opacity hover:text-rose-600">
                    <X size={11} />
                  </button>
                </span>)}
                {showAddTag ? <span className="inline-flex items-center gap-1">
                  <input autoFocus value={newTag} onChange={e => setNewTag(e.target.value)} onKeyDown={e => {
                  if (e.key === 'Enter') addTag();
                  if (e.key === 'Escape') setShowAddTag(false);
                }} placeholder="New tag" className="text-xs px-2 py-1 border-2 border-violet-500 rounded-full focus:outline-none w-24" />
                  <button onClick={addTag} className="text-[10px] font-semibold text-emerald-600 hover:underline">Add</button>
                </span> : <button onClick={() => setShowAddTag(true)} className="border border-dashed border-violet-300 text-violet-500 bg-transparent hover:bg-violet-50 hover:border-violet-400 px-2.5 py-1 rounded-full text-xs font-medium transition-colors">
                  + Add tag
                </button>}
              </div>
            </div>

            {/* Vendor Information */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
              <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                <Shield size={14} className="text-gray-400" />
                <span>Vendor Information</span>
              </h3>
              <div className="bg-violet-50 border border-violet-100 rounded-xl p-4 space-y-2">
                <p className="text-sm font-semibold text-[#1F0942]">David Park</p>
                <button onClick={() => {
                if (typeof navigator !== 'undefined' && navigator.clipboard) navigator.clipboard.writeText('d.park@email.com').catch(() => {});
                setVendorCopied('email');
                window.setTimeout(() => setVendorCopied(null), 1300);
              }} className="group flex items-center gap-2 text-xs text-[#3A2B6B] hover:text-violet-700 transition-colors">
                  <Mail size={11} />
                  <span>d.park@email.com</span>
                  {vendorCopied === 'email' ? <Check size={11} className="text-emerald-500" /> : <Copy size={10} className="opacity-0 group-hover:opacity-100" />}
                </button>
                <button onClick={() => {
                if (typeof navigator !== 'undefined' && navigator.clipboard) navigator.clipboard.writeText('0411 222 333').catch(() => {});
                setVendorCopied('phone');
                window.setTimeout(() => setVendorCopied(null), 1300);
              }} className="group flex items-center gap-2 text-xs text-[#3A2B6B] hover:text-violet-700 transition-colors">
                  <Phone size={11} />
                  <span>0411 222 333</span>
                  {vendorCopied === 'phone' ? <Check size={11} className="text-emerald-500" /> : <Copy size={10} className="opacity-0 group-hover:opacity-100" />}
                </button>
              </div>
            </div>

            {/* Assigned Agents */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-sm font-bold text-gray-700 flex items-center gap-2">
                    <User size={14} className="text-gray-400" />
                    <span>Assigned Agents ({assignedAgents.length})</span>
                  </h3>
                  <p className="text-[10px] text-gray-400 mt-0.5">Select up to 2 agents</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {assignedAgents.map(a => <div key={a.id} className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1">
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${a.gradient} text-white text-xs font-bold flex items-center justify-center shrink-0`}>
                    {a.initials}
                  </div>
                  <p className="text-sm font-semibold text-[#1F0942] truncate">{a.name}</p>
                  <p className="text-[11px] text-gray-500 truncate">{a.role}</p>
                  <p className="text-[11px] text-gray-500 truncate">{a.email}</p>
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
            </div>
          </aside>
        </div>
      </div>

      {/* Send Recommendation Modal */}
      <AnimatePresence>
        {sendModalOpen && <SendRecommendationModal open={sendModalOpen} onClose={() => setSendModalOpen(false)} onSent={handleSent} recipients={sendRecipients} listing={{
        address: `${address}, ${suburb}`,
        price: priceLabel,
        beds: 4,
        baths: 2,
        car: 2,
        image: galleryImages[0]
      }} />}
      </AnimatePresence>

      <Toast show={toastShow} message={toastMessage} />
    </main>;
};