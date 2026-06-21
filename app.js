const express = require('express');
const app = express();
require('dotenv').config();
const errorHandler = require('./middlewares/errorHandler');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

// Konfigurasi info dokumentasi API untuk juri
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API Sistem Jadwal Transportasi Kota (TransKota)',
            version: '1.0.0',
            description: 'Dokumentasi API resmi untuk manajemen rute dan jadwal TransKota',
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Server Lokal',
            },
        ],
    },
    apis: ['./routes/*.js'], 
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
// 1. Wajib di atas agar Express bisa membaca JSON body dari Thunder Client
app.use(express.json());

// 2. Import rute jalan
const transportationRoutes = require('./routes/routeRoutes');

// 3. Pasang rute jalan dengan awalan /api
app.use('/api', transportationRoutes);

// 4. Halaman utama pembuka
app.get('/', (req, res) => {
  res.send('Selamat datang di API Sistem Jadwal Transportasi Kota yang Terstruktur!');
});

const PORT = process.env.PORT || 3000;
// Pemasangan Global Error Handler (Wajib ditaruh setelah semua rute/routes)
// Jalur untuk membuka halaman dokumentasi Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));
app.use(errorHandler);
app.listen(PORT, () => {
  console.log(`Server terstruktur kamu menyala di http://localhost:${PORT}`);
});