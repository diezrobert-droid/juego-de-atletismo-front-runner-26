// Dibuja el icono (1024 px) y la pantalla de inicio (2732 px) con el atleta del propio juego.
// Uso: npm run iconos (necesita Playwright instalado).
import {createRequire} from 'node:module';
import {readFileSync, writeFileSync} from 'node:fs';
const require = createRequire(import.meta.url);
const {chromium} = require('playwright');
const raiz = new URL('../', import.meta.url);
const html = readFileSync(new URL('www/index.html', raiz), 'utf8').replace('self.__t={', 'self.__t={fig,P,line,use(x){c=x},');
const b = await chromium.launch(), p = await b.newPage();
await p.setContent(html);
// Captura de pantalla en lugar de toDataURL: el PNG sale sin canal alfa, como exige Apple.
const dibuja = async (t, f) => {
 await p.setViewportSize({width: t, height: t});
 await p.evaluate(([t, f]) => {
  const cv = document.createElement('canvas'); cv.width = cv.height = t;
  const c = cv.getContext('2d', {alpha: false}), k = f / 1024, {fig, P, line, use} = __t;
  let g = c.createLinearGradient(0, 0, 0, t); g.addColorStop(0, '#6cc6d8'); g.addColorStop(1, '#d8f3f2');
  c.fillStyle = g; c.fillRect(0, 0, t, t);
  c.translate((t - f) / 2, (t - f) / 2); c.scale(k, k); use(c);
  const m = (t - f) / 2 / k; // margen, para que las bandas lleguen al borde
  c.fillStyle = '#d9482f'; c.fillRect(-m, 800, 1024 + 2 * m, 224 + m);
  c.fillStyle = '#fff'; c.fillRect(-m, 800, 1024 + 2 * m, 14);
  c.fillStyle = '#1d56a8'; c.fillRect(600, 640, 424 + (t > f ? 0 : m), 190); c.fillStyle = '#3a7bd5'; c.fillRect(600, 640, 424, 44);
  line([380, 850], [380, 430], 22, '#fff'); line([300, 520], [640, 452], 34, '#e8283c');
  fig(500, 330, 440, P.arch, {hip: 1, flip: 1});
  cv.style.cssText = 'position:fixed;inset:0;z-index:99'; document.body.append(cv);
 }, [t, f]);
 return p.screenshot();
};
const guarda = (r, d) => writeFileSync(new URL('ios/App/App/Assets.xcassets/' + r, raiz), d);
guarda('AppIcon.appiconset/AppIcon-512@2x.png', await dibuja(1024, 1024));
const s = await dibuja(2732, 760);
for (const n of ['', '-1', '-2']) guarda(`Splash.imageset/splash-2732x2732${n}.png`, s);
await b.close();
