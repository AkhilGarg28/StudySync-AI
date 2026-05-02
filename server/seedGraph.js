const mongoose = require('mongoose');
const KnowledgeNode = require('./models/KnowledgeNode');
require('dotenv').config();

const dsaNodes = [
  { id: 'dsa-basics', name: 'Programming Basics', subject: 'DSA', prerequisites: [] },
  { id: 'dsa-arrays', name: 'Arrays & Strings', subject: 'DSA', prerequisites: ['dsa-basics'] },
  { id: 'dsa-linked-lists', name: 'Linked Lists', subject: 'DSA', prerequisites: ['dsa-basics'] },
  { id: 'dsa-stacks-queues', name: 'Stacks & Queues', subject: 'DSA', prerequisites: ['dsa-arrays', 'dsa-linked-lists'] },
  { id: 'dsa-trees', name: 'Trees & BST', subject: 'DSA', prerequisites: ['dsa-linked-lists'] },
  { id: 'dsa-graphs', name: 'Graphs', subject: 'DSA', prerequisites: ['dsa-trees'] },
  { id: 'dsa-dp', name: 'Dynamic Programming', subject: 'DSA', prerequisites: ['dsa-arrays', 'dsa-trees'] },
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to DB');
    await KnowledgeNode.deleteMany({ subject: 'DSA' });
    await KnowledgeNode.insertMany(dsaNodes);
    console.log('DSA nodes seeded successfully');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
