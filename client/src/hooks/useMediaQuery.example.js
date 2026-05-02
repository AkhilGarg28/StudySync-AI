import { useMediaQuery, useBreakpoint } from './useMediaQuery';

/**
 * Example 1: Basic media query usage
 * Detect if screen is mobile-sized
 */
function MobileDetector() {
  const isMobile = useMediaQuery('(max-width: 767px)');
  
  return (
    <div>
      {isMobile ? (
        <p>You are on a mobile device</p>
      ) : (
        <p>You are on a larger screen</p>
      )}
    </div>
  );
}

/**
 * Example 2: Using Tailwind breakpoints
 * Conditionally render components based on screen size
 */
function ResponsiveLayout() {
  const isTablet = useMediaQuery('(min-width: 768px) and (max-width: 1023px)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  
  return (
    <div>
      {isDesktop && <Sidebar />}
      <MainContent />
      {isTablet && <TabletNav />}
    </div>
  );
}

/**
 * Example 3: Using the useBreakpoint helper
 * Get all breakpoint states at once
 */
function AdaptiveComponent() {
  const { isMobile, isTablet, isDesktop, isMd, isLg } = useBreakpoint();
  
  return (
    <div>
      <h1 className={isMobile ? 'text-2xl' : 'text-4xl'}>
        Responsive Title
      </h1>
      
      {isMobile && <MobileMenu />}
      {isTablet && <TabletMenu />}
      {isDesktop && <DesktopMenu />}
      
      <div className={`grid ${isMd ? 'grid-cols-2' : 'grid-cols-1'} ${isLg ? 'grid-cols-3' : ''}`}>
        {/* Grid items */}
      </div>
    </div>
  );
}

/**
 * Example 4: Detecting orientation
 * Adjust layout based on device orientation
 */
function OrientationAware() {
  const isPortrait = useMediaQuery('(orientation: portrait)');
  
  return (
    <div className={isPortrait ? 'flex-col' : 'flex-row'}>
      <Content />
    </div>
  );
}

/**
 * Example 5: Detecting color scheme preference
 * Respond to system dark mode preference
 */
function ColorSchemeDetector() {
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
  
  return (
    <div className={prefersDark ? 'dark' : 'light'}>
      <p>System prefers {prefersDark ? 'dark' : 'light'} mode</p>
    </div>
  );
}

/**
 * Example 6: Combining multiple queries
 * Complex responsive behavior
 */
function ComplexResponsive() {
  const { isMobile, isTablet, isDesktop } = useBreakpoint();
  const isPortrait = useMediaQuery('(orientation: portrait)');
  
  // Determine columns based on device and orientation
  const columns = isMobile ? 1 : 
                  isTablet ? (isPortrait ? 2 : 3) : 
                  isDesktop ? 4 : 1;
  
  return (
    <div className={`grid grid-cols-${columns} gap-4`}>
      {/* Grid items */}
    </div>
  );
}

/**
 * Example 7: Conditional rendering for touch devices
 * Show different UI for touch vs mouse
 */
function TouchAware() {
  const hasHover = useMediaQuery('(hover: hover)');
  
  return (
    <button className={hasHover ? 'hover:bg-blue-600' : 'active:bg-blue-600'}>
      {hasHover ? 'Hover me' : 'Tap me'}
    </button>
  );
}

/**
 * Example 8: High DPI screen detection
 * Load higher resolution images for retina displays
 */
function RetinaImage() {
  const isRetina = useMediaQuery('(min-resolution: 2dppx)');
  
  return (
    <img 
      src={isRetina ? '/image@2x.png' : '/image.png'} 
      alt="Responsive image"
    />
  );
}

export {
  MobileDetector,
  ResponsiveLayout,
  AdaptiveComponent,
  OrientationAware,
  ColorSchemeDetector,
  ComplexResponsive,
  TouchAware,
  RetinaImage,
};
