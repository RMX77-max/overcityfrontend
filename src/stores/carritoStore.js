import { defineStore } from 'pinia'

const CLAVE_CARRITO = 'overcity_carrito_cotizacion'

export const useCarritoStore = defineStore('carritoCotizacion', {
  state: () => ({
    productosCotizacion: [],
  }),
  getters: {
    cantidadTotalProductos: (state) =>
      state.productosCotizacion.reduce((total, producto) => total + producto.cantidad, 0),
    totalCotizacion: (state) =>
      state.productosCotizacion.reduce(
        (total, producto) => total + producto.precio * producto.cantidad,
        0,
      ),
  },
  actions: {
    actualizarDesdeCotizacion(cotizacion) {
      this.productosCotizacion = this.productosCotizacion.map((actual) => {
        const confirmado = cotizacion.productos.find(
          (item) => Number(item.id) === Number(actual.id) && (item.tipo || 'producto') === (actual.tipo || 'producto'),
        )
        return confirmado
          ? { ...actual, ...confirmado, precio: Number(confirmado.precio), cantidad: actual.cantidad, maximoPermitido: Number(confirmado.stock_disponible ?? actual.maximoPermitido ?? 0) }
          : actual
      })
      this.guardarCarritoLocal()
    },
    productoYaExiste(productoId) {
      return this.productosCotizacion.some((producto) => producto.id === productoId)
    },
    agregarProducto(producto) {
      const productoExistente = this.productosCotizacion.find(
        (registro) => registro.id === producto.id && (registro.tipo || 'producto') === 'producto',
      )

      if (productoExistente) {
        productoExistente.cantidad = Math.min(999, productoExistente.cantidad + 1)
        productoExistente.precio = Number(producto.precio)
      } else {
        this.productosCotizacion.push({
          tipo: 'producto',
          id: producto.id,
          nombre: producto.nombre,
          slug: producto.slug,
          marca: producto.marca,
          categoria: producto.categoria,
          precio: Number(producto.precio || 0),
          moneda: producto.moneda || 'Bs',
          imagen:
            producto.imagenes?.find((imagen) => imagen.principal)?.url ||
            producto.imagenes?.[0]?.url ||
            '',
          cantidad: 1,
        })
      }

      this.guardarCarritoLocal()
    },
    agregarCombo(combo, cantidad = 1) {
      const existente = this.productosCotizacion.find((item) => item.tipo === 'combo' && item.id === combo.id)
      const maximoPermitido = Math.max(0, Math.trunc(Number(combo.stock_disponible || 0)))
      const cantidadActual = existente?.cantidad || 0
      const cantidadAgregada = Math.min(Math.max(0, Math.trunc(Number(cantidad) || 0)), Math.max(0, maximoPermitido - cantidadActual))
      if (cantidadAgregada < 1) return 0
      if (existente) existente.cantidad += cantidadAgregada
      else this.productosCotizacion.push({ tipo: 'combo', id: combo.id, nombre: combo.nombre, precio: Number(combo.precio_bs || 0), moneda: 'Bs', imagen: combo.imagen_url || '', componentes: combo.componentes || [], cantidad: cantidadAgregada, maximoPermitido })
      this.guardarCarritoLocal()
      return cantidadAgregada
    },
    quitarProducto(productoId, tipo = 'producto') {
      this.productosCotizacion = this.productosCotizacion.filter(
        (producto) => !(producto.id === productoId && (producto.tipo || 'producto') === tipo),
      )
      this.guardarCarritoLocal()
    },
    aumentarCantidad(productoId) {
      const producto = this.productosCotizacion.find((registro) => registro.id === productoId)
      if (!producto) return

      producto.cantidad = Math.min(999, producto.cantidad + 1)
      this.guardarCarritoLocal()
    },
    disminuirCantidad(productoId) {
      const producto = this.productosCotizacion.find((registro) => registro.id === productoId)
      if (!producto) return

      producto.cantidad -= 1

      if (producto.cantidad <= 0) {
        this.quitarProducto(productoId)
        return
      }

      this.guardarCarritoLocal()
    },
    actualizarCantidad(productoId, cantidad, tipo = 'producto') {
      const producto = this.productosCotizacion.find((registro) => registro.id === productoId && (registro.tipo || 'producto') === tipo)
      const numero = Number(cantidad)
      const maximo = tipo === 'combo' ? Math.max(1, Number(producto?.maximoPermitido || producto?.cantidad || 1)) : 999
      const cantidadValidada = Number.isFinite(numero)
        ? Math.min(maximo, Math.max(1, Math.trunc(numero)))
        : 1

      if (!producto) return
      producto.cantidad = cantidadValidada
      this.guardarCarritoLocal()
    },
    limpiarCarrito() {
      this.productosCotizacion = []
      this.guardarCarritoLocal()
    },
    guardarCarritoLocal() {
      localStorage.setItem(CLAVE_CARRITO, JSON.stringify(this.productosCotizacion))
    },
    cargarCarritoLocal() {
      const carritoGuardado = localStorage.getItem(CLAVE_CARRITO)
      if (!carritoGuardado) return

      try {
        const guardados = JSON.parse(carritoGuardado)
        const ids = new Set()
        this.productosCotizacion = (Array.isArray(guardados) ? guardados : [])
          .filter((producto) => {
            const id = Number(producto?.id)
            const clave = `${producto?.tipo || 'producto'}-${id}`
            if (!Number.isSafeInteger(id) || id < 1 || ids.has(clave)) return false
            ids.add(clave)
            return true
          })
          .slice(0, 100)
          .map((producto) => ({
            ...producto,
            tipo: producto.tipo === 'combo' ? 'combo' : 'producto',
            id: Number(producto.id),
            cantidad: Number.isFinite(Number(producto.cantidad))
              ? Math.min(999, Math.max(1, Math.trunc(Number(producto.cantidad))))
              : 1,
            precio:
              Number.isFinite(Number(producto.precio)) && Number(producto.precio) >= 0
                ? Number(producto.precio)
                : 0,
          }))
      } catch {
        this.productosCotizacion = []
      }
    },
  },
})
