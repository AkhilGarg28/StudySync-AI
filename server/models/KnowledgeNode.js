const mongoose = require('mongoose');

const knowledgeNodeSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // e.g., "dsa-arrays"
  name: { type: String, required: true }, // e.g., "Arrays & Strings"
  subject: { type: String, required: true }, // e.g., "DSA"
  prerequisites: [{ type: String }], // Array of Node IDs
});

module.exports = mongoose.model('KnowledgeNode', knowledgeNodeSchema);
