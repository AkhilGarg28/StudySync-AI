import React from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { Play, Clock, Target } from 'lucide-react';

/**
 * Enhanced QuizCard component for displaying quiz information
 * 
 * @param {Object} props
 * @param {Object} props.quiz - Quiz data
 * @param {string} props.quiz.id - Quiz ID
 * @param {string} props.quiz.title - Quiz title
 * @param {string} props.quiz.description - Quiz description
 * @param {'easy'|'medium'|'hard'} props.quiz.difficulty - Quiz difficulty
 * @param {Array<string>} props.quiz.topics - Quiz topics/tags
 * @param {number} props.quiz.questionCount - Number of questions
 * @param {number} props.quiz.timeLimit - Time limit in minutes
 * @param {number} props.quiz.attempts - Number of attempts made
 * @param {number} props.quiz.bestScore - Best score achieved
 * @param {Function} props.onStart - Callback when start button is clicked
 * @param {boolean} props.loading - Loading state
 */
const QuizCard = ({ quiz, onStart, loading = false }) => {
  const {
    id,
    title,
    description,
    difficulty = 'medium',
    topics = [],
    questionCount = 0,
    timeLimit,
    attempts = 0,
    bestScore,
  } = quiz;

  // Get difficulty badge variant and color
  const getDifficultyVariant = () => {
    switch (difficulty) {
      case 'easy':
        return 'success';
      case 'medium':
        return 'warning';
      case 'hard':
        return 'error';
      default:
        return 'default';
    }
  };

  // Get difficulty label
  const getDifficultyLabel = () => {
    return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  };

  return (
    <Card hoverable className="h-full">
      <div className="space-y-4">
        {/* Header with title and difficulty */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">
              {title}
            </h3>
            {description && (
              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                {description}
              </p>
            )}
          </div>
          <Badge variant={getDifficultyVariant()} size="sm">
            {getDifficultyLabel()}
          </Badge>
        </div>

        {/* Topics */}
        {topics.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {topics.slice(0, 3).map((topic, index) => (
              <Badge key={index} variant="brand" size="sm">
                {topic}
              </Badge>
            ))}
            {topics.length > 3 && (
              <Badge variant="default" size="sm">
                +{topics.length - 3} more
              </Badge>
            )}
          </div>
        )}

        {/* Quiz metadata */}
        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <Target className="w-4 h-4" />
            <span>{questionCount} questions</span>
          </div>
          {timeLimit && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{timeLimit} min</span>
            </div>
          )}
        </div>

        {/* Attempts and best score */}
        {attempts > 0 && (
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="text-sm">
              <span className="text-gray-600 dark:text-gray-400">Attempts: </span>
              <span className="font-semibold text-gray-900 dark:text-white">{attempts}</span>
            </div>
            {bestScore !== undefined && (
              <div className="text-sm">
                <span className="text-gray-600 dark:text-gray-400">Best: </span>
                <span className="font-semibold text-brand-600 dark:text-brand-400">
                  {bestScore}%
                </span>
              </div>
            )}
          </div>
        )}

        {/* Start button */}
        <Button
          variant="primary"
          size="md"
          fullWidth
          onClick={() => onStart?.(quiz)}
          loading={loading}
          leftIcon={<Play className="w-4 h-4" />}
        >
          {attempts > 0 ? 'Retake Quiz' : 'Start Quiz'}
        </Button>
      </div>
    </Card>
  );
};

export default QuizCard;
