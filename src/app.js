const express = require('express');
const routes = require('./routes');

const app = express();
app.use(express.json());

// Intentional lint violation (unused variable) for students to find
// const unusedVar = 10; 

app.use('/api', routes);

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Wallet API listening on port ${PORT}`);
  });
}

module.exports = app;
