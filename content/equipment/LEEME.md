# Maquinaria de ocasión: cómo actualizar la lista / how to update the list

La página se genera a partir de `used.csv` (una máquina por fila). Ábralo con Excel o edítelo en la web de GitHub.
The page is built from `used.csv` (one machine per row). Open it in Excel or edit it on GitHub.

| Columna | Contenido |
|---|---|
| estado | `disponible`, `reservada`, `vendida` (se muestra como vendida) u `oculta` (no se muestra) |
| fabricante, modelo | p. ej. `Soilmec`, `SR-30` |
| año | p. ej. `2018` |
| horas | p. ej. `6500`; con `~` delante se muestra "aprox." |
| barra_kelly | p. ej. `38 m` (puede quedar vacío) |
| nota_es, nota_en | texto corto en español e inglés (opcional) |
| foto | nombre de un archivo de `assets-src/img/` (vacío = "Foto bajo petición") |

Al guardar en Excel elija **CSV UTF-8**. Los cambios aparecen en la web tras publicar (push) el archivo.
Save from Excel as **CSV UTF-8**. Changes appear on the site once the file is published (pushed).
