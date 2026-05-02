import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getTrendingLogs } from '../../services/logs.service';
import Card from '../ui/Card';
import { TrendingUp, Eye, Star } from 'lucide-react';
import { timeAgo } from '../../utils/formatDate';

const TrendingNotes = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrendingLogs()
      .then((res) => setLogs(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="animate-pulse h-32 bg-gray-100 dark:bg-gray-800 rounded-xl" />;

  return (
    <Card className="h-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-lg">
      <Card.Header>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-brand-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Trending Notes</h3>
        </div>
      </Card.Header>
      <div className="p-4 space-y-4">
        {logs.length === 0 ? (
          <p className="text-sm text-gray-500">No trending notes yet.</p>
        ) : (
          logs.map((log) => (
            <motion.div
              key={log._id}
              whileHover={{ scale: 1.02 }}
              className="p-3 border border-gray-100 dark:border-gray-700 rounded-lg hover:border-brand-300 dark:hover:border-brand-600 transition-colors cursor-pointer"
              onClick={() => window.location.href = `/hub`}
            >
              <h4 className="font-medium text-gray-900 dark:text-white line-clamp-1">{log.topic}</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 line-clamp-1">{log.description}</p>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {log.views || 0}</span>
                <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {log.rating || 0}</span>
                <span className="ml-auto">{timeAgo(log.createdAt)}</span>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </Card>
  );
};

export default TrendingNotes;
