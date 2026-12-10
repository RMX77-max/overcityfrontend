<template>
  <section v-if="combos.length" class="combos-publicos">
    <header class="combos-publicos__encabezado">
      <div>
        <span>Promociones vigentes</span>
        <h2>Combos disponibles</h2>
      </div>
      <p>Productos seleccionados a un precio especial.</p>
    </header>

    <div class="combos-publicos__rejilla">
      <article v-for="combo in combos" :key="combo.id" class="combo-publico">
        <div class="combo-publico__imagen">
          <q-img v-if="combo.imagen_url" :src="combo.imagen_url" :alt="combo.nombre" fit="contain" />
          <q-icon v-else name="redeem" size="64px" />
        </div>
        <div class="combo-publico__contenido">
          <div class="combo-publico__titulo">
            <div>
              <span>{{ combo.sucursal }}</span>
              <h3>{{ combo.nombre }}</h3>
            </div>
            <q-badge color="positive" :label="`${combo.stock_disponible} disponible(s)`" />
          </div>
          <p v-if="combo.descripcion">{{ combo.descripcion }}</p>
          <ul>
            <li v-for="componente in combo.componentes" :key="componente.producto_id">
              <strong>{{ componente.producto }}</strong>
              <span>{{ componente.marca || componente.categoria }}</span>
            </li>
          </ul>
          <div class="combo-publico__precio">
            <div>
              <span>Precio combo</span>
              <strong>Bs {{ formatearNumero(combo.precio_bs) }}</strong>
            </div>
            <small v-if="combo.ahorro_bs > 0">Ahorras Bs {{ formatearNumero(combo.ahorro_bs) }}</small>
          </div>
          <q-btn unelevated color="primary" icon="add_shopping_cart" label="Agregar al carrito" :disable="combo.stock_disponible < 1" @click="agregarCombo(combo)" />
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { useQuasar } from 'quasar'
import { useCarritoStore } from 'src/stores/carritoStore'

defineProps({
  combos: { type: Array, default: () => [] },
  numeroWhatsapp: { type: String, default: '' },
})
const $q = useQuasar()
const carritoStore = useCarritoStore()

function formatearNumero(valor) {
  return new Intl.NumberFormat('es-BO', { maximumFractionDigits: 0 }).format(Math.ceil(Number(valor || 0)))
}

function agregarCombo(combo) {
  const agregados = carritoStore.agregarCombo(combo, 1)
  $q.notify({ type: agregados ? 'positive' : 'warning', message: agregados ? 'Combo agregado al carrito' : 'No hay más unidades disponibles para este combo' })
}
</script>

<style scoped>
.combos-publicos { width: min(1400px, calc(100% - 48px)); margin: 0 auto 22px; }
.combos-publicos__encabezado { display: flex; align-items: end; justify-content: space-between; gap: 20px; margin-bottom: 14px; }
.combos-publicos__encabezado span { color: #19d84f; font-size: 12px; font-weight: 850; letter-spacing: .12em; text-transform: uppercase; }
.combos-publicos__encabezado h2 { margin: 3px 0 0; color: #f8fafc; font-size: 26px; }
.combos-publicos__encabezado p { margin: 0; color: #a1a8b8; }
.combos-publicos__rejilla { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr)); gap: 14px; }
.combo-publico { display: grid; grid-template-columns: minmax(140px, .8fr) minmax(220px, 1.2fr); overflow: hidden; border: 1px solid #2d3140; border-radius: 12px; background: #171923; }
.combo-publico__imagen { display: grid; height: 320px; min-height: 0; place-items: center; background: #202330; color: #5cf07f; }
.combo-publico__imagen .q-img { width: 100%; height: 100%; }
.combo-publico__contenido { display: grid; align-content: start; gap: 12px; min-width: 0; padding: 16px; }
.combo-publico__titulo { display: flex; justify-content: space-between; gap: 10px; }
.combo-publico__titulo span, .combo-publico__precio span, .combo-publico__contenido p { color: #a1a8b8; font-size: 12px; }
.combo-publico h3 { margin: 3px 0 0; color: #f8fafc; font-size: 20px; line-height: 1.15; }
.combo-publico__contenido p { margin: 0; }
.combo-publico ul { display: grid; gap: 6px; margin: 0; padding: 10px 0; border-block: 1px solid #2d3140; list-style: none; }
.combo-publico li { display: flex; justify-content: space-between; gap: 10px; color: #f8fafc; font-size: 12px; }
.combo-publico li span { color: #a1a8b8; text-align: right; }
.combo-publico__precio { display: flex; align-items: end; justify-content: space-between; gap: 12px; }
.combo-publico__precio span { display: block; }
.combo-publico__precio strong { color: #19d84f; font-size: 23px; }
.combo-publico__precio small { color: #5cf07f; }
@media (max-width: 700px) {
  .combos-publicos { width: calc(100% - 24px); }
  .combos-publicos__encabezado { align-items: flex-start; flex-direction: column; gap: 5px; }
  .combo-publico { grid-template-columns: 1fr; }
  .combo-publico__imagen { height: 220px; }
}
</style>
