const mongoose = require('mongoose');

const userKnowledgeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  nodeId: { type: String, required: true }, // Links to KnowledgeNode.id
  confidenceScore: { type: Number, default: 0, min: 0, max: 100 },
  lastStudied: { type: Date },
}, { timestamps: true });

userKnowledgeSchema.index({ userId: 1, nodeId: 1 }, { unique: true });

module.exports = mongoose.model('UserKnowledge', userKnowledgeSchema);
