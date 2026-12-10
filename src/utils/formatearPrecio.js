export function formatearPrecio(valor, moneda = 'Bs') {
  const numero = Math.ceil(Number(valor || 0))

  return `${moneda} ${new Intl.NumberFormat('es-BO', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numero)}`
}
