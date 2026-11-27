const express = require('express');
const cors = require('cors');

const usuariosRoutes = require('./routes/usuariosRoutes');
const autoresRoutes = require('./routes/autoresRoutes');
const categoriasRoutes = require('./routes/categoriasRoutes');
const librosRoutes = require('./routes/librosRoutes');
const prestamosRoutes = require('./routes/prestamosRoutes');

const app = express();
const puerto = 3000;

app.use(cors());
app.use(express.json());

app.use('/api/usuarios', usuariosRoutes);
app.use('/api/autores', autoresRoutes);
app.use('/api/categorias', categoriasRoutes);
app.use('/api/libros', librosRoutes);
app.use('/api/prestamos', prestamosRoutes);

app.listen(puerto, function () {
  console.log('Servidor corriendo en http://localhost:' + puerto);
});