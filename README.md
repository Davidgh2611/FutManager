# FutManager 🏟️⚽

Aplicación web Full Stack para la gestión integral de jugadores y equipos de fútbol al estilo "Ultimate Team".

## 🏗️ Arquitectura

| Componente | Tecnología | Puerto |
|---|---|---|
| **Frontend** | React 18 + Vite + Tailwind CSS | `5173` |
| **Backend** | Spring Boot 3.2 + Spring Data JPA | `8080` |
| **Base de Datos** | MySQL 8 (Docker) | `3306` |
| **Tests** | JUnit 5 + Mockito | — |

## 🚀 Guía de Arranque Secuencial

### 1. Levantar la Base de Datos (Docker)

```bash
cd FutManager
docker compose up -d
```

Verifica que el contenedor esté activo:

```bash
docker compose ps
```

### 2. Arrancar el Backend (Spring Boot)

```bash
cd backend
./mvnw spring-boot:run
```

> Si no tienes `mvnw`, puedes usar `mvn spring-boot:run` con Maven instalado en el sistema.

El backend estará disponible en: `http://localhost:8080`

### 3. Arrancar el Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

El frontend estará disponible en: `http://localhost:5173`

## 📡 Endpoints de la API

### Equipos
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/equipos` | Listar todos los equipos |
| GET | `/api/equipos/{id}` | Obtener un equipo por ID |
| POST | `/api/equipos` | Crear un nuevo equipo |
| PUT | `/api/equipos/{id}` | Actualizar un equipo |
| DELETE | `/api/equipos/{id}` | Eliminar un equipo |

### Jugadores
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/jugadores` | Listar todos los jugadores |
| GET | `/api/jugadores?posicion={pos}&mediaMinima={media}` | Filtro avanzado |
| GET | `/api/jugadores/{id}` | Obtener un jugador por ID |
| POST | `/api/jugadores` | Crear un nuevo jugador |
| PUT | `/api/jugadores/{id}` | Actualizar un jugador |
| DELETE | `/api/jugadores/{id}` | Eliminar un jugador |

### Testing
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/test-results` | Ejecutar y obtener resultados de los tests JUnit |

## 🧪 Tests Unitarios

Ejecutar tests manualmente:

```bash
cd backend
./mvnw test
```

Los tests cubren:
- **Capa Repository/Entity:** Persistencia y recuperación de jugadores
- **Capa Service:** Actualización de media, borrado, y validación de rango (0-99)
- **Capa Controller:** Respuestas HTTP 404 para recursos inexistentes

## 🎨 Funcionalidades del Frontend

- **Dashboard de navegación** con menú responsivo
- **CRUD completo** para Equipos y Jugadores
- **Tarjetas FUT** con código de colores dinámico:
  - 🟡 **Oro:** Media ≥ 80
  - ⚪ **Plata:** Media 65-79
  - 🟤 **Bronce:** Media < 65
- **Consola de Calidad** para ejecutar y visualizar los tests
- **Validaciones reactivas** en formularios
- **Filtros avanzados** por posición y media mínima
