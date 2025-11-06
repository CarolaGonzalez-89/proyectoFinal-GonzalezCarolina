const URL = "../db/data.json";
let medicamentosProlongados = [];

// Función Obtener Medicamentos de Json Local
async function obtenerMedicamentos() {
  try {
    const response = await fetch(URL);
    const data = await response.json();
    medicamentosProlongados = data;
    crearMedicamentos(medicamentosProlongados);
    eliminarMedicacionProlongada();
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Error al cargar medicamentos de base de datos",
    });
  }
}
obtenerMedicamentos();

//Renderizado de medicamentos
let medicacionProlongada = document.getElementById("medicacion-prolongada");
function crearMedicamentos(medicamentosArray) {
  medicacionProlongada.innerHTML = "";
  medicamentosArray.forEach((medicamento) => {
    const file = document.createElement("div");
    file.innerHTML = `<h3>Nombre: ${medicamento.nombre}</h3>
    <h4>Frecuencia de Toma: Cada ${medicamento.frecuenciaDeToma} horas</h4>
    <h4>Ultima Toma: Hace: ${medicamento.ultimaToma} horas</h4>
    <h4>Stock de Medicamento: ${medicamento.stockDeMedicamento} pastillas</h4>
    <button class="eliminarProlongada" id="${medicamento.id}">Eliminar</button>`;
    medicacionProlongada.appendChild(file);
  });
  eliminarMedicacionProlongada();
}

// Eliminar medicacion
function eliminarMedicacionProlongada() {
  let eliminarProlongada = document.querySelectorAll(".eliminarProlongada");
  eliminarProlongada.forEach((button) => {
    button.onclick = (e) => {
      const idMedicacion = e.currentTarget.id;
      medicamentosProlongados = medicamentosProlongados.filter(
        (medicacion) => medicacion.id != idMedicacion
      );
      crearMedicamentos(medicamentosProlongados);
      Swal.fire({
        title: "Medicamento Eliminado",
        icon: "success",
        draggable: true,
      });
    };
  });
}
