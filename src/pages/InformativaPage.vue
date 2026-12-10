<template>
  <q-page class="pagina-informativa">
    <header class="encabezado-pagina">
      <p>{{ etiquetaPagina }}</p>
      <h1>{{ tituloPagina }}</h1>
      <span v-if="descripcionPagina">{{ descripcionPagina }}</span>
    </header>

    <DirectorioSucursales v-if="esContacto" :sucursales="sucursalesContacto" />
    <section v-if="false && esContacto" class="pagina-informativa__rejilla">
      <article class="contacto-destacado">
        <div class="contacto-destacado__icono"><q-icon name="support_agent" /></div>
        <div class="contacto-destacado__contenido"><span>Atención directa</span><h2>¿Necesitas ayuda para elegir?</h2><p>Consulta productos, compatibilidad, disponibilidad y opciones de entrega con nuestro equipo.</p><div class="contacto-destacado__temas"><small><q-icon name="inventory_2" /> Productos</small><small><q-icon name="request_quote" /> Cotizaciones</small><small><q-icon name="local_shipping" /> Entregas</small></div></div>
        <q-btn v-if="configuracion?.whatsapp_principal" unelevated color="primary" icon="chat" label="Escribir por WhatsApp" :href="`https://wa.me/${configuracion.whatsapp_principal}`" target="_blank" />
      </article>
      <article v-if="tieneUbicacion" class="pagina-informativa__contenido">
        <q-icon name="storefront" size="32px" />
        <div><h2>{{ configuracion?.nombre_tienda }}</h2><p v-if="configuracion?.ubicacion?.direccion">{{ configuracion.ubicacion.direccion }}</p><p v-if="configuracion?.ubicacion?.ciudad">{{ configuracion.ubicacion.ciudad }}</p><p v-if="configuracion?.ubicacion?.referencia">{{ configuracion.ubicacion.referencia }}</p></div>
      </article>
      <article v-if="configuracion?.ubicacion?.horarios?.length" class="pagina-informativa__contenido">
        <q-icon name="schedule" size="32px" />
        <div><h2>Horarios de atención</h2><p v-for="horario in configuracion.ubicacion.horarios" :key="`${horario.dias}-${horario.horas}`"><strong>{{ horario.dias }}:</strong> {{ horario.horas }}</p></div>
      </article>
      <article class="pagina-informativa__contenido pagina-informativa__acciones">
        <q-icon name="chat" size="32px" />
        <div><h2>Hablemos</h2><p>Consulta disponibilidad y recibe asesoramiento directo.</p><q-btn v-if="configuracion?.whatsapp_principal" unelevated color="positive" icon="chat" label="Contactar por WhatsApp" :href="`https://wa.me/${configuracion.whatsapp_principal}`" target="_blank" /><q-btn v-if="configuracion?.ubicacion?.enlace_mapa" outline color="primary" icon="location_on" label="Cómo llegar" :href="configuracion.ubicacion.enlace_mapa" target="_blank" /></div>
      </article>
      <article v-if="tieneRedes" class="pagina-informativa__contenido pagina-informativa__acciones">
        <q-icon name="share" size="32px" />
        <div><h2>Redes oficiales</h2><p>Sigue nuestras novedades y promociones.</p><q-btn v-if="configuracion?.redes_sociales?.facebook" flat no-caps icon="public" label="Facebook" :href="configuracion.redes_sociales.facebook" target="_blank" /><q-btn v-if="configuracion?.redes_sociales?.instagram" flat no-caps icon="photo_camera" label="Instagram" :href="configuracion.redes_sociales.instagram" target="_blank" /><q-btn v-if="configuracion?.redes_sociales?.tiktok" flat no-caps icon="smart_display" label="TikTok" :href="configuracion.redes_sociales.tiktok" target="_blank" /></div>
      </article>
      <article v-if="configuracion?.ubicacion?.mapa_embed_url" class="pagina-informativa__mapa"><iframe :src="configuracion.ubicacion.mapa_embed_url" title="Ubicación de la tienda" loading="lazy" referrerpolicy="no-referrer-when-downgrade" /></article>
    </section>
    <section v-if="!esContacto" class="pagina-informativa__contenido pagina-informativa__contenido--principal"><q-icon :name="esAcercaDe ? 'memory' : 'campaign'" size="38px" /><div><h2>{{ configuracion?.nombre_tienda }}</h2><p v-if="esAcercaDe">{{ configuracion?.texto_footer }}</p><p v-else>No hay novedades publicadas por el momento.</p></div></section>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useMeta } from 'quasar'
import { useConfiguracionStore } from 'src/stores/configuracionStore'
import DirectorioSucursales from 'components/contacto/DirectorioSucursales.vue'
import { sucursalesContacto } from 'src/data/sucursalesContacto'
import 'src/css/pages/informativa.css'
import 'src/css/comercial.css'

const route = useRoute()
const configuracionStore = useConfiguracionStore()
const configuracion = computed(() => configuracionStore.configuracion)
const esContacto = computed(() => route.params.slug === 'contacto')
const esAcercaDe = computed(() => route.params.slug === 'acerca-de')
const tituloPagina = computed(() => esContacto.value ? 'Contacto y sucursales' : esAcercaDe.value ? 'Acerca de nosotros' : 'Novedades')
const etiquetaPagina = computed(() => esContacto.value ? 'Estamos para ayudarte' : esAcercaDe.value ? 'Nuestra tienda' : 'Actualidad')
const descripcionPagina = computed(() => esContacto.value ? 'Encuentra nuestros datos de atención y canales oficiales.' : '')
const tieneUbicacion = computed(() => Boolean(configuracion.value?.ubicacion?.direccion || configuracion.value?.ubicacion?.ciudad || configuracion.value?.ubicacion?.referencia))
const tieneRedes = computed(() => Boolean(configuracion.value?.redes_sociales && Object.values(configuracion.value.redes_sociales).some(Boolean)))

useMeta(() => ({ title: `${tituloPagina.value} | ${configuracion.value?.nombre_tienda || 'Tienda'}` }))
</script>
