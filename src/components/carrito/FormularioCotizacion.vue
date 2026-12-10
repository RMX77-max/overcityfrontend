<template>
  <q-form id="formulario-cotizacion" class="formulario-cotizacion" @submit.prevent="$emit('enviar-cotizacion', datosCliente)">
    <h2>Tus datos para cotizar</h2>
    <p class="formulario-cotizacion__ayuda">Completa tus datos antes de elegir al vendedor.</p>
    <q-input v-model="datosCliente.nombre" outlined label="Nombre" :rules="[(valor) => !!valor || 'Ingresa tu nombre']" />
    <q-input v-model="datosCliente.observaciones" outlined type="textarea" label="Consulta extra (opcional)" autogrow />
  </q-form>
</template>
<script setup>
import { reactive } from 'vue'
import 'src/css/components/carrito.css'
defineProps({deshabilitado:{type:Boolean,default:false}})
defineEmits(['enviar-cotizacion'])
const datosCliente=reactive({nombre:'',telefono:'',observaciones:''})
</script>