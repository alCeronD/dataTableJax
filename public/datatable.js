import DataTable from "datatables.net-bs4";

export const loadData = (tablaId) => {
  //Recorrer los datos de un json
  fetch('/public/data.json', {
    method: 'GET',
  }).then(
    response => {
      if (!response.ok) {
        throw new Error("Error al cargar los datos");
      }
      return response.json();
    }
  ).then(data => {
    initDatatable(tablaId, data);
  })
    .catch(error => console.error('Error:', error));

}

//Inicializa la tabla
export const initDatatable = (tablaId, data) => {
  const tableId = document.getElementById(tablaId);
  if (tableId) {
    console.log("dentro de if", tableId);
    return new DataTable(tableId, {
      autoWidth: true,
      responsive: true,
      processing: true,
      serverSide: false,
      data: data, // Pasa los datos directamente
      columns: [
        { "data": "NOMBRE" },
        { "data": "APELLIDO" },
        { "data": "EDAD" },
      ],
    });

  } else {
    alert("No se encontraron las tablas");
    return;
  }

}

export default {
  initDatatable,
  loadData
}