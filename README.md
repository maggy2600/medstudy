# MedStudy

App personal de estudio médico. Funciona en iPhone, iPad y navegador, también sin internet.
Es educativa: no sustituye el juicio clínico ni los protocolos locales. No guardes datos de pacientes.

## Archivos
- `index.html`: página principal
- `contenido.js`: lecciones, tarjetas, casos, algoritmos y fuentes
- `app.js`: funcionamiento de la app
- `estilo.css`: colores y diseño
- `sw.js`: hace que abra sin internet (su versión debe cambiar cada vez que cambie otro archivo)
- `manifest.webmanifest` e iconos: para instalarla en la pantalla de inicio

## Probarla en una computadora
`python3 -m http.server 8000` dentro de la carpeta, y abre `http://localhost:8000`.

## Instalarla en iPhone o iPad
1. Abre el enlace en Safari, con internet.
2. Toca Compartir y luego «Agregar a inicio».
3. Ábrela desde el icono una vez con internet. En Progreso debe decir «Lista para usar sin internet».

## Estado
**Terminado (fase 1):** inicio, biblioteca con buscador, favoritos, notas, tarjetas con repetición espaciada, preguntas, examen mixto, casos, retos, progreso con meta diaria, validación de contenido, respaldo y uso sin internet.

**Terminado (fase 2):** Modo Guardia con 10 fichas, y 12 lecciones completas de emergencias con dibujos, preguntas, tarjetas y casos.

**Pendiente:** medicina general y calculadoras (fase 3), resto de pediatría (fase 4), respuesta corta, análisis de cada distractor.

**Limitaciones:** el progreso no se sincroniza solo entre aparatos (se usa el respaldo). El tutor de IA no está incluido.
