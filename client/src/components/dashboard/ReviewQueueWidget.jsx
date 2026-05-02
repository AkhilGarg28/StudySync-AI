import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Brain, ArrowRight, AlertCircle } from 'lucide-react';
import { getReviewQueue } from '../../services/repetition.service';
import Card from '../ui/Card';

const ReviewQueueWidget = () => {
  const [queueCount, setQueueCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [urgency, setUrgency] = useState('low'); // 'low', 'medium', 'high'
  const navigate = useNavigate();

  useEffect(() => {
    getReviewQueue()
      .then((res) => {
        const queue = res.data.data || [];
        setQueueCount(queue.length);
        if (queue.length > 0) {
          const oldestDue = new Date(queue[0].dueDate);
          const now = new Date();
          const diffDays = (now - oldestDue) / (1000 * 60 * 60 * 24);
          if (diffDays > 2) setUrgency('high');
          else if (diffDays > 0) setUrgency('medium');
          else setUrgency('low');
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="animate-pulse h-24 bg-gray-100 dark:bg-gray-800 rounded-xl" />;

  if (queueCount === 0) return null; // Hide if nothing to review

  const urgencyColors = {
    high: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800/50 text-red-700 dark:text-red-300',
    medium: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800/50 text-yellow-700 dark:text-yellow-300',
    low: 'bg-brand-50 dark:bg-brand-900/20 border-brand-200 dark:border-brand-800/50 text-brand-700 dark:text-brand-300',
  };

  return (
    <Card className={`h-full border ${urgencyColors[urgency]} shadow-sm`}>
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/50 dark:bg-black/20 rounded-lg">
            {urgency === 'high' ? <AlertCircle className="w-6 h-6" /> : <Brain className="w-6 h-6" />}
          </div>
          <div>
            <h3 className="font-semibold text-lg">Spaced Repetition</h3>
            <p className="text-sm opacity-80">{queueCount} concepts due for review</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05, x: 2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/review')}
          className="flex items-center gap-1 px-4 py-2 bg-white/80 dark:bg-black/30 backdrop-blur-sm rounded-lg font-medium shadow-sm hover:shadow transition-all"
        >
          Start <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>
    </Card>
  );
};

export default ReviewQueueWidget;
