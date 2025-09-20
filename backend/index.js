const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const donorRoutes = require('./routes/donorRoutes');
const searchRoutes = require('./routes/searchRoutes');
require("dotenv").config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/donors', donorRoutes);
app.use('/api/search', searchRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
