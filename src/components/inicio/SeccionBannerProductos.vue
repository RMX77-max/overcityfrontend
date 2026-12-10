<template>
  <section v-if="productos.length || banner?.imagen_url || combos.length" v-revelar="{ efecto: 'subir' }" class="seccion-banner-productos" :class="clasesSeccion">
    <header class="seccion-banner-productos__encabezado">
      <p>{{ etiqueta }}</p>
      <h2>{{ titulo }}</h2>
    </header>

    <div class="seccion-banner-productos__contenido" :class="{ 'seccion-banner-productos__contenido--sin-banner': !banner?.imagen_url && !combos.length }">
      <q-carousel v-if="combos.length" v-model="comboActivoId" animated arrows navigation infinite :autoplay="6500" class="seccion-banner-productos__banner seccion-banner-productos__promos">
        <q-carousel-slide v-for="combo in combos" :key="combo.id" :name="combo.id" class="promo-slide" @click="abrirCombo(combo)">
          <q-img v-if="combo.imagen_url" :src="combo.imagen_url" :alt="combo.nombre" fit="cover" /><div v-else class="promo-slide__sin-imagen"><q-icon name="redeem" size="64px" /></div>
          <div class="promo-slide__texto"><span>Promoción vigente</span><strong>{{ combo.nombre }}</strong><small>Bs {{ formatearNumero(combo.precio_bs) }} · Ver detalles</small></div>
        </q-carousel-slide>
      </q-carousel>
      <router-link v-else-if="banner?.imagen_url" class="seccion-banner-productos__banner seccion-banner-productos__banner--con-imagen" :to="banner?.enlace || enlaceBanner"><img :src="banner.imagen_url" :alt="banner.titulo || tituloBanner" /></router-link>

      <div v-if="productos.length" class="seccion-banner-productos__productos">
        <TarjetaProducto
          v-for="(producto, indice) in productos"
          :key="producto.id"
          v-revelar="{ efecto: 'subir', retraso: 90 + indice * 70 }"
          :producto="producto"
        />
      </div>

      <div v-else class="estado-catalogo">
        <q-icon name="inventory_2" size="44px" />
        <span>No hay productos para esta seccion.</span>
      </div>
    </div>
    <q-dialog v-model="mostrarDetalleCombo">
      <q-card v-if="comboSeleccionado" class="promo-detalle">
        <q-card-section class="promo-detalle__cabecera">
          <div class="promo-detalle__titulo">
            <span><q-icon name="local_offer" /> Promoción disponible</span>
            <h2>{{ comboSeleccionado.nombre }}</h2>
            <p v-if="comboSeleccionado.descripcion">{{ comboSeleccionado.descripcion }}</p>
          </div>
          <q-btn class="promo-detalle__cerrar" flat round icon="close" aria-label="Cerrar" v-close-popup />
        </q-card-section>

        <q-card-section class="promo-detalle__cuerpo">
          <div class="promo-detalle__imagen">
            <q-img v-if="comboSeleccionado.imagen_url" :src="comboSeleccionado.imagen_url" :alt="comboSeleccionado.nombre" fit="contain" />
            <div v-else class="promo-detalle__sin-imagen"><q-icon name="redeem" size="76px" /><span>Promoción OverCity</span></div>
            <span class="promo-detalle__distintivo">Combo especial</span>
          </div>

          <div class="promo-detalle__info">
            <div class="promo-detalle__seccion-titulo">
              <div><span>Contenido de la promoción</span><h3>Productos incluidos</h3></div>
              <q-icon name="inventory_2" />
            </div>
            <ul>
              <li v-for="(item, indice) in comboSeleccionado.componentes" :key="item.producto_id">
                <span class="promo-detalle__numero">{{ String(indice + 1).padStart(2, '0') }}</span>
                <div><strong>{{ item.producto }}</strong><small>{{ item.marca || item.categoria }}</small></div>
                <q-icon name="check_circle" />
              </li>
            </ul>
            <div class="promo-detalle__precio">
              <div><span>Precio promocional</span><small>Por todos los productos incluidos</small></div>
              <strong>Bs {{ formatearNumero(comboSeleccionado.precio_bs) }}</strong>
              <span class="promo-detalle__stock"><q-icon name="verified" /> {{ comboSeleccionado.stock_disponible }} disponible(s)</span>
            </div>
          </div>
        </q-card-section>

        <q-card-actions class="promo-detalle__acciones">
          <span><q-icon name="info" /> El carrito no reserva inventario.</span>
          <div><q-btn flat no-caps label="Cerrar" v-close-popup /><q-btn unelevated no-caps color="primary" icon="add_shopping_cart" label="Agregar al carrito" @click="agregarCombo" /></div>
        </q-card-actions>
      </q-card>
    </q-dialog>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import TarjetaProducto from 'components/catalogo/TarjetaProducto.vue'
import { useCarritoStore } from 'src/stores/carritoStore'

const props = defineProps({
  etiqueta: { type: String, default: 'Seccion' },
  titulo: { type: String, required: true },
  productos: { type: Array, default: () => [] },
  variante: { type: String, default: 'normal' },
  etiquetaBanner: { type: String, default: 'Banner de seccion' },
  tituloBanner: { type: String, default: 'Espacio para banner' },
  descripcionBanner: { type: String, default: 'Aqui ira una imagen promocional relacionada con esta seccion.' },
  enlaceBanner: { type: String, default: '/catalogo' },
  iconoBanner: { type: String, default: 'panorama' },
  banner: { type: Object, default: null },
  combos: { type: Array, default: () => [] },
})

const $q = useQuasar(); const carritoStore = useCarritoStore(); const comboActivoId = ref(null); const comboSeleccionado = ref(null); const mostrarDetalleCombo = ref(false)
watch(() => props.combos, (combos) => { comboActivoId.value = combos[0]?.id ?? null }, { immediate: true })

const clasesSeccion = computed(() => ({
  'seccion-banner-productos--compacta': props.variante === 'compacta',
  'seccion-banner-productos--ancha': props.variante === 'ancha',
}))
function formatearNumero(valor){return new Intl.NumberFormat('es-BO',{maximumFractionDigits:0}).format(Math.ceil(Number(valor||0)))}
function abrirCombo(combo){comboSeleccionado.value=combo;mostrarDetalleCombo.value=true}
function agregarCombo(){const n=carritoStore.agregarCombo(comboSeleccionado.value,1);$q.notify({type:n?'positive':'warning',message:n?'Combo agregado al carrito':'No hay más unidades disponibles'});if(n)mostrarDetalleCombo.value=false}
</script>

<style scoped>
.seccion-banner-productos__promos{height:auto;min-height:100%;cursor:pointer;background:#171923}.promo-slide{padding:0;min-height:100%}.promo-slide .q-img,.promo-slide__sin-imagen{width:100%;height:100%;min-height:420px}.promo-slide__sin-imagen{display:grid;place-items:center;color:#ff8f2d}.promo-slide__texto{position:absolute;inset:auto 0 0;display:grid;gap:3px;padding:50px 20px 20px;color:#fff;background:linear-gradient(transparent,rgba(10,12,22,.94))}.promo-slide__texto span{color:#ff8f2d;font-size:11px;font-weight:900;text-transform:uppercase}.promo-slide__texto strong{font-size:24px}

.promo-detalle{width:min(960px,calc(100vw - 28px));max-width:960px;overflow:hidden;color:#171923;border:1px solid rgba(255,153,51,.28);border-radius:16px;background:#f7f7f8;box-shadow:0 30px 90px rgba(4,6,12,.42)}
.promo-detalle__cabecera{position:relative;display:flex;align-items:flex-start;justify-content:space-between;min-height:136px;padding:26px 30px;color:#fff;background:linear-gradient(125deg,#15171d 0%,#24262e 68%,#4b2a0d 100%)}
.promo-detalle__cabecera::after{position:absolute;right:72px;bottom:-48px;width:180px;height:180px;border:1px solid rgba(255,153,51,.18);border-radius:50%;content:''}
.promo-detalle__titulo{position:relative;z-index:1;display:grid;gap:5px}
.promo-detalle__titulo>span{display:flex;align-items:center;gap:7px;color:#ff9933;font-size:11px;font-weight:900;letter-spacing:.12em;text-transform:uppercase}
.promo-detalle__titulo h2{margin:0;color:#fff;font-size:32px;line-height:1.1;font-weight:900}
.promo-detalle__titulo p{max-width:620px;margin:2px 0 0;color:#c9cbd2;font-size:14px}
.promo-detalle__cerrar{z-index:2;color:#fff;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18)}
.promo-detalle__cuerpo{display:grid;grid-template-columns:minmax(280px,390px) 1fr;gap:26px;padding:26px 30px}
.promo-detalle__imagen{position:relative;display:grid;min-height:350px;overflow:hidden;place-items:center;border:1px solid #e3e4e7;border-radius:13px;background:#fff}
.promo-detalle__imagen .q-img{width:100%;height:100%}
.promo-detalle__distintivo{position:absolute;top:14px;left:14px;padding:7px 11px;color:#1d1d1b;border-radius:999px;background:#ff9933;font-size:11px;font-weight:900;text-transform:uppercase;box-shadow:0 7px 18px rgba(22,23,29,.18)}
.promo-detalle__sin-imagen{display:grid;place-items:center;gap:10px;color:#ff8f2d;font-weight:900}
.promo-detalle__info{display:flex;min-width:0;flex-direction:column}
.promo-detalle__seccion-titulo{display:flex;align-items:center;justify-content:space-between;padding-bottom:14px;border-bottom:2px solid #e6e7ea}
.promo-detalle__seccion-titulo span{color:#8a8e98;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.promo-detalle__seccion-titulo h3{margin:3px 0 0;color:#171923;font-size:24px}
.promo-detalle__seccion-titulo>.q-icon{color:#ff8f2d;font-size:27px}
.promo-detalle__info ul{display:grid;gap:0;margin:0;padding:0;list-style:none}
.promo-detalle__info li{display:grid;grid-template-columns:34px 1fr auto;align-items:center;gap:10px;min-height:66px;padding:10px 3px;border-bottom:1px solid #e3e4e7}
.promo-detalle__info li div{display:grid;gap:2px;min-width:0}
.promo-detalle__info li strong{overflow:hidden;color:#171923;font-size:14px;text-overflow:ellipsis;white-space:nowrap}
.promo-detalle__info li small{color:#737987}
.promo-detalle__info li>.q-icon{color:#22a85a;font-size:20px}
.promo-detalle__numero{display:grid;width:30px;height:30px;place-items:center;color:#9a4d00;border-radius:8px;background:#fff0e2;font-size:11px;font-weight:900}
.promo-detalle__precio{display:grid;grid-template-columns:1fr auto;align-items:center;gap:5px 18px;margin-top:auto;padding:17px 18px;color:#fff;border-radius:12px;background:linear-gradient(135deg,#24262e,#15171d)}
.promo-detalle__precio div{display:grid;gap:2px}
.promo-detalle__precio div span{color:#ffb66d;font-size:12px;font-weight:900;text-transform:uppercase}
.promo-detalle__precio div small{color:#b9bbc2}
.promo-detalle__precio>strong{color:#ff9933;font-size:30px;line-height:1;font-weight:950}
.promo-detalle__stock{grid-column:1/-1;display:flex;align-items:center;gap:5px;color:#a9e7bd;font-size:12px}
.promo-detalle__acciones{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 30px;border-top:1px solid #dedfe3;background:#fff}
.promo-detalle__acciones>span{display:flex;align-items:center;gap:6px;color:#7b808b;font-size:12px}
.promo-detalle__acciones>div{display:flex;gap:8px}
.promo-detalle__acciones .q-btn--unelevated{min-height:43px;padding:0 18px;color:#171923;font-weight:900}

@media(max-width:700px){.promo-slide .q-img,.promo-slide__sin-imagen{min-height:300px}.promo-detalle{width:calc(100vw - 18px);max-height:92vh;border-radius:13px}.promo-detalle__cabecera{min-height:auto;padding:20px}.promo-detalle__titulo h2{font-size:25px}.promo-detalle__cuerpo{grid-template-columns:1fr;gap:18px;max-height:calc(92vh - 210px);overflow-y:auto;padding:18px}.promo-detalle__imagen{min-height:240px;max-height:300px}.promo-detalle__precio{margin-top:18px}.promo-detalle__acciones{align-items:stretch;flex-direction:column;padding:12px 18px}.promo-detalle__acciones>span{display:none}.promo-detalle__acciones>div{display:grid;grid-template-columns:auto 1fr}.promo-detalle__acciones .q-btn--unelevated{width:100%}}
</style>
