# Pruebas API ToolShop con Postman

**Autor:** Arones Bendezu Toño Arturo  
**Proyecto:** `proyecto_final_Arones_Bendezu`  
**Herramientas:** Postman, Node.js y GitHub

## Descripción

Esta carpeta contiene los recursos utilizados para organizar, ejecutar y revisar pruebas de API de ToolShop en Postman. La colección principal reúne ocho grupos de pruebas y recursos. Se incluye un servidor simulado local y un Environment para configurar las variables necesarias.

## Contenido

| Archivo | Descripción |
| --- | --- |
| `ToolShop - Pruebas API.postman_collection.json` | Colección de Postman con las solicitudes y pruebas. |
| `mock-server.js` | Servidor HTTP simulado local, desarrollado con Node.js. |
| `ENVIRONMENT PARA GITHUB.json` | Environment para importar en Postman. Los valores sensibles deben mantenerse vacíos. |
| `README.md` | Instrucciones de uso y revisión. |

> Si el archivo del Environment tiene otro nombre, selecciona el archivo `.json` correspondiente al Environment de ToolShop.

## Organización de la colección

La colección principal **ToolShop - Pruebas API** está organizada en ocho carpetas:

1. `roles`
2. `flujo`
3. `esquemas`
4. `Caso 01 - Users Login`
5. `Caso 02 - Users Me`
6. `Caso 03 - Products`
7. `Caso 04 - Cart`
8. `Caso 05 - Payment`

## Requisitos

- Postman para importar y ejecutar las solicitudes.
- Node.js para iniciar el servidor simulado local.
- Acceso a la API de ToolShop si se van a ejecutar pruebas contra el servicio real.

## Cómo ejecutar las pruebas

### 1. Importar la colección

1. Abrir Postman.
2. Seleccionar **Import**.
3. Elegir `ToolShop - Pruebas API.postman_collection.json`.
4. Comprobar que se muestran las ocho carpetas.

### 2. Importar el Environment

1. En Postman, seleccionar **Import**.
2. Elegir `ENVIRONMENT PARA GITHUB.json` (o el archivo del Environment disponible).
3. Seleccionar el Environment importado en el selector de entornos.
4. Configurar las variables requeridas por las solicitudes, como `BASE_URL` o `baseUrl`, según corresponda.
5. Generar los tokens necesarios mediante el flujo de autenticación. No se incluyen credenciales ni tokens reales en el repositorio.

**Nota:** La exportación compartida puede tener variables sin valor. El instructor deberá completarlas antes de ejecutar los casos que dependan de ellas.

### 3. Ejecutar el Mock Server local (opcional)

Desde una terminal, dentro de la carpeta `Postman`, ejecutar:

```bash
node mock-server.js
```

El servidor escucha por defecto en `http://localhost:4500`.

Para probarlo, se puede enviar una solicitud `GET` a `http://localhost:4500/products` desde Postman.

Si una solicitud debe utilizar el mock local, configurar su URL base como `http://localhost:4500`. Las rutas de la colección deben coincidir con las implementadas en el servidor. El servidor local no es un Mock Server alojado en Postman y no estará disponible para otros equipos a menos que lo ejecuten.

### 4. Ejecutar la colección

1. Verificar el Environment seleccionado y las URL de cada solicitud.
2. Ejecutar las solicitudes individualmente o utilizar **Run collection**.
3. Revisar los códigos HTTP, las respuestas y los resultados de los scripts de prueba.
4. Registrar capturas o resultados de ejecución como evidencia, cuando corresponda.

## Endpoints disponibles en el mock local

| Método | Ruta | Respuesta esperada |
| --- | --- | --- |
| POST | `/users/login` | 200, token simulado |
| POST | `/users/login-error` | 200, mensaje de token no encontrado |
| GET | `/users/me` | 200, usuario simulado |
| GET | `/users/me-unauthorized` | 401 |
| GET | `/products` | 200, listado de productos |
| GET | `/products/prod-01` | 200, detalle de producto |
| GET | `/products/{otro-id}` | 404 |
| POST | `/cart/items` | 201, agrega un artículo |
| GET | `/cart` o `/carts` | 200, consulta el carrito |
| GET | `/cart/mock-cart-01` | 200, consulta por ID |
| POST | `/payment/check` | 200 si se envía `payment_method`; 400 si falta |

El carrito se almacena únicamente en memoria y se reinicia cuando se detiene el servidor.

## Consideraciones para la evaluación

- La colección, el Environment y el mock son recursos distintos y deben configurarse de forma coherente.
- El token que devuelve el mock es ficticio y no autentica contra la API real.
- El mock devuelve respuestas predefinidas; no sustituye la validación del comportamiento de la API real.
- No publicar contraseñas, claves API, tokens reales ni otros secretos en GitHub.
- Algunas pruebas pueden requerir datos o configuración adicionales para ejecutarse correctamente.

## Objetivo de la entrega

Facilitar al instructor la revisión de la organización de los casos de prueba, las solicitudes HTTP, los scripts de validación y la ejecución opcional de respuestas simuladas en un entorno local.
