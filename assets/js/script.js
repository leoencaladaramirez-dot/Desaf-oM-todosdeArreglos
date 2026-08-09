
const tareas = [
  { id: 10, tarea: "Hacer compras del supermercado", completado: false },
  { id: 20, tarea: "Estudiar métodos de arreglos", completado: true },
  { id: 30, tarea: "Preparar el desafío", completado: false }
];


let ultimoId = 30;

// Referencias al DOM
const inputTarea = document.querySelector("#nueva-tarea");
const btnAgregar = document.querySelector("#btn-agregar");
const listaTareas = document.querySelector("#lista-tareas");
const totalTareas = document.querySelector("#total-tareas");
const realizadasTareas = document.querySelector("#realizadas-tareas");


const renderTareas = () => {
  const html = tareas
    .map(
      (t) => `
    <tr>
      <td>${t.id}</td>
      <td class="${t.completado ? 'completado' : ''}">${t.tarea}</td>
      <td>
        <input 
          type="checkbox" 
          ${t.completado ? 'checked' : ''} 
          onclick="cambiarEstado(${t.id})"
        >
      </td>
      <td>
        <button class="btn-eliminar" onclick="borrarTarea(${t.id})">❌</button>
      </td>
    </tr>
  `
    )
    .join("");

  listaTareas.innerHTML = html;

 
  totalTareas.textContent = tareas.length;
  realizadasTareas.textContent = tareas.filter((t) => t.completado).length;
};


btnAgregar.addEventListener("click", () => {
  const nombreTarea = inputTarea.value.trim();

  if (!nombreTarea) {
    alert("Por favor ingresa una tarea válida.");
    return;
  }

  ultimoId += 10; 
  tareas.push({
    id: ultimoId,
    tarea: nombreTarea,
    completado: false
  });

  inputTarea.value = "";
  renderTareas();
});


const borrarTarea = (id) => {
  const index = tareas.findIndex((t) => t.id === id);
  if (index !== -1) {
    tareas.splice(index, 1);
    renderTareas();
  }
};

const cambiarEstado = (id) => {
  const tareaEncontrada = tareas.find((t) => t.id === id);
  if (tareaEncontrada) {
    tareaEncontrada.completado = !tareaEncontrada.completado;
    renderTareas();
  }
};

renderTareas();