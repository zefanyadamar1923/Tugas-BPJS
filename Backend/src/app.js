require('dotenv').config();
const express = require('express');
const bpjsRoute = require('./routes/api');
const app = express();
const cors = require('cors');

app.use(cors());

app.use(express.json());

app.use('/api', bpjsRoute);

app.get('/', (req, res) => {
  res.send('BPJS Express API Running');
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
