import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getRooms, joinRoom, createRoom } from '../services/rooms.service';
import toast from 'react-hot-toast';
import { useSocket } from '../context/SocketContext';
import RoomCard from '../components/rooms/RoomCard';
import CreateRoomModal from '../components/rooms/CreateRoomModal';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';
import { Plus, Users, Clock, Trophy, TrendingUp } from 'lucide-react';
import { pageVariants, pageTransition, containerVariants, itemVariants } from '../utils/animations';

/**
 * StudyRooms page - Browse and join study rooms
 */
const StudyRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [joinLoading, setJoinLoading] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const navigate = useNavigate();

  // Mock statistics (in real app, fetch from API)
  const stats = {
    totalRooms: rooms.length,
    activeUsers: rooms.reduce((sum, room) => sum + (room.participants?.length || 0), 0),
    totalStudyHours: 1247,
    achievements: 23,
  };

  const socket = useSocket();

  // Fetch rooms
  useEffect(() => {
    loadRooms();
    
    // Listen for new rooms via Socket.io
    if (socket && socket.current) {
      socket.current.on('new_room', (newRoom) => {
        setRooms((prevRooms) => {
          // Avoid duplicates
          if (prevRooms.some(r => r._id === newRoom._id)) return prevRooms;
          return [newRoom, ...prevRooms];
        });
      });
      
      socket.current.on('room_updated', (updatedRoom) => {
        setRooms((prevRooms) => {
          const index = prevRooms.findIndex(r => r._id === updatedRoom._id);
          if (index === -1) return prevRooms;
          const newRooms = [...prevRooms];
          newRooms[index] = updatedRoom;
          return newRooms;
        });
      });
      
      return () => {
        socket.current.off('new_room');
        socket.current.off('room_updated');
      };
    }
  }, [socket]);

  const loadRooms = async () => {
    try {
      setLoading(true);
      const response = await getRooms();
      setRooms(response.data.data || []);
    } catch (error) {
      console.error('Failed to load rooms:', error);
      toast.error('Failed to load rooms');
    } finally {
      setLoading(false);
    }
  };

  // Handle join room
  const handleJoinRoom = async (room) => {
    try {
      setJoinLoading(room._id);
      
      // Request Fullscreen for isolation mode
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch((err) => {
          console.warn('Fullscreen request failed:', err.message);
        });
      }

      await joinRoom(room._id);
      toast.success(`Joined ${room.name}`);
      navigate(`/rooms/${room._id}`);
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to join room';
      toast.error(message);
    } finally {
      setJoinLoading(null);
    }
  };

  // Handle create room
  const handleCreateRoom = async (formData) => {
    try {
      setCreateLoading(true);

      // Request Fullscreen for isolation mode
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch((err) => {
          console.warn('Fullscreen request failed:', err.message);
        });
      }

      const { data } = await createRoom(formData);
      toast.success('Room created successfully');
      setIsCreateModalOpen(false);
      navigate(`/rooms/${data.data._id}`);
    } catch (error) {
      toast.error('Failed to create room');
    } finally {
      setCreateLoading(false);
    }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Study Rooms
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Join a room and study together with others
          </p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus className="w-5 h-5" />}
          onClick={() => setIsCreateModalOpen(true)}
        >
          Create Room
        </Button>
      </div>

      {/* Statistics Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <motion.div variants={itemVariants}>
          <Card variant="elevated" padding="md">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-brand-100 dark:bg-brand-900/30 rounded-lg">
                <Users className="w-6 h-6 text-brand-600 dark:text-brand-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.totalRooms}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Active Rooms
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card variant="elevated" padding="md">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.activeUsers}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Active Users
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card variant="elevated" padding="md">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.totalStudyHours}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Study Hours
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card variant="elevated" padding="md">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <Trophy className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.achievements}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Achievements
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </motion.div>

      {/* Achievement Badges Section */}
      <Card variant="elevated">
        <Card.Header>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Achievements
          </h2>
        </Card.Header>
        <Card.Body>
          <div className="flex flex-wrap gap-2">
            <Badge variant="brand" size="md">
              🔥 7 Day Streak
            </Badge>
            <Badge variant="success" size="md">
              ⭐ 100 Hours Studied
            </Badge>
            <Badge variant="info" size="md">
              🎯 Quiz Master
            </Badge>
            <Badge variant="warning" size="md">
              👥 Team Player
            </Badge>
          </div>
        </Card.Body>
      </Card>

      {/* Rooms Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="h-48 animate-pulse bg-gray-100 dark:bg-gray-800" />
          ))}
        </div>
      ) : rooms.length === 0 ? (
        <EmptyState
          icon={<Users className="w-16 h-16" />}
          title="No study rooms available"
          description="Be the first to create a study room and invite others to join!"
          action={
            <Button
              variant="primary"
              leftIcon={<Plus className="w-5 h-5" />}
              onClick={() => setIsCreateModalOpen(true)}
            >
              Create First Room
            </Button>
          }
        />
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {rooms.map((room) => (
            <motion.div key={room._id} variants={itemVariants}>
              <RoomCard
                room={room}
                onJoin={handleJoinRoom}
                loading={joinLoading === room._id}
              />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Create Room Modal */}
      <CreateRoomModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateRoom}
        loading={createLoading}
      />
    </motion.div>
  );
};

export default StudyRooms;
