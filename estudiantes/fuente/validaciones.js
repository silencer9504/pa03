const longitudes = {"codigo":20,"nombres":100,"apellidos":100,"correo":150,"carrera":120};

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

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim())) {
    return 'El correo no es válido.';
  }

  return null;
}

function normalizar(datos) {
  return Object.fromEntries(["codigo","nombres","apellidos","correo","carrera"].map((campo) => [
    campo,
    typeof datos[campo] === 'string' ? datos[campo].trim() : datos[campo]
  ]));
}

module.exports = { validarId, validarDatos, normalizar };
