# Grand Slam Field

Juego de atletismo: 100, 200, 800 y 1500 m, vallas (110, 100 y 400), ocho concursos, decatlón y heptatlón, con una temporada de hasta 15 etapas por prueba.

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

**Sin Mac:** el flujo «Subir a App Store Connect» compila, firma en la nube de Apple y sube a TestFlight. Se lanza a mano. Pasos en [SUBIR-A-APPLE.md](SUBIR-A-APPLE.md).

## Azar

Cada competición sortea las condiciones del día (`DAYS`), la forma de los rivales (`form`) y las ausencias (`cast`).
Cada zancada pide el botón 1, 2 o 3 al azar y a intervalos irregulares. Cada intento cambia también el ritmo, el ángulo ideal y las sensaciones (`newAtt`).

## Carreras: números al azar

Si dos atletas llegan en la misma centésima decide la foto de llegada: el orden sale de las milésimas (`ms`, `tt`), que se ven entre paréntesis. En combinadas comparten puesto.

En las carreras hasta 400 m salen números (1, 2 o 3) en sitios al azar de la pantalla y hay que tocarlos, o pulsar su tecla, cuanto antes. La carrera dura unos segundos fijos (`DUR`). Un número pulsado en `FULL` segundos (0,29; en vallas, 0,32) o menos vale el 100 %; cada centésima de más quita 1,4 puntos (`qT`). Tocar fuera del círculo resta 5 puntos. Equivocarse o dejarlo pasar (`MISS`) vale cero. La media de todos es la técnica de la carrera.

## Mis marcas

Pantalla con tus mejores marcas de siempre, de la semana (de lunes a domingo) y de hoy, según la fecha del dispositivo (`ranking`, guardadas en `fdpJ`). Cuentan las de competición con viento legal (`rank`, llamada desde `mark1`); en combinadas, solo el total. Los puntos salen de `rkP`: 1000 son el récord del mundo. Todo se queda en el dispositivo.

## Ciudades y sonido

- **Edificio de cada sede:** `LMK` dibuja uno por etapa (Puerta de Alcalá, Biblioteca de Birmingham, Torre de Tokio, Torre Eiffel, Edificio Metrópolis, Torres de Serranos...), y `city` lo coloca detrás de la grada. En pista cubierta se ve por un ventanal. Son dibujos propios y simplificados. Con el móvil en horizontal no hay cielo y no se ven durante la prueba.
- **Sonido:** todo sintetizado, sin archivos. `tap` en cada toque, `hitS` según la precisión, `yay` para celebrar (1 a 3) y `fail` para los fallos. Pasa por un limitador común (`out`).

## 800, 1000 y 1500 m: esfuerzo, resistencia y final

Los 800 y los 1500 m son pruebas propias, para hombres y mujeres, y también se corren dentro de las combinadas; los 1000 m, solo en el heptatlón en pista cubierta.

- **Esfuerzo** (`#ef`, `effort`): barra vertical de 0 a 100. La velocidad crece en proporción y el gasto de resistencia, con el cubo del esfuerzo (`pace`). Es el único mando. Con teclado, flechas arriba y abajo o 1, 2 y 3.
- **Flecha blanca** (`ideal`): el esfuerzo que conviene en cada momento. Se mueve con lo gastado y con el día que tenga el cuerpo (`em`).
- **Resistencia:** la raya blanca (`sRef`) es lo que debería quedar en ese punto. Al acabarse, el esfuerzo posible baja poco a poco hasta 50; nunca hay frenazo.
- **A rebufo:** entre 0,6 y 5 m por detrás de otro atleta se gasta un 20 % menos.
- **Final:** no hay botón de cambio. En el último 20 % (`KF`) esforzarse sale más barato y la flecha sube: hay que llevar la barra arriba.
- `late` compara la llegada con la carrera ideal y `paceQ` lo convierte en técnica. `GS` es la resistencia total y `CQ`, lo que penaliza el retraso.
- En eliminatorias y semifinales los rivales corren entre un 1 y un 4 % más despacio que en la final.
- **Dibujo** (`tv`): cámara de televisión en perspectiva, hecha en el lienzo 2D. `at3` da cada punto de la pista en metros, `lanes3` lleva a todos a la calle 1 y los abre para adelantar, y `sfHud` actualiza los mandos.

## Vallas y vuelta a la pista

Las vallas se pasan solas; si el último número falló, la siguiente cae. Es solo visual: el fallo ya cuenta en la media.
El 400 m vallas y el 400 m del decatlón se dibujan en el óvalo (`oval`); `meters` coloca las 10 vallas a sus distancias reales.

## Atletas invitados

`GUEST` añade atletas con su propia marca a la final nacional masculina.

Si la final real fue táctica y más lenta que la mínima, `fst` lleva a los rivales a ritmo de mínima.

## Temporada por prueba

Cada prueba tiene su temporada (`S.se`), por orden de fechas (`stages` y `FE`/`FD`): Mitin de Madrid, España en pista cubierta, Mundial en pista cubierta, mítines de la Liga Diamante de mayo a julio, Nacional, Juegos, Europeo, mítines de agosto, final de la Liga Diamante y Ultimate. En total son siete mítines por prueba.

- `stages` da las etapas de cada prueba y deja fuera las que no existen: sin pista cubierta en 400 m vallas, martillo, disco y jabalina; sin Liga Diamante en martillo y combinadas.
- Cada campeonato pide su mínima de participación (abajo). El calendario solo avanza (`gone`): al competir en una etapa se cierran las anteriores, y los mítines no disputados se resuelven solos. Si te adelantas dejando etapas abiertas, hay que pulsar dos veces. Una etapa saltada se puede recuperar mientras no compitas en otra posterior. «Repetir» solo vale para la última disputada.
- En pista cubierta, los 100 m pasan a 60 m, las vallas cortas a 60 m vallas, el decatlón a heptatlón y el heptatlón a pentatlón.
- El Mundial de Tokio queda fuera de la temporada y se puede competir aparte.
- Las medallas se cuentan por prueba y campeonato (`S.m`) y se conservan al empezar otra temporada.

### Mínimas de participación

`MQ` guarda las mínimas reales de cada campeonato y `S.mq` las marcas del jugador por temporada.

- Vale una marca hecha en competición, con viento legal, en esta temporada o la anterior de la prueba. Entrenar no cuenta, y las marcas de una combinada no sirven para las pruebas sueltas.
- El **Mitin de control** (nivel 9) sirve para buscar la mínima: está siempre abierto, con rivales nacionales y sin medallas. Para 60 m y 60 m vallas sirve el Mitin de Madrid.
- La Liga Diamante, final incluida, solo se abre con una medalla en el Europeo, el Mundial, el Mundial en pista cubierta o los Juegos en esa prueba (`euro`). Sin ella, sus etapas no bloquean la temporada.
- Al Ultimate se entra con un oro en los Juegos, el Mundial o la Liga Diamante, o con la mínima de los Juegos.

### Intentos en los concursos

En la Liga Diamante y el Ultimate, tres intentos para todos, el cuarto para los ocho primeros, el quinto para los seis primeros y el sexto para los tres primeros (`CUTS`). En el resto, seis intentos con corte a ocho tras el tercero.

### Liga Diamante

Cada prueba pasa por siete de los 14 mítines reales (`dls`), repartidos por el calendario y con preferencia por los que la tuvieron en 2026. Los rivales se turnan (`meetSquad`): salen de un grupo de hasta 20, cada uno corre cuatro mítines como máximo y casi nunca dos seguidos.

El jugador va de rojo con la selección y de azulgrana (`CLUB`) en los mítines, la Liga Diamante y los campeonatos de España. Son solo colores, sin escudo ni marcas.

Al acabar la final de un campeonato, `ceremony` enseña el podio con los tres primeros y sus banderas antes de la clasificación. Los mítines no tienen ceremonia. Las banderas son dibujos simplificados.

Cada mitin reparte 8-7-6-5-4-3-2-1 puntos (`stand` hace la general). Los ocho primeros van a la final, que decide el título. Si el jugador salta un mitin, `sim` lo simula sin él. Si tiene esa medalla pero no se clasifica, puede entrar en la final como invitado.

## Nulos en altura y pértiga

Cada atleta tiene una tarjeta con una casilla por altura (`vcard`, `mine`). `vtable` desempata por nulos en la última altura superada y después por nulos totales hasta ella; si siguen iguales, comparten puesto.

## Marcas personales

`S.pb` guarda las de las pruebas sueltas y `S.pc` las hechas dentro de una combinada. No se mezclan: representan a atletas distintos.

## Mejor resultado por campeonato

`S.b` guarda puesto y marca de cada prueba en cada campeonato. `reset` borra marcas, récords, medallas y temporadas una sola vez por dispositivo; para repetirlo, sube `S.v`.

## Carreras con ocho calles

`field` coloca a cada atleta según la fracción de su propio tiempo que lleva el reloj, así que cruza la meta cuando el reloj marca su marca. `straight` dibuja la recta (100 m y vallas cortas) y `oval` el resto. En combinadas el tiempo de los rivales sale de los puntos que suman (`rivs`).

## Clasificación provisional en combinadas

Tras cada intento de decatlón o heptatlón, `prov` muestra la clasificación de la prueba y la general. `cser` da a cada rival sus intentos y ajusta sus puntos a la marca; `gtable` suma los puntos de la mejor marca actual.

La longitud de combinadas lleva un extra de marca por nivel (en `rel`) y más margen de ángulo, para que puntúe como las demás pruebas.

## Mismo nivel del jugador en todas las etapas

La técnica de cada intento (0-100 %) se convierte en marca con una escala única por prueba (`scale` y `M` en `www/index.html`), igual en todas las etapas: 78 % da el oro nacional, 90 % el europeo, 95 % el mundial y **98 % el récord del mundo**. El peso lleva su propia escala (`SCQ`), más suave en los niveles medios, y con un 98 % da al menos 23,50 m en hombres. Los márgenes de pulsación también son iguales. Solo cambian los rivales. En los cuatro saltos la técnica se multiplica por 1,01 (`vq` en altura y pértiga; `A.Q` en longitud y triple), para que sean un 1 % más fáciles. En altura y pértiga, además, los fallos restan solo un 55 % (`vq`): ayuda a quien comete fallos pequeños sin acercar el récord del mundo. El viento, el día y las sensaciones mueven un poco la marca. En combinadas, un 98 % en todas las pruebas suma el récord mundial (con 2 o 3 puntos de diferencia por redondeo).

## Dinero, viajes y energía

- **Saldo** (`S.eu`): uno para todas las pruebas. Empieza con 12.000 € (`BECA`) y puede bajar a −30.000 € (`DEBT`) solo por viajes, para que nunca te quedes sin competir.
- **Premios** (`PZ`, `prize`): los reales de cada competición. Cada etapa paga una vez por temporada; al repetir solo se cobra la mejora (`se.pz`). Fuentes en `datos-campeonatos.md`.
- **Viajes** (`TRIP`): desplazamiento, hotel y comidas de cada etapa. Precios inventados, orientativos.
- **Repetir** (`FEE`): de 20.000 € en los Juegos a 2.000 € en Madrid. Una etapa empezada y abandonada cuenta como hecha (`se.e`).
- **Energía** (`se.en`, 0 a 100, por prueba): baja al competir (`COST`) y se recupera algo tras cada etapa o al saltarse una. Por debajo de 70 baja el margen al pulsar (hasta un 20 %) y la marca (hasta un 2 %).
- **Compras** (`SHOP`): fisioterapeuta, nutricionista, entrenador y material (`S.kit`). Dan energía o margen al pulsar, nunca marca: el 98 % sigue siendo el récord del mundo.
- **Psicólogo** (`se.ps`, `clm`): el primer fallo de cada intento o carrera vale 0,6 en vez de 0. **Suplementos** (`se.su`): 10 menos de gasto en la próxima competición. **Altura** (`se.al`): energía a 100 y 6 % más de margen en el próximo gran campeonato (`BIG`); solo se contrata justo antes de uno.
- **Lesiones** (`risk`, `se.inj`): posibles si se empieza con menos de 30 de energía, con hasta un 35 % de riesgo al terminar. Se curan al saltarse una etapa, al pagar el tratamiento o con la temporada nueva. Lesionado no se puede competir, pero sí entrenar.
- Los entrenamientos y las competiciones de control no cuestan nada.

## Rondas

- Liga Diamante: final directa de ocho en todas las pruebas.
- Carreras: semifinal y final en los dos Nacionales, el Mitin de Madrid (salvo 200, 800 y 1500 m, con final directa de ocho) y el Ultimate; eliminatoria, semifinal y final en los dos Mundiales, el Europeo y los Juegos.
- Concursos: final directa en los Nacionales, la pista cubierta y el Ultimate; en el Europeo, el Mundial al aire libre y los Juegos, calificación (hasta 36 atletas, tres intentos, marca directa o los doce primeros) y final desde cero.
- Participantes: hasta 36 en la calificación de los concursos del Europeo, el Mundial y los Juegos (a veces 35 en altura y disco masculinos y peso femenino del Europeo) y 24 en las eliminatorias de carreras. Nunca más de tres por país.
- Combinadas: sin rondas, con 12 atletas en el Nacional y 16 en los otros dos.
- La lista `EXT` añade atletas reales con el nombre adaptado. Las marcas de calificación están en `QM`.

## Récords

La pantalla de cada prueba muestra los récords reales del mundo, de Europa y de España, y los de los tres campeonatos (`REC` en `www/index.html`). El jugador compite por España (aparece como ESP fuera del Nacional), así que sus marcas valen para el récord de España, el de Europa, el del mundo y el del campeonato que esté disputando. Si bate uno, pasa a ser suyo y se guarda en `S.rc`. No cuentan los entrenamientos ni las marcas con más de 2 m/s de viento a favor.

## Calificación de altura y pértiga

Al acabar una altura, si quedan doce atletas o menos en competición, la calificación termina y pasan todos. Si quedan menos de doce, se completa la final con los mejores eliminados.

## Pasar

En longitud, triple y lanzamientos, el botón «Pasar intento» gasta ese intento sin competir y queda anotado como «Pasa». En altura y pértiga se pasa a la altura siguiente, también después de un nulo. Los dos sirven en la competición normal y en combinadas.

## Récords durante la prueba

La cabecera muestra WR, ER, RESP y el del campeonato en curso: CESP (España), ECh (Europa), WCh (Mundial), WICh (Mundial en pista cubierta) u OR (Juegos). En combinadas son los del total. Si el jugador bate uno, la etiqueta acompaña a su marca en el resultado; con «=» si solo lo iguala.

## Presentación de las carreras

Antes de cada carrera se presenta a los atletas con calle, nombre, país y PB. Las marcas exactas están en `PBR`. Las que llevan «≈» se calculan a partir del nivel del rival en el juego.

## Intentos en la clasificación

En longitud, triple y lanzamientos la clasificación muestra todos los intentos de cada atleta, con el mejor en negrita. En altura y pértiga, la tarjeta de saltos por altura.

Los rivales también baten récords (mundial, de Europa, de España y del campeonato). Llevan la misma etiqueta en la clasificación, y el récord queda guardado a su nombre en `S.rr` hasta que alguien lo mejora. En el Ultimate, la mejor marca de la competición se marca como `MEult`.

También se guarda la marca personal de cada rival cuando la mejora (`S.rp`): lleva la etiqueta `PB` en la clasificación y es la que sale desde entonces en la presentación, en cualquier campeonato. Si no se conoce su marca real (las que llevan ≈), la etiqueta solo sale cuando supera la calculada.

En altura y pértiga, antes de cada salto y después de cada resultado se puede pasar a la altura siguiente o pulsar «Dejar de saltar» (dos veces, para confirmar): el concurso acaba con la mejor marca conseguida.

## Récords nacionales, presentación de finales y equipo español

- Cualquier atleta que bate el récord de su país lleva la etiqueta `NR` en el resultado. Los valores de partida están en `NR` y los batidos en el juego se guardan en `S.nr`. Si un país no tiene valor de partida, solo sale `NR` cuando el atleta bate también el récord de Europa o el del mundo.
- La presentación de atletas sale en todas las carreras y en la final de los concursos.
- `team()` elige a los dos españoles de cada prueba: son los mismos en el Nacional, el Europeo y el Mundial. Con el jugador son tres. En el Europeo y el Mundial ningún país lleva más de tres atletas.
- El Nacional reúne a los mejores españoles del ranking de 2026, con su marca personal real. Procedencia y criterios en `datos-campeonatos.md`.
