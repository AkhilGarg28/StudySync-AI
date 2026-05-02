import React, { useState, useEffect } from 'react';
import { X, Plus } from 'lucide-react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { cn } from '../../utils/cn';

/**
 * Enhanced NoteModal Component
 * 
 * Modal for creating/editing notes with form inputs, tag management, and validation.
 * 
 * Validates: Requirements 2.2, 19.1, 19.4
 */
const NoteModal = ({ 
  isOpen, 
  onClose, 
  note,
  onSave,
  mode = 'create' // 'create' or 'edit'
}) => {
  const [formData, setFormData] = useState({
    topic: '',
    subject: '',
    difficulty: '',
    description: '',
    tags: []
  });
  
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form data when note changes
  useEffect(() => {
    if (note && mode === 'edit') {
      setFormData({
        topic: note.topic || '',
        subject: note.subject || '',
        difficulty: note.difficulty || '',
        description: note.description || '',
        tags: note.tags || []
      });
    } else {
      // Reset form for create mode
      setFormData({
        topic: '',
        subject: '',
        difficulty: '',
        description: '',
        tags: []
      });
    }
    setErrors({});
  }, [note, mode, isOpen]);

  // Handle input changes
  const handleChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  // Handle tag addition
  const handleAddTag = () => {
    const tag = tagInput.trim();
    
    if (!tag) return;
    
    if (formData.tags.includes(tag)) {
      setErrors(prev => ({
        ...prev,
        tags: 'Tag already exists'
      }));
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      tags: [...prev.tags, tag]
    }));
    
    setTagInput('');
    setErrors(prev => ({
      ...prev,
      tags: undefined
    }));
  };

  // Handle tag removal
  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  // Handle tag input key press
  const handleTagKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.topic.trim()) {
      newErrors.topic = 'Topic is required';
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await onSave?.(formData);
      onClose();
    } catch (error) {
      setErrors({
        submit: error.message || 'Failed to save note'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle close
  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={mode === 'edit' ? 'Edit Note' : 'Create New Note'}
      size="lg"
      closeOnOverlayClick={false}
      closeOnEsc={!isSubmitting}
      showCloseButton={true}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Topic */}
        <Input
          label="Topic"
          placeholder="Enter note topic"
          value={formData.topic}
          onChange={handleChange('topic')}
          error={errors.topic}
          required
          disabled={isSubmitting}
        />

        {/* Subject and Difficulty */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Subject"
            placeholder="e.g., DSA, DBMS"
            value={formData.subject}
            onChange={handleChange('subject')}
            error={errors.subject}
            required
            disabled={isSubmitting}
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              Difficulty
            </label>
            <select
              value={formData.difficulty}
              onChange={handleChange('difficulty')}
              className={cn(
                'w-full px-3 py-2 text-base rounded-lg border transition-all duration-200',
                'focus:outline-none focus:ring-2 focus:ring-offset-1 focus:border-brand-500 focus:ring-brand-500',
                'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100',
                'border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100'
              )}
              disabled={isSubmitting}
            >
              <option value="">Select difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label 
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
          >
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            rows={5}
            placeholder="Enter note description"
            value={formData.description}
            onChange={handleChange('description')}
            disabled={isSubmitting}
            className={cn(
              'w-full px-3 py-2 text-base rounded-lg border transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-offset-1',
              'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100',
              'resize-vertical',
              errors.description
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:border-brand-500 focus:ring-brand-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100'
            )}
            aria-invalid={Boolean(errors.description)}
          />
          {errors.description && (
            <p className="mt-1.5 text-sm text-red-600 dark:text-red-400" role="alert">
              {errors.description}
            </p>
          )}
        </div>

        {/* Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Tags
          </label>
          
          {/* Tag input */}
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              placeholder="Add a tag"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={handleTagKeyPress}
              disabled={isSubmitting}
              className={cn(
                'flex-1 px-3 py-2 text-base rounded-lg border transition-all duration-200',
                'focus:outline-none focus:ring-2 focus:ring-offset-1 focus:border-brand-500 focus:ring-brand-500',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100'
              )}
            />
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleAddTag}
              disabled={isSubmitting || !tagInput.trim()}
              leftIcon={<Plus className="w-4 h-4" />}
            >
              Add
            </Button>
          </div>
          
          {/* Tag display */}
          {formData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag, index) => (
                <Badge
                  key={`${tag}-${index}`}
                  variant="brand"
                  size="md"
                  removable
                  onRemove={() => handleRemoveTag(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          
          {errors.tags && (
            <p className="mt-1.5 text-sm text-red-600 dark:text-red-400" role="alert">
              {errors.tags}
            </p>
          )}
        </div>

        {/* Submit error */}
        {errors.submit && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-600 dark:text-red-400">
              {errors.submit}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button
            type="button"
            variant="ghost"
            size="md"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          
          <Button
            type="submit"
            variant="primary"
            size="md"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {mode === 'edit' ? 'Save Changes' : 'Create Note'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

NoteModal.displayName = 'NoteModal';

export default NoteModal;
