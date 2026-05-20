require('dotenv').config();
const express = require('express');
const app = express();
const userRoutes = require('./routes/userRoutes'); // Hanya mengimpor rute user

app.use(express.json());

// Mengarahkan request ke rute user
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to User Microservice');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});