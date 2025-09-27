const express = require('express');
const cors = require('cors');
const app = express();
const db = require('./db'); // conexión mysql

app.use(cors());
app.use(express.json());

// Rutas
const productosRoutes = require('./routes/productos');
const categoriasRoutes = require('./routes/categorias');
const imagenesRoutes = require('./routes/imagenes');

app.use('/productos', productosRoutes);
app.use('/categorias', categoriasRoutes);
app.use('/imagenes', express.static('imagenes'));

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
