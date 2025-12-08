const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const contactRoutes = require('./routes/contactRoutes');
const { errorHandler } = require('./middleware/errorHandler');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Initialize DB (Postgres pool created on require)
// db.pool will be available for queries

// Routes
app.use('/api/products', productRoutes);
app.use('/api/order', orderRoutes);
app.use('/api/contact', contactRoutes);

app.get('/', (req, res) => {
  res.json({ success: true, message: 'Safea API is running' });
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
