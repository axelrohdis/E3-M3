function calcularPropina(monto, porcentaje) {
  const propina = monto * (porcentaje / 100);
  return propina;
}

const totalConsumoString = prompt("Ingresa el Valor Total de Consumo de la cuenta")
const porcentajePropinaString = prompt("Ingresa el porcentaje de propina que deseas dejar")

const totalConsumo = parseFloat(totalConsumoString);
const porcentajePropina = parseFloat(porcentajePropinaString);

const montoPropina = calcularPropina(totalConsumo, porcentajePropina);
const totalPagar = totalConsumo + montoPropina;

console.log("--- Resumen de la Cuenta ---");
console.log("Monto de la cuenta: $" + totalConsumo);
console.log("Propina (" + porcentajePropina + "%): $" + montoPropina);
console.log("Total a pagar: $" + totalPagar);