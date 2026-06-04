# Especificaciones de Frontend

Crear una aplicación moderna en React estructurada por componentes limpios y estilizada con Tailwind CSS.

## Requisitos de Interfaz
1. **Dashboard de Navegación:** Menú superior o lateral para alternar de forma fluida entre la gestión de Equipos y la de Jugadores.
2. **Formularios de Alta y Edición:** Formularios con validaciones reactivas en tiempo real antes de enviar datos al servidor (evitar campos vacíos).
3. **Visualización Estilo FUT:** El listado de jugadores debe renderizarse en un Grid (mínimo 3 columnas) usando tarjetas visuales que emulen los cromos de fútbol tradicionales, aplicando un código de colores dinámico basado en su propiedad `media` (Oro: >=80, Plata: 65-79, Bronce: <65).
4. **Consola de Calidad (Tests):** Un panel dedicado con un botón para invocar el endpoint de testing. Debe presentar un spinner durante el procesamiento y pintar tarjetas verdes si pasan, o una lista con fondo rojo detallando los fallos.