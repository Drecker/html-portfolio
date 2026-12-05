// Arma la carpeta _site/ que se publica en GitHub Pages: copia la página y los juegos,
// y protege (ofusca + candado de dominio) los dos juegos. Lo corre el flujo
// .github/workflows/pages.yml en cada push a main; también se puede correr a mano:
//   cd herramientas && npm install && npm run sitio
const fs = require('fs'), path = require('path');
const { protegerHTML } = require('./proteger');

const raiz = path.join(__dirname, '..'), dst = path.join(raiz, '_site');
// Lo que NO se publica: herramientas, proyecto de las apps, material de las tiendas, notas internas.
const FUERA = new Set(['.git', '.github', '.gitignore', '_site', 'herramientas', 'app-android', 'publicar', 'CLAUDE.md', 'node_modules']);

fs.rmSync(dst, { recursive: true, force: true });
fs.mkdirSync(dst);
for (const n of fs.readdirSync(raiz)) if (!FUERA.has(n)) fs.cpSync(path.join(raiz, n), path.join(dst, n), { recursive: true });
for (const j of ['juego', 'juego-base']) {
  const f = path.join(dst, j, 'index.html');
  fs.writeFileSync(f, protegerHTML(fs.readFileSync(f, 'utf8')));
  console.log('Protegido:', j + '/index.html');
}
fs.writeFileSync(path.join(dst, '.nojekyll'), '');
console.log('Sitio listo en _site/');
