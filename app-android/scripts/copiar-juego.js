// Copia la versión base del juego (juego-base/) a www/, que es lo que Capacitor mete dentro de la app.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', '..', 'juego-base'), dst = path.join(__dirname, '..', 'www');
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
console.log('Juego copiado de juego-base/ a www/ (v' + /game-version" content="([^"]+)/.exec(fs.readFileSync(path.join(dst, 'index.html'), 'utf8'))[1] + ')');
