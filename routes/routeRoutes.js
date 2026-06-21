const express = require('express');
const router = express.Router();
const routeController = require('../controllers/routeController');

// Jalur untuk mengambil data (GET) -> http://localhost:3000/api/routes
/**
 * @openapi
 * /api/routes:
 *   get:
 *     summary: Mengambil semua data rute TransKota
 *     description: Endpoint untuk menarik seluruh data rute transportasi dari database Supabase.
 *     responses:
 *       200:
 *         description: Berhasil mengambil semua data rute.
 */
router.get('/routes', routeController.getAllRoutes);

// Jalur untuk mengirim/menambah data (POST) -> http://localhost:3000/api/routes
/**
 * @openapi
 * /api/routes:
 *   post:
 *     summary: Menambahkan data rute baru
 *     description: Endpoint untuk memasukkan data rute TransKota baru langsung ke Supabase.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nama_rute:
 *                 type: string
 *               titik_awal:
 *                 type: string
 *               titik_akhir:
 *                 type: string
 *     responses:
 *       201:
 *         description: Rute baru berhasil ditambahkan.
 */
router.post('/routes', routeController.createRoute);

module.exports = router;