const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const donorRoutes = require('./routes/donorRoutes');
const searchRoutes = require('./routes/searchRoutes');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/donors', donorRoutes);
app.use('/api/search', searchRoutes);

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
