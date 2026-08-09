# Desafío: Todo List - Manipulación Dinámica del DOM y Métodos de Arreglos 📝⚡

Este es mi proyecto para el desafío de JavaScript de **Desafío Latam**, enfocado en la manipulación interactiva del DOM, captura de eventos de usuario, filtrado dinámico y gestión de estado mediante arreglos de objetos.

Todo el diseño visual y la estructura responden fielmente a los requerimientos técnicos y funcionales planteados.

---

## 🚀 ¿Qué hace este proyecto?

En este desafío implementamos un sistema completo de gestión de tareas pendientes que interactúa en tiempo real con el usuario y actualiza dinámicamente la interfaz mediante las siguientes funcionalidades:

### 1. Carga Inicial y Renderizado Dinámico
* **Lo que hace:** Despliega automáticamente 3 tareas iniciales registradas en memoria al cargar la página.
* **La lógica detrás:** Definimos un arreglo inicial de objetos con propiedades `id`, `nombre` y `completado`. La función `renderizar()` recorre el arreglo con el método `.forEach()`, genera filas de tabla con **Template Literals** e inyecta el contenido directo en la etiqueta `<tbody>`.

### 2. Adición de Nuevas Tareas
* **Lo que hace:** Permite al usuario capturar una nueva tarea ingresando texto y presionando el botón **Agregar** o la tecla **Enter**.
* **La lógica detrás:** Validamos que el campo no esté vacío, generamos un identificador numérico dinámico y agregamos el nuevo objeto al arreglo con `.push()`, limpiando el `input` y re-renderizando la vista al instante.

### 3. Modificación de Estado (Completada / Pendiente)
* **Lo que hace:** Permite marcar o desmarcar tareas como realizadas mediante checkboxes interactivos.
* **La lógica detrás:** Al cambiar el checkbox, buscamos el objeto dentro del arreglo por su `id` con el método `.find()` y conmutamos la propiedad `completado` (`true` / `false`). Al estar realizada, se aplica una clase CSS que tacha visualmente la descripción de la tarea.

### 4. Eliminación de Tareas
* **Lo que hace:** Borra la tarea seleccionada al presionar el ícono de eliminación (**X**).
* **La lógica detrás:** Obtenemos la posición exacta de la tarea usando `.findIndex()` coincidente con el `id` y la removemos de la memoria local mediante `.splice(indice, 1)`.

### 5. Contadores Automatizados en Tiempo Real
* **Lo que hace:** Mantiene actualizados los indicadores de **Total de tareas** y **Tareas realizadas**.
* **La lógica detrás:** El contador total refleja la propiedad `tareas.length`, mientras que el contador de realizadas calcula las coincidencias activas evaluando `tareas.filter(t => t.completado).length`.

---

## 🛠️ Tecnologías Utilizadas

* **HTML5:** Estructura semántica con tablas responsivas e insumos de formulario.
* **CSS3 & Bootstrap 5:** Diseño responsivo, tarjetas sombreadas, tipografía limpia y efectos CSS para estados interactivos.
* **JavaScript (ES6+):** Métodos iterativos y de búsqueda de arreglos (`forEach`, `filter`, `find`, `findIndex`, `splice`, `push`), arrow functions, manejo de eventos y manipulación del DOM.
* **Font Awesome:** Íconos vectoriales dinámicos para acciones de usuario.

---

## 👨‍💻 Hecho por

**Marlon Encalada Ramírez** 😎