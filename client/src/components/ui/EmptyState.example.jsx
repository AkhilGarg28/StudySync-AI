import React from 'react';
import EmptyState from './EmptyState';
import Button from './Button';

/**
 * EmptyState Component Examples
 * 
 * This file demonstrates all the features and use cases of the EmptyState component.
 */

// Custom Icons
const SearchIcon = () => (
  <svg className="w-16 h-16 text-gray-400 dark:text-gray-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const FolderIcon = () => (
  <svg className="w-16 h-16 text-gray-400 dark:text-gray-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
    <path d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
  </svg>
);

const InboxIcon = () => (
  <svg className="w-16 h-16 text-gray-400 dark:text-gray-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
    <path d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
  </svg>
);

const BookIcon = () => (
  <svg className="w-16 h-16 text-gray-400 dark:text-gray-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const UsersIcon = () => (
  <svg className="w-16 h-16 text-gray-400 dark:text-gray-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
    <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const ErrorIcon = () => (
  <svg className="w-16 h-16 text-red-500 dark:text-red-400" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
    <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

const CheckIcon = () => (
  <svg className="w-16 h-16 text-green-500 dark:text-green-400" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

// Custom Illustration Component
const CustomIllustration = () => (
  <div className="relative w-32 h-32">
    <div className="absolute inset-0 bg-gradient-to-br from-brand-400 to-brand-600 rounded-full opacity-20 animate-pulse-slow"></div>
    <div className="absolute inset-4 bg-gradient-to-br from-brand-500 to-brand-700 rounded-full opacity-30 animate-pulse-slow" style={{ animationDelay: '0.5s' }}></div>
    <div className="absolute inset-8 bg-gradient-to-br from-brand-600 to-brand-800 rounded-full opacity-40 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
  </div>
);

export default function EmptyStateExamples() {
  return (
    <div className="p-8 space-y-16 max-w-6xl mx-auto">
      <section>
        <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">EmptyState Component Examples</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          The EmptyState component provides a consistent way to display helpful messages when there's no content to show.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Basic Usage</h3>
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
          <EmptyState
            title="No Content Available"
            description="There is nothing to display at this time."
          />
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">With Action Button</h3>
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
          <EmptyState
            title="No Items Yet"
            description="Get started by creating your first item."
            action={
              <Button variant="primary">
                Create Item
              </Button>
            }
          />
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Custom Icons</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
            <EmptyState
              icon={<SearchIcon />}
              title="No Results Found"
              description="Try adjusting your search terms or filters."
              action={
                <Button variant="outline">
                  Clear Filters
                </Button>
              }
            />
          </div>

          <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
            <EmptyState
              icon={<FolderIcon />}
              title="No Files"
              description="Upload your first file to get started."
              action={
                <Button variant="primary">
                  Upload File
                </Button>
              }
            />
          </div>

          <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
            <EmptyState
              icon={<InboxIcon />}
              title="Inbox Empty"
              description="You're all caught up! No new messages."
            />
          </div>

          <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
            <EmptyState
              icon={<BookIcon />}
              title="No Notes"
              description="Start taking notes to organize your thoughts."
              action={
                <Button variant="primary">
                  Create Note
                </Button>
              }
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Multiple Actions</h3>
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
          <EmptyState
            icon={<FolderIcon />}
            title="No Projects"
            description="Create a new project or import an existing one."
            action={
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="primary">
                  Create Project
                </Button>
                <Button variant="outline">
                  Import Project
                </Button>
              </div>
            }
          />
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Custom Illustration</h3>
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
          <EmptyState
            illustration={<CustomIllustration />}
            title="Welcome to Your Dashboard"
            description="Your personalized dashboard will appear here once you start using the app."
            action={
              <Button variant="primary">
                Get Started
              </Button>
            }
          />
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Real-World Scenarios</h3>
        <div className="space-y-8">
          {/* Empty Search Results */}
          <div>
            <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">Empty Search Results</h4>
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
              <EmptyState
                icon={<SearchIcon />}
                title="No Results Found"
                description="We couldn't find any matches for your search. Try different keywords or check your spelling."
                action={
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button variant="outline">
                      Clear Search
                    </Button>
                    <Button variant="ghost">
                      Browse All
                    </Button>
                  </div>
                }
              />
            </div>
          </div>

          {/* Empty List */}
          <div>
            <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">Empty List</h4>
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
              <EmptyState
                icon={<UsersIcon />}
                title="No Team Members"
                description="Invite team members to collaborate on this project."
                action={
                  <Button variant="primary">
                    Invite Members
                  </Button>
                }
              />
            </div>
          </div>

          {/* Error State */}
          <div>
            <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">Error State</h4>
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
              <EmptyState
                icon={<ErrorIcon />}
                title="Something Went Wrong"
                description="We couldn't load your content. Please check your connection and try again."
                action={
                  <Button variant="primary">
                    Retry
                  </Button>
                }
              />
            </div>
          </div>

          {/* Success/Completion State */}
          <div>
            <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">Success State</h4>
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
              <EmptyState
                icon={<CheckIcon />}
                title="All Done!"
                description="You've completed all your tasks. Great job!"
                action={
                  <Button variant="outline">
                    View Completed
                  </Button>
                }
              />
            </div>
          </div>

          {/* No Data Available */}
          <div>
            <h4 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">No Data</h4>
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
              <EmptyState
                title="No Data Available"
                description="There is no data to display for the selected time period."
                action={
                  <Button variant="ghost">
                    Change Time Period
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Title Only</h3>
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
          <EmptyState
            icon={<InboxIcon />}
            title="No Messages"
          />
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Description Only</h3>
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
          <EmptyState
            icon={<FolderIcon />}
            description="Your folder is empty. Add some files to get started."
          />
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Minimal (Icon Only)</h3>
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
          <EmptyState icon={<InboxIcon />} />
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Custom Styling</h3>
        <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
          <EmptyState
            icon={<BookIcon />}
            title="Custom Styled Empty State"
            description="This empty state has custom styling applied."
            className="bg-gradient-to-br from-brand-50 to-purple-50 dark:from-gray-800 dark:to-gray-900"
            action={
              <Button variant="primary">
                Take Action
              </Button>
            }
          />
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Accessibility Features</h3>
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            The EmptyState component includes comprehensive accessibility features:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
            <li><code>role="status"</code> - Identifies the element as a status region</li>
            <li><code>aria-live="polite"</code> - Announces changes to screen readers</li>
            <li><code>aria-hidden="true"</code> - Hides decorative icons from screen readers</li>
            <li>Semantic HTML with proper heading hierarchy (h3)</li>
            <li>Keyboard accessible action buttons</li>
            <li>Focus visible indicators on interactive elements</li>
            <li>Respects <code>prefers-reduced-motion</code> for animations</li>
            <li>Sufficient color contrast in both light and dark modes</li>
          </ul>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Animation Behavior</h3>
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            The EmptyState component features smooth entrance animations:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
            <li>Fade in animation for the entire component</li>
            <li>Subtle upward slide animation</li>
            <li>Staggered animation for icon, title, description, and action</li>
            <li>Respects user's reduced motion preferences</li>
            <li>Smooth, natural motion using easeOut timing</li>
          </ul>
          <div className="border border-gray-200 dark:border-gray-700 rounded-lg mt-4">
            <EmptyState
              icon={<SearchIcon />}
              title="Animated Empty State"
              description="Notice the smooth entrance animation when this component appears."
              action={
                <Button variant="primary">
                  See Animation
                </Button>
              }
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Dark Mode Support</h3>
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            All EmptyState variants automatically adapt to your theme preference. Toggle your system theme to see the difference.
          </p>
          <div className="border border-gray-200 dark:border-gray-700 rounded-lg">
            <EmptyState
              icon={<InboxIcon />}
              title="Dark Mode Ready"
              description="This component automatically adjusts colors and contrast for optimal visibility in both light and dark themes."
              action={
                <Button variant="primary">
                  Learn More
                </Button>
              }
            />
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Responsive Design</h3>
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            The EmptyState component is fully responsive and adapts to different screen sizes:
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-2">
            <li>Responsive text sizes (smaller on mobile, larger on desktop)</li>
            <li>Responsive padding (more compact on mobile)</li>
            <li>Flexible action button layout (stacks on mobile)</li>
            <li>Centered layout that works on all screen sizes</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
