import React from 'react';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import Tooltip from '../ui/Tooltip';
import { Clock, Zap, Target } from 'lucide-react';

/**
 * Enhanced LiveParticipants component showing active room participants
 * 
 * @param {Object} props
 * @param {Array} props.participants - Array of participant objects
 * @param {string} props.participants[].id - Participant ID
 * @param {string} props.participants[].name - Participant name
 * @param {string} props.participants[].avatar - Participant avatar URL
 * @param {'online'|'away'|'busy'} props.participants[].status - Participant status
 * @param {Object} props.participants[].activity - Current activity info
 * @param {string} props.participants[].activity.type - Activity type (studying, break, idle)
 * @param {number} props.participants[].activity.duration - Activity duration in minutes
 * @param {number} props.participants[].streak - Current study streak
 */
const LiveParticipants = ({ participants = [] }) => {
  // Get activity badge variant
  const getActivityVariant = (activityType) => {
    switch (activityType) {
      case 'studying':
        return 'success';
      case 'break':
        return 'warning';
      case 'idle':
        return 'default';
      default:
        return 'default';
    }
  };

  // Get activity icon
  const getActivityIcon = (activityType) => {
    switch (activityType) {
      case 'studying':
        return <Target className="w-3 h-3" />;
      case 'break':
        return <Clock className="w-3 h-3" />;
      case 'idle':
        return null;
      default:
        return null;
    }
  };

  // Format activity text
  const getActivityText = (activity) => {
    if (!activity) return 'Idle';
    
    const { type, duration } = activity;
    if (type === 'studying') {
      return `Studying for ${duration}m`;
    } else if (type === 'break') {
      return `On break (${duration}m)`;
    }
    return 'Idle';
  };

  // Build tooltip content
  const getTooltipContent = (participant) => {
    const { name, activity, streak } = participant;
    return (
      <div className="space-y-1">
        <div className="font-semibold">{name}</div>
        {activity && (
          <div className="text-xs opacity-90">
            {getActivityText(activity)}
          </div>
        )}
        {streak > 0 && (
          <div className="flex items-center gap-1 text-xs opacity-90">
            <Zap className="w-3 h-3" />
            <span>{streak} day streak</span>
          </div>
        )}
      </div>
    );
  };

  if (participants.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        <p className="text-sm">No participants yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
        Participants ({participants.length})
      </div>
      
      <div className="space-y-2">
        {participants.map((participant) => {
          const { id, name, avatar, status, activity, streak } = participant;
          
          return (
            <Tooltip
              key={id}
              content={getTooltipContent(participant)}
              placement="right"
            >
              <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer">
                {/* Avatar with status */}
                <Avatar
                  src={avatar}
                  alt={name}
                  size="md"
                  status={status || 'online'}
                />

                {/* Participant info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {name}
                    </span>
                    {streak > 0 && (
                      <Zap className="w-3 h-3 text-yellow-500 flex-shrink-0" />
                    )}
                  </div>
                  
                  {/* Activity badge */}
                  {activity && (
                    <div className="mt-1">
                      <Badge
                        variant={getActivityVariant(activity.type)}
                        size="sm"
                        dot={activity.type === 'studying'}
                      >
                        <span className="flex items-center gap-1">
                          {getActivityIcon(activity.type)}
                          <span className="text-xs">
                            {activity.type === 'studying' ? 'Studying' : 
                             activity.type === 'break' ? 'Break' : 'Idle'}
                          </span>
                        </span>
                      </Badge>
                    </div>
                  )}
                </div>
              </div>
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
};

export default LiveParticipants;
