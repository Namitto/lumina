import React, { useState } from 'react';
import { Download, Eye, Save, Upload, FileText, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
type PreviewRow = {
  id: number;
  name: string;
  address: string;
  suburb: string;
  state: string;
  type: string;
  price: string;
  status: string;
};
const previewRows: PreviewRow[] = [{
  id: 1,
  name: 'Rui Shi',
  address: '745/9 Rothschild Avenue',
  suburb: 'Rosebery',
  state: 'NSW',
  type: 'rent',
  price: '$650/wk',
  status: 'Valid'
}, {
  id: 2,
  name: 'Carlos Trullenque',
  address: '30/595 Willoughby Road',
  suburb: 'Willoughby',
  state: 'NSW',
  type: 'buyer',
  price: '$1,200,000',
  status: 'Valid'
}, {
  id: 3,
  name: 'Samuel Lee',
  address: '6/6-8 Culworth Avenue',
  suburb: 'Killara',
  state: 'NSW',
  type: 'buyer',
  price: '$2,100,000',
  status: 'Valid'
}, {
  id: 4,
  name: 'Wan Yu Chen',
  address: '25/13 Potter Street',
  suburb: 'Waterloo',
  state: 'NSW',
  type: 'buyer',
  price: '$980,000',
  status: 'Warning'
}, {
  id: 5,
  name: 'Anna Fischer',
  address: '12/44 George Street',
  suburb: 'Sydney',
  state: 'NSW',
  type: 'buyer',
  price: '$1,500,000',
  status: 'Valid'
}];
type JobStatus = {
  id: string;
  label: string;
  status: 'completed' | 'running' | 'pending';
  time: string;
};
const jobStatuses: JobStatus[] = [{
  id: 'js-1',
  label: 'Data Ingestion',
  status: 'completed',
  time: '2026-03-09 19:15:02'
}, {
  id: 'js-2',
  label: 'Schema Validation',
  status: 'completed',
  time: '2026-03-09 19:16:14'
}, {
  id: 'js-3',
  label: 'Deduplication Pass',
  status: 'completed',
  time: '2026-03-09 19:17:46'
}, {
  id: 'js-4',
  label: 'AI Engine Sync',
  status: 'running',
  time: 'In progress…'
}, {
  id: 'js-5',
  label: 'Report Generation',
  status: 'pending',
  time: 'Waiting'
}];
const statusIcon = (s: JobStatus['status']) => {
  if (s === 'completed') return <CheckCircle size={15} className="text-emerald-500" />;
  if (s === 'running') return <Clock size={15} className="text-amber-500 animate-pulse" />;
  return <AlertCircle size={15} className="text-gray-300" />;
};
const statusLabel = (s: JobStatus['status']) => {
  if (s === 'completed') return <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">Completed</span>;
  if (s === 'running') return <span className="text-[11px] font-semibold text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">Running</span>;
  return <span className="text-[11px] font-semibold text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full">Pending</span>;
};
export const DataProcessPage = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [saved, setSaved] = useState(false);
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) setUploadedFile(file.name);
  };
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setUploadedFile(file.name);
  };
  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
  return <main className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Data Upload</h2>
          <p className="text-sm text-gray-400 mt-0.5">Manage and process your raw data files</p>
        </div>
        <div className="flex items-center gap-3">
          <motion.button whileTap={{
          scale: 0.97
        }} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-violet-200 text-violet-600 text-sm font-semibold hover:bg-violet-50 transition-colors">
            <Download size={15} />
            <span>Download Template</span>
          </motion.button>
          <motion.button whileTap={{
          scale: 0.97
        }} onClick={() => setShowPreview(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-amber-200 text-amber-600 text-sm font-semibold hover:bg-amber-50 transition-colors">
            <Eye size={15} />
            <span>Validation and Preview</span>
          </motion.button>
          <motion.button whileTap={{
          scale: 0.97
        }} onClick={handleSave} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm ${saved ? 'bg-emerald-500 text-white shadow-emerald-100' : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-100'}`}>
            <Save size={15} />
            <span>{saved ? 'Saved!' : 'Save'}</span>
          </motion.button>
        </div>
      </div>

      {/* Top row: Last Update + Upload Zone */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Last Update Card */}
        <motion.div initial={{
        opacity: 0,
        y: 16
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.35
      }} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col justify-between">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Last update date</p>
          <div>
            <p className="text-2xl font-bold text-gray-900 tabular-nums">2026-03-09</p>
            <p className="text-base font-semibold text-violet-500 mt-1 tabular-nums">19:17:46</p>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            <span className="text-sm font-semibold text-emerald-600">Raw number: 6,032 lines</span>
          </div>
        </motion.div>

        {/* Upload Zone */}
        <motion.div initial={{
        opacity: 0,
        y: 16
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.35,
        delay: 0.06
      }} className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Upload File</p>
          <label htmlFor="file-upload" onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop} className={`flex flex-col items-center justify-center gap-3 h-40 rounded-xl border-2 border-dashed cursor-pointer transition-all ${isDragging ? 'border-violet-400 bg-violet-50' : uploadedFile ? 'border-emerald-300 bg-emerald-50' : 'border-gray-200 hover:border-violet-300 hover:bg-violet-50/40'}`}>
            {uploadedFile ? <div className="flex flex-col items-center gap-2">
                <FileText size={32} className="text-emerald-500" />
                <p className="text-sm font-semibold text-emerald-700">{uploadedFile}</p>
                <p className="text-xs text-emerald-500">File ready for validation</p>
              </div> : <div className="flex flex-col items-center gap-2">
                <Upload size={32} className="text-violet-400" />
                <p className="text-base font-bold text-violet-500">Upload</p>
                <p className="text-xs text-gray-400">Drag & drop or click to browse • .csv, .xlsx supported</p>
              </div>}
            <input id="file-upload" type="file" accept=".csv,.xlsx" className="hidden" onChange={handleFileChange} />
          </label>
        </motion.div>
      </div>

      {/* Processing Jobs */}
      <motion.div initial={{
      opacity: 0,
      y: 16
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.35,
      delay: 0.12
    }} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-base font-bold text-gray-900 mb-4">Processing Jobs</h3>
        <div className="space-y-3">
          {jobStatuses.map((job, idx) => <motion.div key={job.id} initial={{
          opacity: 0,
          x: -10
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          delay: 0.15 + idx * 0.07
        }} className="flex items-center gap-4 py-3 px-4 rounded-lg bg-gray-50/70 border border-gray-100">
              <span>{statusIcon(job.status)}</span>
              <span className="flex-1 text-sm font-medium text-gray-700">{job.label}</span>
              <span className="text-xs text-gray-400 tabular-nums">{job.time}</span>
              <span>{statusLabel(job.status)}</span>
            </motion.div>)}
        </div>
      </motion.div>

      {/* Data View */}
      <motion.div initial={{
      opacity: 0,
      y: 16
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.35,
      delay: 0.2
    }} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-bold text-gray-900">Data View</h3>
          {showPreview && <span className="text-xs font-medium text-violet-600 bg-violet-50 border border-violet-100 px-2.5 py-0.5 rounded-full">
              Preview Mode
            </span>}
        </div>

        <AnimatePresence mode="wait">
          {showPreview ? <motion.div key="preview" initial={{
          opacity: 0,
          y: 8
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: 8
        }} transition={{
          duration: 0.25
        }}>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100">
                      {['ID', 'Name', 'Address', 'Suburb', 'State', 'Type', 'Price', 'Status'].map(col => <th key={col} className="text-left py-3 px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">{col}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {previewRows.map(row => <tr key={row.id} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                        <td className="py-3 px-4 text-sm text-gray-500">{row.id}</td>
                        <td className="py-3 px-4 text-sm font-medium text-gray-800">{row.name}</td>
                        <td className="py-3 px-4 text-sm text-gray-500">{row.address}</td>
                        <td className="py-3 px-4 text-sm text-gray-500">{row.suburb}</td>
                        <td className="py-3 px-4 text-sm text-gray-500">{row.state}</td>
                        <td className="py-3 px-4 text-sm text-gray-500 capitalize">{row.type}</td>
                        <td className="py-3 px-4 text-sm font-semibold text-gray-800">{row.price}</td>
                        <td className="py-3 px-4">
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${row.status === 'Valid' ? 'text-emerald-600 bg-emerald-50 border-emerald-100' : 'text-amber-600 bg-amber-50 border-amber-100'}`}>
                            {row.status}
                          </span>
                        </td>
                      </tr>)}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-400">Showing 1–5 of 6,032 rows</p>
                <div className="flex items-center gap-2">
                  <button className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors text-xs font-semibold">‹</button>
                  <button className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors text-xs font-semibold">›</button>
                </div>
              </div>
            </motion.div> : <motion.div key="empty" initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="flex flex-col items-center justify-center py-16 gap-3">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                <Upload size={24} className="text-gray-300" />
              </div>
              <p className="text-sm font-medium text-gray-400">No data. Click Validation and Preview.</p>
              <p className="text-xs text-gray-300">Upload a file first, then click Validation and Preview</p>
            </motion.div>}
        </AnimatePresence>

        {!showPreview && <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-400">Showing 0–00 of 0</p>
            <div className="flex items-center gap-2">
              <button className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 text-xs font-semibold">‹</button>
              <button className="w-7 h-7 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 text-xs font-semibold">›</button>
            </div>
          </div>}
      </motion.div>
    </main>;
};