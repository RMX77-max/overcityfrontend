<template>
  <article class="item-carrito">
    <ImagenProducto :imagen-url="producto.imagen" :texto-alternativo="producto.nombre" proporcion="1 / 1" />

    <div class="item-carrito__detalle">
      <span v-if="producto.tipo === 'combo'" class="item-carrito__tipo">Combo</span>
      <h3>{{ producto.nombre }}</h3>
      <p v-if="producto.tipo === 'combo'">{{ producto.componentes?.length || 0 }} productos incluidos</p>
      <details v-if="producto.tipo === 'combo' && producto.componentes?.length"><summary>Ver contenido</summary><span v-for="item in producto.componentes" :key="item.producto_id">{{ item.producto }}</span></details>
      <p v-else>{{ producto.marca?.nombre }} · {{ formatearPrecio(producto.precio, producto.moneda) }}</p>
    </div>

    <div class="item-carrito__campo-cantidad"><span>Cantidad</span><q-input :model-value="producto.cantidad" dense outlined type="number" min="1" class="item-carrito__cantidad" :max="producto.tipo === 'combo' ? producto.maximoPermitido : undefined" @update:model-value="$emit('actualizar-cantidad', producto.id, Number($event), producto.tipo || 'producto')" /><small v-if="producto.tipo === 'combo'">Máximo: {{ producto.maximoPermitido }}</small></div>

    <div class="item-carrito__subtotal"><span>Subtotal</span><strong>{{ formatearPrecio(producto.precio * producto.cantidad, producto.moneda) }}</strong></div>

    <q-btn flat round color="negative" icon="delete" @click="$emit('quitar-producto', producto.id, producto.tipo || 'producto')">
      <q-tooltip>Quitar producto</q-tooltip>
    </q-btn>
  </article>
</template>

<script setup>
import ImagenProducto from 'components/catalogo/ImagenProducto.vue'
import { useFormatoMoneda } from 'src/composables/useFormatoMoneda'
import 'src/css/components/carrito.css'

defineProps({
  producto: { type: Object, required: true },
})

defineEmits(['actualizar-cantidad', 'quitar-producto'])

const { formatearPrecio } = useFormatoMoneda()
</script>
