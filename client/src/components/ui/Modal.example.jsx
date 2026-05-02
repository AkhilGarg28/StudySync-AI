import React, { useState } from 'react';
import Modal from './Modal';
import Button from './Button';
import Input from './Input';

/**
 * Modal Component Examples
 * Demonstrates various use cases and configurations
 */

export default function ModalExamples() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [largeOpen, setLargeOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [fullOpen, setFullOpen] = useState(false);

  return (
    <div className="p-8 space-y-4">
      <h1 className="text-3xl font-bold mb-8">Modal Component Examples</h1>

      {/* Basic Modal */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Basic Modal</h2>
        <Button onClick={() => setBasicOpen(true)}>Open Basic Modal</Button>
        <Modal
          isOpen={basicOpen}
          onClose={() => setBasicOpen(false)}
          title="Welcome"
          size="md"
        >
          <p className="text-gray-600 dark:text-gray-300">
            This is a basic modal with default settings. It includes a title,
            close button, and can be closed by clicking the backdrop or pressing Escape.
          </p>
        </Modal>
      </div>

      {/* Large Modal */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Large Modal</h2>
        <Button onClick={() => setLargeOpen(true)}>Open Large Modal</Button>
        <Modal
          isOpen={largeOpen}
          onClose={() => setLargeOpen(false)}
          title="Large Content Modal"
          size="lg"
        >
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-300">
              This is a larger modal suitable for more complex content.
            </p>
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Section 1</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Section 2</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
        </Modal>
      </div>

      {/* Confirmation Modal */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Confirmation Modal</h2>
        <Button onClick={() => setConfirmOpen(true)} variant="danger">
          Delete Item
        </Button>
        <Modal
          isOpen={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          title="Confirm Deletion"
          size="sm"
          closeOnOverlayClick={false}
        >
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Are you sure you want to delete this item? This action cannot be undone.
          </p>
          <div className="flex gap-2 justify-end">
            <Button variant="ghost" onClick={() => setConfirmOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                console.log('Item deleted');
                setConfirmOpen(false);
              }}
            >
              Delete
            </Button>
          </div>
        </Modal>
      </div>

      {/* Form Modal */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Form Modal</h2>
        <Button onClick={() => setFormOpen(true)}>Edit Profile</Button>
        <Modal
          isOpen={formOpen}
          onClose={() => setFormOpen(false)}
          title="Edit Profile"
          size="lg"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              console.log('Form submitted');
              setFormOpen(false);
            }}
            className="space-y-4"
          >
            <Input
              label="Full Name"
              placeholder="Enter your name"
              required
            />
            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              required
            />
            <Input
              label="Bio"
              placeholder="Tell us about yourself"
              helperText="Maximum 200 characters"
            />
            <div className="flex gap-2 justify-end pt-4">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setFormOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Save Changes
              </Button>
            </div>
          </form>
        </Modal>
      </div>

      {/* Full Screen Modal */}
      <div>
        <h2 className="text-xl font-semibold mb-2">Full Screen Modal</h2>
        <Button onClick={() => setFullOpen(true)}>Open Full Screen</Button>
        <Modal
          isOpen={fullOpen}
          onClose={() => setFullOpen(false)}
          title="Full Screen Content"
          size="full"
        >
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-300">
              This modal takes up most of the screen, suitable for complex interfaces
              or detailed content viewing.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg"
                >
                  <h3 className="font-semibold mb-2">Card {i}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Sample content for demonstration purposes.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      </div>

      {/* Size Comparison */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">All Size Variants</h2>
        <div className="flex flex-wrap gap-2">
          {['sm', 'md', 'lg', 'xl', 'full'].map((size) => {
            const [open, setOpen] = useState(false);
            return (
              <div key={size}>
                <Button onClick={() => setOpen(true)}>
                  Size: {size}
                </Button>
                <Modal
                  isOpen={open}
                  onClose={() => setOpen(false)}
                  title={`${size.toUpperCase()} Modal`}
                  size={size}
                >
                  <p className="text-gray-600 dark:text-gray-300">
                    This is a {size} sized modal.
                  </p>
                </Modal>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
