import React, { useState } from 'react';
import { createLog } from '../../services/logs.service';
import toast from 'react-hot-toast';
import { X, Upload as UploadIcon, FileText } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { cn } from '../../utils/cn';

const SUBJECTS = ['DSA', 'DBMS', 'OS', 'CN', 'OOPs', 'Maths', 'English', 'Physics', 'React', 'Node.js', 'Python', 'ML', 'System Design', 'Other'];

const UploadModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState({ 
    subject: '', 
    topic: '', 
    description: '', 
    difficulty: 'Intermediate', 
    studyDuration: 60, 
    access: 'public', 
    tags: '' 
  });
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!form.subject) newErrors.subject = 'Subject is required';
    if (!form.topic.trim()) newErrors.topic = 'Topic is required';
    if (!form.description.trim()) newErrors.description = 'Description is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('resources', file);
      
      const { data } = await createLog(fd);
      toast.success(`Upload successful! +${data.creditsEarned || 0} credits`);
      onSuccess?.(data.data);
      onClose?.();
    } catch (e) {
      toast.error(e.response?.data?.message || 'Upload failed');
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white dark:bg-gray-800 rounded-xl shadow-xl my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Upload Study Log</h3>
          <button 
            onClick={onClose}
            className="p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={submit} className="p-5 space-y-4">
          
          <div className="space-y-4 sm:flex sm:space-y-0 sm:gap-4">
            <div className="w-full sm:w-1/2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Subject <span className="text-red-500">*</span>
              </label>
              <select
                value={form.subject}
                onChange={(e) => { setForm({ ...form, subject: e.target.value }); setErrors({ ...errors, subject: '' }); }}
                className={cn(
                  "w-full rounded-lg border px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white",
                  errors.subject ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                )}
              >
                <option value="">Select a subject</option>
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
            </div>
            
            <div className="w-full sm:w-1/2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Topic <span className="text-red-500">*</span>
              </label>
              <input 
                placeholder="e.g., Binary Trees" 
                value={form.topic} 
                onChange={(e) => { setForm({ ...form, topic: e.target.value }); setErrors({ ...errors, topic: '' }); }} 
                className={cn(
                  "w-full rounded-lg border px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white",
                  errors.topic ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                )} 
              />
              {errors.topic && <p className="mt-1 text-xs text-red-500">{errors.topic}</p>}
            </div>
            
            <div className="w-full sm:w-1/3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Duration (mins)
              </label>
              <input 
                type="number"
                placeholder="60" 
                value={form.studyDuration} 
                onChange={(e) => { setForm({ ...form, studyDuration: e.target.value }); }} 
                className="w-full rounded-lg border px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white border-gray-300 dark:border-gray-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea 
              placeholder="What did you study?" 
              value={form.description} 
              onChange={(e) => { setForm({ ...form, description: e.target.value }); setErrors({ ...errors, description: '' }); }} 
              className={cn(
                "w-full rounded-lg border px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-y",
                errors.description ? "border-red-500" : "border-gray-300 dark:border-gray-600"
              )} 
              rows={4} 
            />
            {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              File Attachment (Optional)
            </label>
            <div className="flex items-center gap-3">
              <label className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                <UploadIcon className="w-4 h-4" />
                <span className="text-sm font-medium">{file ? 'Change File' : 'Choose File'}</span>
                <input 
                  type="file" 
                  className="hidden" 
                  onChange={(e) => setFile(e.target.files[0])}
                  accept="image/*,.pdf,audio/*"
                />
              </label>
              {file && (
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-md">
                  <FileText className="w-4 h-4" />
                  <span className="truncate max-w-[150px] sm:max-w-[200px]">{file.name}</span>
                  <button 
                    type="button" 
                    onClick={() => setFile(null)} 
                    className="text-gray-400 hover:text-red-500 ml-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
            <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-500">Max size 10MB. Images, PDF, or Audio.</p>
          </div>

          <div className="flex gap-3 justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={loading} disabled={loading}>
              Upload Log
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
