import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Star, XCircle, RotateCcw, CheckCircle, ThumbsUp, Medal } from 'lucide-react';

const Flashcard = ({ item, onSubmitRating }) => {
  const [flipped, setFlipped] = useState(false);

  // Ratings 0-5
  const ratingOptions = [
    { value: 0, label: 'Forgot', icon: XCircle, color: 'text-red-500', bg: 'bg-red-50 hover:bg-red-100 border-red-200' },
    { value: 1, label: 'Hard', icon: RotateCcw, color: 'text-orange-500', bg: 'bg-orange-50 hover:bg-orange-100 border-orange-200' },
    { value: 2, label: 'Struggled', icon: BrainCircuit, color: 'text-yellow-500', bg: 'bg-yellow-50 hover:bg-yellow-100 border-yellow-200' },
    { value: 3, label: 'Passed', icon: CheckCircle, color: 'text-blue-500', bg: 'bg-blue-50 hover:bg-blue-100 border-blue-200' },
    { value: 4, label: 'Good', icon: ThumbsUp, color: 'text-indigo-500', bg: 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200' },
    { value: 5, label: 'Easy', icon: Medal, color: 'text-green-500', bg: 'bg-green-50 hover:bg-green-100 border-green-200' },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto perspective-1000 h-96">
      <motion.div
        className="w-full h-full relative preserve-3d cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        {/* Front */}
        <div
          className={`absolute w-full h-full flex flex-col justify-center items-center p-8 bg-white dark:bg-gray-800 border-2 border-brand-100 dark:border-brand-800/30 shadow-xl rounded-2xl [backface-visibility:hidden] [-webkit-backface-visibility:hidden] ${flipped ? 'pointer-events-none' : ''}`}
          onClick={() => !flipped && setFlipped(true)}
        >
          <div className="absolute top-4 left-4 flex items-center gap-2 text-brand-600 dark:text-brand-400">
            <BrainCircuit className="w-5 h-5" />
            <span className="text-sm font-semibold">{item.conceptName}</span>
          </div>
          <p className="text-sm text-gray-400 absolute top-4 right-4 text-center">Tap to flip</p>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mt-4">
            {item.frontContent}
          </h2>
        </div>

        {/* Back */}
        <div
          className={`absolute w-full h-full flex flex-col justify-between p-8 bg-gradient-to-br from-brand-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 border-2 border-brand-200 dark:border-brand-700 shadow-xl rounded-2xl [transform:rotateY(180deg)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]`}
        >
          <div className="flex-1 flex flex-col justify-center items-center overflow-y-auto">
             <h2 className="text-xl md:text-2xl text-center text-gray-800 dark:text-gray-100 font-medium">
              {item.backContent}
            </h2>
          </div>

          <div className="pt-6 mt-4 border-t border-brand-200/50 dark:border-gray-700">
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-3 font-medium">How well did you know this?</p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {ratingOptions.map((opt) => (
                <motion.button
                  key={opt.value}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => { e.stopPropagation(); onSubmitRating(item._id, opt.value); setFlipped(false); }}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border ${opt.bg} transition-colors`}
                >
                  <opt.icon className={`w-5 h-5 mb-1 ${opt.color}`} />
                  <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300">{opt.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Flashcard;
