# WhatsApp Web Simil

Proyecto final de **Frontend** (React + Vite): una recreación visual y funcional de la interfaz de WhatsApp Web en modo oscuro, con login, lista de chats, vista de conversación y panel de ajustes.

## Demo / deploy

- Repositorio: https://github.com/juanacoletti02-glitch/WhatsApp-Web-Simil
- Deploy en Vercel: _(pendiente de publicar)_

> Si al momento de leer esto el deploy todavía no está publicado, podés correr el proyecto de forma local con los pasos de abajo.

### Publicar en Vercel

1. Importar el repositorio en Vercel.
2. Seleccionar framework preset **Vite**.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Deployar y verificar login, chat, menús y vista de ajustes.

## Qué hace la app

- **Login** con formulario controlado (nombre de usuario + contraseña) y validaciones.
- Opción **“Dejar registrado”**: persiste la sesión en `localStorage`.
- **Home** con layout tipo WhatsApp Web:
  - **Rail de navegación** lateral (íconos) con acceso al perfil/ajustes.
  - **Sidebar** con buscador, filtros y lista de contactos.
  - **Panel de chat** para leer y enviar mensajes.
- **Ruteo con React Router**:
  - `/login` → pantalla de inicio de sesión.
  - `/home` → home sin chat seleccionado.
  - `/contact/:contact_id` → home con el chat seleccionado (ruta con parámetro, como en clase).
  - `/` redirige a `/login`.
  - Cualquier otra ruta muestra una página **404**.
- **Mensajes**: formulario para enviar mensajes al contacto seleccionado (se agregan al estado).
- **Lista de chats**: contactos ordenados (fijados arriba), menú desplegable por chat (archivar, silenciar, fijar, marcar como no leído, etc.) y distinción de grupos.
- **Vista de ajustes** dentro del sidebar: notificaciones, perfil y “Cerrar sesión”.
- **Responsive** de 320px a pantallas grandes: en mobile se muestra lista o chat; en desktop se ven en simultáneo. El scroll queda limitado a la lista de chats y al historial de mensajes.

## Tecnologías y librerías

- [React 19](https://react.dev/) — UI por componentes, hooks (`useState`, `useContext`, `useEffect`, `useRef`).
- [Vite 8](https://vite.dev/) — bundler y servidor de desarrollo.
- [react-router 8](https://reactrouter.com/) — ruteo (`BrowserRouter`, `Routes`, `Route`, `Navigate`, `useParams`, `useNavigate`).
- [Bootstrap Icons](https://icons.getbootstrap.com/) — iconografía (`bi-*`).
- CSS puro (variables, flexbox, grid, media queries) en modo oscuro.

## Cómo ejecutarlo

Requisitos: Node.js (recomendado 20+).

```bash
# Instalar dependencias
npm install

# Levantar en desarrollo
npm run dev

# Build de producción
npm run build

# Previsualizar el build
npm run preview

# Lint
npm run lint
```

## Estructura del proyecto

```
src/
├── App.jsx                     # Definición de rutas
├── main.jsx                    # Entry point (Router + Providers)
├── index.css                   # Estilos globales, variables y utilidades
├── data/
│   └── contactData.js          # Datos iniciales de contactos
├── Context/
│   ├── AuthContext.jsx          # Sesión (login/logout + localStorage)
│   └── ContactContext.jsx       # Contactos y envío de mensajes
├── Components/
│   ├── IconRail/                # Barra de navegación lateral
│   ├── Sidebar/                 # Lista de chats / vista de ajustes
│   ├── ContactList/             # Items de chat + menú desplegable
│   ├── ChatPanel/               # Cabecera + mensajes del chat
│   └── MessageForm/             # Barra para escribir y enviar
└── Screens/
    ├── LoginScreen/             # Pantalla de login
    ├── HomeScreen/              # Pantalla principal (layout)
    └── NotFoundScreen/          # 404
```

Cada componente/screen tiene su carpeta con su `.jsx` y su `.css` propio.

## Dificultades y cómo las resolví

- **Layout a pantalla completa sin scroll global:** al principio el body scrolleaba y el chat “empujaba” la página. Lo resolví usando `height: 100dvh` en `html/body/#root`, `overflow: hidden` en el layout y `overflow-y: auto` solo en la lista de contactos y en el historial de mensajes.
- **Menú desplegable de cada chat que se cortaba:** el menú quedaba recortado por el `overflow` del sidebar. Lo solucioné renderizándolo con `position: fixed`, calculando su posición con `getBoundingClientRect()` y abriéndolo hacia arriba cuando no hay espacio abajo. Además se cierra al hacer click fuera, al scrollear o al redimensionar.
- **Ruteo del chat seleccionado:** empecé usando `useSearchParams` (`?chat=id`) y luego lo migré a una ruta con parámetro (`/contact/:contact_id`) usando `useParams` y `useNavigate`, para alinearlo con lo visto en clase.
- **Modo oscuro y fidelidad visual:** ajustar colores, burbujas (con “piquito”), header e input al estilo de WhatsApp Web llevó varias iteraciones de CSS (variables, transparencias, estados hover/focus).
- **Persistencia de sesión:** implementé “Dejar registrado” guardando el usuario en `localStorage` y rehidratando el estado inicial del `AuthContext` al cargar la app.
- **Organización del CSS:** al crecer la UI, un único `index.css` se volvió difícil de mantener. Separé los estilos en un CSS global (variables/reset/utilidades) y un CSS por componente/screen dentro de su propia carpeta.

## Autor

Juana Coletti — Trabajo práctico de Frontend.
