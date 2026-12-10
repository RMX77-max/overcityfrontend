<template>
  <article
    class="tarjeta-producto"
    role="link"
    tabindex="0"
    :aria-label="`Ver detalle de ${producto.nombre}`"
    @click="abrirDetalle"
    @keydown.enter="abrirDetalle"
    @keydown.space.prevent="abrirDetalle"
  >
    <div class="tarjeta-producto__imagen">
      <div class="tarjeta-producto__badges">
        <span v-if="producto.en_oferta" class="tarjeta-producto__badge tarjeta-producto__badge--oferta">
          Oferta
        </span>
        <span v-if="producto.destacado" class="tarjeta-producto__badge tarjeta-producto__badge--nuevo">
          Popular
        </span>
      </div>

      <ImagenProducto
        :imagen-url="imagenPrincipal"
        :texto-alternativo="producto.nombre"
        proporcion="5 / 4"
      />

      <div class="tarjeta-producto__overlay">
        <span>Ver producto</span>
      </div>
    </div>

    <div class="tarjeta-producto__contenido">
      <div class="tarjeta-producto__meta">
        <span class="tarjeta-producto__marca">{{ producto.marca?.nombre || 'Marca por confirmar' }}</span>
        <EstadoProducto :stock-publico="producto.stock_publico" />
      </div>

      <h3>{{ producto.nombre }}</h3>
      <div class="tarjeta-producto__compra">
        <div>
          <span>Precio</span>
          <strong>{{ formatearPrecio(producto.precio, producto.moneda) }}</strong>
        </div>
        <button class="tarjeta-producto__boton-carrito" type="button" @click.stop="agregarProducto">
          <q-icon name="add_shopping_cart" size="22px" />
          <span>Agregar</span>
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
import ImagenProducto from './ImagenProducto.vue'
import EstadoProducto from './EstadoProducto.vue'
import { useCarritoStore } from 'src/stores/carritoStore'
import { useFormatoMoneda } from 'src/composables/useFormatoMoneda'
import 'src/css/components/tarjeta-producto.css'
import 'src/css/comercial.css'

const props = defineProps({
  producto: { type: Object, required: true },
})

const $q = useQuasar()
const router = useRouter()
const carritoStore = useCarritoStore()
const { formatearPrecio } = useFormatoMoneda()

const imagenPrincipal = computed(
  () => props.producto.imagenes?.find((imagen) => imagen.principal)?.url || props.producto.imagenes?.[0]?.url || '',
)

function agregarProducto() {
  carritoStore.agregarProducto(props.producto)
  $q.notify({ type: 'positive', message: 'Producto agregado a la cotizacion' })
}

function abrirDetalle() {
  router.push(`/producto/${props.producto.slug}`)
}
</script>
