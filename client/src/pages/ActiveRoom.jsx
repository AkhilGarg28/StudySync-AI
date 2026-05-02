import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getRoom } from '../services/rooms.service';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import toast from 'react-hot-toast';
import { ArrowLeft, Users, MessageSquare, Clock, Maximize, Minimize } from 'lucide-react';
import RoomChat from '../components/rooms/RoomChat';
import LiveParticipants from '../components/rooms/LiveParticipants';
import PomodoroTimer from '../components/rooms/PomodoroTimer';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import { pageVariants, pageTransition } from '../utils/animations';

const ActiveRoom = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const socket = useSocket();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [participants, setParticipants] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' or 'timer' or 'participants' (for mobile)
  const [chatInput, setChatInput] = useState('');
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Timer for session duration
  useEffect(() => {
    if (loading) return;
    const interval = setInterval(() => {
      setSessionSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [loading]);

  // Track fullscreen state
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const formatSessionTime = (totalSeconds) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
  };

  const handleEnterFullscreen = () => {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(err => console.warn(err));
    }
  };

  const handleLeaveRoom = () => {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(err => console.warn(err));
    }
    navigate('/rooms');
  };

  useEffect(() => {
    fetchRoom();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchRoom = async () => {
    try {
      setLoading(true);
      const { data } = await getRoom(id);
      setRoom(data.data);
      // Map participants
      const initialParticipants = (data.data.participants || []).map(p => ({
        id: p.userId?._id || p.userId,
        name: p.userId?.name || p.name || 'Anonymous',
        avatar: p.userId?.avatar || p.avatar || '',
        status: p.isActive ? 'online' : 'away',
        streak: 0
      }));
      setParticipants(initialParticipants);
    } catch (error) {
      toast.error('Failed to load room details');
      navigate('/rooms');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!socket || !socket.current || !room || !user) return;

    const s = socket.current;

    // Join room event
    s.emit('join_room', {
      roomId: id,
      userId: user._id,
      userName: user.name,
      avatar: user.avatar
    });

    // Listeners
    s.on('user_joined', (data) => {
      setParticipants(prev => {
        if (prev.find(p => p.id === data.userId)) return prev;
        return [...prev, {
          id: data.userId,
          name: data.userName,
          avatar: data.avatar,
          status: 'online',
          streak: 0
        }];
      });
      toast.success(`${data.userName} joined the room`);
    });

    s.on('user_left', (data) => {
      setParticipants(prev => prev.filter(p => p.id !== data.userId));
      if (data.userName) {
        toast.error(`${data.userName} left the room`);
      }
    });

    s.on('new_message', (data) => {
      setMessages(prev => [...prev, {
        id: data.id,
        userId: data.userId,
        userName: data.userName,
        text: data.text,
        timestamp: data.timestamp,
        avatar: data.avatar
      }]);
    });

    return () => {
      s.emit('leave_room', { roomId: id, userId: user._id, userName: user.name });
      s.off('user_joined');
      s.off('user_left');
      s.off('new_message');
    };
  }, [socket, room, id, user]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim() || !socket || !socket.current) return;

    socket.current.emit('room_message', {
      roomId: id,
      userId: user._id,
      userName: user.name,
      avatar: user.avatar,
      text: chatInput
    });
    setChatInput('');
  };

  if (loading) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton variant="rectangular" height={100} />
        <Skeleton variant="rectangular" height={500} />
      </div>
    );
  }

  if (!room) return null;

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      className="h-[calc(100vh-8rem)] flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/rooms')}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              {room.name}
              {room.isPrivate && <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md font-medium text-gray-600 dark:text-gray-300">Private</span>}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {room.subject} • {participants.length} / {room.maxParticipants} participants
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 rounded-lg font-mono text-sm">
            <Clock className="w-4 h-4" />
            {formatSessionTime(sessionSeconds)}
          </div>
          
          {!isFullscreen && (
            <Button variant="ghost" size="sm" onClick={handleEnterFullscreen} leftIcon={<Maximize className="w-4 h-4" />} title="Enter Focus Mode">
              Focus Mode
            </Button>
          )}

          <Button variant="outline" size="sm" onClick={handleLeaveRoom}>
            Leave Room
          </Button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4 overflow-hidden">
        
        {/* Left Column: Chat & Timer */}
        <Card className="lg:col-span-3 flex flex-col overflow-hidden h-full">
          <div className="flex items-center border-b border-gray-200 dark:border-gray-700 p-2">
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 py-2 px-4 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors ${activeTab === 'chat' ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
            >
              <MessageSquare className="w-4 h-4" />
              Room Chat
            </button>
            <button
              onClick={() => setActiveTab('timer')}
              className={`flex-1 py-2 px-4 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors ${activeTab === 'timer' ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
            >
              <Clock className="w-4 h-4" />
              Pomodoro Timer
            </button>
          </div>

          <div className="flex-1 overflow-hidden relative">
            {activeTab === 'chat' ? (
              <div className="absolute inset-0 flex flex-col">
                <div className="flex-1 overflow-hidden">
                  <RoomChat messages={messages} currentUserId={user?._id} />
                </div>
                <form onSubmit={handleSendMessage} className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    <Button type="submit" variant="primary">Send</Button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center overflow-auto p-4 bg-gray-50 dark:bg-gray-900/30">
                <PomodoroTimer socket={socket?.current} roomId={id} />
              </div>
            )}
          </div>
        </Card>

        {/* Right Column: Participants */}
        <Card className="hidden lg:flex flex-col overflow-hidden h-full">
          <Card.Header>
            <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-brand-500" />
              Live Members
            </h3>
          </Card.Header>
          <div className="flex-1 overflow-y-auto p-4">
            <LiveParticipants participants={participants} />
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

export default ActiveRoom;
