const StudyRoom = require('../models/StudyRoom');
const crypto = require('crypto');
const { getIO } = require('../config/socket');

const generateRoomCode = () => crypto.randomBytes(4).toString('hex').toUpperCase();

exports.getRooms = async (req, res) => {
  res.json({
    success: true,
    data: await StudyRoom.find({ isActive: true, isPrivate: false })
      .populate('host', 'name avatar')
      .populate('participants.userId', 'name avatar')
      .sort('-createdAt')
      .limit(20)
  });
};

exports.createRoom = async (req, res) => {
  const { name, description, subject, isPrivate, maxParticipants } = req.body;
  if (!name) return res.status(400).json({ success: false, message: 'Room name required.' });
  
  const room = await StudyRoom.create({
    name,
    description,
    subject: subject || 'General',
    host: req.user._id,
    isPrivate: isPrivate || false,
    maxParticipants: maxParticipants || 10,
    roomCode: generateRoomCode(),
    participants: [{ userId: req.user._id, name: req.user.name, avatar: req.user.avatar, isActive: true }]
  });
  
  const populatedRoom = await room.populate('host', 'name avatar');
  
  // Emit to all clients so they can update their room list instantly
  if (!isPrivate) {
    try {
      getIO().emit('new_room', populatedRoom);
    } catch (err) {
      console.error('Socket emit error:', err.message);
    }
  }

  res.status(201).json({ success: true, data: populatedRoom });
};

exports.joinRoom = async (req, res) => {
  const room = await StudyRoom.findById(req.params.id);
  if (!room || !room.isActive) return res.status(404).json({ success: false, message: 'Room not found or inactive.' });
  if (room.participants.length >= room.maxParticipants) return res.status(400).json({ success: false, message: 'Room is full.' });
  
  const already = room.participants.find(p => p.userId.toString() === req.user._id.toString());
  if (!already) {
    room.participants.push({ userId: req.user._id, name: req.user.name, avatar: req.user.avatar, isActive: true });
    await room.save();
    
    // Emit global update
    if (!room.isPrivate) {
      try {
        const populatedRoom = await room.populate('host', 'name avatar');
        getIO().emit('room_updated', populatedRoom);
      } catch (err) {
        console.error('Socket emit error:', err.message);
      }
    }
  }
  
  res.json({ success: true, data: room });
};

exports.leaveRoom = async (req, res) => {
  const room = await StudyRoom.findByIdAndUpdate(req.params.id, { $pull: { participants: { userId: req.user._id } } }, { new: true });
  
  if (room && !room.isPrivate) {
    try {
      const populatedRoom = await room.populate('host', 'name avatar');
      getIO().emit('room_updated', populatedRoom);
    } catch (err) {
      console.error('Socket emit error:', err.message);
    }
  }
  
  res.json({ success: true, message: 'Left room.' });
};

exports.getRoomById = async (req, res) => {
  const room = await StudyRoom.findById(req.params.id)
    .populate('host', 'name avatar')
    .populate('participants.userId', 'name avatar');
  if (!room) return res.status(404).json({ success: false, message: 'Room not found.' });
  res.json({ success: true, data: room });
};
