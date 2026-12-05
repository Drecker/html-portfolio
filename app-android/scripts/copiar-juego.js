// Copia juego-base/ a www/ (lo que va dentro de las apps) y protege el juego:
// ofusca el código y le pone el candado de dominio (ver herramientas/proteger.js).
// Requiere haber corrido una vez: cd herramientas && npm install
const fs = require('fs'), path = require('path');
const { protegerHTML } = require('../../herramientas/proteger');
const src = path.join(__dirname, '..', '..', 'juego-base'), dst = path.join(__dirname, '..', 'www');
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
const f = path.join(dst, 'index.html');
fs.writeFileSync(f, protegerHTML(fs.readFileSync(f, 'utf8')));
console.log('Juego copiado y protegido de juego-base/ a www/ (v' + /game-version" content="([^"]+)/.exec(fs.readFileSync(f, 'utf8'))[1] + ')');
