import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';
import Progress from '../ui/Progress';
import { Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * QuizQuestion component for displaying and answering quiz questions
 * 
 * @param {Object} props
 * @param {Object} props.question - Question data
 * @param {string} props.question.id - Question ID
 * @param {string} props.question.text - Question text
 * @param {Array} props.question.options - Answer options
 * @param {string} props.question.correctAnswer - Correct answer ID
 * @param {string} props.question.explanation - Explanation for the answer
 * @param {number} props.currentQuestion - Current question number (1-indexed)
 * @param {number} props.totalQuestions - Total number of questions
 * @param {number} props.timeRemaining - Time remaining in seconds
 * @param {number} props.timeLimit - Total time limit in seconds
 * @param {Function} props.onAnswer - Callback when answer is submitted
 * @param {Function} props.onNext - Callback to move to next question
 * @param {boolean} props.showFeedback - Whether to show answer feedback
 * @param {string} props.selectedAnswer - Currently selected answer ID
 */
const QuizQuestion = ({
  question,
  currentQuestion,
  totalQuestions,
  timeRemaining,
  timeLimit,
  onAnswer,
  onNext,
  showFeedback = false,
  selectedAnswer: initialSelectedAnswer,
}) => {
  const [selectedAnswer, setSelectedAnswer] = useState(initialSelectedAnswer || null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const { id, text, options = [], correctAnswer, explanation } = question;

  // Calculate progress
  const progress = ((currentQuestion - 1) / totalQuestions) * 100;
  const timeProgress = timeLimit ? (timeRemaining / timeLimit) * 100 : 100;

  // Determine if time is running low (less than 20%)
  const isTimeLow = timeProgress < 20;

  // Reset state only when moving to a different question. Parent answer updates
  // should not undo a just-submitted answer.
  useEffect(() => {
    setSelectedAnswer(initialSelectedAnswer || null);
    setHasAnswered(Boolean(initialSelectedAnswer));
  }, [question.id]);

  // Handle option selection
  const handleSelectOption = (optionId) => {
    if (!hasAnswered) {
      setSelectedAnswer(optionId);
    }
  };

  // Handle submit answer
  const handleSubmit = () => {
    if (selectedAnswer && !hasAnswered) {
      setHasAnswered(true);
      onAnswer?.(selectedAnswer);
    }
  };

  // Handle next question
  const handleNext = () => {
    onNext?.();
  };

  // Get option styling based on state
  const getOptionClasses = (optionId) => {
    const baseClasses = 'w-full p-4 text-left rounded-lg border-2 transition-all cursor-pointer';
    
    if (!hasAnswered && !showFeedback) {
      // Before answering
      if (selectedAnswer === optionId) {
        return cn(
          baseClasses,
          'border-brand-600 bg-brand-50 dark:bg-brand-900/20 text-gray-900 dark:text-white'
        );
      }
      return cn(
        baseClasses,
        'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 text-gray-900 dark:text-white'
      );
    }

    // After answering - show feedback
    if (optionId === correctAnswer) {
      return cn(
        baseClasses,
        'border-green-600 bg-green-50 dark:bg-green-900/20 text-gray-900 dark:text-white'
      );
    }
    
    if (selectedAnswer === optionId && optionId !== correctAnswer) {
      return cn(
        baseClasses,
        'border-red-600 bg-red-50 dark:bg-red-900/20 text-gray-900 dark:text-white'
      );
    }

    return cn(
      baseClasses,
      'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 opacity-60'
    );
  };

  // Get feedback icon
  const getFeedbackIcon = (optionId) => {
    if (!hasAnswered && !showFeedback) return null;

    if (optionId === correctAnswer) {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    }
    
    if (selectedAnswer === optionId && optionId !== correctAnswer) {
      return <XCircle className="w-5 h-5 text-red-600" />;
    }

    return null;
  };

  // Format time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Progress and timer header */}
      <div className="space-y-4">
        {/* Question progress */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Question {currentQuestion} of {totalQuestions}
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {Math.round(progress)}% Complete
          </span>
        </div>
        <Progress value={progress} variant="default" size="sm" />

        {/* Timer */}
        {timeLimit && (
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center gap-2">
              <Clock className={cn(
                'w-5 h-5',
                isTimeLow ? 'text-red-600' : 'text-gray-600 dark:text-gray-400'
              )} />
              <span className={cn(
                'text-sm font-medium',
                isTimeLow ? 'text-red-600' : 'text-gray-900 dark:text-white'
              )}>
                {formatTime(timeRemaining)}
              </span>
            </div>
            <Progress
              value={timeProgress}
              variant={isTimeLow ? 'error' : 'default'}
              size="sm"
              className="w-32"
            />
          </div>
        )}
      </div>

      {/* Question text */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white leading-relaxed">
          {text}
        </h2>
      </div>

      {/* Answer options */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-3"
        >
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleSelectOption(option.id)}
              disabled={hasAnswered || showFeedback}
              className={getOptionClasses(option.id)}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex-1 text-left">{option.text}</span>
                {getFeedbackIcon(option.id)}
              </div>
            </button>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Explanation (shown after answering) */}
      {(hasAnswered || showFeedback) && explanation && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-medium text-blue-900 dark:text-blue-300 mb-1">
                Explanation
              </div>
              <div className="text-sm text-blue-800 dark:text-blue-400">
                {explanation}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Action buttons */}
      <div className="flex items-center justify-end gap-3">
        {!hasAnswered && !showFeedback ? (
          <Button
            variant="primary"
            size="lg"
            onClick={handleSubmit}
            disabled={!selectedAnswer}
          >
            Submit Answer
          </Button>
        ) : (
          <Button
            variant="primary"
            size="lg"
            onClick={handleNext}
          >
            {currentQuestion < totalQuestions ? 'Next Question' : 'Finish Quiz'}
          </Button>
        )}
      </div>
    </div>
  );
};

export default QuizQuestion;
