require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const sequelize = require('./src/config/db');
const User = require('./src/models/User');
const RefreshToken = require('./src/models/RefreshToken');
const authRoutes = require('./src/routes/auth');
const errorHandler = require('./src/middlewares/errorHandler');

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use(errorHandler);

async function start() {
  try {
    await sequelize.authenticate();
    // register models
    await User.sync({ alter: true });
    await RefreshToken.sync({ alter: true });
    console.log('DB connected');
    app.listen(process.env.PORT || 3000, () => console.log('Server running on port', process.env.PORT || 3000));
  } catch (err) {
    console.error('Failed to start server', err);
  }
}

start();
