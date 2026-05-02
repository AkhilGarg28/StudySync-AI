const Reminder = require('../models/Reminder');

const getUserReminders = async (userId) => Reminder.find({ userId }).sort('time');
const createUserReminder = async (userId, payload) => Reminder.create({ userId, ...payload });

module.exports = { getUserReminders, createUserReminder };
