# Arquitectura del Sistema

El sistema sigue un patrón desacoplado cliente-servidor estructurado de la siguiente forma:

## Componentes Globales
1. **Frontend (React):** Aplicación de página única (SPA) construida sobre Vite que consume la API REST del backend de forma asíncrona mediante Axios.
2. **Backend (Spring Boot):** Aplicación encargada de exponer los servicios y procesar la lógica de negocio mediante el uso de Spring Data JPA.
3. **Base de Datos (MySQL):** Motor relacional persistente desplegado localmente en un contenedor de Docker.

## Capas del Servidor (Backend)
El backend debe seguir estrictamente un diseño por capas:
- `entity`: Modelos de persistencia mapeados con anotaciones JPA.
- `repository`: Interfaces que heredan de `JpaRepository` para el acceso a datos.
- `service`: Lógica de negocio de la aplicación y control de validaciones.
- `controller`: Controladores REST para la exposición de endpoints HTTP.