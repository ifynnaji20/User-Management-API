const express = require('express');
const app = express();

const { sequelize } = require('./models');

//trying to fix my table not ment to be here
// sequelize.sync({ alter: true })
//   .then(() => console.log('Database synced'))
//   .catch(err => console.error('Database sync error:', err));

const authRoutes = require('./routes/auth.route');


app.use(express.json());

app.use('/api/v1', authRoutes);

app.use('/api/vi', (req, res) => {
  res.send('welcome to our page');
});

module.exports = app;