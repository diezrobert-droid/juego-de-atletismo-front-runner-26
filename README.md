# Grand Slam Field

Juego de atletismo: 100 m, vallas (110, 100 y 400), ocho concursos, decatlón y heptatlón, en tres niveles y con modo carrera.

- `www/`: el juego. Se abre `www/index.html` en cualquier navegador.
- `ios/`: proyecto de iPhone, hecho con Capacitor 8.
- `datos-campeonatos.md`: marcas reales y estimadas que calibran a los rivales.
- `herramientas/`: generador del icono y de la pantalla de inicio (`npm run iconos`).

## Abrir la app en un Mac

Hace falta Xcode 26 o posterior y Node 22.

```bash
npm install
npm run ios:sync
npm run ios:abrir
```

En Xcode: App > Signing & Capabilities > elige tu equipo, conecta el iPhone y pulsa Run.
Después de cambiar algo en `www/`, repite `npm run ios:sync`.

## Antes de la primera subida a App Store Connect

- **Identificador:** es `app.grandslamfield.game` y no se puede cambiar una vez publicada la app.
  Está en `capacitor.config.json`, en el proyecto de Xcode y en `.github/workflows/ios.yml`.
- **Nombre:** comprobar que «Grand Slam Field» está libre como marca.
- **Versión:** Marketing Version y Build, en App > General. Cada subida necesita un Build nuevo.
- **Subir:** Product > Archive > Distribute App.

GitHub Actions compila la app para el simulador en cada cambio y guarda una captura. No firma ni sube nada a Apple.

## Modo carrera

Diez semanas por temporada para entrenar, descansar o competir en un control y lograr la mínima.
Los tres primeros del Nacional pasan al Europeo y los tres primeros del Europeo, al Mundial.
Los ajustes están en `www/index.html`: `minOf` (mínimas), `gain` (mejora por sesión) y `kTop` (techo del atleta).

## Azar

Cada competición sortea las condiciones del día (`DAYS`), la forma de los rivales (`form`) y las ausencias (`cast`).
Cada zancada pide el botón 1, 2 o 3 al azar y a intervalos irregulares. Cada intento cambia también el ritmo, el ángulo ideal y las sensaciones (`newAtt`). En la carrera hay imprevistos semanales (`WEEK`).

## Vallas y vuelta a la pista

Las tres zancadas entre vallas usan el mismo botón y tienen más margen que el resto.
El 400 m vallas y el 400 m del decatlón se dibujan en el óvalo (`oval`); `meters` coloca las 10 vallas a sus distancias reales.

## Atletas invitados

`GUEST` añade atletas con su propia marca a la final nacional masculina.

## Recorrido por prueba

Fuera del modo carrera, cada prueba empieza en el Nacional; los tres primeros pasan al Europeo y de ahí al Mundial (`adv`, plaza guardada en `S.q`).

## Nulos en altura y pértiga

Cada atleta tiene una tarjeta con una casilla por altura (`vcard`, `mine`). `vtable` desempata por nulos en la última altura superada y después por nulos totales hasta ella; si siguen iguales, comparten puesto.

## Mejor resultado por campeonato

`S.b` guarda puesto y marca de cada prueba en Nacional, Europeo y Mundial. `reset` pone los récords personales a cero una sola vez por dispositivo (`S.v`).

## Carreras con ocho calles

`field` coloca a cada atleta según la fracción de su propio tiempo que lleva el reloj, así que cruza la meta cuando el reloj marca su marca. `straight` dibuja la recta (100 m y vallas cortas) y `oval` el resto. En combinadas el tiempo de los rivales sale de los puntos que suman (`rivs`).

## Clasificación provisional en combinadas

Tras cada intento de decatlón o heptatlón, `prov` muestra la clasificación de la prueba y la general. `cser` da a cada rival sus intentos y ajusta sus puntos a la marca; `gtable` suma los puntos de la mejor marca actual.

La longitud de combinadas lleva un extra de marca por nivel (en `rel`) y más margen de ángulo, para que puntúe como las demás pruebas.
