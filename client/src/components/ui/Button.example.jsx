import React from 'react';
import Button from './Button';

/**
 * Button Component Examples
 * 
 * This file demonstrates all the features and variants of the Button component.
 */

// Example icons (you can replace with actual icon components)
const PlusIcon = () => <span>+</span>;
const ArrowIcon = () => <span>→</span>;
const SaveIcon = () => <span>💾</span>;

export default function ButtonExamples() {
  const [loading, setLoading] = React.useState(false);

  const handleClick = () => {
    console.log('Button clicked!');
  };

  const handleAsyncAction = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="p-8 space-y-8">
      <section>
        <h2 className="text-2xl font-bold mb-4">Button Variants</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary" onClick={handleClick}>
            Primary Button
          </Button>
          <Button variant="secondary" onClick={handleClick}>
            Secondary Button
          </Button>
          <Button variant="outline" onClick={handleClick}>
            Outline Button
          </Button>
          <Button variant="ghost" onClick={handleClick}>
            Ghost Button
          </Button>
          <Button variant="danger" onClick={handleClick}>
            Danger Button
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Button Sizes</h2>
        <div className="flex flex-wrap items-center gap-4">
          <Button size="sm" onClick={handleClick}>
            Small Button
          </Button>
          <Button size="md" onClick={handleClick}>
            Medium Button
          </Button>
          <Button size="lg" onClick={handleClick}>
            Large Button
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Loading State</h2>
        <div className="flex flex-wrap gap-4">
          <Button loading={loading} onClick={handleAsyncAction}>
            {loading ? 'Loading...' : 'Click to Load'}
          </Button>
          <Button variant="secondary" loading={true}>
            Loading Button
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Disabled State</h2>
        <div className="flex flex-wrap gap-4">
          <Button disabled onClick={handleClick}>
            Disabled Button
          </Button>
          <Button variant="secondary" disabled onClick={handleClick}>
            Disabled Secondary
          </Button>
          <Button variant="danger" disabled onClick={handleClick}>
            Disabled Danger
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Buttons with Icons</h2>
        <div className="flex flex-wrap gap-4">
          <Button leftIcon={<PlusIcon />} onClick={handleClick}>
            Add Item
          </Button>
          <Button rightIcon={<ArrowIcon />} onClick={handleClick}>
            Next
          </Button>
          <Button 
            variant="secondary" 
            leftIcon={<SaveIcon />} 
            onClick={handleClick}
          >
            Save
          </Button>
          <Button 
            variant="outline" 
            leftIcon={<PlusIcon />} 
            rightIcon={<ArrowIcon />}
            onClick={handleClick}
          >
            Both Icons
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Full Width Buttons</h2>
        <div className="space-y-4 max-w-md">
          <Button fullWidth onClick={handleClick}>
            Full Width Primary
          </Button>
          <Button variant="outline" fullWidth onClick={handleClick}>
            Full Width Outline
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Combined Features</h2>
        <div className="flex flex-wrap gap-4">
          <Button 
            variant="primary" 
            size="lg" 
            leftIcon={<SaveIcon />}
            onClick={handleClick}
          >
            Save Changes
          </Button>
          <Button 
            variant="danger" 
            size="sm" 
            loading={loading}
            onClick={handleAsyncAction}
          >
            Delete
          </Button>
          <Button 
            variant="outline" 
            size="md" 
            rightIcon={<ArrowIcon />}
            disabled
          >
            Disabled with Icon
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Accessibility Features</h2>
        <div className="space-y-4">
          <p className="text-gray-600">
            All buttons include proper ARIA attributes:
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li><code>aria-disabled</code> - Set when button is disabled or loading</li>
            <li><code>aria-busy</code> - Set when button is in loading state</li>
            <li><code>aria-hidden="true"</code> - Applied to decorative icons</li>
            <li>Focus ring with <code>focus:ring-2</code> for keyboard navigation</li>
            <li>Proper disabled cursor and opacity states</li>
          </ul>
          <div className="flex gap-4">
            <Button onClick={handleClick}>
              Tab to Focus Me
            </Button>
            <Button variant="secondary" onClick={handleClick}>
              Then Tab Here
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
