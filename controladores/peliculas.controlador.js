// controladores/peliculas.controlador.js
const fs = require('node:fs/promises');
const { exec } = require('node:child_process');

const mostrarCartelera = async (req, res) => {
    try {
        const textoCrudo = await fs.readFile('./datos/cartelera.json', 'utf-8');
        const peliculasArray = JSON.parse(textoCrudo);
        
        res.render('cartelera', { peliculas: peliculasArray });
    } catch (error) {
        console.error('Error leyendo la base de datos;', error);
        res.status(500).send('Error interno del servidor');
    }
};

const comprobarSistema = (req, res) => {
    exec('echo "El servidor del cine y el sistema operativo están funcionado al 100%"', (error, stdout, stderr) => {
        if (error) {
            return res.status(500). send('Hubo un fallo en el sistema');
        }
        res.send(`Comando ejecutado desde Node.js: ${stdout}`);
    });
}

module.exports = { mostrarCartelera, comprobarSistema };
