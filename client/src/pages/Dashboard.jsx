import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Coins, Flame, Clock, Upload, AlertTriangle, Sparkles, Share2, Users, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getMyLogs } from '../services/logs.service';
import { getDailySummary } from '../services/ai.service';
import UploadModal from '../components/upload/UploadModal';
import StatsGrid from '../components/dashboard/StatsGrid';
import RecentActivity from '../components/dashboard/RecentActivity';
import TrendingNotes from '../components/dashboard/TrendingNotes';
import WeeklyActivityGraph from '../components/dashboard/WeeklyActivityGraph';
import ReviewQueueWidget from '../components/dashboard/ReviewQueueWidget';
import { pageVariants, pageTransition, fadeInUp, containerVariants } from '../utils/animations';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [logs, setLogs] = useState([]);
  const [showUpload, setShowUpload] = useState(false);
  const [dailySummary, setDailySummary] = useState(null);

  useEffect(() => {
    getMyLogs({ limit: 5 }).then((r) => setLogs(r.data.data || [])).catch(() => {});
    getDailySummary().then((r) => setDailySummary(r.data.data)).catch(() => {});
  }, []);

  // Prepare stats data for StatsGrid
  const statsData = [
    {
      label: 'Credits',
      value: user?.credits || 0,
      icon: Coins,
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
      trend: {
        value: 12,
        direction: 'up',
      },
    },
    {
      label: 'Streak',
      value: `${user?.streak || 0} 🔥`,
      icon: Flame,
      color: '#ef4444',
      gradient: 'linear-gradient(135deg, #f87171 0%, #ef4444 100%)',
      trend: {
        value: 5,
        direction: 'up',
      },
    },
    {
      label: 'Total Hours',
      value: `${(user?.studyStats?.totalHours || 0).toFixed(1)}h`,
      icon: Clock,
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)',
      trend: {
        value: 8,
        direction: 'up',
      },
    },
    {
      label: 'Uploads',
      value: user?.studyStats?.totalUploads || 0,
      icon: Upload,
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
      trend: {
        value: 3,
        direction: 'up',
      },
    },
  ];

  return (
    <motion.div
      className="space-y-6 md:space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Header Section with Glassmorphism */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 rounded-2xl bg-gradient-to-br from-brand-50/50 to-purple-50/50 dark:from-brand-950/30 dark:to-purple-950/30 backdrop-blur-sm border border-brand-100/20 dark:border-brand-800/20"
        variants={fadeInUp}
      >
        <div>
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-brand-600 to-purple-600 dark:from-brand-400 dark:to-purple-400 bg-clip-text text-transparent">
            Welcome, {user?.name?.split(' ')[0] || 'Student'} 👋
          </h2>
          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mt-1">
            Track your consistency and keep building your streak.
          </p>
        </div>
      </motion.div>

      {/* AI Learning Hub Banner */}
      <motion.div variants={fadeInUp} className="bg-gradient-to-r from-brand-600 to-purple-600 rounded-2xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>
        
        <div className="relative z-10 space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm border border-white/20 w-fit">
            <Sparkles className="w-4 h-4" /> New Feature
          </div>
          <h3 className="text-2xl font-bold">AI Learning Hub</h3>
          <p className="text-brand-100 max-w-md text-sm sm:text-base">Generate personalized notes, flashcards, quizzes, and visual study roadmaps instantly.</p>
        </div>
        
        <button 
          onClick={() => navigate('/study-assistant')} 
          className="relative z-10 w-full md:w-auto px-6 py-3 bg-white text-brand-700 font-bold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
        >
          Open AI Hub
        </button>
      </motion.div>

      {/* Quick Actions Row */}
      <motion.div variants={fadeInUp} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.button
          onClick={() => setShowUpload(true)}
          className="flex flex-col items-center justify-center p-4 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 rounded-xl hover:bg-brand-100 dark:hover:bg-brand-900/40 transition-colors border border-brand-100 dark:border-brand-800/50"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <Upload className="w-6 h-6 mb-2" />
          <span className="text-sm font-medium">Log Study</span>
        </motion.button>
        <motion.button
          onClick={() => navigate('/rooms')}
          className="flex flex-col items-center justify-center p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors border border-blue-100 dark:border-blue-800/50"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <Users className="w-6 h-6 mb-2" />
          <span className="text-sm font-medium">Join Room</span>
        </motion.button>
        <motion.button
          onClick={() => navigate('/quiz')}
          className="flex flex-col items-center justify-center p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-xl hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors border border-green-100 dark:border-green-800/50"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <BookOpen className="w-6 h-6 mb-2" />
          <span className="text-sm font-medium">Take Quiz</span>
        </motion.button>
        <motion.button
          onClick={() => {
            if (user?.referralCode) {
              navigator.clipboard.writeText(user.referralCode);
              alert('Referral code copied! Share with friends to earn 50 credits.');
            }
          }}
          className="flex flex-col items-center justify-center p-4 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors border border-purple-100 dark:border-purple-800/50"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <Share2 className="w-6 h-6 mb-2" />
          <span className="text-sm font-medium">Invite Friend</span>
        </motion.button>
      </motion.div>

      {/* Streak Risk Reminder */}
      {user?.streakRisk && (
        <motion.div variants={fadeInUp} className="p-4 bg-orange-50 border border-orange-200 rounded-xl flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="text-orange-800 font-medium">Your Streak is at Risk!</h4>
            <p className="text-sm text-orange-700 mt-1">You didn't study today. Log a study session now to keep your {user.streak}-day streak alive 🔥.</p>
          </div>
        </motion.div>
      )}

      {/* AI Daily Summary */}
      {dailySummary && (
        <motion.div variants={fadeInUp} className="p-5 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border border-indigo-100 dark:border-indigo-800 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-semibold text-indigo-900 dark:text-indigo-300">AI Daily Insights</h3>
          </div>
          <p className="text-sm text-indigo-800 dark:text-indigo-200">{dailySummary.summary}</p>
          {(dailySummary.weakAreas?.length > 0 || dailySummary.suggestedNextTopic) && (
            <div className="mt-3 flex flex-wrap gap-2">
              {dailySummary.suggestedNextTopic && (
                <span className="text-xs font-medium px-2 py-1 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 rounded-md shadow-sm border border-indigo-100 dark:border-indigo-800">
                  Next: {dailySummary.suggestedNextTopic}
                </span>
              )}
              {dailySummary.weakAreas?.map((area, i) => (
                <span key={i} className="text-xs font-medium px-2 py-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-md border border-red-100 dark:border-red-800">
                  Needs review: {area}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* Stats Grid */}
      <motion.div variants={fadeInUp}>
        <StatsGrid items={statsData} />
      </motion.div>

      {/* Review Queue Widget */}
      <motion.div variants={fadeInUp}>
        <ReviewQueueWidget />
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Weekly Activity & Recent Logs */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div variants={fadeInUp}>
            <WeeklyActivityGraph />
          </motion.div>
          
          <motion.div
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-100 dark:border-gray-700 rounded-2xl p-6 shadow-lg"
            variants={fadeInUp}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1 h-6 bg-gradient-to-b from-brand-600 to-purple-600 rounded-full" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recent Study Logs
              </h3>
            </div>
            <RecentActivity logs={logs} />
          </motion.div>
        </div>

        {/* Right Column: Trending Notes */}
        <div className="lg:col-span-1">
          <motion.div variants={fadeInUp} className="h-full">
            <TrendingNotes />
          </motion.div>
        </div>
      </div>

      {showUpload && (
        <UploadModal
          onClose={() => setShowUpload(false)}
          onSuccess={(log) => setLogs((prev) => [log, ...prev].slice(0, 5))}
        />
      )}
    </motion.div>
  );
};

export default Dashboard;
