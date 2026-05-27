import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, GitCompare, Trash2 } from 'lucide-react';
import { useCompare } from '../context/CompareContext';

const CompareTray = () => {
  const { compareList, removeFromCompare, clearCompare, setCompareOpen } = useCompare();

  if (compareList.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-velocity-dark/95 border-t border-velocity-red/30 shadow-[0_-10px_30px_rgba(255,0,60,0.15)] backdrop-blur-lg px-4 py-4 md:py-5"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Header/Info */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-velocity-red/10 rounded-sm border border-velocity-red/20 text-velocity-red">
              <GitCompare className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading text-xs font-bold uppercase tracking-widest text-white">
                Comparison Engine
              </h4>
              <p className="text-gray-400 text-xs mt-0.5">
                {compareList.length} of 3 models selected
              </p>
            </div>
          </div>

          {/* Bike Slots */}
          <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto py-1 justify-center md:justify-start">
            {compareList.map((bike) => (
              <div
                key={bike._id}
                className="flex items-center gap-2 bg-white/5 border border-white/10 pr-1 pl-2 py-1.5 rounded-sm relative min-w-[140px] md:min-w-[170px]"
              >
                <img
                  src={bike.images && bike.images.length > 0 ? bike.images[0] : 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=150&auto=format&fit=crop'}
                  alt={bike.name}
                  className="w-10 h-7 object-cover rounded-sm bg-black/40"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=150&auto=format&fit=crop';
                  }}
                />
                <div className="truncate pr-4">
                  <span className="block text-[8px] text-velocity-red font-bold uppercase leading-none">{bike.brand}</span>
                  <span className="text-xs font-heading font-extrabold uppercase text-white leading-none truncate block mt-0.5">{bike.name}</span>
                </div>
                <button
                  onClick={() => removeFromCompare(bike._id)}
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-velocity-red transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            {/* Empty Slots */}
            {Array.from({ length: 3 - compareList.length }).map((_, i) => (
              <div
                key={i}
                className="hidden sm:flex items-center justify-center border border-dashed border-white/10 rounded-sm py-2 px-4 h-10 w-[140px] md:w-[170px]"
              >
                <span className="text-[10px] text-gray-600 font-heading font-bold uppercase tracking-wider">Empty Slot</span>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={clearCompare}
              className="flex-1 md:flex-initial btn-secondary flex items-center justify-center gap-1.5 py-2"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear
            </button>
            
            <button
              onClick={() => setCompareOpen(true)}
              disabled={compareList.length < 2}
              className={`flex-1 md:flex-initial btn-primary py-2 ${
                compareList.length < 2 
                  ? 'opacity-40 cursor-not-allowed hover:bg-velocity-red shadow-none hover:shadow-none active:scale-100' 
                  : ''
              }`}
            >
              Compare Now
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CompareTray;
