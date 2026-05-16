// middlewares/taquilla.middleware.js

// Un middleware SIEMPRE recibe 3 parámetros: req, res, y next
const comprobarTicketVip = (req, res, next) => {
    // Extraigo la variable 'vip' de la URL (si es que existe)
    const esVip = req.query.vip;

    if (esVip === 'true') {
        // Tiene el ticket. la función next() le dice a Express: "Todo ok, déjale pasar al siguiente nivel (al controlador)"
        console.log('🎟️ Un cliente VIP ha entrado a la cartelera');
        next();
    } else {
        // No tiene ticket. Le corto el paso y NO ejecuto next()
        console.log('❌ Alguien intentó entrar sin ser VIP');
        res.status(403).send('<h1>Acceso Denegado</h1><p>Solo para clientes VIP. Añade ?vip=true a la URL.</p>');
    }
};

module.exports = { comprobarTicketVip };