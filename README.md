# 📚 Biblioteca Digital

Sistema de gestión de libros desarrollado con TypeScript. Este proyecto incluye un flujo básico de calidad DevOps: lint, formato, verificación de tipos, pruebas automatizadas, compilación y CI con GitHub Actions.

<!-- Reemplaza USUARIO y REPOSITORIO por los valores de tu GitHub -->

![CI](https://github.com/USUARIO/REPOSITORIO/actions/workflows/ci.yml/badge.svg?branch=main)
[![Codecov](https://codecov.io/gh/USUARIO/REPOSITORIO/branch/main/graph/badge.svg)](https://codecov.io/gh/USUARIO/REPOSITORIO)
![Node.js](https://img.shields.io/badge/Node.js-20+-green?logo=node.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)

## Funcionalidades

- Registrar, listar, buscar, actualizar y eliminar libros.
- Validación de datos de libros.
- Pruebas automatizadas con Jest.

## Requisitos

Node.js 20 o superior y npm.

## Instalación y ejecución

```bash
git clone https://github.com/USUARIO/REPOSITORIO.git
cd REPOSITORIO
npm install
npm run dev
```

## Scripts

| Comando                 | Descripción                    |
| ----------------------- | ------------------------------ |
| `npm test`              | Ejecuta las pruebas            |
| `npm run test:coverage` | Pruebas y cobertura            |
| `npm run lint`          | Analiza código con ESLint      |
| `npm run format`        | Formatea archivos con Prettier |
| `npm run format:check`  | Verifica el formato            |
| `npm run type-check`    | Verifica tipos TypeScript      |
| `npm run build`         | Compila el proyecto            |

## Arquitectura

- `src/models`: modelo de datos del libro.
- `src/services`: lógica de gestión de biblioteca.
- `tests`: pruebas automatizadas.

## DevOps y calidad

GitHub Actions ejecuta lint, pruebas con cobertura y compilación. Husky automatiza verificaciones locales: pre-commit aplica ESLint y Prettier sobre archivos TypeScript staged; pre-push ejecuta verificación de tipos y pruebas.

## Guía de contribución

1. Crear una rama para el cambio.
2. Ejecutar lint, verificación de tipos, tests y build.
3. Realizar commits con mensajes convencionales.
4. Abrir Pull Request hacia `main`.

### Convención de commits

| Prefijo     | Uso                   |
| ----------- | --------------------- |
| `feat:`     | Nueva funcionalidad   |
| `fix:`      | Corrección de errores |
| `docs:`     | Documentación         |
| `test:`     | Pruebas               |
| `refactor:` | Refactorización       |
| `chore:`    | Mantenimiento         |
| `ci:`       | Automatización CI     |
