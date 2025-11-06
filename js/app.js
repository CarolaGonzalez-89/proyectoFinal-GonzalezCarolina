//Array de medicamentos
let medicamentos = JSON.parse(localStorage.getItem("medicacion")) || [];

//Renderizado de medicamentos
let medicacionContainer = document.getElementById("medicacion-container");
function renderMedicamentos(medicamentosArray) {
  medicacionContainer.innerHTML = "";
  medicamentosArray.forEach((medicamento) => {
    const file = document.createElement("div");
    file.innerHTML = `<h3>Nombre: ${medicamento.nombre}</h3>
    <h4>Frecuencia de Toma: Cada ${medicamento.frecuenciaDeToma} horas</h4>
    <h4>Ultima Toma: Hace: ${medicamento.ultimaToma} horas</h4>
    <h4>Stock de Medicamento: ${medicamento.stockDeMedicamento} pastillas</h4>
    <button class="eliminarMedicacion" id="${medicamento.id}">Eliminar</button>`;

    medicacionContainer.appendChild(file);
  });
  eliminarMedicacion();
}
renderMedicamentos(medicamentos);

// Plantilla para crear medicamento
class Medicamento {
  static id = 0;
  constructor(nombre, frecuenciaDeToma, ultimaToma, stockDeMedicamento) {
    this.id = ++Medicamento.id;
    this.nombre = nombre;
    this.frecuenciaDeToma = frecuenciaDeToma;
    this.ultimaToma = ultimaToma;
    this.stockDeMedicamento = stockDeMedicamento;
  }
}

//Agregar nuevo medicamento
let botonNuevoMedicamento = document.getElementById("botonNuevoMedicamento");
let nombreFormulario = document.getElementById("nombreFormulario");
let frecuenciaFormulario = document.getElementById("frecuenciaFormulario");
let ultimaTomaFormulario = document.getElementById("ultimaTomaFormulario");
let stockFormulario = document.getElementById("stockFormulario");

botonNuevoMedicamento.addEventListener("click", medicamentoNuevo);
function medicamentoNuevo() {
  const nombre = nombreFormulario.value.trim();
  const frecuenciaDeToma = parseInt(frecuenciaFormulario.value);
  const ultimaToma = parseInt(ultimaTomaFormulario.value);
  const stockDeMedicamento = parseInt(stockFormulario.value);

  if (
    !nombre ||
    isNaN(frecuenciaDeToma) ||
    isNaN(ultimaToma) ||
    isNaN(stockDeMedicamento)
  )
    return;

  const nuevaMedicacion = new Medicamento(
    nombre,
    frecuenciaDeToma,
    ultimaToma,
    stockDeMedicamento
  );
  medicamentos.push(nuevaMedicacion);
  renderMedicamentos(medicamentos);
  guardarMedicacion();
  Swal.fire({
    title: "Medicamento Agregado",
    icon: "success",
    draggable: true,
  });
}

// Guardar medicación en localStorage
function guardarMedicacion() {
  localStorage.setItem("medicacion", JSON.stringify(medicamentos));
}

// / Al cargar medicamentos existentes, actualiza el contador (Evita repetir IDs al cargar los medicamentos)
if (medicamentos.length > 0) {
  let ultimoId = 0;
  for (const medicamento of medicamentos) {
    if (medicamento.id > ultimoId) {
      ultimoId = medicamento.id;
    }
  }
  Medicamento.id = ultimoId;
}

// Eliminar medicacion
function eliminarMedicacion() {
  let medicacionAEliminar = document.querySelectorAll(".eliminarMedicacion");
  medicacionAEliminar.forEach((button) => {
    button.onclick = (e) => {
      const idMedicacion = e.currentTarget.id;
      medicamentos = medicamentos.filter(
        (medicacion) => medicacion.id != idMedicacion
      );
      renderMedicamentos(medicamentos);
      guardarMedicacion();
      Swal.fire({
        title: "Medicamento Eliminado",
        icon: "success",
        draggable: true,
      });
    };
  });
}
