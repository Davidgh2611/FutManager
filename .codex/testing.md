# Especificaciones de Testing

Es imperativo asegurar la fiabilidad del backend mediante una red de pruebas automatizadas escritas con JUnit 5 y Mockito.

## Casos de Prueba Requeridos

### Capa Repository / Entity:
- Probar que un objeto `Jugador` se persiste y se recupera correctamente por ID de forma íntegra.

### Capa Service:
- Validar el proceso de actualización de la propiedad `media` de un jugador.
- Validar el borrado lógico/físico de un registro.
- **Caso de Error:** Lanzar una excepción de tipo `IllegalArgumentException` si se intenta guardar un jugador con una media fuera del rango permitido (0-99).

### Capa Controller:
- Comprobar que las peticiones a recursos inexistentes devuelven un código de estado HTTP `404 Not Found`.

## Endpoint de Exposición de Resultados
- Crear un endpoint accesible vía `GET /api/test-results`.
- Este endpoint debe ejecutar programáticamente la suite de pruebas usando el `Launcher` de JUnit Platform.
- Debe retornar un JSON estructurado con las claves: `total`, `success`, `failed` y una lista de `failuresDetails`.