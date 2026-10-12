import logoOvercity from 'src/assets/imagenes/marca/logo-overcity.png'

export const configuracionMock = {
  nombre_tienda: 'OverCity',
  logo_url: logoOvercity,
  whatsapp_principal: '59170000000',
  whatsapp_secundario: '59170000001',
  moneda: 'Bs',
  redes_sociales: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com',
  },
  ubicacion: {
    ciudad: 'Bolivia',
    direccion: 'OverCity Computer Store',
    referencia: 'Ubicaciones oficiales y atencion coordinada por WhatsApp.',
    horarios: [
      { dias: 'Lunes a viernes', horas: '09:00 - 19:00' },
      { dias: 'Sabados', horas: '09:00 - 13:00' },
    ],
    enlace_mapa: '',
    mapa_embed_url: '',
  },
  texto_footer: 'Tecnologia, gaming y equipos premium con asesoramiento especializado.',
  delivery: [
    {
      titulo: 'Envios coordinados',
      descripcion: 'Entrega segun disponibilidad y zona de cobertura.',
    },
    {
      titulo: 'Asesoramiento personalizado',
      descripcion: 'Te ayudamos a elegir el equipo ideal para tu setup.',
    },
  ],
}
