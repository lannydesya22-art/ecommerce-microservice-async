require('dotenv').config();
const express = require('express');
const app = express();
const customerRoutes = require('./routes/customerRoutes'); // Hanya mengimpor rute customer

app.use(express.json());

// Mengarahkan request ke rute customer
app.use('/api/customers', customerRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to Customer Microservice');
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`Customer Service running on port ${PORT}`);
});