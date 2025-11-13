<div align="center">

# 📱 To-Do Expo  
### Aplicación de Lista de Tareas – Unidad 1  
**Desarrollo de Aplicaciones Móviles**  
👨‍💻 *Estudiante:* **David Guajardo**  
📘 *Carrera:* Ingeniería en Informática  
🏫 *Institución:* ipss  
🗓️ *Fecha de entrega:* 02'11'2025 
📱 *Framework:* React Native con Expo Go  

---

</div>

## 📘 Descripción del Proyecto

Este proyecto corresponde al desarrollo de una aplicación móvil tipo **Lista de Tareas (To-Do App)** creada con **React Native** y **Expo Go**, como parte de la **Unidad 1** de la asignatura *Desarrollo de Aplicaciones Móviles*.

La aplicación permite **agregar, editar y eliminar tareas** mediante una interfaz sencilla e intuitiva. Fue desarrollada y probada directamente en un dispositivo móvil a través de **Expo Go**, aplicando los principios básicos de la programación declarativa, manejo de estados y eventos en React.

---

## 🎯 Objetivos del Proyecto

### ✅ Objetivo General
Desarrollar una aplicación móvil funcional utilizando **React Native** y **Expo Go**, aplicando conceptos fundamentales de componentes, estado y eventos.

### 🎯 Objetivos Específicos
- Configurar correctamente el entorno de trabajo con Node.js, NVM y Expo.  
- Crear un nuevo proyecto con `npx create-expo-app`.  
- Diseñar una interfaz simple con campos, botones y lista dinámica.  
- Implementar funcionalidades para agregar, editar y eliminar tareas.  
- Ejecutar y probar la aplicación en un dispositivo real con **Expo Go**.

---

## ⚙️ Proceso de Desarrollo

### 🧩 a) Instalación del entorno
Se instaló **Node.js** y **Expo CLI** para crear y ejecutar el proyecto.  
Comando utilizado:
```bash
npx create-expo-app todo-expo
▶️ b) Ejecución del servidor de desarrollo
Para iniciar el proyecto y generar el código QR:

bash
npx expo start
Luego, el código fue escaneado con Expo Go para visualizar la app en el teléfono.

💻 c) Implementación
El código principal se desarrolló en:

bash
app/(tabs)/index.tsx
Principales características:

Agregar nuevas tareas con título y descripción.

Visualizar la cantidad total de tareas.

Editar tareas en un modal emergente.

Eliminar tareas mediante botón dedicado.

🎨 d) Diseño visual
Se utilizó StyleSheet para dar formato a los componentes:

Fondo oscuro.

Inputs con bordes suaves.

Botones diferenciados por color.

Estilo moderno y limpio, optimizado para pantallas móviles.

📱 Resultado Final
La aplicación resultante es totalmente funcional y cumple los objetivos de la unidad.
Permite agregar, modificar y eliminar tareas de forma fluida y visualmente clara.




(Las capturas deben reemplazarse por las imágenes tomadas desde Expo Go.)

🧾 Conclusiones
El desarrollo de esta aplicación permitió comprender los principios del desarrollo móvil con React Native y Expo Go, aplicando hooks como useState y useMemo, y gestionando el estado de manera eficiente.
La experiencia de ejecución en un dispositivo físico a través de Expo demostró la versatilidad y rapidez de este entorno.

El proyecto cumple con todos los objetivos planteados, entregando una app funcional, sencilla y adaptable para futuras mejoras (como almacenamiento local con AsyncStorage).

🔗 Referencias
📘 React Native Documentation

🚀 Expo Documentation

💻 Node.js Official Website

🧑‍💻 Comandos Útiles
bash
Copiar código
# Crear nuevo proyecto Expo
npx create-expo-app todo-expo

# Ejecutar el proyecto en desarrollo
npx expo start

# Usar modo túnel (si el QR no conecta)
npx expo start --tunnel
📂 Estructura del Proyecto
bash
Copiar código
todo-expo/
│
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx       
│   │   ├── _layout.tsx     
│   └── modal.tsx
│
├── assets/                 
├── node_modules/          
├── app.json                
├── package.json            
├── README.md               
└── tsconfig.json           
🏁 Estado del Proyecto
✅ Aplicación funcional
✅ Probada en Expo Go
✅ Código estructurado y comentado
✅ Cumple con los objetivos de la Unidad 1

<div align="center">
✨ Autor
David Guajardo
Estudiante de Ingeniería en Informática
📍 Desarrollo de Aplicaciones Móviles – Unidad 1

</div> ```