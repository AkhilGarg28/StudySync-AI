import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  File, 
  FileText, 
  Image as ImageIcon, 
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import Progress from '../ui/Progress';
import { cn } from '../../utils/cn';

/**
 * Enhanced FileDropzone Component
 * 
 * Drag-and-drop file upload with visual feedback, file type icons, and upload progress.
 * 
 * Validates: Requirements 5.7, 15.3
 */
const FileDropzone = ({
  onFilesSelected,
  onUploadComplete,
  maxFiles = 5,
  maxSize = 10 * 1024 * 1024, // 10MB default
  acceptedTypes = ['image/*', 'application/pdf', '.doc', '.docx', '.txt'],
  className
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [errors, setErrors] = useState({});

  // Get file icon based on type
  const getFileIcon = (type) => {
    if (!type) return File;
    
    if (type.startsWith('image/')) return ImageIcon;
    if (type.includes('pdf') || type.includes('document') || type.includes('word')) {
      return FileText;
    }
    
    return File;
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  };

  // Validate file
  const validateFile = (file) => {
    // Check file size
    if (file.size > maxSize) {
      return `File size exceeds ${formatFileSize(maxSize)}`;
    }
    
    // Check file type
    const fileType = file.type;
    const fileName = file.name.toLowerCase();
    
    const isAccepted = acceptedTypes.some(type => {
      if (type.startsWith('.')) {
        return fileName.endsWith(type);
      }
      if (type.endsWith('/*')) {
        const baseType = type.split('/')[0];
        return fileType.startsWith(baseType);
      }
      return fileType === type;
    });
    
    if (!isAccepted) {
      return 'File type not accepted';
    }
    
    return null;
  };

  // Handle file selection
  const handleFiles = useCallback((selectedFiles) => {
    const fileArray = Array.from(selectedFiles);
    
    // Check max files limit
    if (files.length + fileArray.length > maxFiles) {
      setErrors(prev => ({
        ...prev,
        general: `Maximum ${maxFiles} files allowed`
      }));
      return;
    }
    
    // Validate and add files
    const newFiles = [];
    const newErrors = {};
    
    fileArray.forEach((file, index) => {
      const error = validateFile(file);
      
      if (error) {
        newErrors[file.name] = error;
      } else {
        newFiles.push({
          id: `${file.name}-${Date.now()}-${index}`,
          file,
          name: file.name,
          size: file.size,
          type: file.type,
          status: 'pending' // pending, uploading, success, error
        });
      }
    });
    
    if (newFiles.length > 0) {
      setFiles(prev => [...prev, ...newFiles]);
      onFilesSelected?.(newFiles.map(f => f.file));
      
      // Simulate upload for each file
      newFiles.forEach(fileObj => {
        simulateUpload(fileObj.id);
      });
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(prev => ({ ...prev, ...newErrors }));
    }
  }, [files.length, maxFiles, onFilesSelected]);

  // Simulate file upload (replace with actual upload logic)
  const simulateUpload = (fileId) => {
    setFiles(prev => prev.map(f => 
      f.id === fileId ? { ...f, status: 'uploading' } : f
    ));
    
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        setFiles(prev => prev.map(f => 
          f.id === fileId ? { ...f, status: 'success' } : f
        ));
        
        setUploadProgress(prev => {
          const newProgress = { ...prev };
          delete newProgress[fileId];
          return newProgress;
        });
        
        onUploadComplete?.(fileId);
      } else {
        setUploadProgress(prev => ({
          ...prev,
          [fileId]: Math.min(progress, 100)
        }));
      }
    }, 500);
  };

  // Handle drag events
  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      handleFiles(droppedFiles);
    }
  };

  // Handle file input change
  const handleFileInputChange = (e) => {
    const selectedFiles = e.target.files;
    if (selectedFiles.length > 0) {
      handleFiles(selectedFiles);
    }
    // Reset input
    e.target.value = '';
  };

  // Remove file
  const handleRemoveFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
    setUploadProgress(prev => {
      const newProgress = { ...prev };
      delete newProgress[fileId];
      return newProgress;
    });
  };

  return (
    <div className={cn('space-y-4', className)}>
      {/* Dropzone */}
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'relative border-2 border-dashed rounded-xl p-8',
          'transition-all duration-200',
          'flex flex-col items-center justify-center',
          'min-h-[200px]',
          isDragging
            ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
            : 'border-gray-300 dark:border-gray-600 hover:border-brand-400 dark:hover:border-brand-500'
        )}
      >
        <input
          type="file"
          multiple
          accept={acceptedTypes.join(',')}
          onChange={handleFileInputChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          aria-label="File upload"
        />
        
        <motion.div
          className="flex flex-col items-center text-center"
          animate={isDragging ? { scale: 1.05 } : { scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <Upload 
            className={cn(
              'w-12 h-12 mb-4',
              isDragging 
                ? 'text-brand-600 dark:text-brand-400' 
                : 'text-gray-400 dark:text-gray-500'
            )}
            aria-hidden="true"
          />
          
          <p className="text-base font-medium text-gray-900 dark:text-white mb-1">
            {isDragging ? 'Drop files here' : 'Drag and drop files here'}
          </p>
          
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            or click to browse
          </p>
          
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Max {maxFiles} files, up to {formatFileSize(maxSize)} each
          </p>
        </motion.div>
      </div>

      {/* Error messages */}
      {errors.general && (
        <div className="p-3 bg-error-50 dark:bg-error-900/20 border border-error-200 dark:border-error-800 rounded-lg">
          <p className="text-sm text-error-600 dark:text-error-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {errors.general}
          </p>
        </div>
      )}

      {/* File list */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            className="space-y-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {files.map((fileObj) => {
              const FileIcon = getFileIcon(fileObj.type);
              const progress = uploadProgress[fileObj.id] || 0;
              const error = errors[fileObj.name];
              
              return (
                <motion.div
                  key={fileObj.id}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-lg',
                    'bg-gray-50 dark:bg-gray-800',
                    'border',
                    error 
                      ? 'border-error-200 dark:border-error-800'
                      : 'border-gray-200 dark:border-gray-700'
                  )}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  layout
                >
                  <FileIcon 
                    className="w-8 h-8 text-gray-400 dark:text-gray-500 flex-shrink-0" 
                    aria-hidden="true"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {fileObj.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {formatFileSize(fileObj.size)}
                    </p>
                    
                    {/* Upload progress */}
                    {fileObj.status === 'uploading' && (
                      <div className="mt-2">
                        <Progress
                          type="linear"
                          value={progress}
                          size="sm"
                          variant="default"
                          animated
                        />
                      </div>
                    )}
                    
                    {/* Error message */}
                    {error && (
                      <p className="text-xs text-error-600 dark:text-error-400 mt-1">
                        {error}
                      </p>
                    )}
                  </div>
                  
                  {/* Status icon */}
                  {fileObj.status === 'success' && (
                    <CheckCircle 
                      className="w-5 h-5 text-success-600 dark:text-success-400 flex-shrink-0" 
                      aria-label="Upload complete"
                    />
                  )}
                  
                  {error && (
                    <AlertCircle 
                      className="w-5 h-5 text-error-600 dark:text-error-400 flex-shrink-0" 
                      aria-label="Upload failed"
                    />
                  )}
                  
                  {/* Remove button */}
                  <button
                    onClick={() => handleRemoveFile(fileObj.id)}
                    className={cn(
                      'p-1 rounded-lg',
                      'text-gray-400 hover:text-gray-600 hover:bg-gray-200',
                      'dark:text-gray-500 dark:hover:text-gray-300 dark:hover:bg-gray-700',
                      'transition-colors duration-200',
                      'focus:outline-none focus:ring-2 focus:ring-brand-500'
                    )}
                    aria-label={`Remove ${fileObj.name}`}
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

FileDropzone.displayName = 'FileDropzone';

export default FileDropzone;
