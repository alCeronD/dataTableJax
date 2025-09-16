import title from '/public/title.html?raw';
import table from '/public/table.html?raw';
import { initDatatable, loadData } from './datatable';

export const mainHtml = (elementId) => {

  //Función auto ejecutable
  (() => {
    const app = document.querySelector(elementId);
    //Div title
    const div = document.createElement('div');
    div.setAttribute('class', 'div');
    div.innerHTML = title;

    app.appendChild(div);

    //Div table
    const tableDiv = document.createElement('div');
    tableDiv.setAttribute('class', 'infoTable');
    tableDiv.innerHTML = table;
    app.appendChild(tableDiv);


    //accede a la primera tabla
    let tabla = document.querySelector('table');
    tabla.setAttribute('id', 'myTabla');
    let tablaId = tabla.id;
    loadData(tablaId);

  })();
}


export default {
  mainHtml,
}