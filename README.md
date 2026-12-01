
# 📚 Biblioteca Digital

Sistema de gestión de libros desarrollado con TypeScript. Este proyecto implementa un flujo de calidad DevOps que incluye análisis de código, formato, verificación de tipos, pruebas automatizadas, compilación e integración continua mediante GitHub Actions.

![CI](https://github.com/nayelicvs2002-ship-it/biblioteca-digital/actions/workflows/ci.yml/badge.svg?branch=main)
[![Codecov](https://codecov.io/gh/nayelicvs2002-ship-it/biblioteca-digital/branch/main/graph/badge.svg)](https://codecov.io/gh/nayelicvs2002-ship-it/biblioteca-digital)
![Node.js](https://img.shields.io/badge/Node.js-20+-green?logo=node.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)

## 📌 Funcionalidades

- Registrar, listar, buscar, actualizar y eliminar libros.
- Validación de datos de los libros.
- Pruebas automatizadas con Jest.
- Verificación de calidad del código mediante ESLint y Prettier.
- Integración continua con GitHub Actions.

## 📋 Requisitos

- Node.js 20 o superior.
- npm.

## 🚀 Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/nayelicvs2002-ship-it/biblioteca-digital.git
```

Ingresar a la carpeta del proyecto:

```bash
cd biblioteca-digital
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar el proyecto:

```bash
npm run dev
```

## ⚙️ Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm test` | Ejecuta las pruebas automatizadas. |
| `npm run test:coverage` | Ejecuta las pruebas y genera el reporte de cobertura. |
| `npm run lint` | Analiza el código con ESLint. |
| `npm run format` | Formatea los archivos con Prettier. |
| `npm run format:check` | Verifica el formato del código. |
| `npm run type-check` | Verifica los tipos de TypeScript. |
| `npm run build` | Compila el proyecto. |

## 🏗️ Arquitectura

El proyecto está organizado en los siguientes componentes:

- `src/models`: contiene el modelo de datos del libro.
- `src/services`: contiene la lógica de gestión de la biblioteca.
- `tests`: contiene las pruebas automatizadas del sistema.

## 🔄 DevOps y calidad

El proyecto implementa un flujo básico de DevOps para automatizar la calidad del software.

### GitHub Actions

El pipeline de integración continua se ejecuta automáticamente cuando se realizan cambios mediante `push` a las ramas `main` o `develop`, y cuando se crean Pull Requests hacia `main`.

El pipeline contiene tres trabajos:

1. **Lint:** verifica el formato, analiza el código y comprueba los tipos de TypeScript.
2. **Test:** ejecuta las pruebas automatizadas con Jest, genera el reporte de cobertura y lo envía a Codecov.
3. **Build:** compila el proyecto y guarda el resultado como artefacto.

Los trabajos están relacionados mediante dependencias `needs`, de manera que cada etapa se ejecuta cuando las anteriores finalizan correctamente.

### Husky y lint-staged

Husky permite ejecutar verificaciones automáticas antes de realizar operaciones Git.

- **Pre-commit:** utiliza lint-staged para ejecutar ESLint y Prettier sobre los archivos TypeScript preparados para el commit.
- **Pre-push:** ejecuta `npm run type-check` y `npm test` antes de subir los cambios al repositorio.

Estas herramientas ayudan a detectar errores antes de integrar modificaciones al proyecto.

## 🤝 Guía de contribución

Para contribuir al proyecto se recomienda seguir estos pasos:

1. Crear una rama para desarrollar los cambios.
2. Realizar las modificaciones necesarias.
3. Ejecutar las verificaciones de calidad: lint, formato, type-check, tests y build.
4. Realizar commits utilizando mensajes convencionales.
5. Abrir un Pull Request hacia la rama `main`.

### Convención de commits

| Prefijo | Uso |
|---|---|
| `feat:` | Nueva funcionalidad. |
| `fix:` | Corrección de errores. |
| `docs:` | Modificaciones en la documentación. |
| `test:` | Incorporación o modificación de pruebas. |
| `refactor:` | Refactorización del código. |
| `chore:` | Tareas de mantenimiento. |
| `ci:` | Cambios en la integración continua. |

## 📊 Cobertura de pruebas

La cobertura del proyecto se genera mediante Jest y se envía a Codecov para visualizar el porcentaje de código cubierto por las pruebas automatizadas.

El estado de la integración continua y la cobertura se muestran mediante los badges ubicados al inicio de este documento.
