const KnowledgeNode = require('../models/KnowledgeNode');
const UserKnowledge = require('../models/UserKnowledge');

exports.getGraph = async (req, res) => {
  try {
    const { subject } = req.params;
    const filter = subject !== 'all' ? { subject } : {};
    const nodes = await KnowledgeNode.find(filter);
    
    // Format for react-force-graph
    const graphData = {
      nodes: nodes.map(n => ({ id: n.id, name: n.name, subject: n.subject, val: 1 })),
      links: []
    };
    
    nodes.forEach(n => {
      n.prerequisites.forEach(prereq => {
        graphData.links.push({ source: prereq, target: n.id });
      });
    });

    res.json({ success: true, data: graphData });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getUserKnowledge = async (req, res) => {
  try {
    const userState = await UserKnowledge.find({ userId: req.user._id });
    const progressMap = {};
    userState.forEach(uk => {
      progressMap[uk.nodeId] = uk.confidenceScore;
    });
    
    res.json({ success: true, data: progressMap });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getRecommendation = async (req, res) => {
  try {
    // Basic logic: find a node where prerequisites are met (>80) but node is <50
    const { subject } = req.query;
    const filter = subject ? { subject } : {};
    const allNodes = await KnowledgeNode.find(filter);
    const userState = await UserKnowledge.find({ userId: req.user._id });
    
    const progressMap = {};
    userState.forEach(uk => progressMap[uk.nodeId] = uk.confidenceScore);
    
    let recommendation = null;
    
    for (const node of allNodes) {
      const nodeConfidence = progressMap[node.id] || 0;
      if (nodeConfidence < 50) {
        // Check if all prerequisites are mastered
        const prereqsMet = node.prerequisites.every(pr => (progressMap[pr] || 0) >= 80);
        if (prereqsMet || node.prerequisites.length === 0) {
          recommendation = node;
          break; // First eligible node
        }
      }
    }
    
    res.json({ success: true, data: recommendation });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
