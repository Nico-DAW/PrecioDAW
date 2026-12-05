/**
 * Redondea un número a dos decimales evitando errores típicos de coma flotante
 * en casos límite como 1.005 o decimales no exactos en binario.
 * @param {number} valor Cantidad numérica a redondear.
 * @returns {number} Valor redondeado a dos decimales.
 */
function redondearDosDecimales(valor) {
  if (!Number.isFinite(valor)) {
    throw new TypeError('El valor a redondear debe ser un número finito');
  }
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}
//Primer cambio
//Segundo cambio
//HEAD feature/conlicto - Cambio busca conflicto solucionado
/**
 * Calcula el precio final aplicando un porcentaje de impuestos.
 * @param {number} base Importe base sin impuestos.
 * @param {number} [iva=21] Porcentaje de impuesto (por defecto, 21).
 * @returns {number} Importe total redondeado a dos decimales.
 * @throws {RangeError} Si el importe base o el impuesto son negativos.
 */
function calcularConImpuestos(base, iva = 5) {
  if (base < 0 || iva < 0) {
    throw new RangeError('El importe base y el impuesto no pueden ser negativos');
  }
  const total = base * (1 + iva / 100);
  return redondearDosDecimales(total);
}

/**
 * Aplica un porcentaje de descuento sobre un importe base.
 * @param {number} importe Importe inicial.
 * @param {number} [descuento=0] Porcentaje de descuento (por defecto, 0).
 * @returns {number} Importe tras aplicar el descuento, redondeado a dos decimales.
 * @throws {RangeError} Si el importe es negativo o el descuento está fuera de [0, 100].
 */
function aplicarDescuento(importe, descuento = 0) {
  if (importe < 0 || descuento < 0 || descuento > 100) {
    throw new RangeError('Valores de importe o descuento no válidos');
  }
  if (descuento === 100) {
    return 0;
  }
  const conDescuento = importe * (1 - descuento / 100);
  return redondearDosDecimales(conDescuento);
}

module.exports = {
  calcularConImpuestos,
  aplicarDescuento,
};
