// Protección del código de Zombichos (© 2026 Drecker. Todos los derechos reservados).
// Ofusca el <script> principal de un index.html del juego y le pone "candado de dominio":
// si alguien copia el juego y lo sube a otra página, no arranca y manda a la página oficial.
// Se usa al armar el sitio (armar-sitio.js) y al armar la app (app-android/scripts/copiar-juego.js).
// El archivo fuente del repo NO se toca: solo se ofusca la copia que se publica.
const JO = require('javascript-obfuscator');

const OFICIAL = 'https://drecker.github.io/html-portfolio/juego/';
// Dominios donde sí puede correr: la página oficial, la app (Capacitor usa "localhost")
// y la compu de pruebas.
const DOMINIOS = ['drecker.github.io', 'localhost', '127.0.0.1'];

const OPCIONES = {
  compact: true,
  target: 'browser',
  domainLock: DOMINIOS,
  domainLockRedirectUrl: OFICIAL,
  identifierNamesGenerator: 'hexadecimal',
  renameGlobals: false,        // las funciones globales se llaman desde otros <script>
  renameProperties: false,     // el guardado y el modo en línea usan nombres de propiedades
  stringArray: true,
  stringArrayThreshold: 0.5,
  stringArrayEncoding: ['base64'],
  stringArrayRotate: true,
  stringArrayShuffle: true,
  splitStrings: false,
  controlFlowFlattening: false, // le baja mucho el rendimiento al juego
  deadCodeInjection: false,
  numbersToExpressions: false,
  selfDefending: false,         // rompe con algunos navegadores de iPhone
  simplify: true,
  transformObjectKeys: false,
  unicodeEscapeSequence: false,
  seed: 0,
};

// Ofusca los <script> en línea grandes (el juego); deja tal cual los chicos (revisión de versión, ícono).
function protegerHTML(html, opciones) {
  const op = Object.assign({}, OPCIONES, opciones || {});
  let n = 0;
  const out = html.replace(/<script>([\s\S]*?)<\/script>/g, (todo, code) => {
    if (code.length < 20000) return todo;
    n++;
    const ofus = JO.obfuscate(code, op).getObfuscatedCode();
    return '<script>/* © 2026 Drecker · Zombichos. Todos los derechos reservados. Prohibido copiar o volver a publicar este código. */\n' + ofus + '</script>';
  });
  if (!n) throw new Error('No se encontró el script del juego para proteger');
  return out;
}

module.exports = { protegerHTML, OFICIAL, DOMINIOS };

if (require.main === module) {
  // Uso: node proteger.js entrada.html salida.html
  const fs = require('fs');
  const [, , inp, outp] = process.argv;
  fs.writeFileSync(outp, protegerHTML(fs.readFileSync(inp, 'utf8')));
  console.log('Protegido:', outp);
}
