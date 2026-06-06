import React, { useState } from 'react';
import { Search, ChevronDown, ChevronRight, HelpCircle, Book, Zap, BarChart3, Megaphone, Users, Layers, FileText, Shield, Database, Settings, Mail, MessageSquare, Tag, Building2, Activity, Star, Clock, ArrowRight, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
type FaqItem = {
  id: string;
  question: string;
  answer: string;
};
type Category = {
  id: string;
  icon: React.ReactNode;
  label: string;
  color: string;
  bg: string;
  border: string;
  description: string;
  articleCount: number;
};
type Article = {
  id: string;
  categoryId: string;
  title: string;
  excerpt: string;
  readTime: string;
  featured: boolean;
};
type GuideStep = {
  id: string;
  step: number;
  title: string;
  description: string;
};
const categories: Category[] = [{
  id: 'getting-started',
  icon: <Zap size={20} />,
  label: 'Getting Started',
  color: 'text-violet-600',
  bg: 'bg-violet-50',
  border: 'border-violet-200',
  description: 'Login, roles, and first steps',
  articleCount: 5
}, {
  id: 'business-intelligence',
  icon: <BarChart3 size={20} />,
  label: 'Business Intelligence',
  color: 'text-indigo-600',
  bg: 'bg-indigo-50',
  border: 'border-indigo-200',
  description: 'Reports, dashboards, and analytics',
  articleCount: 8
}, {
  id: 'promotion',
  icon: <Megaphone size={20} />,
  label: 'Promotion Tools',
  color: 'text-pink-600',
  bg: 'bg-pink-50',
  border: 'border-pink-200',
  description: 'Buyer Initiatives, Client Promotion, Listing Promotion, Email Campaigns',
  articleCount: 12
}, {
  id: 'listing-pool',
  icon: <Layers size={20} />,
  label: 'Listing Pool',
  color: 'text-teal-600',
  bg: 'bg-teal-50',
  border: 'border-teal-200',
  description: 'Browse, filter, and manage property listings',
  articleCount: 7
}, {
  id: 'client-pool',
  icon: <Users size={20} />,
  label: 'Client Pool',
  color: 'text-emerald-600',
  bg: 'bg-emerald-50',
  border: 'border-emerald-200',
  description: 'Manage buyer and renter client records',
  articleCount: 6
}, {
  id: 'template-center',
  icon: <FileText size={20} />,
  label: 'Template Center',
  color: 'text-amber-600',
  bg: 'bg-amber-50',
  border: 'border-amber-200',
  description: 'Create and manage message templates',
  articleCount: 5
}, {
  id: 'agent-hub',
  icon: <Shield size={20} />,
  label: 'Agent Hub',
  color: 'text-blue-600',
  bg: 'bg-blue-50',
  border: 'border-blue-200',
  description: 'Automated data collection agents',
  articleCount: 4
}, {
  id: 'data-process',
  icon: <Database size={20} />,
  label: 'Data Process',
  color: 'text-slate-600',
  bg: 'bg-slate-50',
  border: 'border-slate-200',
  description: 'Data pipelines and processing jobs',
  articleCount: 4
}, {
  id: 'settings',
  icon: <Settings size={20} />,
  label: 'Settings',
  color: 'text-gray-600',
  bg: 'bg-gray-50',
  border: 'border-gray-200',
  description: 'Account, notifications, and system config',
  articleCount: 6
}];
const articles: Article[] = [{
  id: 'a1',
  categoryId: 'getting-started',
  title: 'How to sign in and select your role',
  excerpt: 'Learn how to access the platform, choose the right role, and understand the differences between Admin, Boss, Sale, BD, and Lease Agent views.',
  readTime: '3 min read',
  featured: true
}, {
  id: 'a2',
  categoryId: 'getting-started',
  title: 'Understanding the role-based dashboard system',
  excerpt: 'Each role grants access to a tailored set of tools and pages. This guide explains what each role can see and do.',
  readTime: '4 min read',
  featured: true
}, {
  id: 'a3',
  categoryId: 'business-intelligence',
  title: 'Navigating the Report page',
  excerpt: 'The Report page consolidates key performance metrics across listings, clients, and agent activity. Learn how to read and export reports.',
  readTime: '5 min read',
  featured: true
}, {
  id: 'a4',
  categoryId: 'promotion',
  title: 'Creating a Buyer Initiatives campaign',
  excerpt: 'Buyer Initiatives lets you build targeted outreach campaigns for potential buyers. Learn how to set filters, compose messages, and launch campaigns.',
  readTime: '6 min read',
  featured: true
}, {
  id: 'a5',
  categoryId: 'agent-hub',
  title: 'Understanding the Social Media Listing Agent',
  excerpt: 'The Social Media Agent scrapes rental listings from Today\'s Sydney and Gumtree, automatically filtering out competitor posts to deliver clean data.',
  readTime: '4 min read',
  featured: true
}, {
  id: 'a6',
  categoryId: 'agent-hub',
  title: 'Understanding the Property Platform Listing Agent',
  excerpt: 'The Property Platform Agent collects structured listing data from REA and Domain, including price, auction date, and days on market.',
  readTime: '4 min read',
  featured: false
}, {
  id: 'a7',
  categoryId: 'listing-pool',
  title: 'Searching and filtering listings',
  excerpt: 'Use the Listing Pool to search by suburb, price, property type, and more. Apply multiple filters to find exactly the listings you need.',
  readTime: '3 min read',
  featured: false
}, {
  id: 'a8',
  categoryId: 'client-pool',
  title: 'Adding and managing client profiles',
  excerpt: 'The Client Pool is your central database of buyers and renters. Learn how to add, edit, search, and filter client records effectively.',
  readTime: '4 min read',
  featured: false
}, {
  id: 'a9',
  categoryId: 'promotion',
  title: 'Setting up an Email Campaign',
  excerpt: 'Build professional email campaigns with custom templates, targeted recipient lists, and scheduling. Track open rates and campaign performance.',
  readTime: '7 min read',
  featured: false
}, {
  id: 'a10',
  categoryId: 'template-center',
  title: 'Creating and editing message templates',
  excerpt: 'The Template Center stores reusable message templates for SMS, email, and push notifications. Learn how to build and manage your template library.',
  readTime: '4 min read',
  featured: false
}];
const faqItems: FaqItem[] = [{
  id: 'f1',
  question: 'What are the different user roles and what can they access?',
  answer: 'The platform has five roles: Admin (full system access), Boss (executive overview and reporting), Sale (sales dashboard and client tools), BD (business development tools), and Lease Agent (lease management dashboard). Each role is presented with a tailored interface showing only the tools relevant to their function.'
}, {
  id: 'f2',
  question: 'How does the Agent Hub collect data?',
  answer: 'The Agent Hub runs two automated agents on a schedule. The Social Media Listing Agent scrapes rental posts from Today\'s Sydney and Gumtree, filtering out competitor posts using AI-based detection. The Property Platform Agent collects structured listing data from REA and Domain, normalising fields like price, auction date, and days on market.'
}, {
  id: 'f3',
  question: 'How do I create a promotion for clients?',
  answer: 'Navigate to Promotion in the left sidebar. You can choose between Buyer Initiatives (targeted buyer outreach), Client Promotion (custom SMS or email to your client pool), Listing Promotion (promote specific properties), or Email Campaign (bulk email with templates and scheduling). Each tool has step-by-step guidance within the page.'
}, {
  id: 'f4',
  question: 'How do I filter listings in the Listing Pool?',
  answer: 'The Listing Pool supports multi-dimensional filtering by suburb, price range, property type, number of bedrooms, listing status, auction date, and days on market. Use the filter panel on the left side of the Listing Pool page to refine your results. Filters can be combined and saved for future use.'
}, {
  id: 'f5',
  question: 'Where can I find performance reports?',
  answer: 'Go to Business Intelligence → Report in the sidebar. The Report page displays key metrics including listing performance, client engagement, agent activity, and campaign results. You can filter by date range and export data as CSV or PDF.'
}, {
  id: 'f6',
  question: 'Can I create custom message templates?',
  answer: 'Yes. The Template Center (accessible from the sidebar) allows you to create reusable templates for SMS, email, and in-app messages. Templates support dynamic placeholders such as client name, property address, and listing price. Templates can be organised into categories and shared across your team.'
}, {
  id: 'f7',
  question: 'How do I run a data collection agent manually?',
  answer: 'Navigate to Agent Hub in the sidebar. On the agent card, click the Run Now button to trigger an immediate run. You can monitor progress in real time on the detail page under the Run Logs tab. Each run shows the number of records collected and any warnings or errors.'
}, {
  id: 'f8',
  question: 'What data does the Client Pool store?',
  answer: 'The Client Pool stores comprehensive buyer and renter profiles including contact details, budget range, preferred suburbs and property types, number of bedrooms required, and touchpoint history. Profiles are linked to relevant listings and campaigns automatically.'
}];
const quickStartSteps: GuideStep[] = [{
  id: 'qs1',
  step: 1,
  title: 'Sign in and select your role',
  description: 'Open the platform and choose your role from the dropdown. Credentials are auto-filled — you\'ll be signed in immediately.'
}, {
  id: 'qs2',
  step: 2,
  title: 'Explore your dashboard',
  description: 'Your dashboard is personalised to your role. Admin and Boss users see the full platform overview; Sale and BD users see the sales dashboard; Lease Agents see the leasing management view.'
}, {
  id: 'qs3',
  step: 3,
  title: 'Browse listings and clients',
  description: 'Head to Listing Pool to explore property data collected by the agents. Visit Client Pool to manage your buyer and renter database.'
}, {
  id: 'qs4',
  step: 4,
  title: 'Launch your first promotion',
  description: 'Use the Promotion section to reach clients at scale. Start with Buyer Initiatives or Client Promotion to send targeted messages.'
}, {
  id: 'qs5',
  step: 5,
  title: 'Monitor data agents',
  description: 'Check Agent Hub to see the status of automated data collection. Review run logs and verify data freshness before acting on listings.'
}];
const contactOptions = [{
  id: 'co1',
  icon: <MessageSquare size={18} className="text-violet-600" />,
  bg: 'bg-violet-50',
  title: 'Live Chat',
  description: 'Chat with a support specialist',
  action: 'Start Chat',
  availability: 'Mon–Fri, 9am–6pm AEST'
}, {
  id: 'co2',
  icon: <Mail size={18} className="text-teal-600" />,
  bg: 'bg-teal-50',
  title: 'Email Support',
  description: 'Send us a detailed message',
  action: 'Send Email',
  availability: 'Response within 4 hours'
}, {
  id: 'co3',
  icon: <Book size={18} className="text-amber-600" />,
  bg: 'bg-amber-50',
  title: 'Documentation',
  description: 'Full technical reference',
  action: 'View Docs',
  availability: 'Always available'
}];
export const HelpCenterPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const filteredArticles = articles.filter(article => {
    const matchesSearch = searchQuery === '' || article.title.toLowerCase().includes(searchQuery.toLowerCase()) || article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === null || article.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  const featuredArticles = articles.filter(a => a.featured);
  const getCategoryById = (id: string) => categories.find(c => c.id === id);
  return <main className="flex-1 overflow-y-auto bg-gray-50">
      {/* Hero Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#2dd4a8]/10 mb-4">
            <HelpCircle size={24} className="text-[#0d9373]" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Help Center</h1>
          <p className="text-sm text-gray-500 mb-6">
            Find answers, explore guides, and learn how to get the most out of the McConnell Bourn platform.
          </p>
          {/* Search */}
          <div className="relative max-w-xl mx-auto">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search articles, guides, and FAQs…" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-11 pr-4 py-3 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#2dd4a8] focus:ring-1 focus:ring-[#2dd4a8]/30 transition-colors" />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-10">

        {/* Quick Start Guide */}
        {searchQuery === '' && selectedCategory === null && <section>
            <div className="flex items-center gap-2 mb-5">
              <Activity size={16} className="text-[#0d9373]" />
              <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Quick Start Guide</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {quickStartSteps.map(step => <div key={step.id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                  <div className="w-7 h-7 rounded-full bg-[#2dd4a8]/15 flex items-center justify-center mb-3">
                    <span className="text-xs font-bold text-[#0d9373]">{step.step}</span>
                  </div>
                  <h3 className="text-xs font-bold text-gray-800 mb-1.5 leading-snug">{step.title}</h3>
                  <p className="text-[11px] text-gray-500 leading-relaxed">{step.description}</p>
                </div>)}
            </div>
          </section>}

        {/* Browse by Category */}
        {searchQuery === '' && <section>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Book size={16} className="text-[#0d9373]" />
                <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Browse by Category</h2>
              </div>
              {selectedCategory && <button onClick={() => setSelectedCategory(null)} className="text-xs text-[#0d9373] font-medium hover:underline">
                  View all categories
                </button>}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3">
              {categories.map(cat => <button key={cat.id} onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)} className={`text-left bg-white border rounded-xl p-4 shadow-sm transition-all hover:shadow-md ${selectedCategory === cat.id ? `${cat.border} ring-1 ring-offset-0` : 'border-gray-100 hover:border-gray-200'}`}>
                  <div className={`w-9 h-9 rounded-xl ${cat.bg} flex items-center justify-center mb-3 ${cat.color}`}>
                    {cat.icon}
                  </div>
                  <h3 className="text-sm font-bold text-gray-800 mb-1">{cat.label}</h3>
                  <p className="text-[11px] text-gray-400 leading-snug mb-2">{cat.description}</p>
                  <span className="text-[10px] font-semibold text-gray-400">{cat.articleCount} articles</span>
                </button>)}
            </div>
          </section>}

        {/* Featured / Filtered Articles */}
        <section>
          <div className="flex items-center gap-2 mb-5">
            {searchQuery !== '' ? <Search size={16} className="text-[#0d9373]" /> : selectedCategory ? <span className={`${getCategoryById(selectedCategory)?.color}`}>
                {getCategoryById(selectedCategory)?.icon}
              </span> : <Star size={16} className="text-[#0d9373]" />}
            <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
              {searchQuery !== '' ? `Search Results (${filteredArticles.length})` : selectedCategory ? getCategoryById(selectedCategory)?.label : 'Featured Articles'}
            </h2>
          </div>

          {filteredArticles.length === 0 ? <div className="bg-white border border-gray-100 rounded-xl p-8 text-center shadow-sm">
              <Info size={20} className="text-gray-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-400">No results found</p>
              <p className="text-xs text-gray-300 mt-1">Try a different search term or browse by category.</p>
            </div> : <div className="space-y-3">
              {(searchQuery !== '' || selectedCategory !== null ? filteredArticles : featuredArticles).map(article => {
            const cat = getCategoryById(article.categoryId);
            return <div key={article.id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                    <div className="flex items-start gap-4">
                      <div className={`w-9 h-9 rounded-xl ${cat?.bg} flex items-center justify-center shrink-0 ${cat?.color}`}>
                        {cat?.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full ${cat?.bg} ${cat?.color} mb-1.5`}>
                              {cat?.label}
                            </span>
                            <h3 className="text-sm font-bold text-gray-800 group-hover:text-[#0d9373] transition-colors leading-snug">
                              {article.title}
                            </h3>
                            <p className="text-xs text-gray-500 mt-1.5 leading-relaxed line-clamp-2">
                              {article.excerpt}
                            </p>
                          </div>
                          <ArrowRight size={16} className="text-gray-300 group-hover:text-[#0d9373] transition-colors shrink-0 mt-1" />
                        </div>
                        <div className="flex items-center gap-1.5 mt-3">
                          <Clock size={11} className="text-gray-400" />
                          <span className="text-[11px] text-gray-400">{article.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>;
          })}
            </div>}
        </section>

        {/* FAQ Section */}
        {searchQuery === '' && selectedCategory === null && <section>
            <div className="flex items-center gap-2 mb-5">
              <HelpCircle size={16} className="text-[#0d9373]" />
              <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-2">
              {faqItems.map(faq => <div key={faq.id} className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)} className="w-full flex items-center justify-between px-5 py-4 text-left">
                    <span className="text-sm font-semibold text-gray-800 pr-4">{faq.question}</span>
                    <span className="shrink-0 text-gray-400">
                      {openFaq === faq.id ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </span>
                  </button>
                  <AnimatePresence>
                    {openFaq === faq.id && <motion.div initial={{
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
                        <div className="px-5 pb-4 border-t border-gray-50">
                          <p className="text-sm text-gray-600 leading-relaxed pt-3">{faq.answer}</p>
                        </div>
                      </motion.div>}
                  </AnimatePresence>
                </div>)}
            </div>
          </section>}

        {/* Platform Feature Overview */}
        {searchQuery === '' && selectedCategory === null && <section>
            <div className="flex items-center gap-2 mb-5">
              <Layers size={16} className="text-[#0d9373]" />
              <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Platform Feature Overview</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[{
            id: 'fo1',
            icon: <BarChart3 size={18} />,
            bg: 'bg-indigo-50',
            color: 'text-indigo-600',
            title: 'Business Intelligence',
            desc: 'Comprehensive reporting on listing performance, client engagement, agent productivity, and campaign ROI. Filter by date range and export to CSV or PDF.',
            badges: ['Report Dashboard', 'Date Filters', 'Export']
          }, {
            id: 'fo2',
            icon: <Megaphone size={18} />,
            bg: 'bg-pink-50',
            color: 'text-pink-600',
            title: 'Promotion Suite',
            desc: 'Four powerful promotion tools: Buyer Initiatives for buyer outreach, Client Promotion for personalised messages, Listing Promotion for property marketing, and Email Campaign for bulk sends.',
            badges: ['Buyer Initiatives', 'Client Promo', 'Listing Promo', 'Email Campaign']
          }, {
            id: 'fo3',
            icon: <Building2 size={18} />,
            bg: 'bg-teal-50',
            color: 'text-teal-600',
            title: 'Listing & Client Pools',
            desc: 'Centralised databases for all your listings and clients. Advanced search, filtering, and profile management keep your data organised and accessible.',
            badges: ['Multi-filter Search', 'Listing Profiles', 'Client Profiles']
          }, {
            id: 'fo4',
            icon: <Shield size={18} />,
            bg: 'bg-blue-50',
            color: 'text-blue-600',
            title: 'Agent Hub & Data Pipeline',
            desc: 'Automated agents continuously collect fresh listing data from REA, Domain, Today\'s Sydney, and Gumtree. The Data Process module monitors pipeline health and job status.',
            badges: ['REA', 'Domain', "Today's Sydney", 'Gumtree']
          }].map(feature => <div key={feature.id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-9 h-9 rounded-xl ${feature.bg} flex items-center justify-center ${feature.color}`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-sm font-bold text-gray-800">{feature.title}</h3>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed mb-3">{feature.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {feature.badges.map(badge => <span key={badge} className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${feature.bg} ${feature.color}`}>
                        {badge}
                      </span>)}
                  </div>
                </div>)}
            </div>
          </section>}

        {/* Status Indicators Guide */}
        {searchQuery === '' && selectedCategory === null && <section>
            <div className="flex items-center gap-2 mb-5">
              <Activity size={16} className="text-[#0d9373]" />
              <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Understanding Status Indicators</h2>
            </div>
            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[{
              id: 'si1',
              icon: <CheckCircle size={16} className="text-emerald-500" />,
              color: 'text-emerald-700',
              bg: 'bg-emerald-50',
              border: 'border-emerald-100',
              label: 'Success / Active',
              desc: 'Process completed successfully, or the agent/feature is operating normally with no issues.'
            }, {
              id: 'si2',
              icon: <AlertCircle size={16} className="text-amber-500" />,
              color: 'text-amber-700',
              bg: 'bg-amber-50',
              border: 'border-amber-100',
              label: 'Warning',
              desc: 'The process completed but encountered non-critical issues, such as filtered records or duplicate detections.'
            }, {
              id: 'si3',
              icon: <AlertCircle size={16} className="text-red-500" />,
              color: 'text-red-700',
              bg: 'bg-red-50',
              border: 'border-red-100',
              label: 'Error',
              desc: 'A critical failure occurred. The agent or process did not complete. Contact support if the issue persists.'
            }].map(status => <div key={status.id} className={`flex items-start gap-3 p-4 rounded-xl border ${status.bg} ${status.border}`}>
                    <div className="shrink-0 mt-0.5">{status.icon}</div>
                    <div>
                      <p className={`text-xs font-bold ${status.color} mb-1`}>{status.label}</p>
                      <p className="text-xs text-gray-600 leading-relaxed">{status.desc}</p>
                    </div>
                  </div>)}
              </div>
            </div>
          </section>}

        {/* Contact Support */}
        {searchQuery === '' && selectedCategory === null && <section>
            <div className="flex items-center gap-2 mb-5">
              <MessageSquare size={16} className="text-[#0d9373]" />
              <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Contact Support</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {contactOptions.map(opt => <div key={opt.id} className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
                  <div className={`w-10 h-10 rounded-xl ${opt.bg} flex items-center justify-center mb-3`}>
                    {opt.icon}
                  </div>
                  <h3 className="text-sm font-bold text-gray-800 mb-1">{opt.title}</h3>
                  <p className="text-xs text-gray-500 mb-1">{opt.description}</p>
                  <p className="text-[11px] text-gray-400 mb-4">{opt.availability}</p>
                  <button className="w-full text-xs font-semibold text-[#0d9373] border border-[#2dd4a8]/40 rounded-lg py-2 hover:bg-[#2dd4a8]/10 transition-colors">
                    {opt.action}
                  </button>
                </div>)}
            </div>
          </section>}

        {/* Footer */}
        <footer className="border-t border-gray-100 pt-6 pb-2 text-center">
          <p className="text-[11px] text-gray-400">
            <span>© 2025 McConnell Bourn. All rights reserved. </span>
            <span>Platform version 2.0</span>
          </p>
        </footer>
      </div>
    </main>;
};