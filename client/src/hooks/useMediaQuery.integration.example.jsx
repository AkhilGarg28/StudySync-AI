import React from 'react';
import { useMediaQuery, useBreakpoint } from './useMediaQuery';
import { Menu, X, Search, Bell, User } from 'lucide-react';

/**
 * Integration Example: Responsive Navigation Component
 * Demonstrates real-world usage of useMediaQuery and useBreakpoint
 * in a navigation component that adapts to different screen sizes
 */
function ResponsiveNavigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const { isMobile, isTablet, isDesktop } = useBreakpoint();

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className={`font-bold ${isMobile ? 'text-lg' : 'text-xl'}`}>
              StudySync AI
            </h1>
          </div>

          {/* Desktop Navigation */}
          {isDesktop && (
            <div className="flex items-center space-x-8">
              <NavLink href="/dashboard">Dashboard</NavLink>
              <NavLink href="/hub">Knowledge Hub</NavLink>
              <NavLink href="/rooms">Study Rooms</NavLink>
              <NavLink href="/quiz">Quiz</NavLink>
              <NavLink href="/leaderboard">Leaderboard</NavLink>
            </div>
          )}

          {/* Tablet Navigation - Condensed */}
          {isTablet && (
            <div className="flex items-center space-x-4">
              <NavLink href="/dashboard">Dashboard</NavLink>
              <NavLink href="/hub">Hub</NavLink>
              <NavLink href="/rooms">Rooms</NavLink>
            </div>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {!isMobile && <Search className="w-5 h-5 cursor-pointer" />}
            {!isMobile && <Bell className="w-5 h-5 cursor-pointer" />}
            <User className="w-5 h-5 cursor-pointer" />
            
            {/* Mobile Menu Button */}
            {isMobile && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobile && mobileMenuOpen && (
          <div className="pb-4 space-y-2">
            <MobileNavLink href="/dashboard">Dashboard</MobileNavLink>
            <MobileNavLink href="/hub">Knowledge Hub</MobileNavLink>
            <MobileNavLink href="/rooms">Study Rooms</MobileNavLink>
            <MobileNavLink href="/quiz">Quiz</MobileNavLink>
            <MobileNavLink href="/leaderboard">Leaderboard</MobileNavLink>
            <MobileNavLink href="/ai">AI Assistant</MobileNavLink>
          </div>
        )}
      </div>
    </nav>
  );
}

/**
 * Integration Example: Responsive Dashboard Grid
 * Adjusts grid columns based on screen size
 */
function ResponsiveDashboard() {
  const { isMobile, isTablet, isDesktop } = useBreakpoint();

  const gridCols = isMobile ? 1 : isTablet ? 2 : 3;

  return (
    <div className="p-4 lg:p-8">
      <h1 className={`font-bold mb-6 ${isMobile ? 'text-2xl' : 'text-4xl'}`}>
        Dashboard
      </h1>

      {/* Stats Grid */}
      <div className={`grid grid-cols-${gridCols} gap-4 mb-8`}>
        <StatCard title="Study Hours" value="24.5" />
        <StatCard title="Quizzes Taken" value="12" />
        <StatCard title="Current Streak" value="7 days" />
      </div>

      {/* Main Content Area */}
      <div className={`grid ${isDesktop ? 'grid-cols-3' : 'grid-cols-1'} gap-6`}>
        {/* Main Content - Takes 2 columns on desktop */}
        <div className={isDesktop ? 'col-span-2' : 'col-span-1'}>
          <StudyChart />
          <RecentActivity />
        </div>

        {/* Sidebar - Separate column on desktop, stacked on mobile/tablet */}
        <div>
          <UpcomingReminders />
          <SubjectProgress />
        </div>
      </div>
    </div>
  );
}

/**
 * Integration Example: Responsive Modal
 * Full screen on mobile, centered on desktop
 */
function ResponsiveModal({ isOpen, onClose, children }) {
  const isMobile = useMediaQuery('(max-width: 767px)');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div 
        className={`
          relative bg-white dark:bg-gray-800 rounded-lg shadow-xl
          ${isMobile 
            ? 'w-full h-full rounded-none' 
            : 'max-w-2xl w-full mx-4 max-h-[90vh]'
          }
          overflow-auto
        `}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Integration Example: Responsive Card Layout
 * Adjusts padding, spacing, and layout based on screen size
 */
function ResponsiveCard({ title, description, image, actions }) {
  const { isMobile, isTablet } = useBreakpoint();
  const isPortrait = useMediaQuery('(orientation: portrait)');

  return (
    <div 
      className={`
        bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden
        ${isMobile ? 'p-4' : 'p-6'}
      `}
    >
      {/* Image - Full width on mobile, side-by-side on desktop */}
      <div className={`${isMobile || (isTablet && isPortrait) ? 'mb-4' : 'flex gap-6'}`}>
        {image && (
          <img 
            src={image} 
            alt={title}
            className={`
              rounded-lg object-cover
              ${isMobile ? 'w-full h-48' : 'w-48 h-48'}
            `}
          />
        )}
        
        <div className="flex-1">
          <h3 className={`font-bold mb-2 ${isMobile ? 'text-lg' : 'text-xl'}`}>
            {title}
          </h3>
          <p className={`text-gray-600 dark:text-gray-400 ${isMobile ? 'text-sm' : 'text-base'}`}>
            {description}
          </p>
        </div>
      </div>

      {/* Actions - Stack on mobile, inline on desktop */}
      {actions && (
        <div className={`
          flex gap-2 mt-4
          ${isMobile ? 'flex-col' : 'flex-row justify-end'}
        `}>
          {actions}
        </div>
      )}
    </div>
  );
}

/**
 * Integration Example: Responsive Table
 * Switches to card layout on mobile
 */
function ResponsiveTable({ data }) {
  const isMobile = useMediaQuery('(max-width: 767px)');

  if (isMobile) {
    // Card layout for mobile
    return (
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
            <div className="font-bold mb-2">{item.name}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <div>Score: {item.score}</div>
              <div>Date: {item.date}</div>
              <div>Status: {item.status}</div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Table layout for desktop
  return (
    <table className="w-full">
      <thead>
        <tr className="border-b">
          <th className="text-left p-4">Name</th>
          <th className="text-left p-4">Score</th>
          <th className="text-left p-4">Date</th>
          <th className="text-left p-4">Status</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <tr key={index} className="border-b">
            <td className="p-4">{item.name}</td>
            <td className="p-4">{item.score}</td>
            <td className="p-4">{item.date}</td>
            <td className="p-4">{item.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// Helper Components
function NavLink({ href, children }) {
  return (
    <a 
      href={href}
      className="text-gray-700 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
    >
      {children}
    </a>
  );
}

function MobileNavLink({ href, children }) {
  return (
    <a 
      href={href}
      className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
    >
      {children}
    </a>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}

// Placeholder components
function StudyChart() {
  return <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">Study Chart</div>;
}

function RecentActivity() {
  return <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">Recent Activity</div>;
}

function UpcomingReminders() {
  return <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">Upcoming Reminders</div>;
}

function SubjectProgress() {
  return <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">Subject Progress</div>;
}

export {
  ResponsiveNavigation,
  ResponsiveDashboard,
  ResponsiveModal,
  ResponsiveCard,
  ResponsiveTable,
};
