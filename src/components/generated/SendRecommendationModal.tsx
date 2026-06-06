import React, { useRef, useState } from 'react';
import { X, Send, Bed, Bath, Car, Bold, Italic, Underline, Strikethrough, AlignLeft, AlignCenter, List, ListOrdered, Link as LinkIcon, Image as ImageIcon, Paperclip, Sparkles, ScanLine, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
type Recipient = {
  id: string;
  name: string;
  initials: string;
  role?: string;
  avatarGradient?: string;
};
type ListingPreview = {
  address: string;
  price: string;
  beds?: number;
  baths?: number;
  car?: number;
  image?: string;
};
type SendRecommendationModalProps = {
  open: boolean;
  onClose: () => void;
  onSent: (recipients: Recipient[]) => void;
  recipients: Recipient[];
  listing: ListingPreview;
};
const roleBadgeStyles: Record<string, string> = {
  Buyer: 'bg-violet-50 text-violet-700 border-violet-200',
  Vendor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Landlord: 'bg-amber-50 text-amber-700 border-amber-200',
  Tenant: 'bg-sky-50 text-sky-700 border-sky-200'
};
export const SendRecommendationModal = ({
  open,
  onClose,
  onSent,
  recipients,
  listing
}: SendRecommendationModalProps) => {
  const [sendMode, setSendMode] = useState<'edit' | 'preview'>('edit');
  const [subject, setSubject] = useState(`Property Match: ${listing.address} — We found a great match for you`);
  const firstName = recipients[0]?.name?.split(' ')[0] || 'there';
  const defaultEmailBody = `Hi ${firstName},\n\nBased on your requirements, we've found a property we think you'll love:\n\n${listing.address}\n${listing.price}\n\nWould you like to schedule an inspection?\n\n— Your MagicPath Team`;
  const [emailBody, setEmailBody] = useState(defaultEmailBody);
  const [boldActive, setBoldActive] = useState(false);
  const [italicActive, setItalicActive] = useState(false);
  const [underlineActive, setUnderlineActive] = useState(false);
  const [strikeActive, setStrikeActive] = useState(false);
  const [alignActive, setAlignActive] = useState<'left' | 'center'>('left');
  const [listActive, setListActive] = useState<'none' | 'bullet' | 'ordered'>('none');
  const [mergeTagOpen, setMergeTagOpen] = useState(false);
  const mergeTags = ['{{name}}', '{{agent_name}}', '{{property_address}}', '{{suburb}}', '{{date}}', '{{price}}'];
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const attachInputRef = useRef<HTMLInputElement | null>(null);
  if (!open) return null;
  const toolBtn = (active: boolean) => `w-7 h-7 rounded flex items-center justify-center cursor-pointer text-xs font-bold transition-colors ${active ? 'bg-violet-100 text-violet-700' : 'text-gray-500 hover:bg-gray-100'}`;
  return <React.Fragment>
      <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} exit={{
      opacity: 0
    }} onClick={onClose} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" />
      <motion.div initial={{
      opacity: 0,
      scale: 0.95,
      y: 10
    }} animate={{
      opacity: 1,
      scale: 1,
      y: 0
    }} exit={{
      opacity: 0,
      scale: 0.95,
      y: 10
    }} className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[860px] max-w-[95vw] max-h-[88vh] flex flex-col bg-white rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-white rounded-t-2xl shrink-0">
          <h3 className="text-base font-bold text-[#1F0942]">Send Recommendation</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-5 flex-1 overflow-y-auto">
          {/* Recipients */}
          <div>
            <p className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold mb-2">
              Recipients ({recipients.length})
            </p>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {recipients.map(r => <div key={r.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${r.avatarGradient || 'from-violet-400 to-violet-600'} text-white text-xs font-bold flex items-center justify-center shrink-0`}>
                    {r.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#1F0942] truncate">{r.name}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {r.role && <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full border ${roleBadgeStyles[r.role] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
                      {r.role}
                    </span>}
                  </div>
                </div>)}
            </div>
          </div>

          {/* Edit / Preview toggle */}
          <div className="flex items-center justify-end gap-3 flex-wrap">
            <div className="inline-flex border border-gray-200 rounded-lg overflow-hidden text-xs font-semibold">
              <button onClick={() => setSendMode('edit')} className={`px-3 py-1.5 transition-colors ${sendMode === 'edit' ? 'bg-[#1F0942] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                Edit
              </button>
              <button onClick={() => setSendMode('preview')} className={`px-3 py-1.5 border-l border-gray-200 transition-colors ${sendMode === 'preview' ? 'bg-[#1F0942] text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}>
                Preview
              </button>
            </div>
          </div>

          {/* Email content */}
          {sendMode === 'edit' && <div className="space-y-3">
            <div>
              <label className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Subject</label>
              <input value={subject} onChange={e => setSubject(e.target.value)} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-400" />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Message</label>
              {/* Toolbar */}
              <div className="flex items-center gap-1 px-2 py-1.5 border border-gray-200 border-b-0 rounded-t-lg bg-gray-50 flex-wrap">
                <button type="button" onClick={() => setBoldActive(v => !v)} className={toolBtn(boldActive)} aria-label="Bold"><Bold size={13} /></button>
                <button type="button" onClick={() => setItalicActive(v => !v)} className={toolBtn(italicActive)} aria-label="Italic"><Italic size={13} /></button>
                <button type="button" onClick={() => setUnderlineActive(v => !v)} className={toolBtn(underlineActive)} aria-label="Underline"><Underline size={13} /></button>
                <button type="button" onClick={() => setStrikeActive(v => !v)} className={toolBtn(strikeActive)} aria-label="Strikethrough"><Strikethrough size={13} /></button>
                <span className="w-px h-4 bg-gray-200 mx-1" />
                <button type="button" onClick={() => setAlignActive('left')} className={toolBtn(alignActive === 'left')} aria-label="Align left"><AlignLeft size={13} /></button>
                <button type="button" onClick={() => setAlignActive('center')} className={toolBtn(alignActive === 'center')} aria-label="Align center"><AlignCenter size={13} /></button>
                <span className="w-px h-4 bg-gray-200 mx-1" />
                <button type="button" onClick={() => setListActive(v => v === 'bullet' ? 'none' : 'bullet')} className={toolBtn(listActive === 'bullet')} aria-label="Bullet list"><List size={13} /></button>
                <button type="button" onClick={() => setListActive(v => v === 'ordered' ? 'none' : 'ordered')} className={toolBtn(listActive === 'ordered')} aria-label="Numbered list"><ListOrdered size={13} /></button>
                <span className="w-px h-4 bg-gray-200 mx-1" />
                <button type="button" className={toolBtn(false)} aria-label="Insert link"><LinkIcon size={13} /></button>
                <button type="button" onClick={() => imageInputRef.current?.click()} className={toolBtn(false)} aria-label="Insert image"><ImageIcon size={13} /></button>
                <button type="button" onClick={() => attachInputRef.current?.click()} className={toolBtn(false)} aria-label="Attach file"><Paperclip size={13} /></button>
                <span className="w-px h-4 bg-gray-200 mx-1" />
                <div className="relative">
                  <button type="button" onClick={() => setMergeTagOpen(o => !o)} className="relative h-7 px-2 rounded border border-gray-200 text-[10px] font-semibold text-violet-700 bg-violet-50 hover:bg-violet-100 hover:border-violet-300 transition-colors cursor-pointer inline-flex items-center gap-1">
                    <ScanLine size={11} /> Merge Tag <ChevronDown size={10} />
                  </button>
                  {mergeTagOpen && <div className="absolute bottom-full mb-1 right-0 z-30 bg-white border border-gray-200 rounded-xl shadow-lg py-1 min-w-[160px]">
                    {mergeTags.map(tag => <button key={tag} type="button" onClick={() => {
                    setEmailBody(prev => prev + tag);
                    setMergeTagOpen(false);
                  }} className="px-3 py-1.5 text-[11px] font-mono text-violet-700 hover:bg-violet-50 cursor-pointer w-full text-left">
                      {tag}
                    </button>)}
                  </div>}
                </div>
              </div>
              <textarea value={emailBody} onChange={e => setEmailBody(e.target.value)} rows={10} className="w-full px-3 py-2 text-sm border border-gray-200 rounded-b-lg focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none font-sans min-h-[220px]" />
              <input ref={imageInputRef} type="file" accept="image/*" multiple className="hidden" />
              <input ref={attachInputRef} type="file" multiple className="hidden" />
              <div className="mt-2 flex justify-end">
                <button type="button" className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-violet-50 text-violet-700 hover:bg-violet-100 transition-colors">
                  <Sparkles size={12} />
                  <span>AI Draft</span>
                </button>
              </div>
            </div>
          </div>}

          {sendMode === 'preview' && <div className="space-y-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold mb-1">Subject</p>
              <p className="text-sm font-semibold text-[#1F0942]">{subject}</p>
            </div>
            <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50">
              <div className="p-4 space-y-3">
                <p className="text-sm text-[#3A2B6B] whitespace-pre-line">{emailBody}</p>
                {listing.image && <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <div className="h-32 overflow-hidden">
                    <img src={listing.image} alt={listing.address} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-[#1F0942]">{listing.address}</p>
                    <p className="text-base font-bold text-violet-700 mt-0.5">{listing.price}</p>
                    {(listing.beds != null || listing.baths != null || listing.car != null) && <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500">
                      {listing.beds != null && <span className="inline-flex items-center gap-1"><Bed size={11} /> {listing.beds}</span>}
                      {listing.baths != null && <span className="inline-flex items-center gap-1"><Bath size={11} /> {listing.baths}</span>}
                      {listing.car != null && <span className="inline-flex items-center gap-1"><Car size={11} /> {listing.car}</span>}
                    </div>}
                  </div>
                </div>}
              </div>
            </div>
          </div>}
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-end gap-2 bg-white rounded-b-2xl shrink-0">
          <button onClick={onClose} className="text-sm font-medium px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button onClick={() => onSent(recipients)} className="bg-[#1F0942] text-white rounded-xl px-6 py-2.5 font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#2C1463] transition-colors">
            <Send size={14} /> Send Now
          </button>
        </div>
      </motion.div>
    </React.Fragment>;
};
export type { Recipient, ListingPreview };