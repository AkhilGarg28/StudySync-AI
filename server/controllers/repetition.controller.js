const SpacedRepetition = require('../models/SpacedRepetition');
const User = require('../models/User');
const CreditTransaction = require('../models/CreditTransaction');

const calculateSM2 = (rating, item) => {
  let { repetitions, interval, easeFactor } = item;
  
  if (rating >= 3) {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.round(interval * easeFactor);
    repetitions += 1;
  } else {
    repetitions = 0;
    interval = 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - rating) * (0.08 + (5 - rating) * 0.02));
  if (easeFactor < 1.3) easeFactor = 1.3;

  return { repetitions, interval, easeFactor };
};

exports.getQueue = async (req, res) => {
  try {
    const queue = await SpacedRepetition.find({
      userId: req.user._id,
      dueDate: { $lte: new Date() }
    }).sort('dueDate').limit(50);
    
    res.json({ success: true, data: queue });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.reviewItem = async (req, res) => {
  try {
    const { rating } = req.body;
    if (rating === undefined || rating < 0 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating 0-5 required.' });
    }

    const item = await SpacedRepetition.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });
    if (item.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }

    const sm2 = calculateSM2(rating, item);
    item.repetitions = sm2.repetitions;
    item.interval = sm2.interval;
    item.easeFactor = sm2.easeFactor;
    item.lastRating = rating;
    
    const nextDue = new Date();
    nextDue.setDate(nextDue.getDate() + item.interval);
    item.dueDate = nextDue;
    
    await item.save();

    // Economy hook: earn credits for review
    const creditsEarned = 2;
    const user = await User.findByIdAndUpdate(req.user._id, { $inc: { credits: creditsEarned } }, { new: true });
    
    await CreditTransaction.create({
      userId: req.user._id,
      type: 'earn',
      amount: creditsEarned,
      reason: 'review',
      description: `Reviewed concept: ${item.conceptName}`,
      balanceAfter: user.credits
    });

    res.json({ success: true, data: item, creditsEarned });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
