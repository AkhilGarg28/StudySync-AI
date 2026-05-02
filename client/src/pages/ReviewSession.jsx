import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { getReviewQueue, submitReview } from '../services/repetition.service';
import Flashcard from '../components/repetition/Flashcard';
import { pageVariants, pageTransition } from '../utils/animations';
import { CheckCircle2, ArrowLeft, Trophy } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ReviewSession = () => {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionEarned, setSessionEarned] = useState(0);
  const navigate = useNavigate();
  const { fetchUser } = useAuth(); // to refresh credits

  useEffect(() => {
    getReviewQueue()
      .then(res => setQueue(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleRatingSubmit = async (id, rating) => {
    try {
      const res = await submitReview(id, rating);
      if (res.data.creditsEarned) {
        setSessionEarned(prev => prev + res.data.creditsEarned);
      }
    } catch (err) {
      console.error(err);
    }
    
    setTimeout(() => {
      setCurrentIndex(prev => prev + 1);
    }, 300);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full" /></div>;
  }

  const isDone = currentIndex >= queue.length;
  
  if (isDone) {
    if (sessionEarned > 0) fetchUser(); // update context credits
    return (
      <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="max-w-md mx-auto text-center py-20">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-12 h-12" />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Review Complete!</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">You're all caught up for now.</p>
        
        {sessionEarned > 0 && (
          <div className="bg-brand-50 border border-brand-200 text-brand-800 rounded-xl p-4 mb-8 flex items-center justify-center gap-2">
            <Trophy className="w-5 h-5 text-brand-600" />
            <span className="font-semibold">Earned {sessionEarned} credits this session!</span>
          </div>
        )}
        
        <button onClick={() => navigate('/')} className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-brand-600 text-white rounded-xl font-medium hover:bg-brand-700 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Back to Dashboard
        </button>
      </motion.div>
    );
  }

  const currentItem = queue[currentIndex];

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="max-w-3xl mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => navigate('/')} className="text-gray-500 hover:text-gray-900 dark:hover:text-white flex items-center gap-2 transition-colors">
          <ArrowLeft className="w-5 h-5" /> Exit Session
        </button>
        <div className="text-sm font-medium text-gray-500 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
          {currentIndex + 1} / {queue.length}
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-12">
        <motion.div 
          className="bg-brand-500 h-2 rounded-full" 
          initial={{ width: 0 }}
          animate={{ width: `${((currentIndex) / queue.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentItem._id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <Flashcard item={currentItem} onSubmitRating={handleRatingSubmit} />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};

export default ReviewSession;
