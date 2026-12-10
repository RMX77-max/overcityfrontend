import { agregarSitioCatalogo, clienteApi } from './clienteApi'

export async function obtenerCombosPublicos() {
  const respuesta = await clienteApi.get(agregarSitioCatalogo('/public/combos'))
  return Array.isArray(respuesta) ? respuesta : []
}
