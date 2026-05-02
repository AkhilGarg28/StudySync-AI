import React from 'react';
import { Download, FileText, Image as ImageIcon, File, Trash2, Edit } from 'lucide-react';
import Modal from '../ui/Modal';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { cn } from '../../utils/cn';

/**
 * Enhanced NoteDetailModal Component
 * 
 * Displays full note details with rich text formatting, file attachments, and actions.
 * 
 * Validates: Requirements 5.5, 5.6
 */
const NoteDetailModal = ({ 
  isOpen,
  onClose,
  note,
  onEdit,
  onDelete 
}) => {
  if (!note) return null;

  // Format date
  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get file icon based on type
  const getFileIcon = (type) => {
    if (!type) return File;
    
    if (type.startsWith('image/')) return ImageIcon;
    if (type.includes('pdf')) return FileText;
    if (type.includes('document') || type.includes('word')) return FileText;
    
    return File;
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (!bytes) return '0 B';
    
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  };

  // Get difficulty badge variant
  const getDifficultyVariant = (difficulty) => {
    const lower = difficulty?.toLowerCase();
    if (lower === 'easy') return 'success';
    if (lower === 'medium') return 'warning';
    if (lower === 'hard') return 'error';
    return 'default';
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={note.topic || 'Note Details'}
      size="lg"
      closeOnOverlayClick={true}
      closeOnEsc={true}
      showCloseButton={true}
    >
      <div className="space-y-6">
        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="brand" size="md">
            {note.subject || 'General'}
          </Badge>
          
          {note.difficulty && (
            <Badge 
              variant={getDifficultyVariant(note.difficulty)} 
              size="md"
            >
              {note.difficulty}
            </Badge>
          )}
          
          {note.createdAt && (
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-auto">
              {formatDate(note.createdAt)}
            </span>
          )}
        </div>

        {/* Description/Content */}
        {note.description && (
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <div className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {note.description}
            </div>
          </div>
        )}

        {/* Tags */}
        {note.tags && note.tags.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
              Tags
            </h4>
            <div className="flex flex-wrap gap-2">
              {note.tags.map((tag, index) => (
                <Badge 
                  key={`${tag}-${index}`} 
                  variant="default" 
                  size="md"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Attachments */}
        {note.attachments && note.attachments.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
              Attachments ({note.attachments.length})
            </h4>
            <div className="space-y-2">
              {note.attachments.map((attachment, index) => {
                const FileIcon = getFileIcon(attachment.type);
                
                return (
                  <div
                    key={`${attachment.name}-${index}`}
                    className={cn(
                      'flex items-center gap-3 p-3 rounded-lg',
                      'bg-gray-50 dark:bg-gray-800',
                      'border border-gray-200 dark:border-gray-700',
                      'hover:bg-gray-100 dark:hover:bg-gray-700',
                      'transition-colors duration-200'
                    )}
                  >
                    <FileIcon 
                      className="w-8 h-8 text-gray-400 dark:text-gray-500 flex-shrink-0" 
                      aria-hidden="true"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {attachment.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatFileSize(attachment.size)}
                      </p>
                    </div>
                    
                    {attachment.url && (
                      <a
                        href={attachment.url}
                        download={attachment.name}
                        className={cn(
                          'p-2 rounded-lg',
                          'text-brand-600 dark:text-brand-400',
                          'hover:bg-brand-50 dark:hover:bg-brand-900/20',
                          'transition-colors duration-200',
                          'focus:outline-none focus:ring-2 focus:ring-brand-500'
                        )}
                        aria-label={`Download ${attachment.name}`}
                      >
                        <Download className="w-5 h-5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
          {onDelete && (
            <Button
              variant="outline"
              size="md"
              leftIcon={<Trash2 className="w-4 h-4" />}
              onClick={() => {
                onDelete(note);
                onClose();
              }}
              className="text-error-600 border-error-300 hover:bg-error-50 dark:text-error-400 dark:border-error-800 dark:hover:bg-error-900/20"
            >
              Delete
            </Button>
          )}
          
          {onEdit && (
            <Button
              variant="primary"
              size="md"
              leftIcon={<Edit className="w-4 h-4" />}
              onClick={() => {
                onEdit(note);
                onClose();
              }}
            >
              Edit Note
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};

NoteDetailModal.displayName = 'NoteDetailModal';

export default NoteDetailModal;
