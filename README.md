# Calculadora de IMC (frontend)

Aplicación en Angular 13 para registrar personas y calcular su índice de masa corporal. La interfaz está en portugués. Usa la API [Backend-APIRest-IMC-Indicemassacorporea](https://github.com/enriquegonzalezdevgit/Backend-APIRest-IMC-Indicemassacorporea).

## Funcionalidades

- Alta, edición, consulta y eliminación de personas
- Cálculo del IMC con su clasificación
- Interfaz adaptable con Angular Material

## Puesta en marcha

Requiere Node.js 14.15 o superior y la API en `http://localhost:8080`.

```bash
npm install
npm start
```

Abre http://localhost:4200. La dirección de la API se cambia en `src/environments`.

| Comando | Descripción |
|---|---|
| `npm start` | Servidor de desarrollo |
| `npm run build` | Compilación de producción en `dist/` |
| `npm run serve:prod` | Sirve la compilación con Express |
| `npm test` | Pruebas unitarias en Chrome sin ventana |
