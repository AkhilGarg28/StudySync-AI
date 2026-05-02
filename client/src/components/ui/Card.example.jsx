import React from 'react';
import Card from './Card';
import Button from './Button';

/**
 * Card Component Examples
 * Demonstrates all variants, padding options, and sub-components
 */

export default function CardExamples() {
  return (
    <div className="p-8 space-y-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Card Component Examples
      </h1>

      {/* Basic Card */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Basic Card
        </h2>
        <Card>
          <p>This is a basic card with default styling.</p>
        </Card>
      </section>

      {/* Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Variants
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card variant="default">
            <h3 className="font-semibold mb-2">Default Variant</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              White background with subtle border and shadow
            </p>
          </Card>
          
          <Card variant="bordered">
            <h3 className="font-semibold mb-2">Bordered Variant</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Prominent border with no shadow
            </p>
          </Card>
          
          <Card variant="elevated">
            <h3 className="font-semibold mb-2">Elevated Variant</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Large shadow for depth and elevation
            </p>
          </Card>
          
          <Card variant="glass">
            <h3 className="font-semibold mb-2">Glass Variant</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Backdrop blur with semi-transparent background
            </p>
          </Card>
        </div>
      </section>

      {/* Padding Options */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Padding Options
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card padding="none" className="border-2 border-dashed border-gray-300">
            <div className="bg-blue-100 dark:bg-blue-900 p-2">
              <p className="text-sm">No Padding</p>
            </div>
          </Card>
          
          <Card padding="sm">
            <p className="text-sm">Small Padding (p-3)</p>
          </Card>
          
          <Card padding="md">
            <p className="text-sm">Medium Padding (p-4) - Default</p>
          </Card>
          
          <Card padding="lg">
            <p className="text-sm">Large Padding (p-6)</p>
          </Card>
        </div>
      </section>

      {/* Hoverable Cards */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Hoverable Cards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card hoverable variant="elevated">
            <h3 className="font-semibold mb-2">Hover Me!</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              This card lifts up on hover with shadow animation
            </p>
          </Card>
          
          <Card hoverable variant="bordered">
            <h3 className="font-semibold mb-2">Interactive Card</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Hover to see the lift effect
            </p>
          </Card>
          
          <Card hoverable variant="glass">
            <h3 className="font-semibold mb-2">Glass Effect</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Combines glass styling with hover animation
            </p>
          </Card>
        </div>
      </section>

      {/* Clickable Cards */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Clickable Cards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card 
            clickable 
            hoverable
            onClick={() => alert('Card clicked!')}
          >
            <h3 className="font-semibold mb-2">Clickable Card</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Click anywhere on this card to trigger an action
            </p>
          </Card>
          
          <Card 
            hoverable
            onClick={() => alert('Another click!')}
          >
            <h3 className="font-semibold mb-2">With onClick Handler</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Automatically becomes clickable when onClick is provided
            </p>
          </Card>
        </div>
      </section>

      {/* Card with Sub-components */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Card with Sub-components
        </h2>
        
        <Card variant="elevated">
          <Card.Header>
            <h3 className="text-lg font-semibold">Card Title</h3>
          </Card.Header>
          <Card.Body>
            <p className="text-sm">
              This card uses the Header, Body, and Footer sub-components for
              structured content layout.
            </p>
          </Card.Body>
          <Card.Footer>
            <span className="text-sm text-gray-500">Last updated: Today</span>
            <Button size="sm">Action</Button>
          </Card.Footer>
        </Card>
      </section>

      {/* Card with Header Actions */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Card with Header Actions
        </h2>
        
        <Card>
          <Card.Header
            actions={
              <>
                <Button variant="ghost" size="sm">Edit</Button>
                <Button variant="ghost" size="sm">Delete</Button>
              </>
            }
          >
            <h3 className="text-lg font-semibold">Project Dashboard</h3>
          </Card.Header>
          <Card.Body>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Tasks Completed</span>
                <span className="font-semibold">24/30</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Team Members</span>
                <span className="font-semibold">8</span>
              </div>
            </div>
          </Card.Body>
        </Card>
      </section>

      {/* Complex Example */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Complex Example
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((item) => (
            <Card 
              key={item}
              variant="elevated" 
              hoverable
              onClick={() => console.log(`Card ${item} clicked`)}
            >
              <Card.Header>
                <div>
                  <h3 className="font-semibold">Study Session {item}</h3>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
              </Card.Header>
              <Card.Body>
                <p className="text-sm mb-3">
                  Completed a focused study session on React components and hooks.
                </p>
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">
                    React
                  </span>
                  <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded">
                    JavaScript
                  </span>
                </div>
              </Card.Body>
              <Card.Footer>
                <span className="text-xs text-gray-500">45 min</span>
                <Button size="sm" variant="outline">View Details</Button>
              </Card.Footer>
            </Card>
          ))}
        </div>
      </section>

      {/* Padding None with Custom Content */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
          Card with No Padding (Custom Layout)
        </h2>
        
        <Card padding="none" variant="elevated">
          <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-xl" />
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2">Featured Content</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Use padding="none" to create custom layouts with full control over spacing.
            </p>
            <Button>Learn More</Button>
          </div>
        </Card>
      </section>
    </div>
  );
}
