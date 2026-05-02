import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateQuiz } from '../services/ai.service';
import QuizCard from '../components/quiz/QuizCard';
import QuizQuestion from '../components/quiz/QuizQuestion';
import QuizResult from '../components/quiz/QuizResult';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Skeleton from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { Plus, BookOpen, Sparkles } from 'lucide-react';
import { pageVariants, pageTransition, containerVariants, itemVariants } from '../utils/animations';
import toast from 'react-hot-toast';

/**
 * Quiz page - Generate and take quizzes
 */
const Quiz = () => {
  const [topic, setTopic] = useState('');
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(null);

  // Mock existing quizzes (in real app, fetch from API)
  const existingQuizzes = [
    {
      id: '1',
      title: 'Data Structures Fundamentals',
      description: 'Test your knowledge of arrays, linked lists, and trees',
      difficulty: 'medium',
      topics: ['Arrays', 'Linked Lists', 'Trees'],
      questionCount: 10,
      timeLimit: 15,
      attempts: 2,
      bestScore: 85,
    },
    {
      id: '2',
      title: 'Algorithm Complexity',
      description: 'Master Big O notation and time complexity analysis',
      difficulty: 'hard',
      topics: ['Big O', 'Time Complexity', 'Space Complexity'],
      questionCount: 8,
      timeLimit: 12,
      attempts: 1,
      bestScore: 75,
    },
    {
      id: '3',
      title: 'Sorting Algorithms',
      description: 'Learn about different sorting techniques',
      difficulty: 'easy',
      topics: ['Bubble Sort', 'Quick Sort', 'Merge Sort'],
      questionCount: 12,
      timeLimit: 20,
      attempts: 0,
    },
  ];

  const normalizeCorrectAnswer = (correctAnswer, options = []) => {
    if (Number.isInteger(correctAnswer) && correctAnswer >= 0 && correctAnswer < options.length) {
      return `opt${correctAnswer}`;
    }

    const answerText = String(correctAnswer ?? '').trim();
    const letterIndex = ['A', 'B', 'C', 'D'].indexOf(answerText.toUpperCase());
    if (letterIndex >= 0 && letterIndex < options.length) {
      return `opt${letterIndex}`;
    }

    const optionIndex = options.findIndex((option) => String(option).trim().toLowerCase() === answerText.toLowerCase());
    return `opt${optionIndex >= 0 ? optionIndex : 0}`;
  };

  // Timer effect
  useEffect(() => {
    if (activeQuiz && timeRemaining > 0 && !showResult) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleQuizComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [activeQuiz, timeRemaining, showResult]);

  // Generate quiz
  const handleGenerateQuiz = async () => {
    if (!topic.trim()) {
      toast.error('Please enter a topic');
      return;
    }

    try {
      setLoading(true);
      const { data } = await generateQuiz({
        topic,
        subject: 'DSA',
        difficulty: 'Intermediate',
        count: 5,
      });
      
      const questionsData = Array.isArray(data.data)
        ? data.data
        : data.data?.questions || [];
      const questions = questionsData.map((q, index) => ({
        id: `q${index}`,
        text: q.question,
        options: q.options?.map((opt, i) => ({
          id: `opt${i}`,
          text: opt,
        })) || [],
        correctAnswer: normalizeCorrectAnswer(q.correctAnswer, q.options || []), 
        explanation: q.explanation || 'This is the correct answer based on the topic.',
      }));

      if (questions.length > 0) {
        const newQuiz = {
          id: Date.now().toString(),
          title: `${topic} Quiz`,
          description: 'AI-generated quiz',
          difficulty: 'medium',
          topics: [topic],
          questionCount: questions.length,
          timeLimit: questions.length * 2, // 2 minutes per question
          questions,
        };
        
        setQuizzes([newQuiz, ...quizzes]);
        toast.success('Quiz generated successfully!');
        setTopic('');
      } else {
        toast.error('No questions generated');
      }
    } catch (error) {
      console.error('Failed to generate quiz:', error);
      toast.error('Failed to generate quiz');
    } finally {
      setLoading(false);
    }
  };

  // Start quiz
  const handleStartQuiz = (quiz) => {
    if (!Array.isArray(quiz.questions) || quiz.questions.length === 0) {
      toast.error('This quiz has no questions yet. Generate an AI quiz first.');
      return;
    }

    setActiveQuiz(quiz);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowResult(false);
    setTimeRemaining(quiz.timeLimit ? quiz.timeLimit * 60 : null);
  };

  // Handle answer
  const handleAnswer = (answerId) => {
    setAnswers({
      ...answers,
      [currentQuestionIndex]: answerId,
    });
  };

  // Next question
  const handleNextQuestion = () => {
    if (currentQuestionIndex < activeQuiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handleQuizComplete();
    }
  };

  // Complete quiz
  const handleQuizComplete = () => {
    setShowResult(true);
  };

  // Calculate score
  const calculateScore = () => {
    let correct = 0;
    activeQuiz.questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  // Retry quiz
  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowResult(false);
    setTimeRemaining(activeQuiz.timeLimit ? activeQuiz.timeLimit * 60 : null);
  };

  // Back to quiz list
  const handleBackToList = () => {
    setActiveQuiz(null);
    setShowResult(false);
  };

  // If showing result
  if (showResult && activeQuiz) {
    const score = calculateScore();
    const timeSpent = activeQuiz.timeLimit ? (activeQuiz.timeLimit * 60 - timeRemaining) : 0;

    return (
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={pageTransition}
      >
        <QuizResult
          score={score}
          total={activeQuiz.questions.length}
          timeSpent={timeSpent}
          breakdown={{
            [activeQuiz.topics[0]]: {
              correct: score,
              total: activeQuiz.questions.length,
            },
          }}
          achievements={
            score === activeQuiz.questions.length
              ? [{ name: 'Perfect Score!', description: 'Answered all questions correctly' }]
              : []
          }
          recommendations={
            score < activeQuiz.questions.length * 0.7
              ? ['Review the topic materials', 'Practice more questions', 'Try an easier difficulty']
              : ['Try a harder difficulty', 'Explore related topics']
          }
          onRetry={handleRetry}
          onHome={handleBackToList}
        />
      </motion.div>
    );
  }

  // If taking quiz
  if (activeQuiz && !showResult) {
    const currentQuestion = activeQuiz.questions[currentQuestionIndex];

    return (
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={pageTransition}
        className="max-w-4xl mx-auto"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <QuizQuestion
              question={currentQuestion}
              currentQuestion={currentQuestionIndex + 1}
              totalQuestions={activeQuiz.questions.length}
              timeRemaining={timeRemaining}
              timeLimit={activeQuiz.timeLimit ? activeQuiz.timeLimit * 60 : null}
              onAnswer={handleAnswer}
              onNext={handleNextQuestion}
              selectedAnswer={answers[currentQuestionIndex]}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    );
  }

  // Quiz list view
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
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Quizzes
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Test your knowledge and track your progress
        </p>
      </div>

      {/* Generate quiz section */}
      <Card variant="elevated" padding="lg">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6 text-brand-600 dark:text-brand-400" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Generate AI Quiz
          </h2>
        </div>
        <div className="flex gap-3">
          <Input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic (e.g., Binary Trees, Sorting Algorithms)"
            leftIcon={<BookOpen className="w-4 h-4" />}
            onKeyPress={(e) => e.key === 'Enter' && handleGenerateQuiz()}
          />
          <Button
            variant="primary"
            onClick={handleGenerateQuiz}
            loading={loading}
            leftIcon={<Plus className="w-5 h-5" />}
          >
            Generate
          </Button>
        </div>
      </Card>

      {/* Available quizzes */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Available Quizzes
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} variant="rectangular" height={200} />
            ))}
          </div>
        ) : quizzes.length === 0 && existingQuizzes.length === 0 ? (
          <EmptyState
            icon={<BookOpen className="w-16 h-16" />}
            title="No quizzes available"
            description="Generate your first AI quiz to get started!"
          />
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {[...quizzes, ...existingQuizzes].map((quiz) => (
              <motion.div key={quiz.id} variants={itemVariants}>
                <QuizCard
                  quiz={quiz}
                  onStart={handleStartQuiz}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Quiz;
