// index.js
const express = require('express');
const app = express();
const cuentasRoutes = require('./routes/cuentas.routes');

const PORT = 3130;

// Middleware para parsear JSON (opcional pero buena práctica)
app.use(express.json());

// Usar rutas de cuentas
app.use('/cuentas', cuentasRoutes);
app.use('/cuenta', cuentasRoutes); // Para GET /cuenta/:id

// Levantar el servidor
app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
