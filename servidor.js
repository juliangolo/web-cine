// servidor.js
const rutasDePeliculas = require('./rutas/peliculas.rutas');


const express = require('express');
const morgan = require('morgan');

const app = express();
const PUERTO = 3000;

// --- CONFIGURACIÓN DE VISTAS (PUG) ---
app.set('view engine', 'pug');
app.set('views', './vistas');

// --- MIDDLEWARE GLOBALES ---
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/peliculas', rutasDePeliculas);

// --- EXPERIMENTO CON BUFFERS (TEMA 4) ---
const miBuffer = Buffer.from('¡Bienvenido al Cine!');
console.log(miBuffer);
console.log(miBuffer.toString());

// --- RUTAS BASE ---
app.get('/', (req, res) => {
    res.render('inicio', { mensaje: 'Cartelera disponible muy pronto' });
});

// --- INICIO DEL SERVIDOR ---
app.listen(PUERTO, () => {
    console.log(`🍿 Servidor del cine rodando en el puerto ${PUERTO}`);
});