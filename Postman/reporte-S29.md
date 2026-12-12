# Reporte de ejecución de pruebas de API - Sesión 29

**Autor:** Arones Bendezu Toño Arturo  
**Proyecto:** ToolShop - Pruebas API  
**Herramienta:** Postman  
**Colección ejecutada:** ToolShop - Pruebas API  
**Entorno:** Certificación ToolShop

## Objetivo

Documentar la ejecución de las pruebas automatizadas de la colección de API en Postman y registrar sus resultados como evidencia para la sesión 29.

## Resultados de ejecución

| Indicador | Resultado |
|---|---:|
| Iteraciones | 1 |
| Pruebas ejecutadas | 21 |
| Pruebas aprobadas | 21 |
| Pruebas fallidas | 0 |
| Pruebas omitidas | 0 |
| Errores | 0 |
| Porcentaje de aprobación | 100 % |
| Duración total | 5 s 648 ms |
| Tiempo promedio de respuesta | 358 ms |

## Observaciones

- La ejecución de la colección finalizó correctamente, sin pruebas fallidas ni errores.
- Se validaron respuestas exitosas y casos negativos. En la captura se observan pruebas de productos inexistentes que esperan el código HTTP 404 y pasan correctamente.
- Las pruebas visibles comprueban códigos de estado, contenido de respuesta y tiempo de respuesta.
- El resultado de 21 pruebas aprobadas corresponde a las aserciones de Postman, no necesariamente a 21 solicitudes distintas.

## Evidencia

Agregar al repositorio la captura de la pantalla de resultados de Postman con el nombre `evidencia-S29.png`.

![Resultados de ejecución de Postman](evidencia-S29.png)

## Conclusión

La colección **ToolShop - Pruebas API** se ejecutó en el entorno **Certificación ToolShop** con **21 pruebas aprobadas de 21**, sin fallos ni errores. Según la ejecución registrada, las validaciones automatizadas incluidas en la corrida se cumplieron satisfactoriamente.

## Nota de seguridad

Antes de subir archivos a GitHub, comprobar que la colección y el entorno exportados no incluyan tokens, contraseñas ni otros datos sensibles.
