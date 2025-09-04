# 📅 Agenda Personal: Propuesta de Desarrollo

La visión de este proyecto es construir una agenda personal completa, con un diseño limpio y una experiencia de usuario intuitiva. La aplicación se basa en una arquitectura cliente-servidor, donde el backend se encarga de la lógica y la base de datos, mientras que el frontend maneja la interfaz de usuario.

## 🎯 Objetivos del Proyecto

- **Autenticación de Usuarios**: Al iniciar la aplicación, se debe presentar una pantalla de inicio con opciones de registro e inicio de sesión. El backend será responsable de validar las credenciales, crear y gestionar las sesiones de los usuarios, y proteger su información de manera segura.
- **Gestión de Eventos y Tareas**: Se implementará un sistema CRUD (Crear, Leer, Actualizar, Eliminar) que permitirá a los usuarios gestionar sus actividades.
  - **Eventos**: El usuario podrá agregar, editar y eliminar eventos, los cuales podrán ser etiquetados para una mejor organización.
  - **Tareas**: Se desarrollará un módulo para que el usuario pueda crear y administrar tareas diarias o semanales, con la capacidad de marcarlas como completadas.

## 🏗️ Arquitectura y Funcionalidades

El proyecto se divide en dos componentes principales: el frontend y el backend.

### Backend 💻
El backend gestiona la lógica de negocio, la base de datos y la comunicación con otros servicios. Las siguientes tareas se ejecutarán en el servidor:
- **Autenticación**: Validación de datos de inicio de sesión y registro.
- **Gestión de Eventos y Tareas**: Lógica para almacenar, actualizar y eliminar datos en la base de datos.
- **Recordatorios y Notificaciones**: El servidor gestionará la programación y el envío de alertas para próximos eventos, así como las notificaciones por correo electrónico.
- **Búsqueda y Filtrado**: El servidor procesará las consultas para encontrar eventos y tareas por etiquetas, fechas o nombres, devolviendo los resultados al frontend.

### Frontend 🖥️
El frontend se ejecuta en el navegador del usuario y se centra en la interfaz de usuario y la experiencia visual. Las siguientes funcionalidades se construirán en el lado del cliente:
- **Interfaz de Calendario**: La vista principal de la aplicación mostrará un calendario interactivo con vistas mensual y semanal de los eventos agendados.
- **Formularios Intuitivos**: Los formularios para crear y modificar eventos o tareas estarán diseñados para ser sencillos y claros, facilitando la interacción del usuario.
- **Listas de Tareas**: Se visualizará una lista para gestionar las tareas pendientes, con la posibilidad de interactuar directamente con ellas.
- **Notificaciones en Tiempo Real**: El frontend mostrará avisos instantáneos en la aplicación, como recordatorios de eventos próximos.

- **Comentarios de edicon del proyecto**: para ejecutar primero hacer cd my-agenda luego correr el build con 'ng serve --open'
