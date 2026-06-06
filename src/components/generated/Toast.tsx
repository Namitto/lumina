import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
type ToastProps = {
  show: boolean;
  message: string;
};
export const Toast = ({
  show,
  message
}: ToastProps) => {
  return <AnimatePresence>
    {show && <motion.div initial={{
      opacity: 0,
      y: -16,
      x: 20
    }} animate={{
      opacity: 1,
      y: 0,
      x: 0
    }} exit={{
      opacity: 0,
      y: -16
    }} className="fixed top-6 right-6 z-[60] bg-emerald-600 text-white text-sm font-semibold px-4 py-3 rounded-xl shadow-2xl inline-flex items-center gap-2">
      <Check size={16} className="text-white" />
      <span>{message}</span>
    </motion.div>}
  </AnimatePresence>;
};