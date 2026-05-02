import React from 'react';
import Skeleton from './Skeleton';
import Card from './Card';

/**
 * Skeleton Component Examples
 * 
 * This file demonstrates all the features and variants of the Skeleton component.
 */

export default function SkeletonExamples() {
  const [loading, setLoading] = React.useState(true);
  const [data, setData] = React.useState(null);

  // Simulate data loading
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setData({
        title: 'Introduction to React Hooks',
        description: 'Learn how to use React Hooks to manage state and side effects in functional components.',
        author: 'Jane Doe',
        date: '2024-01-15',
      });
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleReload = () => {
    setLoading(true);
    setData(null);
    setTimeout(() => {
      setData({
        title: 'Introduction to React Hooks',
        description: 'Learn how to use React Hooks to manage state and side effects in functional components.',
        author: 'Jane Doe',
        date: '2024-01-15',
      });
      setLoading(false);
    }, 3000);
  };

  return (
    <div className="p-8 space-y-8 max-w-4xl">
      <section>
        <h2 className="text-2xl font-bold mb-4">Skeleton Variants</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Text Variant</h3>
            <div className="space-y-2">
              <Skeleton variant="text" width="100%" />
              <Skeleton variant="text" width="80%" />
              <Skeleton variant="text" width="60%" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Circular Variant</h3>
            <div className="flex gap-4">
              <Skeleton variant="circular" width={40} />
              <Skeleton variant="circular" width={64} />
              <Skeleton variant="circular" width={96} />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Rectangular Variant</h3>
            <div className="space-y-4">
              <Skeleton variant="rectangular" width="100%" height={100} />
              <Skeleton variant="rectangular" width={200} height={150} />
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Size Configuration</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Fixed Width (px)</h3>
            <div className="space-y-2">
              <Skeleton variant="text" width={200} />
              <Skeleton variant="text" width={300} />
              <Skeleton variant="text" width={400} />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Percentage Width</h3>
            <div className="space-y-2">
              <Skeleton variant="text" width="100%" />
              <Skeleton variant="text" width="75%" />
              <Skeleton variant="text" width="50%" />
              <Skeleton variant="text" width="25%" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Custom Height</h3>
            <div className="space-y-4">
              <Skeleton variant="rectangular" width="100%" height={50} />
              <Skeleton variant="rectangular" width="100%" height={100} />
              <Skeleton variant="rectangular" width="100%" height={200} />
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Multiple Skeletons (Count)</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Text Lines</h3>
            <Skeleton variant="text" width="100%" count={5} />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">List Items</h3>
            <Skeleton variant="rectangular" width="100%" height={60} count={4} />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Real-World Examples</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">User Profile Card</h3>
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <Skeleton variant="circular" width={64} />
                <div className="flex-1 space-y-2">
                  <Skeleton variant="text" width="40%" />
                  <Skeleton variant="text" width="60%" />
                  <Skeleton variant="text" width="80%" />
                </div>
              </div>
            </Card>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Article List</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <Card key={item} className="p-4">
                  <div className="flex gap-4">
                    <Skeleton variant="rectangular" width={120} height={80} />
                    <div className="flex-1 space-y-2">
                      <Skeleton variant="text" width="80%" />
                      <Skeleton variant="text" width="100%" />
                      <Skeleton variant="text" width="60%" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Dashboard Stats</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((item) => (
                <Card key={item} className="p-6">
                  <div className="space-y-3">
                    <Skeleton variant="text" width="50%" />
                    <Skeleton variant="text" width="70%" height={32} />
                    <Skeleton variant="text" width="40%" />
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Image Gallery</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                <Skeleton key={item} variant="rectangular" width="100%" height={150} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Comment Section</h3>
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex gap-3">
                  <Skeleton variant="circular" width={40} />
                  <div className="flex-1 space-y-2">
                    <Skeleton variant="text" width="30%" />
                    <Skeleton variant="text" width="100%" />
                    <Skeleton variant="text" width="90%" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Interactive Loading Demo</h2>
        <div className="space-y-4">
          <button
            onClick={handleReload}
            className="px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors"
          >
            Reload Data
          </button>

          <Card className="p-6">
            {loading ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Skeleton variant="circular" width={48} />
                  <div className="flex-1 space-y-2">
                    <Skeleton variant="text" width="40%" />
                    <Skeleton variant="text" width="30%" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Skeleton variant="text" width="100%" />
                  <Skeleton variant="text" width="100%" />
                  <Skeleton variant="text" width="80%" />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-600 rounded-full flex items-center justify-center text-white font-bold">
                    {data?.author?.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold">{data?.author}</h3>
                    <p className="text-sm text-gray-600">{data?.date}</p>
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-bold mb-2">{data?.title}</h2>
                  <p className="text-gray-700">{data?.description}</p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Custom Styling</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-2">Custom Colors</h3>
            <Skeleton 
              variant="rectangular" 
              width="100%" 
              height={100} 
              className="bg-blue-200 dark:bg-blue-900"
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Custom Border Radius</h3>
            <Skeleton 
              variant="rectangular" 
              width="100%" 
              height={100} 
              className="rounded-3xl"
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">With Shadow</h3>
            <Skeleton 
              variant="rectangular" 
              width="100%" 
              height={100} 
              className="shadow-lg"
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Accessibility Features</h2>
        <div className="space-y-4">
          <p className="text-gray-600">
            The Skeleton component includes comprehensive accessibility features:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li><code>role="status"</code> - Indicates loading status to assistive technologies</li>
            <li><code>aria-label="Loading..."</code> - Provides descriptive label for screen readers</li>
            <li><code>aria-live="polite"</code> - Announces loading state changes</li>
            <li>Screen reader only text with <code>sr-only</code> class</li>
            <li>Respects <code>prefers-reduced-motion</code> for users with motion sensitivity</li>
            <li>Proper dark mode support with <code>dark:</code> variants</li>
          </ul>
          
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Note:</strong> When reduced motion is preferred, the shimmer animation is automatically disabled.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Best Practices</h2>
        <div className="space-y-4">
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <h3 className="font-semibold text-green-800 dark:text-green-200 mb-2">Do's ✅</h3>
            <ul className="list-disc list-inside text-green-700 dark:text-green-300 space-y-1 text-sm">
              <li>Match skeleton dimensions to actual content</li>
              <li>Use appropriate variants for different content types</li>
              <li>Maintain consistent spacing with actual layout</li>
              <li>Use count prop for lists instead of manual repetition</li>
              <li>Combine with Card components for better visual hierarchy</li>
            </ul>
          </div>

          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <h3 className="font-semibold text-red-800 dark:text-red-200 mb-2">Don'ts ❌</h3>
            <ul className="list-disc list-inside text-red-700 dark:text-red-300 space-y-1 text-sm">
              <li>Don't use skeletons for very short loading times (&lt;200ms)</li>
              <li>Don't make skeletons too different from actual content</li>
              <li>Don't forget to remove skeletons when content loads</li>
              <li>Don't use too many skeletons (can be overwhelming)</li>
              <li>Don't override accessibility attributes</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
