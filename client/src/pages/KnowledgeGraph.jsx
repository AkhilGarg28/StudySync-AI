import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ForceGraph2D from 'react-force-graph-2d';
import { getKnowledgeGraph, getUserKnowledge, getRecommendation } from '../services/knowledge.service';
import { pageVariants, pageTransition } from '../utils/animations';
import { Network, Brain, BookOpen, AlertCircle, X, CheckCircle, ArrowRight } from 'lucide-react';
import Card from '../components/ui/Card';
import { useNavigate } from 'react-router-dom';

const KnowledgeGraphPage = () => {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [userState, setUserState] = useState({});
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedNode, setSelectedNode] = useState(null);
  const [subject, setSubject] = useState('DSA');
  
  const fgRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    Promise.all([
      getKnowledgeGraph(subject),
      getUserKnowledge(),
      getRecommendation(subject)
    ])
    .then(([graphRes, stateRes, recRes]) => {
      setGraphData(graphRes.data.data);
      setUserState(stateRes.data.data);
      setRecommendation(recRes.data.data);
    })
    .catch(console.error)
    .finally(() => setLoading(false));
  }, [subject]);

  const getNodeColor = (nodeId) => {
    const conf = userState[nodeId] || 0;
    if (conf >= 80) return '#22c55e'; // Green (Mastered)
    if (conf >= 40) return '#eab308'; // Yellow (In Progress)
    if (conf > 0) return '#ef4444'; // Red (Weak)
    return '#9ca3af'; // Grey (Not started)
  };

  const getNodeStatus = (conf) => {
    if (conf >= 80) return { label: 'Mastered', icon: CheckCircle, color: 'text-green-500' };
    if (conf >= 40) return { label: 'In Progress', icon: BookOpen, color: 'text-yellow-500' };
    if (conf > 0) return { label: 'Needs Review', icon: AlertCircle, color: 'text-red-500' };
    return { label: 'Not Started', icon: Brain, color: 'text-gray-500' };
  };

  const handleNodeClick = useCallback(node => {
    setSelectedNode(node);
    if (fgRef.current) {
      fgRef.current.centerAt(node.x, node.y, 1000);
      fgRef.current.zoom(2.5, 1000);
    }
  }, [fgRef]);

  if (loading) {
    return <div className="flex justify-center items-center h-[60vh]"><div className="animate-spin w-8 h-8 border-4 border-brand-500 border-t-transparent rounded-full" /></div>;
  }

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" transition={pageTransition} className="h-[calc(100vh-6rem)] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Network className="w-6 h-6 text-brand-600 dark:text-brand-400" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Concept Map</h1>
        </div>
        <select 
          value={subject} 
          onChange={(e) => setSubject(e.target.value)}
          className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium"
        >
          <option value="DSA">Data Structures & Algo</option>
          <option value="OS">Operating Systems</option>
          <option value="DBMS">Database Management</option>
        </select>
      </div>

      <div className="flex-1 relative bg-gray-50 dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-inner">
        <ForceGraph2D
          ref={fgRef}
          graphData={graphData}
          nodeLabel="name"
          nodeColor={node => getNodeColor(node.id)}
          nodeRelSize={8}
          linkColor={() => '#cbd5e1'}
          linkWidth={2}
          onNodeClick={handleNodeClick}
          cooldownTicks={100}
        />

        {/* Floating Recommendation Widget */}
        {recommendation && !selectedNode && (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute bottom-6 left-6 right-6 md:right-auto md:w-80">
            <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur shadow-xl border-brand-200 dark:border-brand-800">
              <div className="p-4">
                <p className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-1">Recommended Next</p>
                <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-brand-500" /> {recommendation.name}
                </h3>
                <button onClick={() => navigate('/hub')} className="mt-3 w-full py-2 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300 rounded-lg text-sm font-medium hover:bg-brand-100 dark:hover:bg-brand-900/50 transition-colors">
                  Find Notes
                </button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Selected Node Sidebar Overlay */}
        <AnimatePresence>
          {selectedNode && (
            <motion.div
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              className="absolute top-0 right-0 h-full w-full md:w-80 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-l border-gray-200 dark:border-gray-800 shadow-2xl z-10 flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{selectedNode.name}</h2>
                  <span className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">{selectedNode.subject}</span>
                </div>
                <button onClick={() => setSelectedNode(null)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 flex-1 overflow-y-auto">
                <div className="mb-8">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 font-medium">Your Proficiency</p>
                  <div className="flex items-center gap-3">
                    {React.createElement(getNodeStatus(userState[selectedNode.id] || 0).icon, { className: `w-8 h-8 ${getNodeStatus(userState[selectedNode.id] || 0).color}` })}
                    <div>
                      <p className={`font-bold text-lg ${getNodeStatus(userState[selectedNode.id] || 0).color}`}>
                        {getNodeStatus(userState[selectedNode.id] || 0).label}
                      </p>
                      <p className="text-sm text-gray-500">Confidence Score: {userState[selectedNode.id] || 0}/100</p>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2 mt-4">
                    <motion.div 
                      className={`h-2 rounded-full bg-current ${getNodeStatus(userState[selectedNode.id] || 0).color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${userState[selectedNode.id] || 0}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <button onClick={() => navigate(`/hub?q=${selectedNode.name}`)} className="w-full flex items-center justify-center gap-2 py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-medium transition-colors">
                    <BookOpen className="w-4 h-4" /> Study this Topic
                  </button>
                  <button onClick={() => navigate('/quiz')} className="w-full flex items-center justify-center gap-2 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-colors">
                    <Brain className="w-4 h-4" /> Generate Quiz
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default KnowledgeGraphPage;
