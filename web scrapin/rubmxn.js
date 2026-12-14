const fs = require('fs');
const path = require('path');

function obtenerPrecioDivisa(rutaArchivo, parDivisa) {
  try {
    const contenidoHtml = fs.readFileSync(rutaArchivo, 'utf-8');

    const textoLimpio = contenidoHtml
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const divisaEscapada = parDivisa.replace('/', '\\/');
    const regex = new RegExp(`${divisaEscapada}[^0-9]{0,50}([0-9]+[.,][0-9]+)`, 'i');
    const coincidencia = textoLimpio.match(regex);

    if (coincidencia && coincidencia[1]) {
      const precio = parseFloat(coincidencia[1].replace(',', '.'));
      console.log(` Divisa encontrada: ${parDivisa}`);
      console.log(` Precio del día: $ ${precio} pesos`);
      return precio;
    } else {
      console.log(` No se encontró un precio asociado a "${parDivisa}" en el archivo.`);
      return null;
    }

  } catch (error) {
    console.error(' Error al leer el archivo:', error.message);
    return null;
  }
}

const rutaCompleta = path.join(
  'C:\\Users\\DELL I5 10TH\\Documents\\9no semestre telematica\\Apps distribuidas\\web scrapin'
  , 'rub.txt'
);

obtenerPrecioDivisa(rutaCompleta, 'RUB/MXN');