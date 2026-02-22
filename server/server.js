require('dotenv').config();
const app = require('./src/app');
const runMigrations = require('./src/config/migrate');

const PORT = process.env.PORT || 3001;

// Run migrations before starting the server
runMigrations()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT} [${process.env.NODE_ENV}]`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
