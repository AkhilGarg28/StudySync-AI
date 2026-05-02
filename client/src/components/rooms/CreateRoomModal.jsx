import React, { useState } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { Users, Lock, Unlock, Image as ImageIcon } from 'lucide-react';

/**
 * CreateRoomModal component for creating new study rooms
 * 
 * @param {Object} props
 * @param {boolean} props.isOpen - Whether modal is open
 * @param {Function} props.onClose - Callback to close modal
 * @param {Function} props.onSubmit - Callback when form is submitted
 * @param {boolean} props.loading - Loading state for submit action
 */
const CreateRoomModal = ({ isOpen, onClose, onSubmit, loading = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    maxParticipants: 10,
    isPrivate: false,
    ambientBackground: 'forest',
  });

  const [errors, setErrors] = useState({});

  // Ambient background options
  const ambientBackgrounds = [
    { id: 'forest', name: 'Forest', preview: '🌲', color: 'bg-green-100' },
    { id: 'ocean', name: 'Ocean', preview: '🌊', color: 'bg-blue-100' },
    { id: 'rain', name: 'Rain', preview: '🌧️', color: 'bg-gray-100' },
    { id: 'cafe', name: 'Café', preview: '☕', color: 'bg-amber-100' },
    { id: 'library', name: 'Library', preview: '📚', color: 'bg-purple-100' },
    { id: 'fireplace', name: 'Fireplace', preview: '🔥', color: 'bg-orange-100' },
  ];

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Room name is required';
    } else if (formData.name.length < 3) {
      newErrors.name = 'Room name must be at least 3 characters';
    }

    if (formData.maxParticipants < 2) {
      newErrors.maxParticipants = 'Must allow at least 2 participants';
    } else if (formData.maxParticipants > 50) {
      newErrors.maxParticipants = 'Maximum 50 participants allowed';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit?.(formData);
    }
  };

  // Reset form when modal closes
  const handleClose = () => {
    setFormData({
      name: '',
      description: '',
      maxParticipants: 10,
      isPrivate: false,
      ambientBackground: 'forest',
    });
    setErrors({});
    onClose?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create Study Room"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Room name */}
        <Input
          label="Room Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., Math Study Group"
          error={errors.name}
          required
          leftIcon={<Users className="w-4 h-4" />}
        />

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Description (Optional)
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="What will you be studying?"
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 dark:bg-gray-800 dark:text-white resize-none"
          />
        </div>

        {/* Max participants */}
        <Input
          label="Maximum Participants"
          name="maxParticipants"
          type="number"
          value={formData.maxParticipants}
          onChange={handleChange}
          min={2}
          max={50}
          error={errors.maxParticipants}
          required
          helperText="Between 2 and 50 participants"
        />

        {/* Privacy toggle */}
        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="flex items-center gap-3">
            {formData.isPrivate ? (
              <Lock className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            ) : (
              <Unlock className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            )}
            <div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                Private Room
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Only invited users can join
              </div>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              name="isPrivate"
              checked={formData.isPrivate}
              onChange={handleChange}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-brand-300 dark:peer-focus:ring-brand-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-brand-600"></div>
          </label>
        </div>

        {/* Ambient background selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            <div className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4" />
              <span>Ambient Background</span>
            </div>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {ambientBackgrounds.map((bg) => (
              <button
                key={bg.id}
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, ambientBackground: bg.id }))}
                className={`
                  p-4 rounded-lg border-2 transition-all
                  ${formData.ambientBackground === bg.id
                    ? 'border-brand-600 bg-brand-50 dark:bg-brand-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }
                `}
              >
                <div className={`text-3xl mb-2 ${bg.color} rounded-lg p-2`}>
                  {bg.preview}
                </div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {bg.name}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Form actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button
            type="button"
            variant="ghost"
            onClick={handleClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={loading}
          >
            Create Room
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default CreateRoomModal;
