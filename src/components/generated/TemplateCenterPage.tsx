import React, { useState } from 'react';
import { Search, Plus, Eye, Pencil, Trash2, ChevronDown, ChevronLeft, ChevronRight, Bold, Italic, Underline, Link, Smile, MoreHorizontal, Send, X, Monitor, Smartphone, Mail, MessageSquare, Copy, AlignLeft, AlignCenter, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
type TemplateTab = 'Email Template' | 'SMS Template';
type EditorTab = 'Email Editor' | 'SMS Editor' | 'Preview';
type PreviewMode = 'Desktop' | 'Mobile';
type TemplateCategory = 'Market Update' | 'Property Alert' | 'Follow Up' | 'Welcome' | 'Newsletter';
type ViewMode = 'list' | 'edit' | 'create-email' | 'create-sms';
type Template = {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  creator: string;
  creatorInitials: string;
  lastUpdated: string;
  type: 'email' | 'sms';
};
type Placeholder = {
  id: string;
  label: string;
};
const CATEGORIES: TemplateCategory[] = ['Market Update', 'Property Alert', 'Follow Up', 'Welcome', 'Newsletter'];
const CATEGORY_COLORS: Record<TemplateCategory, string> = {
  'Market Update': 'bg-gray-100 text-gray-700',
  'Property Alert': 'bg-violet-100 text-violet-700',
  'Follow Up': 'bg-blue-100 text-blue-700',
  'Welcome': 'bg-emerald-100 text-emerald-700',
  'Newsletter': 'bg-amber-100 text-amber-700'
};
const PLACEHOLDERS: Placeholder[] = [{
  id: 'ph-1',
  label: 'Client Name'
}, {
  id: 'ph-2',
  label: 'Property Name'
}, {
  id: 'ph-3',
  label: 'Quarter'
}, {
  id: 'ph-4',
  label: 'Lease Rate'
}, {
  id: 'ph-5',
  label: 'Quarterly Growth'
}];
const EMAIL_TEMPLATES: Template[] = [{
  id: 'et-1',
  name: 'Market Overview',
  description: 'Quarterly performance summary',
  category: 'Market Update',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'email'
}, {
  id: 'et-2',
  name: 'New Listing Alert',
  description: 'Notify buyers of new properties',
  category: 'Property Alert',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'email'
}, {
  id: 'et-3',
  name: 'Follow Up Message',
  description: 'Post-inspection follow up email',
  category: 'Follow Up',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'email'
}, {
  id: 'et-4',
  name: 'Welcome Package',
  description: 'Onboarding new client welcome',
  category: 'Welcome',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'email'
}, {
  id: 'et-5',
  name: 'Monthly Newsletter',
  description: 'Monthly market newsletter blast',
  category: 'Newsletter',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'email'
}, {
  id: 'et-6',
  name: 'Market Performance',
  description: 'Q3 leasing business report',
  category: 'Market Update',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'email'
}, {
  id: 'et-7',
  name: 'Investor Update',
  description: 'Portfolio growth summary',
  category: 'Market Update',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'email'
}];
const SMS_TEMPLATES: Template[] = [{
  id: 'st-1',
  name: 'Market Overview',
  description: 'Quick SMS market summary',
  category: 'Market Update',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'sms'
}, {
  id: 'st-2',
  name: 'Open Home Reminder',
  description: 'SMS reminder for open homes',
  category: 'Property Alert',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'sms'
}, {
  id: 'st-3',
  name: 'Follow Up SMS',
  description: 'Quick follow up after viewing',
  category: 'Follow Up',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'sms'
}, {
  id: 'st-4',
  name: 'Welcome SMS',
  description: 'New client welcome message',
  category: 'Welcome',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'sms'
}, {
  id: 'st-5',
  name: 'Market Pulse',
  description: 'Weekly market pulse update',
  category: 'Market Update',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'sms'
}, {
  id: 'st-6',
  name: 'Lease Renewal',
  description: 'Lease renewal reminder SMS',
  category: 'Property Alert',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'sms'
}, {
  id: 'st-7',
  name: 'Appraisal Offer',
  description: 'Free appraisal offer SMS',
  category: 'Follow Up',
  creator: 'Sarah J.',
  creatorInitials: 'SJ',
  lastUpdated: 'Oct 12, 2025',
  type: 'sms'
}];
const ROWS_PER_PAGE_OPTIONS = [5, 10, 20];
const DEFAULT_EMAIL_BODY = `Dear [Client Name],

We are pleased to present the Q[Quarter] Market Performance Report for [Property Name].

The current [Lease Rate] stands at [Lease Rate Value], reflecting a [Quarterly Growth] quarterly growth compared to the previous period. The market outlook for this segment remains positive, with continued demand expected in the upcoming months.

Please find the detailed attached report for a comprehensive analysis.

Best regards,
[Sender Name]
[Sender Title]
[Company Name]`;
const DEFAULT_SMS_BODY = `Hello [Client Name], here is your Q[Quarter] market update for [Property Name]. The current lease rate is [Lease Rate Value].`;
const SMS_LIVE_PREVIEW_BODY = `Hello John Doe, here is your Q3 market update for Sunset Apartments. The current lease rate is $2,450/mo.`;
export const TemplateCenterPage = () => {
  const [activeTab, setActiveTab] = useState<TemplateTab>('Email Template');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | TemplateCategory>('All');
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [rowsOpen, setRowsOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [editorTab, setEditorTab] = useState<EditorTab>('Email Editor');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('Desktop');
  const [emailBody, setEmailBody] = useState(DEFAULT_EMAIL_BODY);
  const [emailSubject, setEmailSubject] = useState('Q[Quarter] Market Performance Template of [Property Name]');
  const [smsBody, setSmsBody] = useState(DEFAULT_SMS_BODY);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [textFormat, setTextFormat] = useState('Normal Text');
  const [formatOpen, setFormatOpen] = useState(false);
  const templates = activeTab === 'Email Template' ? EMAIL_TEMPLATES : SMS_TEMPLATES;
  const filtered = templates.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === 'All' || t.category === categoryFilter;
    return matchSearch && matchCategory;
  });
  const totalPages = Math.ceil(filtered.length / rowsPerPage);
  const paginated = filtered.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);
  const openTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setEditorTab('Email Editor');
    setViewMode('edit');
  };
  const handleCreateTemplate = () => {
    if (activeTab === 'Email Template') {
      setViewMode('create-email');
      setEmailBody(DEFAULT_EMAIL_BODY);
      setEmailSubject('Q[Quarter] Market Performance Template of [Property Name]');
    } else {
      setViewMode('create-sms');
      setSmsBody(DEFAULT_SMS_BODY);
    }
  };
  const handleBack = () => {
    setViewMode('list');
    setSelectedTemplate(null);
  };
  const handleTabChange = (tab: TemplateTab) => {
    setActiveTab(tab);
    setCurrentPage(1);
    setSearch('');
    setCategoryFilter('All');
  };
  const handleCopyPlaceholder = (ph: Placeholder) => {
    setCopiedId(ph.id);
    setTimeout(() => setCopiedId(null), 1500);
  };
  const insertPlaceholder = (ph: Placeholder) => {
    const tag = `[${ph.label}]`;
    if (viewMode === 'create-email' || viewMode === 'edit' && editorTab === 'Email Editor') {
      setEmailBody(prev => prev + tag);
    } else if (viewMode === 'create-sms' || viewMode === 'edit' && editorTab === 'SMS Editor') {
      setSmsBody(prev => prev + tag);
    }
    handleCopyPlaceholder(ph);
  };
  const FORMAT_OPTIONS = ['Normal Text', 'Heading 1', 'Heading 2', 'Heading 3'];

  // ── Shared Placeholders Sidebar ───────────────────────────────────────────────
  const PlaceholdersSidebar = () => <div className="space-y-4">
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
        <div className="flex items-center gap-2.5 mb-1.5">
          <div className="w-7 h-7 bg-violet-50 border border-violet-100 rounded-lg flex items-center justify-center shrink-0">
            <Bookmark size={13} className="text-violet-500" />
          </div>
          <h3 className="text-sm font-bold text-gray-900">Available Placeholders</h3>
        </div>
        <p className="text-xs text-gray-400 mb-4 leading-relaxed">Click to copy or drag into the editor</p>
        <div className="space-y-2">
          {PLACEHOLDERS.map(ph => <button key={ph.id} onClick={() => insertPlaceholder(ph)} className="w-full flex items-center justify-between px-3.5 py-2.5 bg-violet-50 hover:bg-violet-100 border border-violet-100 rounded-xl transition-colors group">
              <span className="text-sm font-medium text-violet-700">[ {ph.label} ]</span>
              <span className={`transition-all ${copiedId === ph.id ? 'text-emerald-500' : 'text-violet-400 group-hover:text-violet-600'}`}>
                {copiedId === ph.id ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> : <Copy size={13} />}
              </span>
            </button>)}
        </div>
        <button className="mt-4 w-full text-center text-xs font-semibold text-violet-600 hover:text-violet-700 transition-colors py-2 border border-dashed border-violet-200 rounded-xl hover:bg-violet-50">
          + Create Customer Filed
        </button>
      </div>
    </div>;

  // ── Create Email View ─────────────────────────────────────────────────────────
  if (viewMode === 'create-email') {
    return <main className="flex-1 overflow-y-auto bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-100 px-8 py-5">
          <div className="flex items-start justify-between">
            <div>
              <button onClick={handleBack} className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-violet-600 transition-colors font-medium mb-1.5">
                <ChevronLeft size={14} />
                <span>Template Center</span>
              </button>
              <h2 className="text-2xl font-bold text-gray-900">Market Performance Template</h2>
              <p className="text-sm text-gray-400 mt-0.5 leading-relaxed max-w-lg">
                Edit Leasing Business email and SMS template content and placeholders. Customize the message structure for different property reports.
              </p>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <button className="px-5 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                Discord
              </button>
              <button className="px-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-colors shadow-sm shadow-violet-200">
                Save Changes
              </button>
            </div>
          </div>
        </div>

        {/* Editor Tabs */}
        <div className="bg-white border-b border-gray-100 px-8">
          <div className="flex items-center gap-1">
            {(['Email Editor', 'SMS Editor', 'Preview'] as EditorTab[]).map(tab => <button key={tab} onClick={() => setEditorTab(tab)} className={`px-4 py-3.5 text-sm font-medium transition-colors border-b-2 -mb-px ${editorTab === tab ? 'text-violet-600 border-violet-600' : 'text-gray-400 border-transparent hover:text-gray-600'}`}>
                {tab}
              </button>)}
          </div>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {editorTab === 'Email Editor' && <motion.div key="create-email-editor" initial={{
            opacity: 0,
            y: 10
          }} animate={{
            opacity: 1,
            y: 0
          }} exit={{
            opacity: 0,
            y: -10
          }} transition={{
            duration: 0.18
          }} className="flex gap-6 items-start">
                {/* Main editor card */}
                <div className="flex-1 bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                  {/* Subject line */}
                  <div className="px-6 py-5 border-b border-gray-100">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Template Subject Line</label>
                    <input type="text" value={emailSubject} onChange={e => setEmailSubject(e.target.value)} className="w-full px-4 py-3 text-sm text-gray-600 border border-gray-200 rounded-xl focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all placeholder:text-gray-300" placeholder="Q[Quarter] Market Performance Template of [Property Name]" />
                  </div>

                  {/* Toolbar */}
                  <div className="px-6 py-3 border-b border-gray-100 flex items-center gap-1 flex-wrap">
                    {/* Format dropdown */}
                    <div className="relative mr-1">
                      <button onClick={() => setFormatOpen(v => !v)} className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 border border-gray-200 rounded-lg hover:border-violet-300 transition-colors min-w-[120px]">
                        <span>{textFormat}</span>
                        <ChevronDown size={12} className="text-gray-400 ml-auto" />
                      </button>
                      <AnimatePresence>
                        {formatOpen && <motion.div initial={{
                      opacity: 0,
                      y: 4,
                      scale: 0.97
                    }} animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1
                    }} exit={{
                      opacity: 0,
                      y: 4,
                      scale: 0.97
                    }} transition={{
                      duration: 0.12
                    }} className="absolute left-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-1 w-40 overflow-hidden">
                            {FORMAT_OPTIONS.map(opt => <button key={opt} onClick={() => {
                        setTextFormat(opt);
                        setFormatOpen(false);
                      }} className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${textFormat === opt ? 'text-violet-600 font-semibold bg-violet-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                                {opt}
                              </button>)}
                          </motion.div>}
                      </AnimatePresence>
                    </div>
                    <div className="w-px h-5 bg-gray-200 mx-0.5" aria-hidden="true" />
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors font-bold text-sm" aria-label="Bold">
                      <Bold size={14} />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors italic text-sm" aria-label="Italic">
                      <Italic size={14} />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors underline" aria-label="Underline">
                      <Underline size={14} />
                    </button>
                    <div className="w-px h-5 bg-gray-200 mx-0.5" aria-hidden="true" />
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors" aria-label="Align left">
                      <AlignLeft size={14} />
                    </button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors" aria-label="Align center">
                      <AlignCenter size={14} />
                    </button>
                    <div className="w-px h-5 bg-gray-200 mx-0.5" aria-hidden="true" />
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors ml-1">
                      <Plus size={12} />
                      <span>+ Insert Placeholder</span>
                    </button>
                  </div>

                  {/* Body textarea */}
                  <div className="px-6 pb-6 pt-4">
                    <textarea rows={18} value={emailBody} onChange={e => setEmailBody(e.target.value)} className="w-full text-sm text-gray-700 leading-relaxed resize-none outline-none bg-transparent placeholder:text-gray-300" placeholder="Write your email content here…" />
                  </div>
                </div>

                {/* Placeholders sidebar */}
                <div className="w-64 shrink-0">
                  <PlaceholdersSidebar />
                </div>
              </motion.div>}

            {editorTab === 'SMS Editor' && <motion.div key="create-sms-editor" initial={{
            opacity: 0,
            y: 10
          }} animate={{
            opacity: 1,
            y: 0
          }} exit={{
            opacity: 0,
            y: -10
          }} transition={{
            duration: 0.18
          }} className="flex gap-6 items-start">
                {/* SMS editor card */}
                <div className="flex-1 bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                  <div className="px-6 py-5">
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-sm font-semibold text-gray-700">SMS Context</label>
                      <button className="flex items-center gap-1.5 text-xs font-semibold text-violet-600 hover:text-violet-700 transition-colors">
                        <Plus size={12} />
                        <span>+ Insert Placeholder</span>
                      </button>
                    </div>
                    <div className="relative">
                      <textarea rows={7} value={smsBody} onChange={e => setSmsBody(e.target.value.slice(0, 160))} className="w-full p-4 text-sm text-gray-700 leading-relaxed resize-none outline-none border border-gray-200 rounded-xl focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" placeholder="Write your SMS message here…" />
                      <span className="absolute bottom-3 right-3 text-[11px] text-gray-400 font-medium bg-white px-1">
                        {smsBody.length} / 160 Characters
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-2">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" className="shrink-0"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                      <span className="text-xs text-gray-400">Standard SMS messages are limited to 160 characters.</span>
                    </div>
                  </div>

                  {/* Bottom actions */}
                  <div className="px-6 pb-5 flex items-center gap-3">
                    <button onClick={handleBack} className="px-5 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                      Discard
                    </button>
                    <div className="flex-1" />
                    <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                      <Eye size={15} />
                      <span>Preview</span>
                    </button>
                    <button className="px-5 py-2.5 text-sm font-semibold text-violet-700 font-bold hover:text-violet-800 transition-colors">
                      Save Changes
                    </button>
                  </div>
                </div>

                {/* Right sidebar: placeholders + live preview */}
                <div className="w-64 shrink-0 space-y-4">
                  <PlaceholdersSidebar />
                  {/* Live Preview card */}
                  <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
                    <h3 className="text-sm font-bold text-gray-900 mb-4">Live Preview</h3>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-sm text-gray-700 leading-relaxed">{SMS_LIVE_PREVIEW_BODY}</p>
                      <p className="text-right text-[11px] text-gray-400 mt-3">9:41 AM</p>
                    </div>
                  </div>
                </div>
              </motion.div>}

            {editorTab === 'Preview' && <motion.div key="create-preview" initial={{
            opacity: 0,
            y: 10
          }} animate={{
            opacity: 1,
            y: 0
          }} exit={{
            opacity: 0,
            y: -10
          }} transition={{
            duration: 0.18
          }} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                {/* Preview top bar */}
                <div className="px-8 py-4 border-b border-gray-100 flex items-center gap-8">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Mail size={15} className="text-gray-400" />
                      <span className="text-sm font-semibold text-gray-700">Email Preview</span>
                    </div>
                    <div className="flex items-center bg-gray-100 rounded-lg p-0.5 gap-0.5">
                      {(['Desktop', 'Mobile'] as PreviewMode[]).map(mode => <button key={mode} onClick={() => setPreviewMode(mode)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${previewMode === mode ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                          {mode === 'Desktop' ? <Monitor size={12} /> : <Smartphone size={12} />}
                          <span>{mode}</span>
                        </button>)}
                    </div>
                  </div>
                  <div className="w-px h-5 bg-gray-200" aria-hidden="true" />
                  <div className="flex items-center gap-2">
                    <MessageSquare size={15} className="text-gray-400" />
                    <span className="text-sm font-semibold text-gray-700">SMS Preview</span>
                  </div>
                </div>
                <div className="p-8">
                  <PreviewPanels previewMode={previewMode} smsBody={smsBody} />
                </div>
              </motion.div>}
          </AnimatePresence>
        </div>
      </main>;
  }

  // ── Create SMS View ───────────────────────────────────────────────────────────
  if (viewMode === 'create-sms') {
    return <main className="flex-1 overflow-y-auto bg-gray-50">
        <div className="bg-white border-b border-gray-100 px-8 py-5">
          <div className="flex items-start justify-between">
            <div>
              <button onClick={handleBack} className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-violet-600 transition-colors font-medium mb-1.5">
                <ChevronLeft size={14} />
                <span>Template Center</span>
              </button>
              <h2 className="text-2xl font-bold text-gray-900">New SMS Template</h2>
              <p className="text-sm text-gray-400 mt-0.5 leading-relaxed max-w-lg">
                Create a new SMS template with placeholders for personalised client messaging.
              </p>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <button onClick={handleBack} className="px-5 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                Discard
              </button>
              <button className="px-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-colors shadow-sm shadow-violet-200">
                Save Changes
              </button>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="flex gap-6 items-start">
            {/* SMS editor card */}
            <div className="flex-1 bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="px-6 py-5">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-semibold text-gray-700">SMS Context</label>
                  <button className="flex items-center gap-1.5 text-xs font-semibold text-violet-600 hover:text-violet-700 transition-colors">
                    <Plus size={12} />
                    <span>+ Insert Placeholder</span>
                  </button>
                </div>
                <div className="relative">
                  <textarea rows={7} value={smsBody} onChange={e => setSmsBody(e.target.value.slice(0, 160))} className="w-full p-4 text-sm text-gray-700 leading-relaxed resize-none outline-none border border-gray-200 rounded-xl focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" placeholder="Write your SMS message here…" />
                  <span className="absolute bottom-3 right-3 text-[11px] text-gray-400 font-medium bg-white px-1">
                    {smsBody.length} / 160 Characters
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" className="shrink-0"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                  <span className="text-xs text-gray-400">Standard SMS messages are limited to 160 characters.</span>
                </div>
              </div>
              <div className="px-6 pb-5 flex items-center gap-3">
                <button onClick={handleBack} className="px-5 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  Discard
                </button>
                <div className="flex-1" />
                <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <Eye size={15} />
                  <span>Preview</span>
                </button>
                <button className="px-5 py-2.5 text-sm font-bold text-violet-700 hover:text-violet-800 transition-colors">
                  Save Changes
                </button>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="w-64 shrink-0 space-y-4">
              <PlaceholdersSidebar />
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
                <h3 className="text-sm font-bold text-gray-900 mb-4">Live Preview</h3>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-700 leading-relaxed">{SMS_LIVE_PREVIEW_BODY}</p>
                  <p className="text-right text-[11px] text-gray-400 mt-3">9:41 AM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>;
  }

  // ── Template Edit / Detail View ───────────────────────────────────────────────
  if (viewMode === 'edit' && selectedTemplate) {
    return <main className="flex-1 overflow-y-auto bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-100 px-8 py-5">
          <div className="flex items-start justify-between">
            <div>
              <button onClick={handleBack} className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-violet-600 transition-colors font-medium mb-1.5">
                <ChevronLeft size={14} />
                <span>Template Center</span>
              </button>
              <h2 className="text-2xl font-bold text-gray-900">Market Performance Template</h2>
              <p className="text-sm text-gray-400 mt-0.5 leading-relaxed max-w-lg">
                Edit Leasing Business email and SMS template content and placeholders. Customize the message structure for different property reports.
              </p>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <button className="px-5 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                Discord
              </button>
              <button className="px-5 py-2.5 text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-colors shadow-sm shadow-violet-200">
                Save Changes
              </button>
            </div>
          </div>
        </div>

        {/* Editor Tabs */}
        <div className="bg-white border-b border-gray-100 px-8">
          <div className="flex items-center gap-1">
            {(['Email Editor', 'SMS Editor', 'Preview'] as EditorTab[]).map(tab => <button key={tab} onClick={() => setEditorTab(tab)} className={`px-4 py-3.5 text-sm font-medium transition-colors border-b-2 -mb-px ${editorTab === tab ? 'text-violet-600 border-violet-600' : 'text-gray-400 border-transparent hover:text-gray-600'}`}>
                {tab}
              </button>)}
          </div>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {editorTab === 'Email Editor' && <motion.div key="edit-email" initial={{
            opacity: 0,
            y: 10
          }} animate={{
            opacity: 1,
            y: 0
          }} exit={{
            opacity: 0,
            y: -10
          }} transition={{
            duration: 0.18
          }} className="flex gap-6 items-start">
                <div className="flex-1 bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                  <div className="px-6 py-5 border-b border-gray-100">
                    <label className="block text-sm font-semibold text-gray-700 mb-3">Template Subject Line</label>
                    <input type="text" value={emailSubject} onChange={e => setEmailSubject(e.target.value)} className="w-full px-4 py-3 text-sm text-gray-600 border border-gray-200 rounded-xl focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" />
                  </div>
                  <div className="px-6 py-3 border-b border-gray-100 flex items-center gap-1 flex-wrap">
                    <div className="relative mr-1">
                      <button onClick={() => setFormatOpen(v => !v)} className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 border border-gray-200 rounded-lg hover:border-violet-300 transition-colors min-w-[120px]">
                        <span>{textFormat}</span>
                        <ChevronDown size={12} className="text-gray-400 ml-auto" />
                      </button>
                      <AnimatePresence>
                        {formatOpen && <motion.div initial={{
                      opacity: 0,
                      y: 4,
                      scale: 0.97
                    }} animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1
                    }} exit={{
                      opacity: 0,
                      y: 4,
                      scale: 0.97
                    }} transition={{
                      duration: 0.12
                    }} className="absolute left-0 top-full mt-1 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-1 w-40 overflow-hidden">
                            {FORMAT_OPTIONS.map(opt => <button key={opt} onClick={() => {
                        setTextFormat(opt);
                        setFormatOpen(false);
                      }} className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${textFormat === opt ? 'text-violet-600 font-semibold bg-violet-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                                {opt}
                              </button>)}
                          </motion.div>}
                      </AnimatePresence>
                    </div>
                    <div className="w-px h-5 bg-gray-200 mx-0.5" aria-hidden="true" />
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors" aria-label="Bold"><Bold size={14} /></button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors" aria-label="Italic"><Italic size={14} /></button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors" aria-label="Underline"><Underline size={14} /></button>
                    <div className="w-px h-5 bg-gray-200 mx-0.5" aria-hidden="true" />
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors" aria-label="Align left"><AlignLeft size={14} /></button>
                    <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 transition-colors" aria-label="Align center"><AlignCenter size={14} /></button>
                    <div className="w-px h-5 bg-gray-200 mx-0.5" aria-hidden="true" />
                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-lg transition-colors ml-1">
                      <Plus size={12} />
                      <span>+ Insert Placeholder</span>
                    </button>
                  </div>
                  <div className="px-6 pb-6 pt-4">
                    <textarea rows={18} value={emailBody} onChange={e => setEmailBody(e.target.value)} className="w-full text-sm text-gray-700 leading-relaxed resize-none outline-none bg-transparent" />
                  </div>
                </div>
                <div className="w-64 shrink-0">
                  <PlaceholdersSidebar />
                </div>
              </motion.div>}

            {editorTab === 'SMS Editor' && <motion.div key="edit-sms" initial={{
            opacity: 0,
            y: 10
          }} animate={{
            opacity: 1,
            y: 0
          }} exit={{
            opacity: 0,
            y: -10
          }} transition={{
            duration: 0.18
          }} className="flex gap-6 items-start">
                <div className="flex-1 bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                  <div className="px-6 py-5">
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-sm font-semibold text-gray-700">SMS Context</label>
                      <button className="flex items-center gap-1.5 text-xs font-semibold text-violet-600 hover:text-violet-700 transition-colors">
                        <Plus size={12} />
                        <span>+ Insert Placeholder</span>
                      </button>
                    </div>
                    <div className="relative">
                      <textarea rows={7} value={smsBody} onChange={e => setSmsBody(e.target.value.slice(0, 160))} className="w-full p-4 text-sm text-gray-700 leading-relaxed resize-none outline-none border border-gray-200 rounded-xl focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" />
                      <span className="absolute bottom-3 right-3 text-[11px] text-gray-400 font-medium bg-white px-1">
                        {smsBody.length} / 160 Characters
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 mt-2">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" className="shrink-0"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                      <span className="text-xs text-gray-400">Standard SMS messages are limited to 160 characters.</span>
                    </div>
                  </div>
                  <div className="px-6 pb-5 flex items-center gap-3">
                    <button onClick={handleBack} className="px-5 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">Discard</button>
                    <div className="flex-1" />
                    <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                      <Eye size={15} />
                      <span>Preview</span>
                    </button>
                    <button className="px-5 py-2.5 text-sm font-bold text-violet-700 hover:text-violet-800 transition-colors">Save Changes</button>
                  </div>
                </div>
                <div className="w-64 shrink-0 space-y-4">
                  <PlaceholdersSidebar />
                  <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
                    <h3 className="text-sm font-bold text-gray-900 mb-4">Live Preview</h3>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-sm text-gray-700 leading-relaxed">{SMS_LIVE_PREVIEW_BODY}</p>
                      <p className="text-right text-[11px] text-gray-400 mt-3">9:41 AM</p>
                    </div>
                  </div>
                </div>
              </motion.div>}

            {editorTab === 'Preview' && <motion.div key="edit-preview" initial={{
            opacity: 0,
            y: 10
          }} animate={{
            opacity: 1,
            y: 0
          }} exit={{
            opacity: 0,
            y: -10
          }} transition={{
            duration: 0.18
          }} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                <div className="px-8 py-4 border-b border-gray-100 flex items-center gap-8">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Mail size={15} className="text-gray-400" />
                      <span className="text-sm font-semibold text-gray-700">Email Preview</span>
                    </div>
                    <div className="flex items-center bg-gray-100 rounded-lg p-0.5 gap-0.5">
                      {(['Desktop', 'Mobile'] as PreviewMode[]).map(mode => <button key={mode} onClick={() => setPreviewMode(mode)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${previewMode === mode ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                          {mode === 'Desktop' ? <Monitor size={12} /> : <Smartphone size={12} />}
                          <span>{mode}</span>
                        </button>)}
                    </div>
                  </div>
                  <div className="w-px h-5 bg-gray-200" aria-hidden="true" />
                  <div className="flex items-center gap-2">
                    <MessageSquare size={15} className="text-gray-400" />
                    <span className="text-sm font-semibold text-gray-700">SMS Preview</span>
                  </div>
                </div>
                <div className="p-8">
                  <PreviewPanels previewMode={previewMode} smsBody={smsBody} />
                </div>
              </motion.div>}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {deleteId && <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={() => setDeleteId(null)}>
              <motion.div initial={{
            opacity: 0,
            scale: 0.95
          }} animate={{
            opacity: 1,
            scale: 1
          }} exit={{
            opacity: 0,
            scale: 0.95
          }} onClick={e => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
                <h4 className="text-base font-bold text-gray-900 mb-2">Delete Template</h4>
                <p className="text-sm text-gray-400 mb-5">Are you sure you want to delete this template? This action cannot be undone.</p>
                <div className="flex items-center gap-3">
                  <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 text-sm font-semibold text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">Cancel</button>
                  <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 text-sm font-semibold text-white bg-red-500 hover:bg-red-600 rounded-xl transition-colors">Delete</button>
                </div>
              </motion.div>
            </motion.div>}
        </AnimatePresence>
      </main>;
  }

  // ── List View ─────────────────────────────────────────────────────────────────
  return <main className="flex-1 overflow-y-auto p-8 bg-gray-50">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-7">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Template Center</h2>
          <p className="text-sm text-gray-400 mt-1">Manage and use Email and SMS templates for client outreach</p>
        </div>
        <button onClick={handleCreateTemplate} className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm shadow-violet-200">
          <Plus size={16} />
          <span>Create Template</span>
        </button>
      </div>

      {/* Main Card */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        {/* Tabs */}
        <div className="border-b border-gray-100 px-6">
          <div className="flex items-center gap-1">
            {(['Email Template', 'SMS Template'] as TemplateTab[]).map(tab => <button key={tab} onClick={() => handleTabChange(tab)} className={`flex items-center gap-2 px-4 py-4 text-sm font-medium transition-colors border-b-2 -mb-px ${activeTab === tab ? 'text-violet-600 border-violet-600' : 'text-gray-400 border-transparent hover:text-gray-600'}`}>
                {tab === 'Email Template' ? <Mail size={15} /> : <MessageSquare size={15} />}
                <span>{tab}</span>
              </button>)}
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-gray-50">
          <div className="relative">
            <button onClick={() => setCategoryOpen(v => !v)} className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl bg-white text-sm text-gray-600 hover:border-violet-300 transition-colors min-w-[160px]">
              <span>{categoryFilter === 'All' ? 'Category: All' : categoryFilter}</span>
              <ChevronDown size={13} className="text-gray-400 ml-auto" />
            </button>
            <AnimatePresence>
              {categoryOpen && <motion.div initial={{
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
              duration: 0.14
            }} className="absolute left-0 top-full mt-1.5 bg-white border border-gray-100 rounded-xl shadow-xl z-50 w-52 py-1 overflow-hidden">
                  {(['All', ...CATEGORIES] as ('All' | TemplateCategory)[]).map(opt => <button key={opt} onClick={() => {
                setCategoryFilter(opt);
                setCategoryOpen(false);
                setCurrentPage(1);
              }} className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${categoryFilter === opt ? 'text-violet-600 font-semibold bg-violet-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                      {opt === 'All' ? 'All Categories' : opt}
                    </button>)}
                </motion.div>}
            </AnimatePresence>
          </div>

          <div className="relative w-72">
            <Search size={14} className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input type="text" placeholder="Search Templates" value={search} onChange={e => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }} className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-100 transition-all" />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="py-3.5 px-6 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Template Name</th>
                <th className="py-3.5 px-6 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Category</th>
                <th className="py-3.5 px-6 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Creator</th>
                <th className="py-3.5 px-6 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Last Updated</th>
                <th className="py-3.5 px-6 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((template, idx) => <motion.tr key={template.id} initial={{
              opacity: 0
            }} animate={{
              opacity: 1
            }} transition={{
              delay: idx * 0.04
            }} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors group">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center shrink-0">
                        {template.type === 'email' ? <Mail size={16} className="text-blue-400" /> : <MessageSquare size={16} className="text-blue-400" />}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900 group-hover:text-violet-700 transition-colors">{template.name}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{template.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${CATEGORY_COLORS[template.category]}`}>
                      {template.category}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-bold text-violet-600">{template.creatorInitials}</span>
                      </div>
                      <span className="text-sm text-gray-700 font-medium">{template.creator}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-sm text-gray-500">{template.lastUpdated}</span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-1">
                      <button onClick={() => openTemplate(template)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-violet-50 hover:text-violet-600 transition-colors" aria-label="View template">
                        <Eye size={15} />
                      </button>
                      <button onClick={() => openTemplate(template)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-blue-50 hover:text-blue-600 transition-colors" aria-label="Edit template">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => setDeleteId(template.id)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors" aria-label="Delete template">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </motion.tr>)}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Rows per page:</span>
            <div className="relative">
              <button onClick={() => setRowsOpen(v => !v)} className="flex items-center gap-1.5 text-sm text-gray-700 font-medium px-2 py-1 rounded-lg hover:bg-gray-100 transition-colors">
                <span>{rowsPerPage}</span>
                <ChevronDown size={12} className="text-gray-400" />
              </button>
              <AnimatePresence>
                {rowsOpen && <motion.div initial={{
                opacity: 0,
                y: 4
              }} animate={{
                opacity: 1,
                y: 0
              }} exit={{
                opacity: 0,
                y: 4
              }} transition={{
                duration: 0.12
              }} className="absolute left-0 bottom-full mb-1 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-1 w-20 overflow-hidden">
                    {ROWS_PER_PAGE_OPTIONS.map(opt => <button key={opt} onClick={() => {
                  setRowsPerPage(opt);
                  setRowsOpen(false);
                  setCurrentPage(1);
                }} className={`w-full text-left px-4 py-2 text-sm transition-colors ${rowsPerPage === opt ? 'text-violet-600 font-semibold bg-violet-50' : 'text-gray-600 hover:bg-gray-50'}`}>
                        {opt}
                      </button>)}
                  </motion.div>}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:border-violet-300 hover:text-violet-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors" aria-label="Previous page">
              <ChevronLeft size={14} />
            </button>
            {Array.from({
            length: totalPages
          }, (_, i) => i + 1).map(page => <button key={`page-${page}`} onClick={() => setCurrentPage(page)} className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-semibold transition-colors ${currentPage === page ? 'bg-violet-600 text-white shadow-sm shadow-violet-200' : 'border border-gray-200 text-gray-500 hover:border-violet-300 hover:text-violet-600'}`}>
                {page}
              </button>)}
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:border-violet-300 hover:text-violet-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors" aria-label="Next page">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Delete confirm dialog */}
      <AnimatePresence>
        {deleteId && <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center p-6" onClick={() => setDeleteId(null)}>
            <motion.div initial={{
          opacity: 0,
          scale: 0.95
        }} animate={{
          opacity: 1,
          scale: 1
        }} exit={{
          opacity: 0,
          scale: 0.95
        }} onClick={e => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
              <h4 className="text-base font-bold text-gray-900 mb-2">Delete Template</h4>
              <p className="text-sm text-gray-400 mb-5">Are you sure you want to delete this template? This action cannot be undone.</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 text-sm font-semibold text-gray-700 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">Cancel</button>
                <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 text-sm font-semibold text-white bg-red-500 hover:bg-red-600 rounded-xl transition-colors">Delete</button>
              </div>
            </motion.div>
          </motion.div>}
      </AnimatePresence>
    </main>;
};

// ── Preview Panels (shared between create + edit) ─────────────────────────────
const PreviewPanels = ({
  previewMode,
  smsBody
}: {
  previewMode: PreviewMode;
  smsBody: string;
}) => <div className="grid grid-cols-[1fr_1px_auto] gap-6 items-start">
    {/* Email Preview */}
    <div className={`transition-all duration-300 ${previewMode === 'Mobile' ? 'max-w-sm mx-auto' : 'w-full'}`}>
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="bg-gray-50 px-5 py-3.5 space-y-2 border-b border-gray-200">
          <div className="flex gap-3 text-xs">
            <span className="font-medium text-gray-400 w-14 shrink-0">From:</span>
            <span className="text-gray-600">Marketing Team &lt;noreply@growthpulse.com&gt;</span>
          </div>
          <div className="flex gap-3 text-xs">
            <span className="font-medium text-gray-400 w-14 shrink-0">To:</span>
            <span className="text-gray-600">Valued Customer &lt;customers@example.com&gt;</span>
          </div>
          <div className="flex gap-3 text-xs">
            <span className="font-medium text-gray-400 w-14 shrink-0">Subject:</span>
            <strong className="text-gray-800 font-semibold">Weekly Market Performance Report</strong>
          </div>
        </div>
        <div className="p-6 bg-white space-y-5">
          <div className="flex items-center gap-2">
            <div className="flex items-end gap-0.5" aria-hidden="true">
              <div className="w-1.5 h-3.5 bg-violet-600 rounded-sm" />
              <div className="w-1.5 h-5 bg-violet-600 rounded-sm" />
              <div className="w-1.5 h-2.5 bg-violet-400 rounded-sm" />
            </div>
            <span className="text-sm font-bold text-violet-600 tracking-tight">GrowthPulse</span>
          </div>
          <div className="rounded-xl overflow-hidden" style={{
          background: 'linear-gradient(135deg, #c084fc 0%, #a855f7 40%, #d8b4fe 100%)'
        }}>
            <div className="px-8 py-10 text-center">
              <h4 className="text-xl font-bold text-white mb-2">Q3 Performance Summary</h4>
              <p className="text-sm text-white/80">Your portfolio grew by 12.4% this month.</p>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-base font-bold text-gray-900">Hello, Alex !</p>
            <p className="text-xs text-gray-500 leading-relaxed">We've analyzed your market performance for the last quarter. Based on your current strategy, your assets are outperforming the industry benchmark by nearly 4.5%.</p>
          </div>
          <div className="grid grid-cols-2 border border-violet-100 rounded-xl overflow-hidden">
            <div className="p-4 bg-violet-50 text-center border-r border-violet-100">
              <p className="text-[10px] font-bold text-violet-500 uppercase tracking-widest mb-2">Total Reach</p>
              <p className="text-2xl font-bold text-violet-700">1.2 M</p>
            </div>
            <div className="p-4 bg-violet-50 text-center">
              <p className="text-[10px] font-bold text-violet-500 uppercase tracking-widest mb-2">Conversion</p>
              <p className="text-2xl font-bold text-violet-700">+ 8.2%</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">Click the button below to view the full detailed breakdown in your dashboard.</p>
          <div>
            <button className="bg-violet-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-violet-700 transition-colors">
              View Full Report
            </button>
          </div>
        </div>
      </div>
    </div>

    {/* Divider */}
    <div className="self-stretch bg-gray-100" aria-hidden="true" />

    {/* SMS Preview Phone */}
    <div className="flex justify-center" style={{
    minWidth: 270
  }}>
      <div style={{
      width: 248
    }}>
        <div className="bg-gray-900 rounded-[3rem] shadow-2xl shadow-gray-500/30" style={{
        padding: '10px'
      }}>
          <div className="flex justify-center items-center" style={{
          height: 28
        }}>
            <div className="bg-gray-900 rounded-full flex items-center justify-center gap-1.5" style={{
            width: 90,
            height: 22
          }}>
              <div className="w-2 h-2 bg-gray-700 rounded-full" aria-hidden="true" />
              <div className="w-3 h-3 bg-gray-700 rounded-full" aria-hidden="true" />
            </div>
          </div>
          <div className="bg-white rounded-[2.4rem] overflow-hidden" style={{
          minHeight: 490
        }}>
            <div className="flex items-center justify-between px-5 pt-2.5 pb-1">
              <span className="text-[9px] font-bold text-gray-800">9:41</span>
              <div className="flex items-center gap-1" aria-hidden="true">
                <div className="flex gap-px items-end">
                  <div className="w-0.5 h-1 bg-gray-800 rounded-sm" />
                  <div className="w-0.5 h-1.5 bg-gray-800 rounded-sm" />
                  <div className="w-0.5 h-2 bg-gray-800 rounded-sm" />
                  <div className="w-0.5 h-2.5 bg-gray-800 rounded-sm" />
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center px-4 py-3 border-b border-gray-100 bg-white">
              <div className="w-10 h-10 bg-violet-500 rounded-full flex items-center justify-center mb-1.5 shadow-sm shadow-violet-200">
                <span className="text-[12px] font-bold text-white">G</span>
              </div>
              <p className="text-[11px] font-semibold text-gray-900 leading-tight">GrowthPulse</p>
              <p className="text-[9px] text-gray-400 mt-0.5">gpulse.io/noreply</p>
            </div>
            <div className="px-3 py-3 bg-white" style={{
            minHeight: 350
          }}>
              <p className="text-[9px] text-gray-400 text-center font-medium mb-3 uppercase tracking-wide">Today 10:15 AM</p>
              <div className="flex justify-start">
                <div className="bg-gray-200 rounded-2xl rounded-tl-sm px-3 py-2.5" style={{
                maxWidth: '84%'
              }}>
                  <p className="text-[10px] text-gray-800 leading-relaxed">
                    <span>Hi Alex! Your Q3 Performance report is ready 🚀 Your portfolio grew by 12.4% this month! Check it out here: </span>
                    <span className="text-blue-500 underline">gpulse.io/report_2024</span>
                  </p>
                  <p className="text-[8px] text-gray-400 mt-1.5">Delivered</p>
                </div>
              </div>
            </div>
            <div className="px-3 py-2.5 bg-white border-t border-gray-100 flex items-center gap-2">
              <div className="flex-1 bg-gray-100 border border-gray-200 rounded-full px-3.5 py-1.5 flex items-center">
                <span className="text-[10px] text-gray-400">Message</span>
              </div>
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                <Send size={9} className="text-white" style={{
                transform: 'translateX(1px)'
              }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>;