import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, BarChart2, Users, CalendarCheck, Edit2, Sparkles, Send, X, ChevronDown, Plus, Eye, CheckCircle2, TrendingUp, Search, Home, Phone, Calendar, Radio, ScanLine, Bold, Italic, Underline, Strikethrough, AlignLeft, AlignCenter, List, ListOrdered, Link as LinkIcon, Image as ImageIcon, Minus, Paperclip, Check } from 'lucide-react';
type ContentType = 'Area Market Report' | 'Cold Call' | 'Open Home Follow-up' | 'Custom';
type Channel = 'Email' | 'SMS';
type Status = 'Active' | 'Scheduled' | 'Completed' | 'Draft';
type Campaign = {
  id: string;
  contentType: ContentType;
  channel: Channel;
  status: Status;
  listName: string;
  recipients: number;
  sentDate: string;
  openRate: number | null;
  clickRate: number | null;
  replies: number | null;
  linkedListing?: string;
};
type SavedList = {
  id: string;
  name: string;
  contacts: number;
  visibility: 'Private' | 'Shared';
  lastUsed: string;
  sharedBy?: string;
};
type EditPreviewTab = 'edit' | 'preview';
type SampleRecipient = {
  id: string;
  name: string;
  role: string;
  suburb: string;
};
const sampleRecipients: SampleRecipient[] = [{
  id: 'r1',
  name: 'Mary Wu',
  role: 'Landlord',
  suburb: 'Chatswood'
}, {
  id: 'r2',
  name: 'James Park',
  role: 'Landlord',
  suburb: 'Chatswood'
}, {
  id: 'r3',
  name: 'Sarah Chen',
  role: 'Landlord',
  suburb: 'Chatswood'
}, {
  id: 'r4',
  name: 'David Kim',
  role: 'Landlord',
  suburb: 'Chatswood'
}, {
  id: 'r5',
  name: 'Linda Zhang',
  role: 'Landlord',
  suburb: 'Chatswood'
}, {
  id: 'r6',
  name: 'Tom Nguyen',
  role: 'Landlord',
  suburb: 'Chatswood'
}, {
  id: 'r7',
  name: 'Emily Brown',
  role: 'Landlord',
  suburb: 'Chatswood'
}, {
  id: 'r8',
  name: 'Michael Lee',
  role: 'Landlord',
  suburb: 'Chatswood'
}];
const FILTER_TOTAL = 47;
type ListContact = {
  id: string;
  name: string;
};
const listSampleContacts: Record<string, ListContact[]> = {
  opt1: [{
    id: 'lc1-1',
    name: 'Mary Wu'
  }, {
    id: 'lc1-2',
    name: 'James Park'
  }, {
    id: 'lc1-3',
    name: 'Sarah Chen'
  }, {
    id: 'lc1-4',
    name: 'David Kim'
  }, {
    id: 'lc1-5',
    name: 'Linda Zhang'
  }],
  opt2: [{
    id: 'lc2-1',
    name: 'Tom Nguyen'
  }, {
    id: 'lc2-2',
    name: 'Emily Brown'
  }, {
    id: 'lc2-3',
    name: 'Michael Lee'
  }, {
    id: 'lc2-4',
    name: 'Chloe Wang'
  }, {
    id: 'lc2-5',
    name: 'Jason Ho'
  }],
  opt3: [{
    id: 'lc3-1',
    name: 'Angela Pham'
  }, {
    id: 'lc3-2',
    name: 'Kevin Liu'
  }, {
    id: 'lc3-3',
    name: 'Natalie Chen'
  }, {
    id: 'lc3-4',
    name: 'Brian Tan'
  }, {
    id: 'lc3-5',
    name: 'Sophie Zhang'
  }]
};
const campaigns: Campaign[] = [{
  id: 'c1',
  contentType: 'Area Market Report',
  channel: 'Email',
  status: 'Completed',
  listName: 'Chatswood Owners 142 contacts',
  recipients: 142,
  sentDate: 'Sent Jan 12',
  openRate: 61,
  clickRate: 24,
  replies: 9
}, {
  id: 'c2',
  contentType: 'Cold Call',
  channel: 'Email',
  status: 'Completed',
  listName: 'Landlord Cold pool 38 contacts',
  recipients: 38,
  sentDate: 'Sent Jan 8',
  openRate: 44,
  clickRate: 11,
  replies: 2
}, {
  id: 'c3',
  contentType: 'Open Home Follow-up',
  channel: 'SMS',
  status: 'Completed',
  listName: 'Pymble Ave inspection 24 contacts',
  recipients: 24,
  sentDate: 'Sent Jan 19',
  openRate: 91,
  clickRate: null,
  replies: 5,
  linkedListing: '10/9 Pymble Avenue'
}, {
  id: 'c4',
  contentType: 'Area Market Report',
  channel: 'Email',
  status: 'Scheduled',
  listName: 'Gordon Owners 88 contacts',
  recipients: 88,
  sentDate: 'Scheduled Jan 28',
  openRate: null,
  clickRate: null,
  replies: null
}, {
  id: 'c5',
  contentType: 'Custom',
  channel: 'Email',
  status: 'Draft',
  listName: 'Not yet selected',
  recipients: 0,
  sentDate: 'Draft last edited 3h ago',
  openRate: null,
  clickRate: null,
  replies: null
}];
const initialMyLists: SavedList[] = [{
  id: 'll1',
  name: 'Chatswood Owners',
  contacts: 142,
  visibility: 'Private',
  lastUsed: 'last used Jan 12'
}, {
  id: 'll2',
  name: 'Gordon Owners',
  contacts: 88,
  visibility: 'Private',
  lastUsed: 'last used Jan 8'
}, {
  id: 'll3',
  name: 'Custom VIP',
  contacts: 14,
  visibility: 'Private',
  lastUsed: 'never sent'
}];
type ContentTypeMeta = {
  id: ContentType;
  icon: React.ReactNode;
  label: string;
  hint: string;
  recommendedChannel: Channel | 'User choice';
};
const contentTypeMeta: ContentTypeMeta[] = [{
  id: 'Area Market Report',
  icon: <BarChart2 size={16} />,
  label: 'Area Market Report',
  hint: 'Rec: Email',
  recommendedChannel: 'Email'
}, {
  id: 'Cold Call',
  icon: <Users size={16} />,
  label: 'Cold Call',
  hint: 'Rec: Email',
  recommendedChannel: 'Email'
}, {
  id: 'Open Home Follow-up',
  icon: <CalendarCheck size={16} />,
  label: 'Open Home',
  hint: 'Rec: SMS',
  recommendedChannel: 'SMS'
}, {
  id: 'Custom',
  icon: <Edit2 size={16} />,
  label: 'Custom',
  hint: 'Your choice',
  recommendedChannel: 'User choice'
}];
const contentTypeIcon = (ct: ContentType) => {
  const m = contentTypeMeta.find(x => x.id === ct);
  return m?.icon ?? <Edit2 size={14} />;
};
const contentTypeBadgeClass = (ct: ContentType): string => {
  switch (ct) {
    case 'Area Market Report':
      return 'bg-violet-50 text-violet-700 border-violet-200';
    case 'Cold Call':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Open Home Follow-up':
      return 'bg-sky-50 text-sky-700 border-sky-200';
    case 'Custom':
      return 'bg-gray-50 text-gray-700 border-gray-200';
  }
};
const statusBadgeClass = (s: Status): string => {
  switch (s) {
    case 'Active':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Scheduled':
      return 'bg-violet-50 text-violet-700 border-violet-200';
    case 'Completed':
      return 'bg-slate-100 text-slate-600 border-slate-200';
    case 'Draft':
      return 'bg-amber-50 text-amber-700 border-amber-200';
  }
};
const fmtMetric = (n: number | null, suffix = '%') => n == null ? '—' : `${n}${suffix}`;
const savedListOptions = [{
  id: 'opt1',
  label: 'Chatswood Owners',
  count: 142
}, {
  id: 'opt2',
  label: 'Gordon Owners',
  count: 88
}, {
  id: 'opt3',
  label: 'Landlord Cold pool',
  count: 38
}];
const getInitials = (name: string) => name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2);
const roleOptions = ['All', 'Landlord', 'Vendor', 'Buyer', 'Tenant'];
const suburbOptions = ['All', 'Chatswood', 'Gordon', 'Pymble', 'Turramurra', 'Wahroonga', 'Killara', 'Lane Cove', 'Parramatta'];
export const EMarketingPage = () => {
  const [newCampaignOpen, setNewCampaignOpen] = useState(false);
  const [manageListsOpen, setManageListsOpen] = useState(false);
  const [myLists, setMyLists] = useState<SavedList[]>(initialMyLists);
  const [newListPanelOpen, setNewListPanelOpen] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [selectedListId, setSelectedListId] = useState<string | null>(initialMyLists[0]?.id ?? null);
  const [editingListId, setEditingListId] = useState<string | null>(null);

  // Manage Lists — New List form filter/select state
  const [newListFilterRole, setNewListFilterRole] = useState<string>('Landlord');
  const [newListFilterSuburb, setNewListFilterSuburb] = useState<string>('Chatswood');
  const [newListSelectedContacts, setNewListSelectedContacts] = useState<Set<string>>(new Set(sampleRecipients.map(r => r.id)));
  const [newListRoleOpen, setNewListRoleOpen] = useState<boolean>(false);
  const [newListSuburbOpen, setNewListSuburbOpen] = useState<boolean>(false);
  const newListRoleRef = useRef<HTMLDivElement>(null);
  const newListSuburbRef = useRef<HTMLDivElement>(null);

  // Single-step Campaign state
  const [selectedContentType, setSelectedContentType] = useState<ContentType | null>(null);
  const [selectedChannel, setSelectedChannel] = useState<Channel>('Email');
  const [savedListId, setSavedListId] = useState<string>('opt1');
  const [composeSubject, setComposeSubject] = useState<string>('');
  const [composeBody, setComposeBody] = useState<string>('');
  const [aiBannerShow, setAiBannerShow] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [templateToast] = useState(false);
  const [editPreviewTab, setEditPreviewTab] = useState<EditPreviewTab>('edit');

  // New: recipients dual-selection state
  const [recipientGroupId, setRecipientGroupId] = useState<string>('');
  const [selectedGroupContacts, setSelectedGroupContacts] = useState<Set<string>>(new Set<string>());
  const [individualSearchSelected, setIndividualSearchSelected] = useState<Set<string>>(new Set());
  const [reportModalCampaign, setReportModalCampaign] = useState<Campaign | null>(null);
  const [contactSearchQuery, setContactSearchQuery] = useState<string>('');
  const [recipSearch, setRecipSearch] = useState<string>('');
  const [varPanelOpen, setVarPanelOpen] = useState<boolean>(true);
  const [mergeMenuOpen, setMergeMenuOpen] = useState<boolean>(false);
  const [manualVars, setManualVars] = useState<{
    property_address: string;
    suburb: string;
    date: string;
  }>({
    property_address: '',
    suburb: '',
    date: ''
  });
  const [fontSize, setFontSize] = useState<string>('14');
  const bodyTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [listDropdownOpen, setListDropdownOpen] = useState<boolean>(false);
  const listDropdownRef = useRef<HTMLDivElement | null>(null);
  const [manualToInput, setManualToInput] = useState<string>('');
  const [manualToEntries, setManualToEntries] = useState<Array<{
    id: string;
    value: string;
  }>>([]);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [attachedImages, setAttachedImages] = useState<File[]>([]);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const attachInputRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => {
    if (!listDropdownOpen) return;
    const handler = (e: MouseEvent) => {
      if (listDropdownRef.current && !listDropdownRef.current.contains(e.target as Node)) {
        setListDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [listDropdownOpen]);
  useEffect(() => {
    if (!newListRoleOpen) return;
    const handler = (e: MouseEvent) => {
      if (newListRoleRef.current && !newListRoleRef.current.contains(e.target as Node)) {
        setNewListRoleOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [newListRoleOpen]);
  useEffect(() => {
    if (!newListSuburbOpen) return;
    const handler = (e: MouseEvent) => {
      if (newListSuburbRef.current && !newListSuburbRef.current.contains(e.target as Node)) {
        setNewListSuburbOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [newListSuburbOpen]);
  const combinedSelected = useMemo(() => {
    const next = new Set<string>();
    selectedGroupContacts.forEach(id => next.add(id));
    individualSearchSelected.forEach(id => next.add(id));
    return next;
  }, [selectedGroupContacts, individualSearchSelected]);
  const selectedListOption = useMemo(() => savedListOptions.find(o => o.id === savedListId) ?? savedListOptions[0], [savedListId]);
  const finalRecipientCount = combinedSelected.size;
  const finalListName = selectedListOption.label;
  useEffect(() => {
    if (!selectedContentType) return;
    const meta = contentTypeMeta.find(m => m.id === selectedContentType);
    if (meta && meta.recommendedChannel !== 'User choice') {
      setSelectedChannel(meta.recommendedChannel);
    }
  }, [selectedContentType]);
  const resetWizard = () => {
    setSelectedContentType(null);
    setSelectedChannel('Email');
    setSavedListId('opt1');
    setComposeSubject('');
    setComposeBody('');
    setAiBannerShow(false);
    setEditPreviewTab('edit');
    setRecipientGroupId('');
    setSelectedGroupContacts(new Set<string>());
    setIndividualSearchSelected(new Set());
    setRecipSearch('');
    setVarPanelOpen(true);
    setMergeMenuOpen(false);
    setManualVars({
      property_address: '',
      suburb: '',
      date: ''
    });
  };
  const closeNewCampaign = () => {
    setNewCampaignOpen(false);
    setTimeout(resetWizard, 250);
  };
  const closeManageLists = () => {
    setManageListsOpen(false);
    setTimeout(() => {
      setNewListPanelOpen(false);
      setSelectedListId(initialMyLists[0]?.id ?? null);
      setNewListName('');
      setEditingListId(null);
      setNewListSelectedContacts(new Set(sampleRecipients.map(r => r.id)));
      setContactSearchQuery('');
    }, 200);
  };
  const handleAIDraft = () => {
    if (!selectedContentType) return;
    setAiLoading(true);
    setComposeSubject('');
    setComposeBody('');
    window.setTimeout(() => {
      if (selectedContentType === 'Area Market Report') {
        setComposeSubject('Chatswood Market Update - January 2025');
        setComposeBody('Hi {{name}},\n\nThe Chatswood market has seen strong activity over the past two weeks. [Market data will be auto-inserted here]\n\nBest regards,\n{{agent_name}}');
      } else if (selectedContentType === 'Cold Call') {
        setComposeSubject('Hello from your local specialist');
        setComposeBody('Hi {{name}},\n\nI hope this message finds you well. As a local specialist I wanted to reach out.\n\nWarm regards,\n{{agent_name}}');
      } else if (selectedContentType === 'Open Home Follow-up') {
        setComposeSubject('');
        setComposeBody('Hi {{name}}, thanks for visiting today! Happy to answer any questions. - {{agent_name}}');
      } else {
        setComposeSubject('');
        setComposeBody('');
      }
      setAiLoading(false);
      setAiBannerShow(true);
      window.setTimeout(() => setAiBannerShow(false), 2000);
    }, 700);
  };
  const handleCreateList = () => {
    if (!newListName.trim()) return;
    if (editingListId) {
      setMyLists(prev => prev.map(l => l.id === editingListId ? {
        ...l,
        name: newListName.trim(),
        contacts: newListSelectedContacts.size
      } : l));
      const editedId = editingListId;
      setEditingListId(null);
      setNewListPanelOpen(false);
      setSelectedListId(editedId);
      setNewListName('');
      setNewListSelectedContacts(new Set(sampleRecipients.map(r => r.id)));
      return;
    }
    const newEntry: SavedList = {
      id: `ll-${Date.now()}`,
      name: newListName.trim(),
      contacts: newListSelectedContacts.size,
      visibility: 'Private',
      lastUsed: 'never sent'
    };
    setMyLists(prev => [...prev, newEntry]);
    setNewListName('');
    setNewListPanelOpen(false);
    setNewListSelectedContacts(new Set(sampleRecipients.map(r => r.id)));
  };
  const previewBody = composeBody.replace(/\{\{name\}\}/g, 'Sample Recipient').replace(/\{\{agent_name\}\}/g, 'Sarah Li');
  const selectedListPreview = selectedListId ? myLists.find(l => l.id === selectedListId) : null;
  const selectedListPreviewContacts = selectedListId && listSampleContacts[selectedListId] ? listSampleContacts[selectedListId] : listSampleContacts['opt1'];
  const insertMergeTag = (tag: string) => {
    const ta = bodyTextareaRef.current;
    if (ta) {
      const start = ta.selectionStart ?? composeBody.length;
      const end = ta.selectionEnd ?? composeBody.length;
      const next = composeBody.slice(0, start) + tag + composeBody.slice(end);
      setComposeBody(next);
      requestAnimationFrame(() => {
        ta.focus();
        const pos = start + tag.length;
        ta.setSelectionRange(pos, pos);
      });
    } else {
      setComposeBody(prev => prev + tag);
    }
    setMergeMenuOpen(false);
  };
  return <main className="flex-1 overflow-y-auto bg-[#F4F5F9]">
    <div className="px-6 py-6 space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-bold text-[#1F0942] tracking-tight">eMarketing</h1>
          <p className="text-sm text-gray-500 mt-1">Pick a scenario, reach a contact group, and nurture relationships.</p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-start justify-between">
            <p className="text-xs font-medium text-gray-500">Campaigns Sent</p>
            <Send size={16} className="text-violet-500" />
          </div>
          <p className="text-3xl font-bold text-[#1F0942] mt-3 tracking-tight">185</p>
          <div className="flex items-center gap-1 mt-2 text-xs text-emerald-600 font-medium">
            <TrendingUp size={12} />
            <span>+12 this month</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-start justify-between">
            <p className="text-xs font-medium text-gray-500">Total Recipients</p>
            <Users size={16} className="text-violet-500" />
          </div>
          <p className="text-3xl font-bold text-[#1F0942] mt-3 tracking-tight tabular-nums">12,840</p>
          <div className="flex items-center gap-1 mt-2 text-xs text-emerald-600 font-medium">
            <TrendingUp size={12} />
            <span>+890 this week</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-start justify-between">
            <p className="text-xs font-medium text-gray-500">Avg Open Rate</p>
            <BarChart2 size={16} className="text-violet-500" />
          </div>
          <p className="text-3xl font-bold text-[#1F0942] mt-3 tracking-tight">58.4%</p>
          <p className="mt-2 text-xs text-emerald-600 font-medium">Above market avg</p>
        </div>
      </div>

      {/* Campaign list header + actions */}
      <div className="bg-white rounded-2xl shadow-sm">
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-gray-100 flex-wrap">
          <div>
            <h2 className="text-base font-bold text-[#1F0942]">Campaigns</h2>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setManageListsOpen(true)} className="text-sm font-medium px-4 py-2 rounded-xl border border-gray-200 text-[#1F0942] hover:bg-violet-50 hover:border-violet-300 transition-colors inline-flex items-center gap-2">
              <Users size={14} /> Manage Lists
            </button>
            <button onClick={() => setNewCampaignOpen(true)} className="text-sm font-medium px-4 py-2 rounded-xl bg-[#6C5CE7] text-white hover:bg-violet-700 transition-colors inline-flex items-center gap-2 shadow-sm">
              <Plus size={14} /> New Campaign
            </button>
          </div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-gray-100">
          {campaigns.map(c => {
            return <div key={c.id}>
              <div className="w-full text-left px-6 py-4 hover:bg-gray-50/60 transition-colors">
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2 shrink-0 min-w-0">
                    <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${contentTypeBadgeClass(c.contentType)}`}>
                      {contentTypeIcon(c.contentType)}
                      <span className="truncate max-w-[160px]">{c.contentType}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                      {c.channel === 'Email' ? <Mail size={11} /> : <MessageSquare size={11} />}
                      <span>{c.channel}</span>
                    </span>
                    <span className={`inline-flex items-center text-[11px] font-semibold px-2 py-1 rounded-full border ${statusBadgeClass(c.status)}`}>
                      {c.status}
                    </span>
                  </div>

                  <div className="flex-1 min-w-[180px]">
                    <p className="text-sm font-bold text-[#1F0942] truncate">{c.listName}</p>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      <p className="text-xs text-gray-500">{c.sentDate}</p>
                      {c.linkedListing && <span className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-gray-100 text-gray-600">
                        📍 {c.linkedListing}
                      </span>}
                    </div>
                  </div>

                  <div className="hidden md:flex items-center gap-6 shrink-0">
                    <div className="text-center w-14">
                      <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Open</p>
                      <p className="text-sm font-bold text-[#1F0942] tabular-nums">{fmtMetric(c.openRate)}</p>
                    </div>
                    <div className="text-center w-14">
                      <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Click</p>
                      <p className="text-sm font-bold text-[#1F0942] tabular-nums">{fmtMetric(c.clickRate)}</p>
                    </div>
                    <div className="text-center w-14">
                      <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wider">Replies</p>
                      <p className="text-sm font-bold text-[#1F0942] tabular-nums">{c.replies == null ? '—' : c.replies}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={e => {
                      e.stopPropagation();
                      setReportModalCampaign(c);
                    }} className="text-xs font-medium px-2.5 py-1.5 rounded-lg text-gray-600 hover:bg-violet-50 hover:text-violet-700 transition-colors inline-flex items-center gap-1 cursor-pointer">
                      <Eye size={12} /> View Report
                    </button>
                  </div>
                </div>
              </div>
            </div>;
          })}
        </div>
      </div>
    </div>

    {/* NEW CAMPAIGN MODAL */}
    <AnimatePresence>
      {newCampaignOpen && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} onClick={closeNewCampaign} className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
        <motion.div initial={{
          opacity: 0,
          scale: 0.96,
          y: 8
        }} animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }} exit={{
          opacity: 0,
          scale: 0.96,
          y: 8
        }} transition={{
          duration: 0.2,
          ease: [0.34, 1.56, 0.64, 1]
        }} onClick={e => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl w-[1240px] max-w-[calc(100vw-32px)] h-[840px] max-h-[calc(100vh-48px)] flex flex-col overflow-hidden">
          {/* HEADER */}
          <div className="flex items-center justify-between px-6 py-[18px] pb-[14px] border-b border-gray-200 shrink-0">
            <div>
              <h3 className="text-base font-semibold text-gray-900 tracking-tight">New Campaign</h3>
              <p className="text-xs text-gray-400 mt-0.5">Pick a scenario, set recipients and compose your message</p>
            </div>
            <button onClick={closeNewCampaign} className="w-[30px] h-[30px] rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors" aria-label="Close">
              <X size={14} strokeWidth={2} />
            </button>
          </div>

          {/* BODY GRID */}
          <div className="grid grid-cols-[310px_1fr] flex-1 min-h-0 overflow-hidden">

            {/* LEFT PANEL */}
            <div className="border-r border-gray-200 px-4 py-4 flex flex-col gap-4 overflow-y-auto">

              {/* Content Type */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.7px] text-gray-400 mb-2">Content Type</p>
                <div className="grid grid-cols-2 gap-[7px]">
                  {(() => {
                    const cards = [{
                      id: 'Area Market Report' as ContentType,
                      label: 'Area Market Report',
                      hint: 'Rec: Email',
                      icon: <Home size={14} />,
                      iconBg: 'bg-violet-50 text-violet-600'
                    }, {
                      id: 'Cold Call' as ContentType,
                      label: 'Cold Call',
                      hint: 'Rec: Email',
                      icon: <Phone size={14} />,
                      iconBg: 'bg-amber-50 text-amber-600'
                    }, {
                      id: 'Open Home Follow-up' as ContentType,
                      label: 'Open Home',
                      hint: 'Rec: SMS',
                      icon: <Calendar size={14} />,
                      iconBg: 'bg-emerald-50 text-emerald-600'
                    }, {
                      id: 'Custom' as ContentType,
                      label: 'Custom',
                      hint: 'Your choice',
                      icon: <Radio size={14} />,
                      iconBg: 'bg-gray-100 text-gray-500'
                    }];
                    const activeId = selectedContentType ?? 'Area Market Report';
                    return cards.map(card => {
                      const active = activeId === card.id;
                      return <button key={card.id} type="button" onClick={() => setSelectedContentType(card.id)} className={`border rounded-xl p-[10px] cursor-pointer flex flex-col gap-[5px] transition-all relative overflow-hidden text-left ${active ? 'border-violet-500 bg-violet-50' : 'border-gray-200 hover:border-violet-300 hover:bg-violet-50/50'}`}>
                          <div className={`w-7 h-7 rounded-md flex items-center justify-center ${card.iconBg}`}>
                            {card.icon}
                          </div>
                          <div className="text-xs font-medium text-gray-900 leading-tight">{card.label}</div>
                          <div className="text-[10px] text-gray-400">{card.hint}</div>
                          {active && <span className="absolute top-[7px] right-[7px] w-[7px] h-[7px] rounded-full bg-violet-500" />}
                        </button>;
                    });
                  })()}
                </div>
              </div>

              {/* Channel */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.7px] text-gray-400 mb-2">Channel</p>
                <div className="flex gap-[7px]">
                  {(['Email', 'SMS'] as Channel[]).map(ch => {
                    const active = selectedChannel === ch;
                    return <button key={ch} type="button" onClick={() => setSelectedChannel(ch)} className={`flex-1 h-[34px] rounded-lg border flex items-center justify-center gap-[5px] text-xs transition-all ${active ? 'bg-violet-50 border-violet-500 text-violet-700 font-medium' : 'bg-white border-gray-200 text-gray-700 font-[450] hover:bg-gray-50'}`}>
                        {ch === 'Email' ? <Mail size={12} /> : <MessageSquare size={12} />}
                        <span>{ch}</span>
                      </button>;
                  })}
                </div>
              </div>

              {/* Recipients */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.7px] text-gray-400 mb-2">Recipients</p>
                <div className="border border-gray-200 rounded-xl overflow-hidden flex flex-col">

                  {/* Group selector header */}
                  {(() => {
                    const currentOption = savedListOptions.find(o => o.id === recipientGroupId);
                    return <div className="relative px-[11px] py-[9px] bg-gray-50 border-b border-gray-200" ref={listDropdownRef}>
                        <div className="flex items-center justify-between gap-2">
                          <button type="button" onClick={() => setListDropdownOpen(o => !o)} className="flex-1 min-w-0 border border-gray-200 rounded-lg bg-white px-3 py-2 text-xs font-medium text-gray-900 flex items-center gap-2 cursor-pointer hover:border-violet-400 transition-colors">
                            <Users size={12} className="text-gray-500 shrink-0" />
                            <span className={`truncate flex-1 text-left ${currentOption ? '' : 'text-gray-400'}`}>{currentOption ? currentOption.label : 'Select a group...'}</span>
                            <ChevronDown size={12} className={`text-gray-400 shrink-0 transition-transform ${listDropdownOpen ? 'rotate-180' : ''}`} />
                          </button>
                          {selectedGroupContacts.size > 0 && <span className="bg-violet-50 text-violet-700 text-[10px] font-semibold px-[7px] py-[2px] rounded-full shrink-0">{selectedGroupContacts.size}</span>}
                        </div>
                        {listDropdownOpen && <div className="absolute top-full left-[11px] right-[11px] mt-1 z-20 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                            <div onClick={() => {
                          setRecipientGroupId('');
                          setSelectedGroupContacts(new Set<string>());
                          setListDropdownOpen(false);
                        }} className="px-3 py-2.5 text-xs font-medium text-gray-500 hover:bg-violet-50 cursor-pointer flex items-center justify-between border-b border-gray-100">
                              <span className="flex items-center gap-2 min-w-0">
                                <span className="truncate">— No group —</span>
                              </span>
                              {recipientGroupId === '' && <Check size={13} className="text-violet-600 shrink-0" />}
                            </div>
                            {savedListOptions.map(opt => {
                          const selected = opt.id === recipientGroupId;
                          return <div key={opt.id} onClick={() => {
                            setRecipientGroupId(opt.id);
                            setSavedListId(opt.id);
                            const contacts = listSampleContacts[opt.id] || [];
                            setSelectedGroupContacts(new Set(contacts.map(c => c.id)));
                            setListDropdownOpen(false);
                          }} className="px-3 py-2.5 text-xs font-medium text-gray-900 hover:bg-violet-50 cursor-pointer flex items-center justify-between">
                                  <span className="flex items-center gap-2 min-w-0">
                                    <Users size={12} className="text-gray-400 shrink-0" />
                                    <span className="truncate">{opt.label}</span>
                                    <span className="text-[10px] text-gray-400">· {opt.count}</span>
                                  </span>
                                  {selected && <Check size={13} className="text-violet-600 shrink-0" />}
                                </div>;
                        })}
                          </div>}
                      </div>;
                  })()}

                  {/* Search */}
                  <div className="flex items-center gap-[7px] px-[11px] py-[7px] border-b border-gray-200 bg-white">
                    <Search size={13} className="text-gray-400 shrink-0" />
                    <input value={recipSearch} onChange={e => setRecipSearch(e.target.value)} placeholder="Search recipients by name…" className="text-xs text-gray-900 border-none outline-none bg-transparent w-full placeholder:text-gray-300" />
                  </div>

                  {/* Recipient list — checkbox toggles individualSearchSelected */}
                  <div className="overflow-y-auto flex-1 max-h-[200px]">
                    {sampleRecipients.filter(r => r.name.toLowerCase().includes(recipSearch.trim().toLowerCase())).map(r => {
                      const checked = combinedSelected.has(r.id);
                      return <div key={r.id} onClick={() => {
                        setIndividualSearchSelected(prev => {
                          const next = new Set(prev);
                          if (next.has(r.id)) {
                            next.delete(r.id);
                          } else {
                            next.add(r.id);
                          }
                          return next;
                        });
                      }} className="flex items-center gap-2 px-[11px] py-[7px] cursor-pointer hover:bg-gray-50 transition-colors">
                            <div className={`w-[15px] h-[15px] rounded-[3px] border-[1.5px] flex items-center justify-center shrink-0 transition-all ${checked ? 'bg-violet-500 border-violet-500' : 'border-gray-300 bg-white'}`}>
                              {checked && <span className="w-2 h-1 border-l border-b border-white -translate-y-[1px] -rotate-45 block" />}
                            </div>
                            <div className="w-6 h-6 rounded-full bg-violet-50 text-violet-700 text-[9px] font-bold flex items-center justify-center shrink-0">
                              {getInitials(r.name)}
                            </div>
                            <span className="text-xs text-gray-900 flex-1 truncate">{r.name}</span>
                            <span className="text-[10px] text-gray-400 shrink-0">{r.role}</span>
                          </div>;
                    })}
                  </div>

                  {/* Footer */}
                  <div className="px-[11px] py-[7px] border-t border-gray-200 flex items-center justify-between bg-gray-50 shrink-0">
                    <span className="text-[11px] text-gray-500">{combinedSelected.size} selected</span>
                    <button type="button" onClick={() => {
                      setSelectedGroupContacts(new Set());
                      setIndividualSearchSelected(new Set());
                    }} className="text-[11px] font-medium text-violet-600 bg-none border-none cursor-pointer hover:underline">
                      Deselect all
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="flex flex-col overflow-hidden flex-1 min-h-0">

              {/* Recipient pills strip */}
              {(() => {
                const allPool = [...(listSampleContacts[recipientGroupId] || []), ...sampleRecipients.map(r => ({
                  id: r.id,
                  name: r.name
                }))];
                const seen = new Set<string>();
                const dedup = allPool.filter(p => {
                  if (seen.has(p.id)) return false;
                  seen.add(p.id);
                  return combinedSelected.has(p.id);
                });
                const shown = dedup.slice(0, 6);
                const extra = dedup.length - shown.length;
                return <div className="flex items-center gap-[5px] flex-wrap px-[18px] py-[10px] border-b border-gray-200 bg-gray-50 shrink-0">
                    <span className="text-[11px] text-gray-400 mr-[2px] whitespace-nowrap">To:</span>
                    {shown.length === 0 && <span className="text-[11px] text-gray-400 italic">No recipients selected</span>}
                    {shown.map(p => <span key={p.id} className="flex items-center gap-1 bg-violet-50 border border-violet-100 rounded-full py-[2px] pr-2 pl-1 text-[11px] text-violet-700 font-[450]">
                        <span className="w-4 h-4 rounded-full bg-violet-100 flex items-center justify-center text-[8px] font-bold text-violet-700">{getInitials(p.name)}</span>
                        <span>{p.name}</span>
                        <button type="button" onClick={() => {
                      setSelectedGroupContacts(prev => {
                        const next = new Set(prev);
                        next.delete(p.id);
                        return next;
                      });
                      setIndividualSearchSelected(prev => {
                        const next = new Set(prev);
                        next.delete(p.id);
                        return next;
                      });
                    }} className="text-violet-500 hover:text-violet-800" aria-label={`Remove ${p.name}`}>
                          <X size={10} />
                        </button>
                      </span>)}
                    {extra > 0 && <span className="text-[11px] text-gray-400">+{extra} more</span>}
                    {manualToEntries.map(entry => <span key={entry.id} className="flex items-center gap-1 bg-violet-50 border border-violet-100 rounded-full py-[2px] pr-2 pl-2 text-[11px] text-violet-700 font-[450]">
                        <span>{entry.value}</span>
                        <button type="button" onClick={() => setManualToEntries(prev => prev.filter(e => e.id !== entry.id))} className="text-violet-500 hover:text-violet-800" aria-label={`Remove ${entry.value}`}>
                          <X size={10} />
                        </button>
                      </span>)}
                    <input value={manualToInput} onChange={e => setManualToInput(e.target.value)} onKeyDown={e => {
                    if (e.key === ';' || e.key === 'Enter') {
                      e.preventDefault();
                      const trimmedValue = manualToInput.trim().replace(/;$/, '').trim();
                      if (!trimmedValue) return;
                      if (selectedChannel === 'Email' && !trimmedValue.includes('@')) return;
                      if (selectedChannel === 'SMS' && (trimmedValue.match(/\d/g) ?? []).length < 6) return;
                      setManualToEntries(prev => [...prev, {
                        id: Date.now().toString(),
                        value: trimmedValue
                      }]);
                      setManualToInput('');
                    }
                  }} placeholder={selectedChannel === 'Email' ? 'Type email and press ; or Enter' : 'Type phone and press ; or Enter'} className="flex-1 min-w-[160px] text-[11px] text-gray-900 border-none outline-none bg-transparent py-[2px]" />
                  </div>;
              })()}

              {/* Variables panel */}
              {(() => {
                const manualKeys: Array<{
                  key: keyof typeof manualVars;
                  tag: string;
                }> = [{
                  key: 'property_address',
                  tag: '{{property_address}}'
                }, {
                  key: 'suburb',
                  tag: '{{suburb}}'
                }, {
                  key: 'date',
                  tag: '{{date}}'
                }];
                const hasUnfilledManual = manualKeys.some(({
                  key,
                  tag
                }) => composeBody.includes(tag) && !manualVars[key].trim());
                return <div className="border-b border-gray-200 bg-white shrink-0">
                    <div className="flex items-center justify-between px-[18px] py-2 cursor-pointer" onClick={() => setVarPanelOpen(v => !v)}>
                      <div className="flex items-center gap-2">
                        <ScanLine size={13} className="text-gray-500" />
                        <span className="text-xs font-medium text-gray-700">Variables</span>
                        {hasUnfilledManual && <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-300 px-[7px] py-[1px] rounded-full font-medium">
                            Needs input
                          </span>}
                      </div>
                      <ChevronDown size={12} className={`text-gray-400 transition-transform ${varPanelOpen ? 'rotate-180' : ''}`} />
                    </div>
                    {varPanelOpen && <div className="px-[18px] pb-3 flex flex-col gap-[6px]">
                        {/* Auto vars */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-[11px] text-violet-600 bg-violet-50 px-2 py-1 rounded">{'{{name}}'}</span>
                          <span className="text-xs text-emerald-600">Auto · from contact</span>
                          <span className="text-[10px] bg-emerald-50 text-emerald-600 px-[7px] py-[2px] rounded-full font-medium">Auto</span>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-[11px] text-violet-600 bg-violet-50 px-2 py-1 rounded">{'{{agent_name}}'}</span>
                          <span className="text-xs text-emerald-600">Auto · Admin</span>
                          <span className="text-[10px] bg-emerald-50 text-emerald-600 px-[7px] py-[2px] rounded-full font-medium">Auto</span>
                        </div>
                        {/* Manual vars */}
                        {manualKeys.map(({
                      key,
                      tag
                    }) => {
                      const inBody = composeBody.includes(tag);
                      const empty = !manualVars[key].trim();
                      const highlight = inBody && empty;
                      return <div key={key} className="flex items-center gap-2">
                              <span className="font-mono text-[11px] text-violet-600 bg-violet-50 px-2 py-1 rounded whitespace-nowrap">{tag}</span>
                              <input value={manualVars[key]} onChange={e => setManualVars(prev => ({
                          ...prev,
                          [key]: e.target.value
                        }))} placeholder={`Enter ${key.replace('_', ' ')}`} className={`h-7 border rounded-md text-xs px-[9px] outline-none w-full focus:border-violet-500 ${highlight ? 'border-amber-300 bg-amber-50' : 'border-gray-200'}`} />
                            </div>;
                    })}
                      </div>}
                  </div>;
              })()}

              {/* Edit / Preview tabs + (optional) SMS Merge Tag */}
              <div className="flex items-center justify-between px-[18px] py-[9px] border-b border-gray-200 shrink-0">
                <div className="flex items-center gap-[2px]">
                  {(['edit', 'preview'] as EditPreviewTab[]).map(t => {
                    const active = editPreviewTab === t;
                    return <button key={t} type="button" onClick={() => setEditPreviewTab(t)} className={`text-xs py-[6px] px-[14px] rounded-md transition-colors ${active ? 'text-violet-600 font-medium bg-violet-50' : 'text-gray-400 font-[450] hover:text-gray-700'}`}>
                        {t === 'edit' ? 'Edit' : 'Preview'}
                      </button>;
                  })}
                </div>
                {selectedChannel === 'SMS' && <div className="relative">
                  <button type="button" onClick={() => setMergeMenuOpen(o => !o)} className="h-[26px] px-[9px] border border-gray-200 rounded-md font-mono text-[10px] text-violet-600 bg-white hover:bg-violet-50 hover:border-violet-300 transition-all flex items-center gap-1">
                    <span>Merge tag</span>
                    <ChevronDown size={10} />
                  </button>
                  {mergeMenuOpen && <div className="absolute right-0 top-[30px] z-10 bg-white border border-gray-200 rounded-md shadow-lg py-1 min-w-[180px]">
                    {['{{name}}', '{{agent_name}}', '{{property_address}}', '{{suburb}}', '{{date}}'].map(tag => <button key={tag} type="button" onClick={() => insertMergeTag(tag)} className="block w-full text-left px-3 py-1.5 font-mono text-[11px] text-violet-600 hover:bg-violet-50">
                      {tag}
                    </button>)}
                  </div>}
                </div>}
              </div>

              {/* Subject row (Email only) */}
              {selectedChannel === 'Email' && <div className="flex items-center px-[18px] border-b border-gray-200 shrink-0">
                  <span className="text-[11px] text-gray-400 whitespace-nowrap pr-[10px] py-[10px] font-[450]">Subject</span>
                  <input value={composeSubject} onChange={e => setComposeSubject(e.target.value)} placeholder="Email subject" className="flex-1 border-none outline-none text-[13px] text-gray-900 bg-transparent py-[10px]" />
                </div>}

              {/* Toolbar (Email + Edit) */}
              {selectedChannel === 'Email' && editPreviewTab === 'edit' && <div className="flex items-center gap-[1px] px-[14px] py-[6px] border-b border-gray-200 flex-wrap bg-gray-50 shrink-0 relative">
                  <select value={fontSize} onChange={e => setFontSize(e.target.value)} className="h-7 px-2 border border-gray-200 rounded-md text-[11px] text-gray-700 bg-white outline-none">
                    <option value="12">12</option>
                    <option value="14">14</option>
                    <option value="16">16</option>
                    <option value="18">18</option>
                    <option value="20">20</option>
                  </select>
                  <span className="w-[1px] h-[18px] bg-gray-200 mx-[5px]" />
                  <button type="button" className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center"><Bold size={13} /></button>
                  <button type="button" className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center"><Italic size={13} /></button>
                  <button type="button" className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center"><Underline size={13} /></button>
                  <button type="button" className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center"><Strikethrough size={13} /></button>
                  <span className="w-[1px] h-[18px] bg-gray-200 mx-[5px]" />
                  <button type="button" className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center"><AlignLeft size={13} /></button>
                  <button type="button" className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center"><AlignCenter size={13} /></button>
                  <span className="w-[1px] h-[18px] bg-gray-200 mx-[5px]" />
                  <button type="button" className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center"><List size={13} /></button>
                  <button type="button" className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center"><ListOrdered size={13} /></button>
                  <span className="w-[1px] h-[18px] bg-gray-200 mx-[5px]" />
                  <button type="button" className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center"><LinkIcon size={13} /></button>
                  <button type="button" onClick={() => imageInputRef.current?.click()} className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center" aria-label="Insert image"><ImageIcon size={13} /></button>
                  <button type="button" onClick={() => attachInputRef.current?.click()} className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center" aria-label="Attach file"><Paperclip size={13} /></button>
                  <button type="button" className="w-7 h-7 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 flex items-center justify-center"><Minus size={13} /></button>

                  <div className="ml-auto relative">
                    <button type="button" onClick={() => setMergeMenuOpen(o => !o)} className="h-[26px] px-[9px] border border-gray-200 rounded-md font-mono text-[10px] text-violet-600 bg-white hover:bg-violet-50 hover:border-violet-300 transition-all flex items-center gap-1">
                      <span>Merge tag</span>
                      <ChevronDown size={10} />
                    </button>
                    {mergeMenuOpen && <div className="absolute right-0 top-[30px] z-10 bg-white border border-gray-200 rounded-md shadow-lg py-1 min-w-[180px]">
                        {['{{name}}', '{{agent_name}}', '{{property_address}}', '{{suburb}}', '{{date}}'].map(tag => <button key={tag} type="button" onClick={() => insertMergeTag(tag)} className="block w-full text-left px-3 py-1.5 font-mono text-[11px] text-violet-600 hover:bg-violet-50">
                            {tag}
                          </button>)}
                      </div>}
                  </div>
                </div>}

              {/* Editor area */}
              <div className="flex-1 overflow-hidden flex flex-col min-h-0">
                {editPreviewTab === 'edit' ? <textarea ref={bodyTextareaRef} value={composeBody} onChange={e => setComposeBody(e.target.value)} placeholder={selectedChannel === 'SMS' ? 'SMS message body (160 chars recommended)' : 'Email body — use {{name}}, {{agent_name}}, {{property_address}}, {{suburb}}, {{date}} as merge tags'} className="flex-1 resize-none border-none outline-none px-[22px] py-[18px] text-[13px] leading-[1.8] text-gray-900 font-mono min-h-0 bg-white" /> : <div className="flex-1 overflow-y-auto px-[22px] py-[18px] bg-gray-50">
                    <div className="max-w-[560px] mx-auto bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                      {selectedChannel === 'Email' && composeSubject && <p className="text-sm font-semibold text-gray-900 mb-3 pb-3 border-b border-gray-100">{composeSubject}</p>}
                      <p className="text-[13px] leading-[1.8] text-gray-800 whitespace-pre-wrap">
                        {previewBody || <span className="text-gray-400 italic">No message body yet.</span>}
                      </p>
                    </div>
                  </div>}
              </div>

              {/* Editor footer */}
              <input ref={imageInputRef} type="file" accept="image/*" multiple className="hidden" onChange={e => {
                const files = e.target.files ? Array.from(e.target.files) : [];
                if (files.length) setAttachedImages(prev => [...prev, ...files]);
                if (e.target) e.target.value = '';
              }} />
              <input ref={attachInputRef} type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.zip" multiple className="hidden" onChange={e => {
                const files = e.target.files ? Array.from(e.target.files) : [];
                if (files.length) setAttachedFiles(prev => [...prev, ...files]);
                if (e.target) e.target.value = '';
              }} />
              {(attachedImages.length > 0 || attachedFiles.length > 0) && <div className="flex items-center gap-[6px] flex-wrap px-[18px] py-[7px] border-t border-gray-200 bg-white shrink-0">
                {attachedImages.map((f, idx) => <span key={`img-${idx}-${f.name}`} className="inline-flex items-center gap-1 bg-violet-50 border border-violet-100 rounded-md px-2 py-[3px] text-[11px] text-violet-700 font-[450] max-w-[200px]">
                    <ImageIcon size={10} className="shrink-0" />
                    <span className="truncate">{f.name}</span>
                    <button type="button" onClick={() => setAttachedImages(prev => prev.filter((_, i) => i !== idx))} className="text-violet-500 hover:text-violet-800 shrink-0" aria-label={`Remove ${f.name}`}>
                      <X size={10} />
                    </button>
                  </span>)}
                {attachedFiles.map((f, idx) => <span key={`att-${idx}-${f.name}`} className="inline-flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-md px-2 py-[3px] text-[11px] text-gray-700 font-[450] max-w-[200px]">
                    <Paperclip size={10} className="shrink-0" />
                    <span className="truncate">{f.name}</span>
                    <button type="button" onClick={() => setAttachedFiles(prev => prev.filter((_, i) => i !== idx))} className="text-gray-400 hover:text-gray-700 shrink-0" aria-label={`Remove ${f.name}`}>
                      <X size={10} />
                    </button>
                  </span>)}
              </div>}
              <div className="flex items-center px-[18px] py-[7px] border-t border-gray-200 bg-gray-50 shrink-0">
                <span className="text-[10px] text-gray-400 font-mono">
                  {composeBody.trim() ? composeBody.trim().split(/\s+/).length : 0} words · {composeBody.length} chars · {finalRecipientCount} recipients · {finalListName}
                </span>
                <div className="ml-auto flex items-center gap-[7px]">
                  {selectedContentType !== 'Custom' && <button type="button" onClick={handleAIDraft} disabled={!selectedContentType || aiLoading} className="flex items-center gap-[5px] h-[26px] px-[11px] rounded-md bg-violet-600 border-none text-white text-[11px] font-medium cursor-pointer hover:opacity-90 disabled:opacity-40">
                    <Sparkles size={11} />
                    <span>{aiLoading ? 'Drafting…' : 'AI Draft'}</span>
                  </button>}
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-between px-[22px] py-3 border-t border-gray-200 bg-white shrink-0">
            <div />
            <div className="flex items-center gap-[7px]">
              <button type="button" onClick={closeNewCampaign} className="h-[34px] px-[14px] rounded-lg bg-transparent border border-gray-200 text-gray-700 text-xs font-medium hover:bg-gray-50">
                Cancel
              </button>
              <button type="button" onClick={closeNewCampaign} className="h-[34px] px-[14px] rounded-lg bg-transparent border border-gray-200 text-gray-700 text-xs font-medium hover:bg-gray-50">
                Save as Draft
              </button>
              <button type="button" onClick={closeNewCampaign} className="h-[34px] px-[14px] rounded-lg bg-violet-500 border border-violet-600 text-white text-xs font-medium hover:bg-violet-600 flex items-center gap-[5px]">
                <Send size={13} />
                <span>Send Now</span>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>

    {/* CAMPAIGN REPORT MODAL */}
    <AnimatePresence>
      {reportModalCampaign && <React.Fragment>
        <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => setReportModalCampaign(null)} className="fixed inset-0 z-[55]" style={{
          backgroundColor: 'rgba(0,0,0,0.4)'
        }} />
        <motion.div initial={{
          opacity: 0,
          scale: 0.97,
          y: 12
        }} animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }} exit={{
          opacity: 0,
          scale: 0.97,
          y: 12
        }} transition={{
          duration: 0.2
        }} className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[56] w-full max-w-[700px] max-h-[85vh] mx-4 bg-white rounded-[12px] shadow-2xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between px-6 py-4 border-b border-gray-100 shrink-0 gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-bold text-[#1F0942] truncate">{reportModalCampaign.contentType}</h3>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                  {reportModalCampaign.channel === 'Email' ? <Mail size={10} /> : <MessageSquare size={10} />}
                  <span>{reportModalCampaign.channel}</span>
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">{reportModalCampaign.sentDate}</p>
            </div>
            <button onClick={() => setReportModalCampaign(null)} className="text-gray-400 hover:text-[#1F0942] shrink-0">
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Recipients</p>
                <p className="text-xl font-bold text-[#1F0942] mt-1 tabular-nums">{reportModalCampaign.recipients}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Open Rate</p>
                <p className="text-xl font-bold text-[#1F0942] mt-1 tabular-nums">{fmtMetric(reportModalCampaign.openRate)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Click Rate</p>
                <p className="text-xl font-bold text-[#1F0942] mt-1 tabular-nums">{fmtMetric(reportModalCampaign.clickRate)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">Replies</p>
                <p className="text-xl font-bold text-[#1F0942] mt-1 tabular-nums">{reportModalCampaign.replies == null ? '—' : reportModalCampaign.replies}</p>
              </div>
            </div>

            {/* Sent Content */}
            <section>
              <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Sent Content</p>
              <div className="border border-gray-100 rounded-xl overflow-hidden">
                <div className="bg-gray-50/70 px-4 py-2.5 border-b border-gray-100 space-y-1">
                  <div className="flex items-center gap-2 text-[11px] text-gray-500">
                    <span className="font-semibold w-16">Channel:</span>
                    <span>{reportModalCampaign.channel}</span>
                  </div>
                  {reportModalCampaign.channel === 'Email' && <div className="flex items-center gap-2 text-[11px] text-gray-500">
                    <span className="font-semibold w-16">Subject:</span>
                    <span className="font-medium text-[#1F0942]">January Market Update — Chatswood</span>
                  </div>}
                </div>
                <div className="px-4 py-4 bg-white">
                  <p className="text-sm text-[#3A2B6B] leading-relaxed whitespace-pre-line">
                    {`Dear {{name}},

Here is the January market update for Chatswood. Over the past four weeks we've seen median house prices firm by 1.8%, with three landmark sales above $3.2M and auction clearance settling around 72%. Days on market are also tightening — most quality listings are now selling within 28 days.

What's driving this? A mix of returning local upgraders, steady offshore enquiry, and a thinner supply of A-grade family homes. If you've been considering your next move — whether selling, upsizing, or reviewing the value of your current home — now is a good window to have a conversation.

I'd be happy to share a more detailed street-level comparison for your address. Just hit reply, or call me anytime.

Warm regards,
Sarah Li`}
                  </p>
                </div>
              </div>
            </section>

            {/* Recipients */}
            <section>
              <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Recipients</p>
              <div className="border border-gray-100 rounded-xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-[11px] font-semibold uppercase tracking-wider text-gray-500 border-b border-gray-100 bg-gray-50/50">
                      <th className="py-2 px-3">Name</th>
                      <th className="py-2 px-3">Role</th>
                      <th className="py-2 px-3 text-center">Opened</th>
                      <th className="py-2 px-3 text-center">Clicked</th>
                      <th className="py-2 px-3 text-center">Replied</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleRecipients.slice(0, 6).map((r, idx) => {
                      const opened = idx !== 2 && idx !== 5;
                      const clicked = idx === 0 || idx === 3;
                      const replied = idx === 0;
                      return <tr key={r.id} className="border-b border-gray-50 last:border-0">
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-violet-100 text-violet-700 text-[10px] font-bold flex items-center justify-center shrink-0">
                              {getInitials(r.name)}
                            </div>
                            <span className="text-xs font-medium text-[#1F0942]">{r.name}</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">{r.role}</span>
                        </td>
                        <td className="py-2.5 px-3 text-center">{opened ? <span className="text-emerald-600">✓</span> : <span className="text-gray-300">—</span>}</td>
                        <td className="py-2.5 px-3 text-center">{clicked ? <span className="text-emerald-600">✓</span> : <span className="text-gray-300">—</span>}</td>
                        <td className="py-2.5 px-3 text-center">{replied ? <span className="text-emerald-600">✓</span> : <span className="text-gray-300">—</span>}</td>
                      </tr>;
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end shrink-0">
            <button onClick={() => setReportModalCampaign(null)} className="text-sm font-semibold px-4 py-2 rounded-lg bg-[#1F0942] text-white hover:bg-[#2C1463] transition-colors">
              Close
            </button>
          </div>
        </motion.div>
      </React.Fragment>}
    </AnimatePresence>

    {/* MANAGE LISTS */}
    <AnimatePresence>
      {manageListsOpen && <React.Fragment>
        <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={closeManageLists} className="fixed inset-0 z-40" style={{
          backgroundColor: 'rgba(0,0,0,0.4)'
        }} />
        <motion.div initial={{
          opacity: 0,
          scale: 0.97,
          y: 12
        }} animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }} exit={{
          opacity: 0,
          scale: 0.97,
          y: 12
        }} transition={{
          duration: 0.2
        }} className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[960px] h-[580px] mx-4 flex flex-col overflow-hidden rounded-2xl shadow-2xl bg-white">
          {/* Body: split LEFT/RIGHT */}
          <div className="flex flex-1 min-h-0">
            {/* LEFT panel */}
            <div className="w-[320px] shrink-0 border-r border-gray-100 flex flex-col min-h-0">
              <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
                <h3 className="text-base font-bold text-[#1F0942]">Manage Lists</h3>
                <button onClick={closeManageLists} className="text-gray-400 hover:text-[#1F0942]">
                  <X size={18} />
                </button>
              </div>

              <div className="px-4 py-3">
                <button onClick={() => {
                  setNewListPanelOpen(true);
                  setSelectedListId(null);
                  setEditingListId(null);
                  setNewListName('');
                  setNewListSelectedContacts(new Set(sampleRecipients.map(r => r.id)));
                }} className="w-full h-10 text-sm font-semibold px-3 rounded-lg bg-[#6C5CE7] text-white hover:bg-violet-700 transition-colors inline-flex items-center justify-center gap-1.5 shadow-sm">
                  <Plus size={14} /> New List
                </button>
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
                {myLists.map(l => {
                  const active = selectedListId === l.id;
                  return <button key={l.id} onClick={() => {
                    setSelectedListId(l.id);
                    setNewListPanelOpen(false);
                  }} className={`w-full text-left min-h-[72px] py-4 px-4 flex items-start gap-3 transition-colors ${active ? 'bg-violet-50 border-l-2 border-violet-500' : 'hover:bg-gray-50'}`}>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#1F0942] truncate">{l.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{l.contacts} contacts</p>
                      <p className="text-[10px] text-gray-400 mt-1">{l.lastUsed}</p>
                    </div>
                  </button>;
                })}
              </div>
            </div>

            {/* RIGHT panel */}
            <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
              {newListPanelOpen ? <React.Fragment>
                <div className="px-6 py-5 border-b border-gray-100 shrink-0">
                  <h4 className="text-sm font-bold text-[#1F0942]">{editingListId ? 'Edit List' : 'New List'}</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5">{editingListId ? 'Edit the list name and contacts.' : 'Name your list and add contacts.'}</p>
                </div>
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                  <div>
                    <p className="text-[11px] font-medium text-gray-600 mb-1">List name</p>
                    <input autoFocus value={newListName} onChange={e => setNewListName(e.target.value)} placeholder="List name" className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Add Contacts</p>

                    {/* Name search */}
                    <div className="relative mb-2">
                      <Search size={14} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input value={contactSearchQuery} onChange={e => setContactSearchQuery(e.target.value)} placeholder="Search by name..." className="w-full border border-gray-200 rounded-lg pl-9 pr-8 py-2 text-sm focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-100" />
                      {contactSearchQuery && <button onClick={() => setContactSearchQuery('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#1F0942]" aria-label="Clear search">
                        <X size={14} />
                      </button>}
                    </div>

                    <div className="bg-gray-50/60 rounded-lg p-3 space-y-2 mb-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {/* Role custom dropdown */}
                        <div>
                          <p className="text-[10px] font-medium text-gray-500 mb-1">Role</p>
                          <div className="relative" ref={newListRoleRef}>
                            <button type="button" onClick={() => setNewListRoleOpen(o => !o)} className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium border border-gray-200 rounded-lg bg-white hover:border-violet-400 transition-colors cursor-pointer focus:outline-none">
                              <span className="text-gray-900">{newListFilterRole}</span>
                              <ChevronDown size={12} className={`text-gray-400 transition-transform ${newListRoleOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {newListRoleOpen && <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                              {roleOptions.map(r => {
                                const selected = r === newListFilterRole;
                                return <div key={r} onClick={() => {
                                  setNewListFilterRole(r);
                                  setNewListRoleOpen(false);
                                }} className="px-3 py-2.5 text-xs font-medium text-gray-900 hover:bg-violet-50 cursor-pointer flex items-center justify-between">
                                  <span>{r}</span>
                                  {selected && <Check size={13} className="text-violet-600" />}
                                </div>;
                              })}
                            </div>}
                          </div>
                        </div>
                        {/* Suburb custom dropdown */}
                        <div>
                          <p className="text-[10px] font-medium text-gray-500 mb-1">Suburb</p>
                          <div className="relative" ref={newListSuburbRef}>
                            <button type="button" onClick={() => setNewListSuburbOpen(o => !o)} className="w-full flex items-center justify-between px-3 py-2 text-xs font-medium border border-gray-200 rounded-lg bg-white hover:border-violet-400 transition-colors cursor-pointer focus:outline-none">
                              <span className="text-gray-900">{newListFilterSuburb}</span>
                              <ChevronDown size={12} className={`text-gray-400 transition-transform ${newListSuburbOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {newListSuburbOpen && <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden max-h-[220px] overflow-y-auto">
                              {suburbOptions.map(s => {
                                const selected = s === newListFilterSuburb;
                                return <div key={s} onClick={() => {
                                  setNewListFilterSuburb(s);
                                  setNewListSuburbOpen(false);
                                }} className="px-3 py-2.5 text-xs font-medium text-gray-900 hover:bg-violet-50 cursor-pointer flex items-center justify-between">
                                  <span>{s}</span>
                                  {selected && <Check size={13} className="text-violet-600" />}
                                </div>;
                              })}
                            </div>}
                          </div>
                        </div>
                      </div>
                    </div>

                    {(() => {
                      const q = contactSearchQuery.trim().toLowerCase();
                      const filteredNewListContacts = sampleRecipients.filter(r => {
                        if (newListFilterRole !== 'All' && r.role !== newListFilterRole) return false;
                        if (newListFilterSuburb !== 'All' && r.suburb !== newListFilterSuburb) return false;
                        if (q && !r.name.toLowerCase().includes(q)) return false;
                        return true;
                      });
                      return <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <div className="bg-gray-50 px-3 py-1.5 border-b border-gray-200 flex items-center justify-between">
                        <span className="text-[11px] text-gray-600">
                          <span className="font-semibold text-[#1F0942]">{newListSelectedContacts.size} selected</span>
                          <span> / {FILTER_TOTAL} total</span>
                        </span>
                        <button onClick={() => {
                            if (newListSelectedContacts.size === sampleRecipients.length) {
                              setNewListSelectedContacts(new Set());
                            } else {
                              setNewListSelectedContacts(new Set(sampleRecipients.map(r => r.id)));
                            }
                          }} className="text-[11px] font-medium text-violet-600 hover:text-violet-800">
                          {newListSelectedContacts.size === sampleRecipients.length ? 'Deselect all' : 'Select all'}
                        </button>
                      </div>
                      <div className="max-h-[220px] overflow-y-auto divide-y divide-gray-50">
                        {filteredNewListContacts.length === 0 ? <p className="text-sm text-gray-400 text-center py-6">No contacts found</p> : filteredNewListContacts.map(r => {
                            const checked = newListSelectedContacts.has(r.id);
                            return <div key={r.id} onClick={() => {
                              setNewListSelectedContacts(prev => {
                                const next = new Set(prev);
                                if (next.has(r.id)) next.delete(r.id);else next.add(r.id);
                                return next;
                              });
                            }} className="flex items-center gap-2 px-3 py-1.5 hover:bg-violet-50/30 cursor-pointer">
                            <input type="checkbox" readOnly checked={checked} className="accent-violet-600 w-3.5 h-3.5 shrink-0" />
                            <div className="w-6 h-6 rounded-full bg-violet-100 text-violet-700 text-[10px] font-bold flex items-center justify-center shrink-0">
                              {getInitials(r.name)}
                            </div>
                            <span className="text-xs font-medium text-[#1F0942] flex-1 truncate">{r.name}</span>
                            <span className="text-[9px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full">{r.role}</span>
                          </div>;
                          })}
                      </div>
                    </div>;
                    })()}
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between gap-2 shrink-0">
                  <button onClick={() => {
                    setNewListPanelOpen(false);
                    setNewListName('');
                    setEditingListId(null);
                  }} className="text-xs font-medium px-3 py-1.5 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
                    Cancel
                  </button>
                  <button onClick={handleCreateList} disabled={!newListName.trim()} className="text-xs font-semibold px-4 py-1.5 rounded-lg bg-[#6C5CE7] text-white hover:bg-violet-700 transition-colors disabled:opacity-40">
                    {editingListId ? 'Save Changes' : 'Create List'}
                  </button>
                </div>
              </React.Fragment> : selectedListPreview ? <React.Fragment>
                <div className="px-6 py-5 border-b border-gray-100 shrink-0 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="text-lg font-bold text-[#1F0942] truncate">{selectedListPreview.name}</h4>
                    <p className="text-xs text-gray-500 mt-1">{selectedListPreview.contacts} contacts · {selectedListPreview.visibility} · {selectedListPreview.lastUsed}</p>
                  </div>
                  <button onClick={() => {
                    if (!selectedListPreview) return;
                    setEditingListId(selectedListPreview.id);
                    setNewListPanelOpen(true);
                    setNewListName(selectedListPreview.name);
                    const presetContacts = selectedListId && listSampleContacts[selectedListId] ? listSampleContacts[selectedListId].map(c => c.id) : sampleRecipients.map(r => r.id);
                    setNewListSelectedContacts(new Set(presetContacts));
                  }} className="text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-[#1F0942] hover:bg-violet-50 hover:border-violet-300 transition-colors inline-flex items-center gap-1.5 shrink-0">
                    <Edit2 size={11} /> Edit
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto px-6 py-5">
                  <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Contacts preview</p>
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="divide-y divide-gray-50">
                      {selectedListPreviewContacts.map(c => <div key={c.id} className="flex items-center gap-2 px-3 py-3.5">
                        <div className="w-7 h-7 rounded-full bg-violet-100 text-violet-700 text-[10px] font-bold flex items-center justify-center shrink-0">
                          {getInitials(c.name)}
                        </div>
                        <span className="text-sm font-medium text-[#1F0942]">{c.name}</span>
                      </div>)}
                    </div>
                  </div>
                </div>
              </React.Fragment> : <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
                <Users size={32} className="text-gray-300 mb-3" />
                <p className="text-sm font-medium text-gray-400">Select a list to preview contacts</p>
              </div>}
            </div>
          </div>
        </motion.div>
      </React.Fragment>}
    </AnimatePresence>

    {/* Template saved toast */}
    <AnimatePresence>
      {templateToast && <motion.div initial={{
        opacity: 0,
        y: 16
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0,
        y: 16
      }} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-[#1F0942] text-white text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg inline-flex items-center gap-2">
        <CheckCircle2 size={14} className="text-emerald-300" /> Template saved
      </motion.div>}
    </AnimatePresence>
  </main>;
};