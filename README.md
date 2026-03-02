# Proyecto de Llamada a API - SENA

Este es un proyecto desarrollado como parte de la formación en el programa **Análisis y Desarrollo de Software** del SENA.

## Autor

- **Estudiante:** Hugo Fernando Colmenares Cristancho

## Descripción del Proyecto

El objetivo de este proyecto es demostrar habilidades de desarrollo web en el frontend utilizando **Angular 17+** para interactuar con una API externa. La aplicación consume una serie de endpoints para listar y buscar usuarios, mostrando los resultados en una interfaz limpia y organizada.

### Funcionalidades

- **Listar Usuarios (API Pública):** Obtiene y muestra una lista de todos los usuarios desde el endpoint público.
- **Buscar Usuario por ID (API Pública):** Permite buscar un usuario específico por su ID y muestra sus detalles en una ventana modal.
- **Listar Usuarios (API Protegida):** Obtiene y muestra una lista de usuarios desde un endpoint protegido que requiere autenticación por cabeceras (`X-API-KEY` y `X-USER-ID`).
- **Buscar Usuario por ID (API Protegida):** Busca un usuario específico por su ID en el endpoint protegido.

### Tecnologías Utilizadas

- **Angular 17+:** Framework principal, usando la sintaxis y APIs modernas:
  - Componentes standalone (`standalone: true`), sin necesidad de `NgModule`.
  - `signal()` para manejo de estado reactivo.
  - Nueva API de `input()` y `output()` (reemplaza `@Input` / `@Output`).
  - Sintaxis de plantillas `@if` / `@else` y `@for` con `track` (reemplaza `*ngIf` / `*ngFor`).
  - Inyección de dependencias funcional con `inject()`.
- **Angular HttpClient:** Para las peticiones HTTP hacia la API, usando `Observable` y RxJS.
- **TypeScript:** Tipado estático con interfaces (`User`) para garantizar consistencia en los datos.
- **CSS3:** Para el diseño y presentación visual, con layout flexible y diseño responsivo básico.

### Estructura del Proyecto
```
src/app/
├── models/
│   └── user.interface.ts                    # Interfaz User
│   └── api-response.interface.ts            # Interfaz para la respuesta de la API
├── services/
│   └── api.service.ts           # Lógica de comunicación con la API
├── components/
│   ├── header/                  # Encabezado de la aplicación
│   ├── sidebar/                 # Panel de acciones y controles
│   ├── results-table/           # Tabla de resultados
│   └── user-modal/              # Modal de detalles del usuario
└── app.component.ts             # Componente raíz y orquestador
```

## Requisitos Previos

- **Node.js** v18 o superior
- **Angular CLI** v17 o superior
```bash
npm install -g @angular/cli
```

## Cómo Ejecutar el Proyecto

1. Clona este repositorio:
```bash
   git clone <url-del-repositorio>
   cd <nombre-del-proyecto>
```

2. Instala las dependencias:
```bash
   npm install
```

3. Levanta el proxy local para evitar errores de CORS (requiere el archivo `proxy.js` en la raíz):
```bash
   node proxy.js
```

4. En otra terminal, inicia el servidor de desarrollo de Angular:
```bash
   ng serve
```

5. Abre el navegador en `http://localhost:4200`.

### Nota sobre CORS

La API externa no permite peticiones directas desde `localhost`. Se utiliza un proxy local con **Express** y **http-proxy-middleware** para redirigir las peticiones. Asegúrate de tener instaladas sus dependencias:
```bash
npm install express http-proxy-middleware cors
```

## Principios y Buenas Prácticas

- **Arquitectura por componentes:** La UI está dividida en componentes con responsabilidades bien definidas (`header`, `sidebar`, `results-table`, `user-modal`).
- **Separación de la lógica de negocio:** Toda la comunicación con la API está encapsulada en `ApiService`, completamente desacoplada de los componentes de UI.
- **Reactividad con Signals:** Se usa la API de signals de Angular para el manejo del estado de la aplicación, evitando la complejidad de gestionar subscripciones manualmente.
- **Tipado estricto:** Se usa TypeScript con interfaces definidas para todos los modelos de datos.
- **Experiencia de usuario:** Se incluyen indicadores de carga y notificaciones para mantener al usuario informado sobre el estado de la aplicación.