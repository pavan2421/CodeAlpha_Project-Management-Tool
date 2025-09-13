const http = require('http');
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const dotenv = require('dotenv');
const { sequelize } = require('./src/config/db');
const { initSocket } = require('./src/realtime/socket');
const authRoutes = require('./src/routes/auth');
const projectRoutes = require('./src/routes/projects');
const taskRoutes = require('./src/routes/tasks');
const commentRoutes = require('./src/routes/comments');
const columnRoutes = require('./src/routes/columns');
const notificationRoutes = require('./src/routes/notifications');
const { errorHandler } = require('./src/middleware/errorHandler');

dotenv.config();

const app = express();
app.use(express.json());
app.use(morgan('dev'));
app.use(cors({ origin: process.env.CORS_ORIGIN || true, credentials: true }));

app.get('/', (req, res) => res.json({ ok: true, service: 'collab-tool-api' }));

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/columns', columnRoutes);
app.use('/api/notifications', notificationRoutes);

app.use(errorHandler);

const server = http.createServer(app);
initSocket(server);

const PORT = process.env.PORT || 4000;

sequelize.sync({ alter: true }).then(() => {
  console.log('Database connected & synced');
  server.listen(PORT, () => console.log(`API running on port ${PORT}`));
}).catch((err) => {
  console.error('DB error:', err);
  process.exit(1);
});
