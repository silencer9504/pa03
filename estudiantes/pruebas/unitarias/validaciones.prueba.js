const { validarId, validarDatos, normalizar } = require('../../fuente/validaciones');
const datos = {"codigo":"PRU001","nombres":"Ana","apellidos":"Torres","correo":"ana@utxyz.edu.pe","carrera":"Ingeniería de Sistemas"};

describe('Validaciones de estudiantes', () => {
  test.each(['1', '2147483647'])('acepta el ID %s', (id) => {
    expect(validarId(id)).toBe(true);
  });

  test.each(['0', '-1', '1.5', 'abc', '2147483648', '1 OR 1=1', '01', '1e3'])('rechaza el ID %s', (id) => {
    expect(validarId(id)).toBe(false);
  });

  test('acepta datos completos', () => {
    expect(validarDatos(datos)).toBeNull();
  });

  test.each([null, undefined, [], 'texto', 12])('rechaza cuerpos que no son objetos: %p', (cuerpo) => {
    expect(validarDatos(cuerpo)).toBeTruthy();
  });

  test.each(["codigo","nombres","apellidos","correo","carrera"])('exige el campo %s', (campo) => {
    const incompletos = { ...datos };
    delete incompletos[campo];
    expect(validarDatos(incompletos)).toBeTruthy();
  });

  test.each(["codigo","nombres","apellidos","correo","carrera"])('rechaza texto vacío y tipos inválidos en %s', (campo) => {
    for (const valor of ['', '   ', null, 42, {}]) {
      expect(validarDatos({ ...datos, [campo]: valor })).toBeTruthy();
    }
  });

  test.each([["codigo",20],["nombres",100],["apellidos",100],["correo",150],["carrera",120]])('comprueba el límite de %s', (campo, limite) => {
    expect(validarDatos({ ...datos, [campo]: 'a'.repeat(limite + 1) })).toBeTruthy();
  });

  test.each(['ana', 'ana@', '@universidad.pe', 'ana @universidad.pe', 'ana@universidad'])('rechaza el correo %s', (correo) => {
    expect(validarDatos({ ...datos, correo })).toBe('El correo no es válido.');
  });

  test('recorta texto e ignora campos adicionales', () => {
    expect(normalizar({ ...datos, codigo: '  PRU001  ', id: 900, adicional: true })).toEqual(datos);
  });
});
