<template>
  <q-page class="pagina-inicio pagina-inicio--overcity">
    <q-inner-loading :showing="catalogoStore.cargando" color="primary" />

    <BannerPromocional :banners="bannersPrincipales" />

    <SeccionBannerProductos
      etiqueta="Promo semanal"
      titulo="Campañas destacadas"
      :productos="productosOfertas"
      etiqueta-banner="Promocion editable"
      titulo-banner="Ofertas con presencia premium"
      descripcion-banner="Espacio principal para temporadas, marcas o combos seleccionados por marketing."
      icono-banner="local_offer"
      variante="compacta"
      :banner="bannerOfertas"
      :combos="combos"
    />

    <section v-revelar="{ efecto: 'subir' }" class="seccion-contenido over-editorial-home">
      <div v-revelar="{ efecto: 'subir', retraso: 80 }" class="seccion-contenido__encabezado">
        <div>
          <p>Experiencia OverCity</p>
          <h2>Compra tecnologia con criterio gamer</h2>
        </div>
      </div>

      <div class="over-editorial-home__grid">
        <article
          v-for="(bloque, indice) in bloquesEditoriales"
          :key="bloque.titulo"
          v-revelar="{ efecto: 'subir', retraso: 110 + indice * 70 }"
          class="over-editorial-home__item"
        >
          <q-icon :name="bloque.icono" size="26px" />
          <strong>{{ bloque.titulo }}</strong>
          <span>{{ bloque.descripcion }}</span>
        </article>
      </div>
    </section>

    <SeccionProductosPopulares
      etiqueta="Mas vendidos"
      titulo="Productos con alta rotacion"
      :productos="productosMasVendidos"
    />

    <SeccionCategorias
      etiqueta="Componentes"
      titulo="Arma, mejora o completa tu setup"
      :categorias="categoriasInicio"
    />

    <DirectorioSucursales :sucursales="sucursalesContacto" compacto />
  </q-page>
</template>

<script setup>
import { useMeta } from 'quasar'
import { computed, onMounted, ref } from 'vue'
import BannerPromocional from 'components/inicio/BannerPromocional.vue'
import SeccionBannerProductos from 'components/inicio/SeccionBannerProductos.vue'
import SeccionCategorias from 'components/inicio/SeccionCategorias.vue'
import SeccionProductosPopulares from 'components/inicio/SeccionProductosPopulares.vue'
import DirectorioSucursales from 'components/contacto/DirectorioSucursales.vue'
import { obtenerCombosPublicos } from 'src/services/api/combosServicio'
import { useCatalogoStore } from 'src/stores/catalogoStore'
import { sucursalesContacto } from 'src/data/sucursalesContacto'
import 'src/css/pages/inicio.css'
import 'src/css/comercial.css'

useMeta({
  title: 'OverCity | Catalogo tecnologico',
  meta: {
    description: {
      name: 'description',
      content: 'Catalogo de productos tecnologicos con cotizacion por WhatsApp.',
    },
  },
})

const catalogoStore = useCatalogoStore()
const combos = ref([])

const bloquesEditoriales = [
  {
    titulo: 'Setup gamer serio',
    descripcion: 'Componentes y perifericos pensados para rendimiento, estilo y disponibilidad real.',
    icono: 'sports_esports',
  },
  {
    titulo: 'Promos curadas',
    descripcion: 'Campañas por temporada, marcas fuertes y ofertas visibles desde el primer scroll.',
    icono: 'local_offer',
  },
  {
    titulo: 'Cotizacion directa',
    descripcion: 'Productos listos para consultar por WhatsApp sin friccion en el recorrido.',
    icono: 'chat',
  },
]

function bannersPorUbicacion(ubicacion) {
  return catalogoStore.banners
    .filter((banner) => banner.ubicacion === ubicacion)
    .sort((a, b) => Number(a.orden || 0) - Number(b.orden || 0))
}

const bannersPrincipales = computed(() => bannersPorUbicacion('principal'))
const bannerOfertas = computed(() => bannersPorUbicacion('ofertas')[0] || null)
const categoriasInicio = computed(() => catalogoStore.categoriasDestacadas.slice(0, 8))
const productosDisponibles = computed(() =>
  catalogoStore.productos.filter((producto) => producto.stock_publico?.disponible),
)
const productosOfertas = computed(() => {
  const ofertas = catalogoStore.ofertas.slice(0, 3)

  if (ofertas.length) return ofertas

  return productosDisponibles.value.slice(0, 3)
})
const productosMasVendidos = computed(() => {
  const destacados = catalogoStore.productosPopulares.slice(0, 8)

  if (destacados.length) return destacados

  return productosDisponibles.value.slice(3, 11)
})

onMounted(async () => {
  try {
    combos.value = await obtenerCombosPublicos()
  } catch {
    combos.value = []
  }
})
</script>
