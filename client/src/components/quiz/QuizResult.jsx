import React from 'react';
import { motion } from 'framer-motion';
import Progress from '../ui/Progress';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { Trophy, Target, Clock, TrendingUp, Award, RotateCcw, Home } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Enhanced QuizResult component for displaying quiz completion results
 * 
 * @param {Object} props
 * @param {number} props.score - Number of correct answers
 * @param {number} props.total - Total number of questions
 * @param {number} props.timeSpent - Time spent in seconds
 * @param {Object} props.breakdown - Performance breakdown by topic
 * @param {Array} props.achievements - Unlocked achievements
 * @param {Array} props.recommendations - Recommended next steps
 * @param {Function} props.onRetry - Callback to retry quiz
 * @param {Function} props.onHome - Callback to return home
 */
const QuizResult = ({
  score,
  total,
  timeSpent,
  breakdown = {},
  achievements = [],
  recommendations = [],
  onRetry,
  onHome,
}) => {
  // Calculate percentage
  const percentage = Math.round((score / total) * 100);

  // Determine performance level
  const getPerformanceLevel = () => {
    if (percentage >= 90) return { label: 'Excellent', variant: 'success', icon: '🎉' };
    if (percentage >= 75) return { label: 'Great', variant: 'success', icon: '👏' };
    if (percentage >= 60) return { label: 'Good', variant: 'warning', icon: '👍' };
    if (percentage >= 50) return { label: 'Pass', variant: 'warning', icon: '✓' };
    return { label: 'Needs Improvement', variant: 'error', icon: '📚' };
  };

  const performance = getPerformanceLevel();

  // Format time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  // Get progress variant based on percentage
  const getProgressVariant = (value) => {
    if (value >= 75) return 'success';
    if (value >= 50) return 'warning';
    return 'error';
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header with celebration animation */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="text-center"
      >
        <div className="text-6xl mb-4">{performance.icon}</div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Quiz Complete!
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {performance.label} Performance
        </p>
      </motion.div>

      {/* Score visualization */}
      <Card variant="elevated" padding="lg">
        <div className="flex flex-col items-center space-y-6">
          {/* Circular progress */}
          <div className="relative">
            <Progress
              type="circular"
              value={percentage}
              size="lg"
              variant={getProgressVariant(percentage)}
              strokeWidth={12}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl font-bold text-gray-900 dark:text-white">
                  {percentage}%
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {score}/{total} correct
                </div>
              </div>
            </div>
          </div>

          {/* Performance badge */}
          <Badge variant={performance.variant} size="lg">
            {performance.label}
          </Badge>
        </div>
      </Card>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card variant="bordered" padding="md">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-brand-100 dark:bg-brand-900/30 rounded-lg">
              <Target className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {percentage}%
              </div>
            </div>
          </div>
        </Card>

        {timeSpent && (
          <Card variant="bordered" padding="md">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Time Spent</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatTime(timeSpent)}
                </div>
              </div>
            </div>
          </Card>
        )}

        <Card variant="bordered" padding="md">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Questions</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {score}/{total}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Performance breakdown */}
      {Object.keys(breakdown).length > 0 && (
        <Card variant="elevated">
          <Card.Header>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Performance Breakdown
            </h2>
          </Card.Header>
          <Card.Body>
            <div className="space-y-4">
              {Object.entries(breakdown).map(([topic, data]) => (
                <div key={topic}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {topic}
                    </span>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {data.correct}/{data.total} ({Math.round((data.correct / data.total) * 100)}%)
                    </span>
                  </div>
                  <Progress
                    value={(data.correct / data.total) * 100}
                    variant={getProgressVariant((data.correct / data.total) * 100)}
                    size="sm"
                  />
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card variant="elevated">
            <Card.Header>
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-600" />
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Achievements Unlocked!
                </h2>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1, type: 'spring' }}
                    className="flex items-center gap-3 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"
                  >
                    <Award className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {achievement.name}
                      </div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">
                        {achievement.description}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </motion.div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <Card variant="bordered">
          <Card.Header>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recommended Next Steps
            </h2>
          </Card.Header>
          <Card.Body>
            <ul className="space-y-2">
              {recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <span className="text-brand-600 dark:text-brand-400 mt-0.5">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </Card.Body>
        </Card>
      )}

      {/* Action buttons */}
      <div className="flex items-center justify-center gap-4">
        <Button
          variant="outline"
          size="lg"
          leftIcon={<RotateCcw className="w-5 h-5" />}
          onClick={onRetry}
        >
          Retry Quiz
        </Button>
        <Button
          variant="primary"
          size="lg"
          leftIcon={<Home className="w-5 h-5" />}
          onClick={onHome}
        >
          Back to Quizzes
        </Button>
      </div>
    </div>
  );
};

export default QuizResult;
