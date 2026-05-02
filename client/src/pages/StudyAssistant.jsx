import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Map, Sparkles, Target, Settings2, ArrowRight, CheckCircle2, ChevronRight, FileText, CheckSquare, Edit3, Mic, HelpCircle, Loader2, Volume2, Square, Play, Pause, FastForward } from 'lucide-react';
import { generateStudyMaterial, generateStudyRoadmap } from '../services/studyAssistant.service';
import { pageVariants, fadeInUp, containerVariants } from '../utils/animations';

const formats = [
  { id: 'Notes', icon: FileText, desc: 'Clean, structured notes with headings' },
  { id: 'Flashcards', icon: CheckSquare, desc: 'Short Q/A for spaced repetition' },
  { id: 'Quiz', icon: Target, desc: '5-10 MCQs to test knowledge' },
  { id: 'Fill in the blanks', icon: Edit3, desc: 'Test recall with missing keywords' },
  { id: 'Written answers', icon: Edit3, desc: 'Exam-ready long-form answers' },
  { id: 'Podcast', icon: Mic, desc: 'Conversational audio-style script' },
  { id: 'AI Tutor', icon: HelpCircle, desc: 'Step-by-step teaching with examples' },
];

export default function StudyAssistant() {
  const [activeTab, setActiveTab] = useState('assistant');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [isPlayingTTS, setIsPlayingTTS] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);

  // Fill in the Blanks State
  const [fibAnswers, setFibAnswers] = useState({});
  const [fibIsChecking, setFibIsChecking] = useState(false);
  const [fibShowAnswers, setFibShowAnswers] = useState(false);

  useEffect(() => {
    window.speechSynthesis.cancel();
    setIsPlayingTTS(false);

    setFibAnswers({});
    setFibIsChecking(false);
    setFibShowAnswers(false);

    return () => window.speechSynthesis.cancel();
  }, [result]);

  const playTTS = (text) => {
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = playbackSpeed;
    utterance.onend = () => setIsPlayingTTS(false);
    utterance.onerror = () => setIsPlayingTTS(false);
    setIsPlayingTTS(true);
    window.speechSynthesis.speak(utterance);
  };

  const stopTTS = () => {
    window.speechSynthesis.cancel();
    setIsPlayingTTS(false);
  };

  // Assistant State
  const [assistantForm, setAssistantForm] = useState({
    subject: '',
    goal: 'exam prep',
    format: 'Notes',
    difficulty: 'Medium',
    length: 'Detailed',
    content: ''
  });

  // Planner State
  const [plannerForm, setPlannerForm] = useState({
    subject: '',
    topic: '',
    difficulty: 'Intermediate',
    goal: 'Full Understanding',
    content: ''
  });

  const handleAssistantSubmit = async (e) => {
    e.preventDefault();
    if (!assistantForm.content.trim()) return alert('Please enter some content to analyze.');
    setLoading(true);
    setResult(null);
    try {
      const res = await generateStudyMaterial(assistantForm);
      if (res.data?.success) {
        setResult({ type: 'assistant', format: assistantForm.format, data: res.data.data });
      } else {
        alert(res.data?.message || 'Failed to generate');
      }
    } catch (err) {
      alert('Error generating material');
    } finally {
      setLoading(false);
    }
  };

  const handlePlannerSubmit = async (e) => {
    e.preventDefault();
    if (!plannerForm.subject.trim()) return alert('Please enter a subject.');
    setLoading(true);
    setResult(null);
    try {
      const res = await generateStudyRoadmap(plannerForm);
      if (res.data?.success) {
        setResult({ type: 'planner', data: res.data.data });
      } else {
        alert(res.data?.message || 'Failed to generate');
      }
    } catch (err) {
      alert('Error generating roadmap');
    } finally {
      setLoading(false);
    }
  };

  const renderAssistantResult = () => {
    if (!result || result.type !== 'assistant' || !result.data) return null;
    const { format, data } = result;

    return (
      <motion.div variants={fadeInUp} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-brand-600 to-purple-600 dark:from-brand-400 dark:to-purple-400 bg-clip-text text-transparent mb-6">Generated {format}</h3>
        
        {format === 'Notes' && data.headings && (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold text-brand-700 dark:text-brand-300 mb-2">Key Headings</h4>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                {data.headings.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-brand-700 dark:text-brand-300 mb-2">Definitions</h4>
              <div className="space-y-3">
                {data.keyDefinitions?.map((def, i) => (
                  <div key={i} className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl">
                    <span className="font-semibold text-gray-900 dark:text-gray-100">{def.term}: </span>
                    <span className="text-gray-600 dark:text-gray-300">{def.definition}</span>
                  </div>
                ))}
              </div>
            </div>
            {data.content && (
              <div>
                <h4 className="text-lg font-semibold text-brand-700 dark:text-brand-300 mb-2">Detailed Notes</h4>
                <div className="prose dark:prose-invert max-w-none text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {data.content}
                </div>
              </div>
            )}
          </div>
        )}

        {format === 'Flashcards' && Array.isArray(data) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.map((card, i) => (
              <div key={i} className="group perspective-1000">
                <div className="relative w-full h-40 transition-transform duration-500 transform-style-3d group-hover:rotate-y-180">
                  <div className="absolute w-full h-full bg-brand-50 dark:bg-brand-900/30 border border-brand-200 dark:border-brand-800 rounded-xl p-4 flex items-center justify-center text-center backface-hidden">
                    <p className="font-semibold text-brand-800 dark:text-brand-200">{card.front}</p>
                  </div>
                  <div className="absolute w-full h-full bg-brand-600 dark:bg-brand-800 text-white rounded-xl p-4 flex items-center justify-center text-center rotate-y-180 backface-hidden overflow-y-auto">
                    <p className="text-sm">{card.back}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {format === 'Quiz' && Array.isArray(data) && (
          <div className="space-y-6">
            {data.map((q, i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-700/30 p-5 rounded-xl border border-gray-200 dark:border-gray-700">
                <p className="font-semibold text-gray-900 dark:text-gray-100 mb-4">{i + 1}. {q.question}</p>
                <div className="space-y-2">
                  {q.options.map((opt, j) => (
                    <div key={j} className={`p-3 rounded-lg border ${j === q.correctAnswer ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200 font-medium' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400'}`}>
                      {String.fromCharCode(65 + j)}. {opt}
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-brand-50 dark:bg-brand-900/20 rounded-lg text-sm text-brand-800 dark:text-brand-200">
                  <span className="font-semibold">Explanation: </span>{q.explanation}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Fill in the Blanks UI */}
        {format === 'Fill in the blanks' && Array.isArray(data) && (
          <div className="space-y-6">
            <div className="bg-brand-50 dark:bg-brand-900/30 p-4 rounded-xl border border-brand-200 dark:border-brand-800 flex justify-between items-center">
              <h4 className="font-bold text-brand-900 dark:text-brand-100">Fill in the Blanks</h4>
              {fibIsChecking && (
                <span className="font-bold text-brand-700 dark:text-brand-300">
                  Score: {data.filter((q, i) => fibAnswers[i]?.trim().toLowerCase() === q.answer.trim().toLowerCase()).length} / {data.length}
                </span>
              )}
            </div>

            <div className="space-y-4">
              {data.map((q, i) => {
                const parts = q.sentenceWithBlank.split("____");
                const isCorrect = fibAnswers[i]?.trim().toLowerCase() === q.answer.trim().toLowerCase();
                
                return (
                  <div key={i} className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm leading-loose">
                    <span className="font-semibold text-gray-500 mr-2">{i + 1}.</span>
                    {parts.map((part, pIndex) => (
                      <React.Fragment key={pIndex}>
                        <span className="text-gray-800 dark:text-gray-200">{part}</span>
                        {pIndex < parts.length - 1 && (
                          <span className="inline-flex items-center gap-2 mx-1">
                            <input 
                              type="text" 
                              value={fibShowAnswers ? q.answer : (fibAnswers[i] || '')}
                              onChange={(e) => setFibAnswers({...fibAnswers, [i]: e.target.value})}
                              disabled={fibShowAnswers || fibIsChecking}
                              className={`px-3 py-1 bg-gray-50 dark:bg-gray-900 border-b-2 outline-none w-32 text-center text-brand-700 dark:text-brand-400 font-medium transition-colors ${
                                fibShowAnswers ? 'border-brand-500' :
                                fibIsChecking 
                                  ? (isCorrect ? 'border-green-500 text-green-600 dark:text-green-400' : 'border-red-500 text-red-600 dark:text-red-400')
                                  : 'border-gray-300 dark:border-gray-600 focus:border-brand-500'
                              }`}
                            />
                            {fibIsChecking && !isCorrect && !fibShowAnswers && (
                              <span className="text-sm font-bold text-green-600 dark:text-green-400">({q.answer})</span>
                            )}
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
              {!fibIsChecking && !fibShowAnswers ? (
                <button onClick={() => setFibIsChecking(true)} className="px-5 py-2 text-sm font-bold text-white bg-brand-600 rounded-lg hover:bg-brand-700 transition-colors shadow-md">
                  Check Answers
                </button>
              ) : (
                <button onClick={() => { setFibIsChecking(false); setFibAnswers({}); setFibShowAnswers(false); }} className="px-5 py-2 text-sm font-bold text-gray-700 bg-gray-100 dark:bg-gray-800 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                  Retry
                </button>
              )}
              
              {!fibShowAnswers && (
                <button onClick={() => setFibShowAnswers(true)} className="px-5 py-2 text-sm font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 rounded-lg hover:bg-brand-100 dark:hover:bg-brand-900/50 transition-colors">
                  Show Answers
                </button>
              )}
            </div>
          </div>
        )}

        {/* Generic fallback for other formats */}
        {['Written answers'].includes(format) && (
          <pre className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl overflow-x-auto text-sm text-gray-800 dark:text-gray-200">
            {JSON.stringify(data, null, 2)}
          </pre>
        )}

        {/* AI Tutor UI */}
        {format === 'AI Tutor' && data.steps && (
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-brand-50 dark:bg-brand-900/30 p-4 rounded-xl border border-brand-200 dark:border-brand-800">
              <div>
                <h4 className="font-bold text-brand-900 dark:text-brand-100">AI Tutor Session</h4>
                <p className="text-sm text-brand-700 dark:text-brand-300">Topic: {data.topic}</p>
              </div>
              <button 
                onClick={() => isPlayingTTS ? stopTTS() : playTTS(data.steps.map(s => s.stepTitle + ". " + s.explanation).join(". "))}
                className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors shadow-sm"
              >
                {isPlayingTTS ? <Square className="w-4 h-4 fill-current" /> : <Volume2 className="w-4 h-4" />}
                {isPlayingTTS ? 'Stop' : 'Listen'}
              </button>
            </div>
            
            <div className="space-y-6">
              {data.steps.map((step, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-500"></div>
                  <h5 className="font-bold text-lg text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-900 text-brand-700 dark:text-brand-300 text-sm">{i + 1}</span>
                    {step.stepTitle}
                  </h5>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{step.explanation}</p>
                  {step.example && (
                    <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl border border-gray-100 dark:border-gray-600">
                      <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 block">Example</span>
                      <p className="text-gray-800 dark:text-gray-200 font-medium">{step.example}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400 w-full mb-1">Follow up actions:</span>
              <button onClick={() => { setAssistantForm({...assistantForm, format: 'Quiz'}); handleAssistantSubmit(new Event('submit')); }} className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600 transition-colors">Test my knowledge</button>
              <button onClick={() => { setAssistantForm({...assistantForm, length: 'Concise'}); handleAssistantSubmit(new Event('submit')); }} className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600 transition-colors">Explain simpler</button>
            </div>
          </div>
        )}

        {/* Podcast UI */}
        {format === 'Podcast' && data.script && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <span className="px-2 py-1 bg-white/20 rounded text-xs font-bold uppercase tracking-wider mb-2 inline-block">Audio Lesson</span>
                <h4 className="font-bold text-xl">{data.title || "StudySync Mini-Cast"}</h4>
              </div>
              <div className="flex items-center gap-4 bg-black/30 p-3 rounded-xl">
                <button 
                  onClick={() => setPlaybackSpeed(s => s === 1 ? 1.5 : s === 1.5 ? 2 : 1)}
                  className="px-2 py-1 text-xs font-bold bg-white/10 hover:bg-white/20 rounded transition-colors"
                >
                  {playbackSpeed}x
                </button>
                <button 
                  onClick={() => isPlayingTTS ? stopTTS() : playTTS(data.script.map(s => s.text).join(". "))}
                  className="w-12 h-12 flex items-center justify-center bg-brand-500 hover:bg-brand-400 text-white rounded-full transition-transform hover:scale-105 active:scale-95 shadow-lg"
                >
                  {isPlayingTTS ? <Square className="w-5 h-5 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {data.script.map((line, i) => {
                const isHost = line.speaker.toLowerCase().includes('host');
                return (
                  <div key={i} className={`flex ${isHost ? 'justify-start' : 'justify-end'}`}>
                    <div className={`max-w-[85%] p-4 rounded-2xl ${isHost ? 'bg-gray-100 dark:bg-gray-800 rounded-tl-sm' : 'bg-brand-50 dark:bg-brand-900/30 border border-brand-100 dark:border-brand-800 rounded-tr-sm'}`}>
                      <span className={`text-xs font-bold uppercase tracking-wider block mb-1 ${isHost ? 'text-gray-500 dark:text-gray-400' : 'text-brand-600 dark:text-brand-400'}`}>{line.speaker}</span>
                      <p className="text-gray-800 dark:text-gray-200 leading-relaxed">{line.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-end gap-3 border-t dark:border-gray-700 pt-6">
          <button className="px-4 py-2 text-sm font-medium text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 rounded-lg hover:bg-brand-100 dark:hover:bg-brand-900/50">
            Download JSON
          </button>
          <button onClick={() => setResult(null)} className="px-4 py-2 text-sm font-medium text-white bg-brand-600 rounded-lg hover:bg-brand-700">
            Generate Another
          </button>
        </div>
      </motion.div>
    );
  };

  const renderPlannerResult = () => {
    if (!result || result.type !== 'planner' || !result.data?.roadmap) return null;
    const { subject, topic, roadmap } = result.data;

    return (
      <motion.div variants={fadeInUp} className="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100 dark:border-gray-700">
        <div className="text-center mb-10">
          <h3 className="text-3xl font-bold bg-gradient-to-r from-brand-600 to-purple-600 dark:from-brand-400 dark:to-purple-400 bg-clip-text text-transparent">Study Roadmap</h3>
          <p className="text-gray-600 dark:text-gray-400 mt-2">{subject} {topic !== 'Overview' ? `• ${topic}` : ''}</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-200 via-purple-200 to-gray-200 dark:from-brand-800 dark:via-purple-800 dark:to-gray-800 rounded-full hidden md:block"></div>
          
          <div className="space-y-8 md:space-y-12 relative">
            {roadmap.map((stage, i) => (
              <div key={i} className="relative flex flex-col md:flex-row gap-4 md:gap-8 group">
                <div className="md:w-16 md:flex-shrink-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 border-4 border-brand-500 dark:border-brand-400 flex items-center justify-center z-10 shadow-lg text-brand-600 dark:text-brand-400 font-bold text-lg">
                    {i + 1}
                  </div>
                </div>
                <div className="flex-1 bg-gray-50 dark:bg-gray-700/30 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-brand-300 dark:hover:border-brand-600 transition-colors shadow-sm">
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{stage.level}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {stage.topics.map((t, j) => (
                      <label key={j} className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors">
                        <input type="checkbox" className="mt-1 w-5 h-5 rounded border-gray-300 text-brand-600 focus:ring-brand-500 dark:border-gray-600 dark:bg-gray-700" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{t}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <button onClick={() => setResult(null)} className="px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-brand-600 to-purple-600 rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all">
            Plan Another Topic
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <motion.div className="max-w-5xl mx-auto space-y-6 md:space-y-8 pb-12" variants={containerVariants} initial="hidden" animate="visible" exit="exit">
      
      {/* Header */}
      <motion.div variants={fadeInUp} className="text-center space-y-2">
        <div className="inline-flex items-center justify-center p-3 bg-brand-100 dark:bg-brand-900/30 rounded-2xl mb-2 text-brand-600 dark:text-brand-400">
          <Sparkles className="w-8 h-8" />
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">AI Learning Hub</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Generate personalized study materials or create structured learning roadmaps instantly.</p>
      </motion.div>

      {/* Tabs */}
      {!result && !loading && (
        <motion.div variants={fadeInUp} className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-2xl w-fit mx-auto">
          <button onClick={() => setActiveTab('assistant')} className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${activeTab === 'assistant' ? 'bg-white dark:bg-gray-700 text-brand-600 dark:text-brand-400 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}>
            <BookOpen className="w-4 h-4" /> Study Assistant
          </button>
          <button onClick={() => setActiveTab('planner')} className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2 ${activeTab === 'planner' ? 'bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}>
            <Map className="w-4 h-4" /> Study Planner
          </button>
        </motion.div>
      )}

      {loading ? (
        <motion.div variants={fadeInUp} className="flex flex-col items-center justify-center py-20">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-brand-100 dark:border-brand-900 rounded-full"></div>
            <div className="w-20 h-20 border-4 border-brand-600 dark:border-brand-400 rounded-full border-t-transparent animate-spin absolute top-0 left-0"></div>
          </div>
          <p className="mt-6 text-lg font-medium text-gray-700 dark:text-gray-300 animate-pulse">
            {activeTab === 'assistant' ? 'Analyzing content & generating materials...' : 'Structuring your optimal learning path...'}
          </p>
        </motion.div>
      ) : result ? (
        <AnimatePresence mode="wait">
          {activeTab === 'assistant' ? renderAssistantResult() : renderPlannerResult()}
        </AnimatePresence>
      ) : (
        <AnimatePresence mode="wait">
          {activeTab === 'assistant' ? (
            <motion.form key="assistant" variants={fadeInUp} initial="hidden" animate="visible" exit="hidden" onSubmit={handleAssistantSubmit} className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 dark:border-gray-700 space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Subject</label>
                  <input type="text" placeholder="e.g., Computer Networks" value={assistantForm.subject} onChange={(e) => setAssistantForm({...assistantForm, subject: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none transition-shadow" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Goal</label>
                  <select value={assistantForm.goal} onChange={(e) => setAssistantForm({...assistantForm, goal: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none transition-shadow">
                    <option value="revision">Quick Revision</option>
                    <option value="exam prep">Exam Preparation</option>
                    <option value="deep understanding">Deep Understanding</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Select Format</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {formats.map((f) => {
                    const Icon = f.icon;
                    const isActive = assistantForm.format === f.id;
                    return (
                      <div key={f.id} onClick={() => setAssistantForm({...assistantForm, format: f.id})} className={`cursor-pointer border-2 rounded-2xl p-4 transition-all duration-300 ${isActive ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/30' : 'border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-brand-300'}`}>
                        <Icon className={`w-6 h-6 mb-3 ${isActive ? 'text-brand-600 dark:text-brand-400' : 'text-gray-500 dark:text-gray-400'}`} />
                        <h4 className={`font-semibold mb-1 ${isActive ? 'text-brand-900 dark:text-white' : 'text-gray-900 dark:text-white'}`}>{f.id}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{f.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Difficulty Level</label>
                  <div className="flex gap-2">
                    {['Easy', 'Medium', 'Hard'].map((lvl) => (
                      <button key={lvl} type="button" onClick={() => setAssistantForm({...assistantForm, difficulty: lvl})} className={`flex-1 py-2 text-sm font-medium rounded-lg border transition-colors ${assistantForm.difficulty === lvl ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-transparent' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Detail Level</label>
                  <div className="flex gap-2">
                    {['Concise', 'Detailed'].map((lvl) => (
                      <button key={lvl} type="button" onClick={() => setAssistantForm({...assistantForm, length: lvl})} className={`flex-1 py-2 text-sm font-medium rounded-lg border transition-colors ${assistantForm.length === lvl ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-transparent' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex justify-between">
                  <span>Study Content</span>
                  <span className="text-gray-400 font-normal">Paste notes, text, or syllabus</span>
                </label>
                <textarea rows="6" placeholder="Paste your study material here..." value={assistantForm.content} onChange={(e) => setAssistantForm({...assistantForm, content: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-4 text-gray-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none transition-shadow resize-y"></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-gradient-to-r from-brand-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-brand-500/30 transition-all flex justify-center items-center gap-2 hover:-translate-y-0.5">
                <Sparkles className="w-5 h-5" /> Generate {assistantForm.format}
              </button>

            </motion.form>
          ) : (
            <motion.form key="planner" variants={fadeInUp} initial="hidden" animate="visible" exit="hidden" onSubmit={handlePlannerSubmit} className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 dark:border-gray-700 space-y-8 max-w-3xl mx-auto">
              
              <div className="text-center space-y-2 mb-6">
                <div className="inline-flex p-3 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                  <Map className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Create a Learning Path</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Tell AI what you want to learn, and get a step-by-step roadmap.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Subject</label>
                  <input type="text" placeholder="e.g., Data Structures" value={plannerForm.subject} onChange={(e) => setPlannerForm({...plannerForm, subject: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-shadow" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Specific Topic (Optional)</label>
                  <input type="text" placeholder="e.g., Binary Trees" value={plannerForm.topic} onChange={(e) => setPlannerForm({...plannerForm, topic: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-shadow" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Target Difficulty</label>
                  <select value={plannerForm.difficulty} onChange={(e) => setPlannerForm({...plannerForm, difficulty: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-shadow">
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Learning Goal</label>
                  <select value={plannerForm.goal} onChange={(e) => setPlannerForm({...plannerForm, goal: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-shadow">
                    <option value="Full Understanding">Full Understanding</option>
                    <option value="Interview Prep">Interview Prep</option>
                    <option value="Quick Crash Course">Quick Crash Course</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Custom Syllabus / Context (Optional)</label>
                <textarea rows="3" placeholder="Paste specific topics you need covered..." value={plannerForm.content} onChange={(e) => setPlannerForm({...plannerForm, content: e.target.value})} className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none transition-shadow resize-y"></textarea>
              </div>

              <button type="submit" className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:shadow-purple-500/30 transition-all flex justify-center items-center gap-2 hover:-translate-y-0.5">
                <Map className="w-5 h-5" /> Generate Roadmap
              </button>

            </motion.form>
          )}
        </AnimatePresence>
      )}

    </motion.div>
  );
}
