import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Progress from '../ui/Progress';
import Button from '../ui/Button';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Minimize2, Maximize2 } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Enhanced Pomodoro Timer component with circular progress and phase management
 * 
 * @param {Object} props
 * @param {number} props.workDuration - Work phase duration in seconds (default: 1500 = 25 min)
 * @param {number} props.breakDuration - Break phase duration in seconds (default: 300 = 5 min)
 * @param {Function} props.onPhaseChange - Callback when phase changes
 * @param {Function} props.onComplete - Callback when timer completes
 * @param {boolean} props.autoStart - Auto-start next phase
 */
const PomodoroTimer = ({
  workDuration = 1500,
  breakDuration = 300,
  onPhaseChange,
  onComplete,
  autoStart = false,
  socket,
  roomId,
}) => {
  const [phase, setPhase] = useState('work'); // 'work' or 'break'
  const [timeRemaining, setTimeRemaining] = useState(workDuration);
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [focusMode, setFocusMode] = useState(false);

  const totalDuration = phase === 'work' ? workDuration : breakDuration;
  const progress = ((totalDuration - timeRemaining) / totalDuration) * 100;

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
    const ss = String(seconds % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  };

  // Timer countdown effect
  useEffect(() => {
    let interval;
    
    if (isRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handlePhaseComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeRemaining]);

  // Socket sync effect
  useEffect(() => {
    if (!socket) return;
    
    const handleStart = (data) => {
      setPhase(data.mode);
      setIsRunning(true);
    };
    
    const handlePause = () => {
      setIsRunning(false);
    };
    
    const handleResume = (data) => {
      setIsRunning(true);
      if (data.timeRemaining) setTimeRemaining(data.timeRemaining);
    };
    
    const handleReset = () => {
      setIsRunning(false);
      setTimeRemaining(totalDuration);
    };

    const handleComplete = (data) => {
      // To avoid multiple clients double-firing handlePhaseComplete, we rely on local countdown,
      // but if the server tells us it's done and we aren't, we can jump to it.
      if (timeRemaining > 0) {
        setTimeRemaining(0);
      }
    };

    socket.on('pomodoro_started', handleStart);
    socket.on('pomodoro_paused', handlePause);
    socket.on('pomodoro_resumed', handleResume);
    socket.on('pomodoro_done', handleComplete);
    socket.on('pomodoro_reset', handleReset);

    return () => {
      socket.off('pomodoro_started', handleStart);
      socket.off('pomodoro_paused', handlePause);
      socket.off('pomodoro_resumed', handleResume);
      socket.off('pomodoro_done', handleComplete);
      socket.off('pomodoro_reset', handleReset);
    };
  }, [socket, totalDuration, timeRemaining]);

  // Handle phase completion
  const handlePhaseComplete = () => {
    setIsRunning(false);
    
    // Play sound if enabled
    if (soundEnabled) {
      // In a real app, play an audio notification
      console.log('Timer complete sound');
    }

    // Notify parent
    onComplete?.();

    // Switch phase
    const nextPhase = phase === 'work' ? 'break' : 'work';
    setPhase(nextPhase);
    setTimeRemaining(nextPhase === 'work' ? workDuration : breakDuration);
    
    // Notify phase change
    onPhaseChange?.(nextPhase);

    // Auto-start if enabled
    if (autoStart) {
      setIsRunning(true);
    }
  };

  // Toggle play/pause
  const toggleTimer = () => {
    if (isRunning) {
      if (socket && roomId) {
        socket.emit('pomodoro_pause', { roomId });
      } else {
        setIsRunning(false);
      }
    } else {
      if (socket && roomId) {
        if (timeRemaining === totalDuration) {
           socket.emit('pomodoro_start', { roomId, duration: totalDuration, mode: phase });
        } else {
           socket.emit('pomodoro_resume', { roomId, timeRemaining });
        }
      } else {
        setIsRunning(true);
      }
    }
  };

  // Reset timer
  const resetTimer = () => {
    if (socket && roomId) {
      socket.emit('pomodoro_reset', { roomId });
    } else {
      setIsRunning(false);
      setTimeRemaining(totalDuration);
    }
  };

  // Toggle sound
  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
  };

  // Toggle focus mode
  const toggleFocusMode = () => {
    setFocusMode(!focusMode);
  };

  // Get phase color
  const getPhaseColor = () => {
    return phase === 'work' ? 'default' : 'success';
  };

  // Get phase label
  const getPhaseLabel = () => {
    return phase === 'work' ? 'Work Time' : 'Break Time';
  };

  // Focus mode - minimal UI
  if (focusMode) {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-brand-50 to-brand-100 dark:from-gray-900 dark:to-gray-800 rounded-2xl"
      >
        <div className="relative">
          <Progress
            type="circular"
            value={progress}
            size="lg"
            variant={getPhaseColor()}
            strokeWidth={12}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl font-mono font-bold text-gray-900 dark:text-white">
                {formatTime(timeRemaining)}
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={toggleFocusMode}
          className="mt-6 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          aria-label="Exit focus mode"
        >
          <Maximize2 className="w-5 h-5" />
        </button>
      </motion.div>
    );
  }

  // Full UI mode
  return (
    <div className="flex flex-col items-center space-y-6 p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
      {/* Phase indicator */}
      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 10, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-semibold',
            phase === 'work'
              ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/30 dark:text-brand-400'
              : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
          )}
        >
          {getPhaseLabel()}
        </motion.div>
      </AnimatePresence>

      {/* Circular progress with time */}
      <div className="relative">
        <Progress
          type="circular"
          value={progress}
          size="lg"
          variant={getPhaseColor()}
          strokeWidth={10}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl font-mono font-bold text-gray-900 dark:text-white">
              {formatTime(timeRemaining)}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {Math.round(progress)}% complete
            </div>
          </div>
        </div>
      </div>

      {/* Control buttons */}
      <div className="flex items-center gap-3">
        <Button
          variant="primary"
          size="lg"
          onClick={toggleTimer}
          leftIcon={isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        >
          {isRunning ? 'Pause' : 'Start'}
        </Button>

        <Button
          variant="outline"
          size="lg"
          onClick={resetTimer}
          leftIcon={<RotateCcw className="w-5 h-5" />}
        >
          Reset
        </Button>
      </div>

      {/* Additional controls */}
      <div className="flex items-center gap-4 pt-4 border-t border-gray-200 dark:border-gray-700 w-full justify-center">
        <button
          onClick={toggleSound}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
        >
          {soundEnabled ? (
            <Volume2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          ) : (
            <VolumeX className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          )}
        </button>

        <button
          onClick={toggleFocusMode}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Enter focus mode"
        >
          <Minimize2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
      </div>
    </div>
  );
};

export default PomodoroTimer;
