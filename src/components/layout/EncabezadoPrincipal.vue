<template>
  <q-header class="encabezado-overcity">
    <q-toolbar class="encabezado-overcity__barra">
      <q-btn
        flat
        dense
        round
        icon="menu"
        class="encabezado-overcity__menu lt-md"
        @click="$emit('abrir-menu')"
      />

      <router-link to="/" class="encabezado-overcity__marca" :aria-label="configuracion?.nombre_tienda || 'OverCity'">
        <img
          class="encabezado-overcity__logo"
          :src="configuracion?.logo_url || logoOvercity"
          :alt="`${configuracion?.nombre_tienda || 'OverCity'} logo`"
        />
      </router-link>

      <nav class="encabezado-overcity__nav gt-sm" aria-label="Navegacion principal">
        <router-link class="encabezado-overcity__nav-link" to="/">Inicio</router-link>

        <div class="encabezado-overcity__tienda">
          <router-link class="encabezado-overcity__nav-link" to="/catalogo">Tienda</router-link>

          <div class="encabezado-overcity__mega" aria-label="Categorias de tienda">
            <section
              v-for="seccion in seccionesTienda"
              :key="seccion.titulo"
              class="encabezado-overcity__mega-seccion"
            >
              <p class="encabezado-overcity__mega-titulo">{{ seccion.titulo }}</p>

              <div class="encabezado-overcity__mega-columnas">
                <div
                  v-for="(columna, indiceColumna) in seccion.columnas"
                  :key="`${seccion.titulo}-${indiceColumna}`"
                  class="encabezado-overcity__mega-columna"
                >
                  <template v-for="entrada in columna" :key="entrada.nombre">
                    <p v-if="entrada.tipo === 'subtitulo'" class="encabezado-overcity__mega-subtitulo">
                      {{ entrada.nombre }}
                    </p>

                    <router-link v-else class="encabezado-overcity__mega-item" :to="entrada.enlace">
                      <img class="encabezado-overcity__mega-icono" :src="entrada.icono" :alt="''" loading="lazy" />
                      <span>{{ entrada.nombre }}</span>
                    </router-link>
                  </template>
                </div>
              </div>
            </section>
          </div>
        </div>

        <router-link class="encabezado-overcity__nav-link" to="/acerca-de">Acerca de</router-link>
        <router-link class="encabezado-overcity__nav-link" to="/contacto">Contacto</router-link>
      </nav>

      <q-space />

      <div class="encabezado-overcity__acciones">
        <q-btn
          class="encabezado-overcity__carrito"
          flat
          round
          icon="shopping_cart"
          to="/carrito"
          aria-label="Mi carrito de cotización"
        >
          <q-badge v-if="cantidadTotalProductos" color="primary" floating>
            {{ cantidadTotalProductos }}
          </q-badge>
          <q-tooltip>Mi carrito</q-tooltip>
        </q-btn>
        <q-btn
          class="encabezado-overcity__buscar-boton"
          flat
          round
          icon="search"
          @click="mostrarBuscador = !mostrarBuscador"
        >
          <q-tooltip>Buscar productos</q-tooltip>
        </q-btn>
      </div>

      <form v-if="mostrarBuscador" class="encabezado-overcity__busqueda" @submit.prevent="buscarProductos">
        <q-input v-model="busqueda" dense borderless autofocus placeholder="Buscar productos">
          <template #append>
            <q-btn flat round dense icon="search" type="submit" />
          </template>
        </q-input>
      </form>
    </q-toolbar>
  </q-header>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import logoOvercity from 'src/assets/imagenes/marca/logo-overcity.png'
import { useCarritoStore } from 'src/stores/carritoStore'
import iconProcesadores from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/005-processor.png'
import iconRam from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/006-ram.png'
import iconGpu from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/007-vga.png'
import iconCooler from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/008-fan.png'
import iconFuente from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/009-power supply.png'
import iconBoard from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/010-motherboard.png'
import iconMouse from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/011-mouse.png'
import iconTeclado from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/012-keyboard.png'
import iconMando from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/019-joystick.png'
import iconMicrofono from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/020-microphone.png'
import iconGraficadora from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/021-pen tablet.png'
import iconAuricular from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/022-headset.png'
import iconAlmacenamiento from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/026-ssd.png'
import iconMonitor from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/001-monitor.png'
import iconParlante from 'assets/imagenes/ICONOS OVER/6017765-computer-components/png/032-speaker box.png'
import iconGabinete from 'assets/imagenes/ICONOS OVER/pc-tower.png'
import iconSilla from 'assets/imagenes/ICONOS OVER/silla-de-gamer.png'
import iconLaptop from 'assets/imagenes/ICONOS OVER/laptop.png'
import 'src/css/components/layout.css'

defineProps({
  categorias: { type: Array, default: () => [] },
  configuracion: { type: Object, default: null },
})

defineEmits(['abrir-menu'])

const router = useRouter()
const carritoStore = useCarritoStore()
const busqueda = ref('')
const mostrarBuscador = ref(false)
const cantidadTotalProductos = computed(() => carritoStore.cantidadTotalProductos)

const seccionesTienda = [
  {
    titulo: 'COMPONENTES',
    columnas: [
      [
        { nombre: 'Procesadores', enlace: '/categoria/procesadores', icono: iconProcesadores },
        { nombre: 'Boards', enlace: '/buscar?q=placa%20madre', icono: iconBoard },
        { nombre: "RAM's", enlace: '/categoria/memorias-ram', icono: iconRam },
        { nombre: 'Almacenamientos', enlace: '/categoria/almacenamientos', icono: iconAlmacenamiento },
        { nombre: "GPU's", enlace: '/categoria/tarjetas-graficas', icono: iconGpu },
        { tipo: 'subtitulo', nombre: 'MOBILIARIO' },
        { nombre: 'Mesas / Sillas', enlace: '/buscar?q=silla', icono: iconSilla },
      ],
      [
        { nombre: 'Fuentes de poder', enlace: '/buscar?q=fuente', icono: iconFuente },
        { nombre: 'Gabinetes', enlace: '/buscar?q=gabinete', icono: iconGabinete },
        { nombre: 'Refrigeraciones', enlace: '/buscar?q=enfriamiento', icono: iconCooler },
        { nombre: 'Laptops', enlace: '/categoria/laptops', icono: iconLaptop },
      ],
    ],
  },
  {
    titulo: 'PERIFERICOS',
    columnas: [
      [
        { nombre: 'Teclados', enlace: '/buscar?q=teclado', icono: iconTeclado },
        { nombre: 'Mouses', enlace: '/buscar?q=mouse', icono: iconMouse },
        { nombre: 'Monitores', enlace: '/buscar?q=monitor', icono: iconMonitor },
        { nombre: 'Padmouses', enlace: '/buscar?q=padmouse', icono: iconAlmacenamiento },
        { nombre: 'Microfonos', enlace: '/buscar?q=microfono', icono: iconMicrofono },
      ],
      [
        { nombre: 'Auriculares', enlace: '/buscar?q=auriculares', icono: iconAuricular },
        { nombre: 'Graficadoras', enlace: '/buscar?q=graficadora', icono: iconGraficadora },
        { nombre: 'Parlantes', enlace: '/buscar?q=parlante', icono: iconParlante },
        { nombre: 'Mandos', enlace: '/buscar?q=mando', icono: iconMando },
      ],
    ],
  },
]

function buscarProductos() {
  const consulta = busqueda.value.trim()

  if (!consulta) return

  mostrarBuscador.value = false
  router.push({ path: '/buscar', query: { q: consulta } })
}
</script>
