import React from 'react';
import Card from '../ui/Card';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { Users, Lock } from 'lucide-react';

/**
 * Enhanced RoomCard component for displaying study room information
 * 
 * @param {Object} props
 * @param {Object} props.room - Room data
 * @param {string} props.room.name - Room name
 * @param {string} props.room.description - Room description
 * @param {Array} props.room.participants - Array of participant objects
 * @param {number} props.room.maxParticipants - Maximum number of participants
 * @param {boolean} props.room.isPrivate - Whether room is private
 * @param {string} props.room.status - Room status (active, full, etc.)
 * @param {Function} props.onJoin - Callback when join button is clicked
 * @param {boolean} props.loading - Loading state for join action
 */
const RoomCard = ({ room, onJoin, loading = false }) => {
  const {
    name,
    description,
    participants = [],
    maxParticipants = 10,
    isPrivate = false,
    status = 'active',
  } = room;

  // Determine room status
  const isFull = participants.length >= maxParticipants;
  const isActive = status === 'active';

  // Get status badge variant
  const getStatusVariant = () => {
    if (isFull) return 'error';
    if (isActive) return 'success';
    return 'default';
  };

  // Get status text
  const getStatusText = () => {
    if (isFull) return 'Full';
    if (isActive) return 'Active';
    return 'Inactive';
  };

  // Display up to 3 participant avatars
  const displayParticipants = participants.slice(0, 3);
  const remainingCount = participants.length - 3;

  return (
    <Card hoverable className="h-full">
      <div className="space-y-4">
        {/* Header with name and status */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white truncate">
                {name}
              </h3>
              {isPrivate && (
                <Lock className="w-4 h-4 text-gray-500 flex-shrink-0" aria-label="Private room" />
              )}
            </div>
            {description && (
              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                {description}
              </p>
            )}
          </div>
          <Badge variant={getStatusVariant()} size="sm">
            {getStatusText()}
          </Badge>
        </div>

        {/* Participants section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Avatar group */}
            <div className="flex -space-x-2">
              {displayParticipants.map((participant, index) => (
                <Avatar
                  key={participant.id || index}
                  src={participant.avatar}
                  alt={participant.name || 'User'}
                  size="sm"
                  status={participant.status}
                  className="ring-2 ring-white dark:ring-gray-800"
                />
              ))}
              {remainingCount > 0 && (
                <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-medium text-gray-600 dark:text-gray-300 ring-2 ring-white dark:ring-gray-800">
                  +{remainingCount}
                </div>
              )}
            </div>

            {/* Participant count */}
            <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
              <Users className="w-4 h-4" />
              <span>
                {participants.length}/{maxParticipants}
              </span>
            </div>
          </div>
        </div>

        {/* Join button */}
        <Button
          variant="primary"
          size="sm"
          fullWidth
          onClick={() => onJoin?.(room)}
          disabled={isFull || !isActive}
          loading={loading}
        >
          {isFull ? 'Room Full' : 'Join Room'}
        </Button>
      </div>
    </Card>
  );
};

export default RoomCard;
