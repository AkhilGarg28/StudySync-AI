import React, { useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';
import toast from 'react-hot-toast';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { pageVariants, pageTransition } from '../utils/animations';
import { Sun, Moon, Bell, Lock, User, Target, CheckCircle } from 'lucide-react';

// Toggle Switch Component
const Toggle = ({ enabled, onChange, label }) => (
  <button
    type="button"
    onClick={() => onChange(!enabled)}
    className={`
      relative inline-flex h-6 w-11 items-center rounded-full transition-colors
      focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2
      ${enabled ? 'bg-brand-600' : 'bg-gray-300 dark:bg-gray-600'}
    `}
    role="switch"
    aria-checked={enabled}
    aria-label={label}
  >
    <span
      className={`
        inline-block h-4 w-4 transform rounded-full bg-white transition-transform
        ${enabled ? 'translate-x-6' : 'translate-x-1'}
      `}
    />
  </button>
);

const Settings = () => {
  const { user, updateUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [studyGoalHours, setStudyGoalHours] = useState(user?.preferences?.studyGoalHours || 4);
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    reminders: true,
    achievements: true,
  });
  const [isSaving, setIsSaving] = useState(false);

  const save = async () => {
    setIsSaving(true);
    try {
      const { data } = await api.put('/users/me', { preferences: { studyGoalHours } });
      updateUser({ preferences: data.data.preferences });
      toast.success('Settings saved successfully!');
    } catch {
      toast.error('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const settingsSections = [
    {
      title: 'Appearance',
      icon: theme === 'dark' ? Moon : Sun,
      items: [
        {
          label: 'Dark Mode',
          description: 'Toggle between light and dark theme',
          control: (
            <Toggle
              enabled={theme === 'dark'}
              onChange={toggleTheme}
              label="Dark mode toggle"
            />
          ),
        },
      ],
    },
    {
      title: 'Study Preferences',
      icon: Target,
      items: [
        {
          label: 'Daily Study Goal',
          description: 'Set your daily study target in hours',
          control: (
            <Input
              type="number"
              min={1}
              max={16}
              value={studyGoalHours}
              onChange={(e) => setStudyGoalHours(Number(e.target.value))}
              className="w-24"
            />
          ),
        },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        {
          label: 'Email Notifications',
          description: 'Receive updates via email',
          control: (
            <Toggle
              enabled={notifications.email}
              onChange={(val) => setNotifications({ ...notifications, email: val })}
              label="Email notifications"
            />
          ),
        },
        {
          label: 'Push Notifications',
          description: 'Receive browser push notifications',
          control: (
            <Toggle
              enabled={notifications.push}
              onChange={(val) => setNotifications({ ...notifications, push: val })}
              label="Push notifications"
            />
          ),
        },
        {
          label: 'Study Reminders',
          description: 'Get reminded about your study sessions',
          control: (
            <Toggle
              enabled={notifications.reminders}
              onChange={(val) => setNotifications({ ...notifications, reminders: val })}
              label="Study reminders"
            />
          ),
        },
        {
          label: 'Achievement Alerts',
          description: 'Get notified when you unlock achievements',
          control: (
            <Toggle
              enabled={notifications.achievements}
              onChange={(val) => setNotifications({ ...notifications, achievements: val })}
              label="Achievement alerts"
            />
          ),
        },
      ],
    },
  ];

  return (
    <motion.div
      className="max-w-4xl space-y-6"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage your account preferences and settings
        </p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {settingsSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sectionIndex * 0.1 }}
          >
            {/* Section Header */}
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-50 dark:bg-brand-900/30 rounded-lg">
                  <section.icon className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {section.title}
                </h2>
              </div>
            </div>

            {/* Section Items */}
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {section.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="px-6 py-4 flex items-center justify-between gap-4"
                >
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                      {item.label}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0">{item.control}</div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          variant="primary"
          onClick={save}
          loading={isSaving}
          leftIcon={<CheckCircle className="w-4 h-4" />}
        >
          Save Changes
        </Button>
      </div>
    </motion.div>
  );
};

export default Settings;
