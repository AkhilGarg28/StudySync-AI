const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { errorHandler, notFound } = require('./middleware/error.middleware');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const logsRoutes = require('./routes/logs.routes');
const creditsRoutes = require('./routes/credits.routes');
const aiRoutes = require('./routes/ai.routes');
const roomsRoutes = require('./routes/rooms.routes');
const leaderboardRoutes = require('./routes/leaderboard.routes');
const remindersRoutes = require('./routes/reminders.routes');
const quizRoutes = require('./routes/quiz.routes');
const repetitionRoutes = require('./routes/repetition.routes');
const knowledgeRoutes = require('./routes/knowledge.routes');

require('dotenv').config();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.get('/health', (req, res) => res.json({ status: 'OK', timestamp: new Date(), version: '1.0.0' }));

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/logs', logsRoutes);
app.use('/api/credits', creditsRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/rooms', roomsRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/reminders', remindersRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/repetition', repetitionRoutes);
app.use('/api/knowledge', knowledgeRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
