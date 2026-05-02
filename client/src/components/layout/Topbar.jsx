import React from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { Menu, Sun, Moon } from 'lucide-react';

const TITLES = {
  '/': 'Dashboard',
  '/hub': 'Knowledge Hub',
  '/ai': 'AI Assistant',
  '/quiz': 'Quick Quiz',
  '/leaderboard': 'Leaderboard',
  '/rooms': 'Study Rooms',
  '/bookmarks': 'Bookmarks',
  '/profile': 'Profile',
  '/settings': 'Settings',
};

export default function Topbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-10">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6 text-gray-600 dark:text-gray-400" />
        </button>

        {/* Page Title */}
        <h1 className="text-lg lg:text-xl font-semibold text-gray-900 dark:text-white">
          {TITLES[pathname] || 'StudySync AI'}
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          ) : (
            <Sun className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          )}
        </button>
      </div>
    </header>
  );
}
