import React from 'react';
import Avatar from './Avatar';

/**
 * Avatar Component Examples
 * 
 * This file demonstrates various use cases of the Avatar component
 */

export default function AvatarExamples() {
  return (
    <div className="p-8 space-y-12 bg-gray-50 dark:bg-gray-900">
      {/* Size Variants */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Size Variants</h2>
        <div className="flex items-end gap-4">
          <div className="text-center">
            <Avatar size="xs" alt="Extra Small" />
            <p className="text-xs mt-2 text-gray-600">xs (24px)</p>
          </div>
          <div className="text-center">
            <Avatar size="sm" alt="Small User" />
            <p className="text-xs mt-2 text-gray-600">sm (32px)</p>
          </div>
          <div className="text-center">
            <Avatar size="md" alt="Medium User" />
            <p className="text-xs mt-2 text-gray-600">md (40px)</p>
          </div>
          <div className="text-center">
            <Avatar size="lg" alt="Large User" />
            <p className="text-xs mt-2 text-gray-600">lg (48px)</p>
          </div>
          <div className="text-center">
            <Avatar size="xl" alt="Extra Large" />
            <p className="text-xs mt-2 text-gray-600">xl (64px)</p>
          </div>
          <div className="text-center">
            <Avatar size="2xl" alt="Huge User" />
            <p className="text-xs mt-2 text-gray-600">2xl (96px)</p>
          </div>
        </div>
      </section>

      {/* With Images */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">With Images</h2>
        <div className="flex items-center gap-4">
          <Avatar 
            src="https://i.pravatar.cc/150?img=1" 
            alt="John Doe" 
            size="lg"
          />
          <Avatar 
            src="https://i.pravatar.cc/150?img=2" 
            alt="Jane Smith" 
            size="lg"
          />
          <Avatar 
            src="https://i.pravatar.cc/150?img=3" 
            alt="Bob Johnson" 
            size="lg"
          />
        </div>
      </section>

      {/* Fallback Initials */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Fallback Initials</h2>
        <div className="flex items-center gap-4">
          <Avatar alt="John Doe" size="lg" />
          <Avatar alt="Jane Smith" size="lg" />
          <Avatar alt="Alice" size="lg" />
          <Avatar alt="Bob Johnson" fallback="BJ" size="lg" />
        </div>
      </section>

      {/* Status Indicators */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Status Indicators</h2>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <Avatar 
              src="https://i.pravatar.cc/150?img=4" 
              alt="Online User" 
              status="online"
              size="lg"
            />
            <p className="text-sm mt-2 text-gray-600">Online</p>
          </div>
          <div className="text-center">
            <Avatar 
              src="https://i.pravatar.cc/150?img=5" 
              alt="Offline User" 
              status="offline"
              size="lg"
            />
            <p className="text-sm mt-2 text-gray-600">Offline</p>
          </div>
          <div className="text-center">
            <Avatar 
              src="https://i.pravatar.cc/150?img=6" 
              alt="Away User" 
              status="away"
              size="lg"
            />
            <p className="text-sm mt-2 text-gray-600">Away</p>
          </div>
          <div className="text-center">
            <Avatar 
              src="https://i.pravatar.cc/150?img=7" 
              alt="Busy User" 
              status="busy"
              size="lg"
            />
            <p className="text-sm mt-2 text-gray-600">Busy</p>
          </div>
        </div>
      </section>

      {/* Shape Variants */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Shape Variants</h2>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <Avatar 
              src="https://i.pravatar.cc/150?img=8" 
              alt="Circle Avatar" 
              shape="circle"
              size="lg"
            />
            <p className="text-sm mt-2 text-gray-600">Circle</p>
          </div>
          <div className="text-center">
            <Avatar 
              src="https://i.pravatar.cc/150?img=9" 
              alt="Square Avatar" 
              shape="square"
              size="lg"
            />
            <p className="text-sm mt-2 text-gray-600">Square</p>
          </div>
        </div>
      </section>

      {/* Combined Features */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Combined Features</h2>
        <div className="flex items-center gap-4">
          <Avatar 
            src="https://i.pravatar.cc/150?img=10" 
            alt="Sarah Wilson" 
            status="online"
            size="xl"
            shape="circle"
          />
          <Avatar 
            alt="Mike Brown" 
            status="away"
            size="xl"
            shape="square"
          />
          <Avatar 
            src="https://i.pravatar.cc/150?img=11" 
            alt="Emma Davis" 
            status="busy"
            size="xl"
            shape="circle"
          />
        </div>
      </section>

      {/* User List Example */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">User List Example</h2>
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 space-y-3 max-w-md">
          {[
            { name: 'John Doe', status: 'online', img: 1 },
            { name: 'Jane Smith', status: 'away', img: 2 },
            { name: 'Bob Johnson', status: 'busy', img: 3 },
            { name: 'Alice Williams', status: 'offline', img: 4 },
          ].map((user, index) => (
            <div key={index} className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors">
              <Avatar 
                src={`https://i.pravatar.cc/150?img=${user.img}`}
                alt={user.name}
                status={user.status}
                size="md"
              />
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">{user.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{user.status}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Avatar Group Example */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Avatar Group (Stacked)</h2>
        <div className="flex -space-x-2">
          <Avatar 
            src="https://i.pravatar.cc/150?img=12" 
            alt="User 1" 
            size="md"
            className="ring-2 ring-white dark:ring-gray-900"
          />
          <Avatar 
            src="https://i.pravatar.cc/150?img=13" 
            alt="User 2" 
            size="md"
            className="ring-2 ring-white dark:ring-gray-900"
          />
          <Avatar 
            src="https://i.pravatar.cc/150?img=14" 
            alt="User 3" 
            size="md"
            className="ring-2 ring-white dark:ring-gray-900"
          />
          <Avatar 
            alt="+5" 
            fallback="+5"
            size="md"
            className="ring-2 ring-white dark:ring-gray-900"
          />
        </div>
      </section>

      {/* Error Handling Example */}
      <section>
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Image Error Handling</h2>
        <div className="flex items-center gap-4">
          <div className="text-center">
            <Avatar 
              src="invalid-url.jpg" 
              alt="Failed Image" 
              size="lg"
            />
            <p className="text-sm mt-2 text-gray-600">Falls back to initials</p>
          </div>
        </div>
      </section>
    </div>
  );
}
