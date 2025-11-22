📱 Todo App – Evaluación 2
Desarrollo de Aplicaciones Móviles – React Native + Expo + TypeScript
🧠 Descripción del proyecto

Este proyecto corresponde a la Evaluación 2 del módulo Desarrollo de Aplicaciones Móviles, donde se solicitó desarrollar una aplicación móvil utilizando:

React Native

Expo

TypeScript

Expo Router

AsyncStorage

Acceso a cámara

Acceso a GPS

La aplicación implementa un sistema de Login más un Todo List completo, donde cada tarea pertenece a un usuario específico y contiene:

✔ Título
✔ Descripción
✔ Foto tomada con la cámara
✔ Ubicación GPS
✔ Estado: Completada / Pendiente
✔ Eliminación
✔ Persistencia local con AsyncStorage

👥 Integrantes del grupo

Nombre 1 – Rol (por ejemplo: programador, pruebas, documentación)

Nombre 2 – Rol

Nombre 3 – Rol

Nombre 4 – Rol (si aplica)

Cada integrante realizó commits en el repositorio, cumpliendo con el requisito del docente.

🎬 Video de funcionamiento

Aquí está el video demostrando la app funcionando en un dispositivo real:https://youtube.com/shorts/bgYQ7CybO3o?si=XWW5kqb3n3mE_t9e

👉 Ver video aquí

(Reemplazar con enlace a YouTube, Loom, Drive, etc.)

⚙️ Tecnologías usadas

React Native

Expo SDK 54

TypeScript

Expo Router

AsyncStorage

Expo ImagePicker

Expo Location

React Hooks

Expo Go para pruebas

🧩 Funcionalidades implementadas
🔐 Login

Ingreso con correo y contraseña.

Persistencia de sesión usando @currentUser.

Si hay sesión activa, la app entra directo al Todo List.

Botón para cerrar sesión.

📝 Todo List

Cada tarea contiene:

Título

Descripción

Foto tomada con la cámara

Ubicación GPS del dispositivo

Estado (Completada / Pendiente)

Botón para eliminar

Filtrado por usuario (solo ve sus propias tareas)

💾 Persistencia

Las tareas se guardan localmente en AsyncStorage.

La foto se guarda directamente por URI.

Cada usuario solo ve sus tareas.

📂 Estructura de carpetas (Expo Router)
app/
 ├── _layout.tsx
 ├── index.tsx
 ├── login.tsx
 └── todo/
       ├── index.tsx      → Lista de tareas
       └── create.tsx     → Crear tarea (foto + GPS)


Las tabs originales se movieron a tabs_old/ para evitar conflictos y permitir el flujo pedido por el docente.

▶️ Cómo ejecutar el proyecto
1. Instalar dependencias
npm install

2. Iniciar el proyecto
npx expo start

3. Probar en dispositivo

Abrir Expo Go en Android/iOS

Escanear el código QR

🤖 Uso de IA en el proyecto

La inteligencia artificial (ChatGPT) fue utilizada como herramienta de apoyo para:
Explicaciones detalladas sobre Expo Router, AsyncStorage, cámara y GPS

Importante:
Todo el código fue revisado, modificado, adaptado y ajustado por los integrantes del grupo. La IA se utilizó como asistente, no como reemplazo del trabajo propio.

📅 Fecha de entrega

23 de Noviembre de 2025

✅ Proyecto completado correctamente

La aplicación cumple con todos los requerimientos del docente, tanto técnicos como funcionales, incluyendo video, repositorio, roles.
