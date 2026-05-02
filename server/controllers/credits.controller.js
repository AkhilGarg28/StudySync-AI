const User = require('../models/User');
const CreditTransaction = require('../models/CreditTransaction');

exports.getBalance = async (req, res) => {
  const user = await User.findById(req.user._id).select('credits');
  res.json({ success: true, data: { credits: user.credits } });
};

exports.getHistory = async (req, res) => {
  const tx = await CreditTransaction.find({ userId: req.user._id }).sort('-createdAt').limit(100);
  res.json({ success: true, data: tx });
};

exports.earnCredits = async (req, res) => {
  const { amount = 0, reason = 'admin_grant', description = '' } = req.body;
  if (amount <= 0) return res.status(400).json({ success: false, message: 'Invalid amount' });
  const user = await User.findByIdAndUpdate(req.user._id, { $inc: { credits: amount } }, { new: true });
  await CreditTransaction.create({ userId: req.user._id, type: 'earn', amount, reason, description, balanceAfter: user.credits });
  res.json({ success: true, data: { credits: user.credits } });
};

exports.spendCredits = async (req, res) => {
  const { amount = 0, reason = 'purchase', description = '' } = req.body;
  if (amount <= 0) return res.status(400).json({ success: false, message: 'Invalid amount' });
  const user = await User.findById(req.user._id);
  if (user.credits < amount) return res.status(400).json({ success: false, message: 'Insufficient credits' });
  user.credits -= amount;
  await user.save();
  await CreditTransaction.create({ userId: req.user._id, type: 'spend', amount, reason, description, balanceAfter: user.credits });
  res.json({ success: true, data: { credits: user.credits } });
};
