require('dotenv').config();
const express = require('express');
const app = express();
const transactionRoutes = require('./routes/transactionRoutes'); // Hanya mengimpor rute transaction

app.use(express.json());

// Mengarahkan request ke rute transaction
app.use('/api/transactions', transactionRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to Transaction Microservice');
});

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => {
  console.log(`Transaction Service running on port ${PORT}`);
});

const { listenEvent } = require('./config/queue');
const CustomerModel = require('./models/customerModel');
const ProductModel = require('./models/productModel');

listenEvent("CREATE_CUSTOMER", createCustomer);
listenEvent("UPDATE_CUSTOMER", updateCustomer);
listenEvent("CREATE_PRODUCT", createProduct);
listenEvent("UPDATE_PRODUCT", updateProduct);

async function createCustomer(data) {
 await CustomerModel.create(data.id, data.name, data.email);
 console.log(`[Sync] Customer ${data.name} berhasil direplikasi ke DB Transaksi.`);
}
async function updateCustomer(data) {
 await CustomerModel.update(data.id, data.name, data.email);
 console.log(`[Sync] Customer ID ${data.id} berhasil diupdate di DB Transaksi.`);
}
async function createProduct(data) {
 await ProductModel.create(data.id, data.name, data.imageUrl);
 console.log(`[Sync] Produk ${data.name} berhasil direplikasi ke DB Transaksi.`);
}
async function updateProduct(data) {
 await ProductModel.update(data.id, data.name, data.imageUrl);
 console.log(`[Sync] Produk ID ${data.id} berhasil diupdate di DB Transaksi.`);
}