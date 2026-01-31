// const app = require('./app');

// const {PORT} = require('./config/env.config');

// app.listen(PORT, () => {
//   console.log("server is listening");
// });


const app = require('./app');
const { sequelize } = require('./models');

const PORT = process.env.PORT;

// Sync models with database
sequelize.sync({ alter: true })
  .then(() => {
    console.log(' Database synced (tables updated if needed)');

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database sync failed:', err);
  });


