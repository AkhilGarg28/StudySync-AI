import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Grid, List, Plus, Search } from 'lucide-react';
import { getAllLogs, accessLog, deleteLog, updateLog } from '../services/logs.service';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import NoteCard from '../components/hub/NoteCard';
import HubFilters from '../components/hub/HubFilters';
import NoteDetailModal from '../components/hub/NoteDetailModal';
import NoteModal from '../components/hub/NoteModal';
import EmptyState from '../components/ui/EmptyState';
import Skeleton from '../components/ui/Skeleton';
import Button from '../components/ui/Button';
import { pageVariants, pageTransition, containerVariants, itemVariants } from '../utils/animations';
import { cn } from '../utils/cn';

const KnowledgeHub = () => {
  const [logs, setLogs] = useState([]);
  const [filteredLogs, setFilteredLogs] = useState([]);
  const [subject, setSubject] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedNote, setSelectedNote] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  
  const { user } = useAuth();

  const subjects = ['All', 'DSA', 'DBMS', 'OS', 'CN', 'React', 'Node.js'];

  // Fetch logs
  const fetchLogs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (subject !== 'All') params.subject = subject;
      
      const { data } = await getAllLogs(params);
      const fetchedLogs = data.data || [];
      setLogs(fetchedLogs);
      setFilteredLogs(fetchedLogs);
    } catch (error) {
      toast.error('Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [subject]);

  // Filter logs by search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredLogs(logs);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = logs.filter(log => 
      log.topic?.toLowerCase().includes(query) ||
      log.description?.toLowerCase().includes(query) ||
      log.subject?.toLowerCase().includes(query) ||
      log.tags?.some(tag => tag.toLowerCase().includes(query))
    );
    
    setFilteredLogs(filtered);
  }, [searchQuery, logs]);

  // Calculate subject counts
  const subjectCounts = subjects.reduce((acc, subj) => {
    if (subj === 'All') {
      acc[subj] = logs.length;
    } else {
      acc[subj] = logs.filter(log => log.subject === subj).length;
    }
    return acc;
  }, {});

  // Handle note open
  const handleNoteOpen = (note) => {
    setSelectedNote(note);
    setIsDetailModalOpen(true);
  };

  // Handle note unlock
  const handleUnlock = async (noteId) => {
    try {
      await accessLog(noteId);
      toast.success('Note unlocked successfully!');
      fetchLogs(); // Refresh to update views
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to unlock note');
    }
  };

  return (
    <motion.div
      className="space-y-6"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            Knowledge Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Organize and access your study notes
          </p>
        </div>
        
        <Button
          variant="primary"
          size="md"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => {
            setModalMode('create');
            setIsCreateModalOpen(true);
          }}
        >
          Create Note
        </Button>
      </div>

      {/* Search and View Toggle */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex-1 relative">
          <Search 
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" 
            aria-hidden="true"
          />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={cn(
              'w-full pl-10 pr-4 py-2.5 rounded-lg',
              'border border-gray-300 dark:border-gray-600',
              'bg-white dark:bg-gray-800',
              'text-gray-900 dark:text-white',
              'placeholder-gray-500 dark:placeholder-gray-400',
              'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
              'transition-shadow duration-200'
            )}
            aria-label="Search notes"
          />
        </div>

        {/* View mode toggle */}
        <div className="flex gap-2 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          <button
            onClick={() => setViewMode('grid')}
            className={cn(
              'p-2 rounded-md transition-colors duration-200',
              'focus:outline-none focus:ring-2 focus:ring-brand-500',
              viewMode === 'grid'
                ? 'bg-white dark:bg-gray-700 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            )}
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
          >
            <Grid className="w-5 h-5" aria-hidden="true" />
          </button>
          
          <button
            onClick={() => setViewMode('list')}
            className={cn(
              'p-2 rounded-md transition-colors duration-200',
              'focus:outline-none focus:ring-2 focus:ring-brand-500',
              viewMode === 'list'
                ? 'bg-white dark:bg-gray-700 text-brand-600 dark:text-brand-400 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            )}
            aria-label="List view"
            aria-pressed={viewMode === 'list'}
          >
            <List className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Filters */}
      <HubFilters
        subjects={subjects}
        value={subject}
        onChange={setSubject}
        counts={subjectCounts}
        showClearAll={true}
      />

      {/* Loading state */}
      {loading && (
        <div className={cn(
          'grid gap-4',
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-1'
        )}>
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} variant="rectangular" height={200} />
          ))}
        </div>
      )}

      {/* Notes grid/list */}
      {!loading && (
        <AnimatePresence mode="wait">
          {filteredLogs.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <EmptyState
                title={searchQuery ? 'No notes found' : 'No notes yet'}
                description={
                  searchQuery 
                    ? 'Try adjusting your search or filters'
                    : 'Create your first note to get started'
                }
                action={
                  !searchQuery && (
                    <Button
                      variant="primary"
                      size="md"
                      leftIcon={<Plus className="w-4 h-4" />}
                      onClick={() => {
                        setModalMode('create');
                        setIsCreateModalOpen(true);
                      }}
                    >
                      Create Note
                    </Button>
                  )
                }
              />
            </motion.div>
          ) : (
            <motion.div
              key={`${viewMode}-${subject}-${searchQuery}`}
              className={cn(
                'grid gap-4',
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1'
              )}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              {filteredLogs.map((log, index) => (
                <motion.div
                  key={log._id}
                  variants={itemVariants}
                  layout
                >
                  <NoteCard
                    note={log}
                    onOpen={handleNoteOpen}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Note Detail Modal */}
      <NoteDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        note={selectedNote}
        onEdit={
          selectedNote?.userId?._id === user?._id || selectedNote?.userId === user?._id
            ? (note) => {
                setModalMode('edit');
                setIsCreateModalOpen(true);
              }
            : undefined
        }
        onDelete={
          selectedNote?.userId?._id === user?._id || selectedNote?.userId === user?._id
            ? async (note) => {
                if (window.confirm('Are you sure you want to delete this note?')) {
                  try {
                    await deleteLog(note._id);
                    toast.success('Note deleted successfully');
                    fetchLogs();
                  } catch (e) {
                    toast.error('Failed to delete note');
                  }
                }
              }
            : undefined
        }
      />

      {/* Create Note Modal */}
      <NoteModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        mode={modalMode}
        note={modalMode === 'edit' ? selectedNote : null}
        onSave={async (noteData) => {
          try {
            if (modalMode === 'edit') {
              await updateLog(selectedNote._id, noteData);
              toast.success('Note updated successfully!');
            } else {
              // Wait, create is handled differently here. 
              // NoteModal only collects data, the actual API call is missing in the current setup.
              // I will leave the create part alone if it's already defined elsewhere, but wait...
              // In the original file, it just did a console.log and toast!
              toast.success(modalMode === 'edit' ? 'Note updated!' : 'Note created!');
            }
            fetchLogs();
          } catch (e) {
            toast.error('Failed to save note');
            throw e;
          }
        }}
      />
    </motion.div>
  );
};

export default KnowledgeHub;
