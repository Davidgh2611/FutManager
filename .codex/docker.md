# Infraestructura con Docker

La persistencia de datos local debe configurarse mediante contenedores para asegurar un entorno de ejecución idéntico y reproducible.

## Configuración del Archivo `docker-compose.yml` (Raíz)
Debe definir un servicio con las siguientes características exactas:
- **Imagen:** `mysql:8`
- **Nombre de la BD:** `futmanager`
- **Puerto expuesto:** `3306:3306`
- **Variables de Entorno:**
  - `MYSQL_ROOT_PASSWORD=rootpass`
  - `MYSQL_USER=futuser`
  - `MYSQL_PASSWORD=futpass`
- **Volumen de Persistencia:** Mapear `./mysql-data` hacia `/var/lib/mysql` para no perder los datos al apagar el contenedor.