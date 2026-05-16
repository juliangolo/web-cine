// rutas/peliculas.rutas.js
const express = require('express');
const router = express.Router();

const peliculasControlador = require('../controladores/peliculas.controlador');
const { comprobarTicketVip } = require('../middlewares/taquilla.middleware');

router.get('/', comprobarTicketVip, peliculasControlador.mostrarCartelera);
router.get('/sistema', peliculasControlador.comprobarSistema);

module.exports = router;