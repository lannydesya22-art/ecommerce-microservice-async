require('dotenv').config();
const express = require('express');
const app = express();
const productRoutes = require('./routes/productRoutes');
const { listenEvent } = require('./config/queue');
const ProductModel = require('./models/productModel'); 

app.use(express.json());

// Mengarahkan request ke rute product
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to Product Microservice');
});

// === PINDAHKAN LISTENER KE SINI (Sebelum app.listen) ===
async function updateStock(data) {
  try {
    // Langsung lempar id produk dan jumlah quantity yang dibeli ke model
    // Biarkan SQL di model yang menghitung pengurangan aslinya (stock = stock - 2)
    await ProductModel.updateStock(data.id, data.stock);
    
    console.log(`[RabbitMQ] Event diterima. Memproses pengurangan stok untuk produk ID ${data.id} sebanyak ${data.stock} item.`);
  } catch (error) {
    console.error("[RabbitMQ] Gagal memproses update stok:", error.message);
  }
}

// Aktifkan pendengar event dari RabbitMQ
listenEvent("UPDATE_PRODUCT_STOCK", updateStock);
// ======================================================

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => {
  console.log(`Product Service running on port ${PORT}`);
});