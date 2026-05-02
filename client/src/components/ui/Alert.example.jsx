import React from 'react';
import Alert from './Alert';
import Button from './Button';

/**
 * Alert Component Examples
 * 
 * This file demonstrates all the features and variants of the Alert component.
 */

// Example custom icon
const CustomIcon = () => (
  <svg className="w-5 h-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

export default function AlertExamples() {
  const [showDismissible, setShowDismissible] = React.useState(true);
  const [showWithAction, setShowWithAction] = React.useState(true);

  return (
    <div className="p-8 space-y-8 max-w-4xl">
      <section>
        <h2 className="text-2xl font-bold mb-4">Alert Variants</h2>
        <div className="space-y-4">
          <Alert
            variant="info"
            title="Information"
            description="This is an informational alert with useful information for the user."
          />
          <Alert
            variant="success"
            title="Success"
            description="Your action was completed successfully!"
          />
          <Alert
            variant="warning"
            title="Warning"
            description="Please review this warning before proceeding."
          />
          <Alert
            variant="error"
            title="Error"
            description="An error occurred while processing your request."
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Title Only</h2>
        <div className="space-y-4">
          <Alert variant="info" title="Quick info message" />
          <Alert variant="success" title="Operation successful" />
          <Alert variant="warning" title="Attention required" />
          <Alert variant="error" title="Action failed" />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Description Only</h2>
        <div className="space-y-4">
          <Alert
            variant="info"
            description="This alert only has a description without a title."
          />
          <Alert
            variant="success"
            description="Successfully saved your changes to the database."
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Dismissible Alerts</h2>
        <div className="space-y-4">
          {showDismissible && (
            <Alert
              variant="info"
              title="Dismissible Alert"
              description="Click the X button to dismiss this alert."
              dismissible
              onDismiss={() => {
                console.log('Alert dismissed');
                setShowDismissible(false);
              }}
            />
          )}
          {!showDismissible && (
            <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
              <p className="text-gray-500">Alert was dismissed</p>
              <button
                onClick={() => setShowDismissible(true)}
                className="mt-2 text-brand-600 hover:text-brand-700 font-medium"
              >
                Show Again
              </button>
            </div>
          )}
          <Alert
            variant="warning"
            title="Temporary Notice"
            description="This notice can be dismissed if you've read it."
            dismissible
            onDismiss={() => console.log('Warning dismissed')}
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Alerts with Actions</h2>
        <div className="space-y-4">
          {showWithAction && (
            <Alert
              variant="info"
              title="Update Available"
              description="A new version of the application is available. Would you like to update now?"
              dismissible
              onDismiss={() => setShowWithAction(false)}
              action={
                <div className="flex gap-2">
                  <Button size="sm" variant="primary">
                    Update Now
                  </Button>
                  <Button size="sm" variant="ghost">
                    Remind Me Later
                  </Button>
                </div>
              }
            />
          )}
          {!showWithAction && (
            <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
              <p className="text-gray-500">Alert with action was dismissed</p>
              <button
                onClick={() => setShowWithAction(true)}
                className="mt-2 text-brand-600 hover:text-brand-700 font-medium"
              >
                Show Again
              </button>
            </div>
          )}
          <Alert
            variant="error"
            title="Connection Lost"
            description="Unable to connect to the server. Please check your internet connection."
            action={
              <Button size="sm" variant="outline">
                Retry Connection
              </Button>
            }
          />
          <Alert
            variant="success"
            title="Profile Updated"
            description="Your profile information has been successfully updated."
            action={
              <Button size="sm" variant="ghost">
                View Profile
              </Button>
            }
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Custom Icons</h2>
        <div className="space-y-4">
          <Alert
            variant="info"
            title="Custom Icon"
            description="This alert uses a custom icon instead of the default one."
            icon={<CustomIcon />}
          />
          <Alert
            variant="warning"
            title="Lightning Fast"
            description="Performance improvements have been applied."
            icon={<CustomIcon />}
            dismissible
            onDismiss={() => console.log('Custom icon alert dismissed')}
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Long Content</h2>
        <div className="space-y-4">
          <Alert
            variant="info"
            title="Detailed Information"
            description="This is a longer alert message that contains more detailed information. It demonstrates how the alert component handles longer text content and ensures proper wrapping and spacing. The component maintains readability even with extended descriptions."
          />
          <Alert
            variant="warning"
            title="Important Notice with Multiple Details"
            description="This alert contains a very long description that spans multiple lines. It's important to ensure that the layout remains clean and readable even when dealing with substantial amounts of text. The component should handle this gracefully without breaking the design."
            dismissible
            onDismiss={() => console.log('Long content alert dismissed')}
            action={
              <Button size="sm" variant="outline">
                Learn More
              </Button>
            }
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Real-World Examples</h2>
        <div className="space-y-4">
          <Alert
            variant="success"
            title="Payment Successful"
            description="Your payment of $49.99 has been processed successfully."
            dismissible
            onDismiss={() => console.log('Payment alert dismissed')}
            action={
              <Button size="sm" variant="ghost">
                View Receipt
              </Button>
            }
          />
          <Alert
            variant="error"
            title="Form Validation Failed"
            description="Please correct the errors in the form before submitting."
            action={
              <Button size="sm" variant="outline">
                Review Errors
              </Button>
            }
          />
          <Alert
            variant="warning"
            title="Session Expiring Soon"
            description="Your session will expire in 5 minutes. Save your work to avoid losing changes."
            dismissible
            onDismiss={() => console.log('Session alert dismissed')}
            action={
              <Button size="sm" variant="primary">
                Extend Session
              </Button>
            }
          />
          <Alert
            variant="info"
            title="New Features Available"
            description="Check out the latest features we've added to improve your experience."
            dismissible
            onDismiss={() => console.log('Features alert dismissed')}
            action={
              <Button size="sm" variant="ghost">
                Take a Tour
              </Button>
            }
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Accessibility Features</h2>
        <div className="space-y-4">
          <p className="text-gray-600">
            All alerts include proper ARIA attributes and accessibility features:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li><code>role="alert"</code> - Identifies the element as an alert</li>
            <li><code>aria-live="polite"</code> - Announces changes to screen readers</li>
            <li><code>aria-atomic="true"</code> - Reads entire alert content</li>
            <li><code>aria-label="Dismiss alert"</code> - Labels the dismiss button</li>
            <li><code>aria-hidden="true"</code> - Hides decorative icons from screen readers</li>
            <li>Keyboard accessible dismiss button with focus indicators</li>
            <li>Respects <code>prefers-reduced-motion</code> for animations</li>
          </ul>
          <Alert
            variant="info"
            title="Fully Accessible"
            description="This component follows WCAG accessibility guidelines."
            dismissible
            onDismiss={() => console.log('Accessibility alert dismissed')}
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Dark Mode Support</h2>
        <div className="space-y-4">
          <p className="text-gray-600">
            All alert variants include dark mode styling. Toggle your system theme to see the difference.
          </p>
          <Alert
            variant="info"
            title="Dark Mode Ready"
            description="This alert automatically adapts to your theme preference."
          />
          <Alert
            variant="success"
            title="Theme Support"
            description="Colors and contrast are optimized for both light and dark modes."
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Animation Behavior</h2>
        <div className="space-y-4">
          <p className="text-gray-600">
            Alerts animate in with a subtle scale and fade effect. The animation respects the user's motion preferences.
          </p>
          <Alert
            variant="info"
            title="Smooth Entrance"
            description="Notice the smooth animation when this alert appears."
          />
          <Alert
            variant="success"
            title="Reduced Motion Support"
            description="If you have reduced motion enabled in your system settings, animations will be simplified."
            dismissible
            onDismiss={() => console.log('Animation alert dismissed')}
          />
        </div>
      </section>
    </div>
  );
}
