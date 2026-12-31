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
31 temas completos (emergencias, medicina general y pediatría), Modo Guardia, calculadoras, tarjetas, preguntas, casos, progreso y uso sin internet.

## Cuenta
Con sesión iniciada (Progreso → Mi cuenta), el progreso, los favoritos y las notas se sincronizan entre aparatos. Cada cuenta solo puede leer y cambiar lo suyo. Sin sesión, todo queda en el aparato. La clave que aparece en `app.js` es la pública de Supabase.
