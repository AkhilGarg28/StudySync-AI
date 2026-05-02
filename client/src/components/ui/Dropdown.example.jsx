import React, { useState } from 'react';
import Dropdown from './Dropdown';
import Button from './Button';
import Badge from './Badge';

/**
 * Dropdown Component Examples
 * 
 * This file demonstrates various use cases and configurations of the Dropdown component.
 */

// Example icons (using simple SVG for demonstration)
const SettingsIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const LogoutIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

const DeleteIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

const ChevronDownIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

const DropdownExamples = () => {
  const [selectedValue, setSelectedValue] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null);

  return (
    <div className="p-8 space-y-12 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Dropdown Component Examples
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Comprehensive examples of the Dropdown component with various configurations
        </p>
      </div>

      {/* Basic Dropdown */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Basic Dropdown
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Simple dropdown with text items
        </p>
        <div className="flex gap-4 items-start">
          <Dropdown
            trigger={
              <Button variant="outline">
                Select Option
                <ChevronDownIcon />
              </Button>
            }
            items={[
              { label: 'Option 1', value: '1' },
              { label: 'Option 2', value: '2' },
              { label: 'Option 3', value: '3' },
            ]}
            onSelect={(value) => {
              setSelectedValue(value);
              console.log('Selected:', value);
            }}
          />
          {selectedValue && (
            <Badge variant="info">Selected: {selectedValue}</Badge>
          )}
        </div>
      </section>

      {/* Dropdown with Icons */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Dropdown with Icons
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Menu items with leading icons
        </p>
        <Dropdown
          trigger={
            <Button variant="primary">
              User Menu
              <ChevronDownIcon />
            </Button>
          }
          items={[
            { label: 'Profile', value: 'profile', icon: <UserIcon /> },
            { label: 'Settings', value: 'settings', icon: <SettingsIcon /> },
            { divider: true },
            { label: 'Logout', value: 'logout', icon: <LogoutIcon /> },
          ]}
          onSelect={(value) => {
            console.log('Selected:', value);
          }}
        />
      </section>

      {/* Dropdown Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Dropdown Variants
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Different visual styles: default, primary, secondary
        </p>
        <div className="flex gap-4 flex-wrap">
          <Dropdown
            variant="default"
            trigger={<Button variant="outline">Default Variant</Button>}
            items={[
              { label: 'Item 1', value: '1' },
              { label: 'Item 2', value: '2' },
              { label: 'Item 3', value: '3' },
            ]}
            onSelect={(value) => console.log('Selected:', value)}
          />

          <Dropdown
            variant="primary"
            trigger={<Button variant="primary">Primary Variant</Button>}
            items={[
              { label: 'Item 1', value: '1' },
              { label: 'Item 2', value: '2' },
              { label: 'Item 3', value: '3' },
            ]}
            onSelect={(value) => console.log('Selected:', value)}
          />

          <Dropdown
            variant="secondary"
            trigger={<Button variant="secondary">Secondary Variant</Button>}
            items={[
              { label: 'Item 1', value: '1' },
              { label: 'Item 2', value: '2' },
              { label: 'Item 3', value: '3' },
            ]}
            onSelect={(value) => console.log('Selected:', value)}
          />
        </div>
      </section>

      {/* Placement Options */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Placement Options
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Control where the menu appears relative to the trigger
        </p>
        <div className="grid grid-cols-2 gap-8 max-w-2xl">
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Bottom Left
            </p>
            <Dropdown
              placement="bottom-left"
              trigger={<Button variant="outline">Bottom Left</Button>}
              items={[
                { label: 'Item 1', value: '1' },
                { label: 'Item 2', value: '2' },
              ]}
              onSelect={(value) => console.log('Selected:', value)}
            />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Bottom Right
            </p>
            <Dropdown
              placement="bottom-right"
              trigger={<Button variant="outline">Bottom Right</Button>}
              items={[
                { label: 'Item 1', value: '1' },
                { label: 'Item 2', value: '2' },
              ]}
              onSelect={(value) => console.log('Selected:', value)}
            />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Top Left
            </p>
            <Dropdown
              placement="top-left"
              trigger={<Button variant="outline">Top Left</Button>}
              items={[
                { label: 'Item 1', value: '1' },
                { label: 'Item 2', value: '2' },
              ]}
              onSelect={(value) => console.log('Selected:', value)}
            />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Top Right
            </p>
            <Dropdown
              placement="top-right"
              trigger={<Button variant="outline">Top Right</Button>}
              items={[
                { label: 'Item 1', value: '1' },
                { label: 'Item 2', value: '2' },
              ]}
              onSelect={(value) => console.log('Selected:', value)}
            />
          </div>
        </div>
      </section>

      {/* Disabled Items */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Disabled Items
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Some menu items can be disabled
        </p>
        <Dropdown
          trigger={<Button variant="outline">Actions Menu</Button>}
          items={[
            { label: 'Edit', value: 'edit', icon: <EditIcon /> },
            { label: 'Delete', value: 'delete', icon: <DeleteIcon />, disabled: true },
            { divider: true },
            { label: 'Archive', value: 'archive', disabled: true },
          ]}
          onSelect={(value) => {
            console.log('Selected:', value);
          }}
        />
      </section>

      {/* Dividers */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Menu with Dividers
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Group related items with dividers
        </p>
        <Dropdown
          trigger={<Button variant="outline">File Menu</Button>}
          items={[
            { label: 'New File', value: 'new' },
            { label: 'Open File', value: 'open' },
            { divider: true },
            { label: 'Save', value: 'save' },
            { label: 'Save As', value: 'save-as' },
            { divider: true },
            { label: 'Exit', value: 'exit' },
          ]}
          onSelect={(value) => {
            console.log('Selected:', value);
          }}
        />
      </section>

      {/* Stay Open After Selection */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Stay Open After Selection
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Menu stays open after selecting an item (useful for multi-select scenarios)
        </p>
        <Dropdown
          trigger={<Button variant="outline">Multi-Select Menu</Button>}
          items={[
            { label: 'Option 1', value: '1' },
            { label: 'Option 2', value: '2' },
            { label: 'Option 3', value: '3' },
          ]}
          closeOnSelect={false}
          onSelect={(value) => {
            console.log('Selected:', value);
          }}
        />
      </section>

      {/* Context Menu Example */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Context Menu Example
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Dropdown used as a context menu with actions
        </p>
        <div className="flex gap-4 items-start">
          <Dropdown
            trigger={
              <Button variant="ghost">
                Actions
                <ChevronDownIcon />
              </Button>
            }
            items={[
              { label: 'Edit', value: 'edit', icon: <EditIcon /> },
              { label: 'Delete', value: 'delete', icon: <DeleteIcon /> },
              { divider: true },
              { label: 'Settings', value: 'settings', icon: <SettingsIcon /> },
            ]}
            onSelect={(value) => {
              setSelectedAction(value);
              console.log('Action:', value);
            }}
          />
          {selectedAction && (
            <Badge variant="success">Action: {selectedAction}</Badge>
          )}
        </div>
      </section>

      {/* Custom Trigger */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Custom Trigger
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Use any element as a trigger (not just buttons)
        </p>
        <Dropdown
          trigger={
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
              <UserIcon />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                John Doe
              </span>
              <ChevronDownIcon />
            </div>
          }
          items={[
            { label: 'View Profile', value: 'profile', icon: <UserIcon /> },
            { label: 'Account Settings', value: 'settings', icon: <SettingsIcon /> },
            { divider: true },
            { label: 'Sign Out', value: 'logout', icon: <LogoutIcon /> },
          ]}
          onSelect={(value) => {
            console.log('Selected:', value);
          }}
        />
      </section>

      {/* Keyboard Navigation Info */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          Keyboard Navigation
        </h2>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            The Dropdown component supports full keyboard navigation:
          </p>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li className="flex items-start gap-2">
              <Badge variant="default" size="sm">Enter / Space / ↓</Badge>
              <span>Open dropdown when focused on trigger</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="default" size="sm">↑ / ↓</Badge>
              <span>Navigate between menu items (wraps around)</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="default" size="sm">Home</Badge>
              <span>Jump to first menu item</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="default" size="sm">End</Badge>
              <span>Jump to last menu item</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="default" size="sm">Enter / Space</Badge>
              <span>Select focused menu item</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="default" size="sm">Escape</Badge>
              <span>Close dropdown and return focus to trigger</span>
            </li>
            <li className="flex items-start gap-2">
              <Badge variant="default" size="sm">Tab</Badge>
              <span>Close dropdown and move to next focusable element</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default DropdownExamples;
