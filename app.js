const express = require('express');
const app = express();



app.use(express.json());

app.use('/api/vi', (req, res) => {
  res.send('welcome to our page')
})

