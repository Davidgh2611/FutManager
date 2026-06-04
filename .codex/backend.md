# Especificaciones de Backend

Desarrollar una API REST funcional en el puerto `8080` con soporte para Cross-Origin Resource Sharing (CORS) habilitado para el puerto de React.

## Entidades y Atributos

### 1. Equipo
- `id` (Long, Autoincremental)
- `nombre` (String, obligatorio)
- `estadio` (String)
- *Relación:* `@OneToMany` hacia Jugador (Un equipo tiene muchos jugadores).

### 2. Jugador
- `id` (Long, Autoincremental)
- `nombre` (String, obligatorio)
- `posicion` (String, obligatorio)
- `media` (int, rango de 0 a 99)
- *Relación:* `@ManyToOne` hacia Equipo.
- *Relación:* `@OneToOne` hacia CartaFUT (Cascada completa).

### 3. CartaFUT
- `id` (Long, Autoincremental)
- `ritmo` (int)
- `tiro` (int)
- `pase` (int)
- `regate` (int)
- `defensa` (int)
- `fisico` (int)

## Endpoints Mínimos del CRUD
- **Equipos:** `/api/equipos` (GET, POST, PUT, DELETE)
- **Jugadores:** `/api/jugadores` (GET, POST, PUT, DELETE)
- **Filtros Avanzados:** `GET /api/jugadores?posicion={posicion}&mediaMinima={media}` para buscar por posición y rendimiento.