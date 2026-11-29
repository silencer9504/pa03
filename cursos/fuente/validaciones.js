const longitudes = {"codigo":20,"nombre":120,"docente":150};

function validarId(valor) {
  return /^[1-9]\d*$/.test(String(valor)) && Number(valor) <= 2147483647;
}

function validarDatos(datos) {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    return 'Envía los datos en un objeto JSON.';
  }

  for (const [campo, limite] of Object.entries(longitudes)) {
    if (typeof datos[campo] !== 'string' || !datos[campo].trim()) {
      return 'El campo ' + campo + ' es obligatorio y debe ser texto.';
    }
    if (datos[campo].trim().length > limite) {
      return 'El campo ' + campo + ' admite hasta ' + limite + ' caracteres.';
    }
  }

  if (!Number.isInteger(datos.creditos) || datos.creditos <= 0 || datos.creditos > 32767) {
    return 'Los créditos deben ser un entero entre 1 y 32767.';
  }

  return null;
}

function normalizar(datos) {
  return Object.fromEntries(["codigo","nombre","creditos","docente"].map((campo) => [
    campo,
    typeof datos[campo] === 'string' ? datos[campo].trim() : datos[campo]
  ]));
}

module.exports = { validarId, validarDatos, normalizar };
