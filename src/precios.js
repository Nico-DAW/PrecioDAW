/**
 * Calcula el precio final aplicando un porcentaje de impuestos.
 * @param {number} base Importe base sin impuestos.
 * @param {number} [iva=21] Porcentaje de impuesto (por defecto, 21).
 * @returns {number} Importe total redondeado a dos decimales.
 */
function calcularConImpuestos(base, iva = 21) {
  if (base < 0 || iva < 0) {
    throw new RangeError('El importe base y el impuesto no pueden ser negativos');
  }
  const total = base * (1 + iva / 100);
  return Number(total.toFixed(2));
}

/**
 * Aplica un porcentaje de descuento sobre un importe base.
 * @param {number} importe Importe inicial.
 * @param {number} [descuento=0] Porcentaje de descuento (por defecto, 0).
 * @returns {number} Importe tras aplicar el descuento, redondeado a dos decimales.
 */
function aplicarDescuento(importe, descuento = 0) {
  if (importe < 0 || descuento < 0 || descuento > 100) {
    throw new RangeError('Valores de importe o descuento no válidos');
  }
  const conDescuento = importe * (1 - descuento / 100);
  return Number(conDescuento.toFixed(2));
}

module.exports = {
  calcularConImpuestos,
  aplicarDescuento,
};
