// Datos del negocio, extraídos de barpapas.es, de su aviso legal y de la carta a domicilio (PDF).

export const site = {
  nombre: 'Bar Papas',
  razonSocial: 'BAR COCINA PAPAS SL',
  cif: 'B37381670',
  ciudad: 'Salamanca',
  direccion: 'Plaza de Carmelitas, 11 bajo',
  direccionCorta: 'Plaza Carmelitas, 11',
  cp: '37007',
  pais: 'España',
  telefono: '923 26 77 16',
  telefonoHref: 'tel:+34923267716',
  email: 'info@barpapas.es',
  emailLegal: 'santi@barpapas.es',
  web: 'www.barpapas.es',
  glovo: 'https://glovoapp.com/es/es/salamanca/stores/bar-papas-salamanca',
  tripadvisor:
    'https://www.tripadvisor.es/Restaurant_Review-g187493-d5975674-Reviews-Bar_Papas-Salamanca_Province_of_Salamanca_Castile_and_Leon.html',
  cartaPdf: 'https://www.barpapas.es/users/files/CartaDomicilio.pdf',
  mapaGrande: 'https://maps.google.es/maps?f=q&source=embed&hl=es&geocode=&q=Bar+papas+salamanca',
  mapaEmbed:
    'https://maps.google.com/maps?q=Bar%20Papas%2C%20Plaza%20de%20Carmelitas%2011%2C%20Salamanca&hl=es&z=17&output=embed',

  // Textos originales de la portada
  titularPortada: '25 años alimentando sonrisas',
  introPortada: [
    'Con una experiencia de más de 25 años, Bar Papas ofrece en Salamanca una amplia carta de hamburguesas, bocadillos, sándwiches, platos combinados... acompañados siempre por nuestras auténticas Papas, nuestra especialidad.',
    'Nuestros platos son preparados con los mejores ingredientes para ofrecer la máxima calidad en nuestra cocina.',
  ],
  descripcionLegal:
    'Empresa de hostelería dedicada a la explotación del Bar Papas en Salamanca, especializada en hamburguesas, bocadillos, sándwiches, platos combinados y sus tradicionales papas con distintas salsas.',

  // Horario: en la web pone «Lunes mediodía cerrado»; en el PDF pone «Lunes cerrado».
  // Se usa el de la web. Si el lunes por la noche también cierran, cambia `lunesNoche` a false.
  horario: {
    texto: 'De 13.15 h a 15.45 h y de 19.15 h a 23.30 h.',
    excepcion: 'Lunes mediodía cerrado.',
    turnos: [
      { desde: '13:15', hasta: '15:45', nombre: 'mediodía' },
      { desde: '19:15', hasta: '23:30', nombre: 'noche' },
    ],
    lunesMediodia: false,
    lunesNoche: true,
  },

  reparto: {
    titular: 'Servicio rápido a domicilio',
    zonas: [
      {
        nombre: 'Zona 1',
        barrios: ['Carmelitas', 'Centro', 'Pizarrales', 'Garrido', 'Rollo', 'Vidal'],
        minimo: '12,00 €',
      },
      {
        nombre: 'Zona 2',
        barrios: ['La Salle', 'Delicias', 'Huerta Otea', 'Prosperidad'],
        minimo: '18,00 €',
      },
      {
        nombre: 'Zona 3',
        barrios: ['San José', 'La Vega', 'Zurguén', 'Puente Ladrillo', 'Vistahermosa', 'Toreses', 'Bizarricas'],
        minimo: '25,00 €',
      },
    ],
    cambio: 'Los repartidores sólo llevan cambio de 15,00 €.',
    precios: 'Los precios pueden variar sin previo aviso.',
    // Promoción del PDF («Por cada 12 € en comida, una lata de regalo»): caducó en diciembre de 2025.
    // Se deja preparada pero desactivada. Pon `activa: true` y la nueva fecha si la renuevan.
    promo: {
      activa: false,
      texto: 'Por cada 12 € en comida, una lata de regalo.',
      condiciones: 'Mencione su oferta al realizar el pedido. Ofertas no acumulables entre sí.',
      validez: 'Válido hasta diciembre de 2025.',
    },
  },

  especialidad: {
    titulo: 'No te olvides de las «papas de la casa»',
    subtitulo: 'Nuestra especialidad + secreta',
  },

  alergenos: {
    aviso: 'Nuestros productos pueden contener trazas de alérgenos, consulte a nuestro personal.',
    lista: [
      'Gluten', 'Crustáceos', 'Huevo', 'Pescado', 'Cacahuete', 'Soja', 'Lácteos',
      'Frutos secos', 'Apio', 'Mostaza', 'Sésamo', 'Sulfitos', 'Altramuces', 'Moluscos',
    ],
    detalle: 'Consulta los alérgenos de cada plato en nuestra carta a domicilio.',
  },
};

export const nav = [
  { href: '/', label: 'Inicio' },
  { href: '/es/carta', label: 'Carta' },
  { href: '/es/pide-por-telefono', label: 'Pide por teléfono' },
  { href: '/es/contacto', label: 'Contacto' },
];

export const legalLinks = [
  { href: '/info/legal/tipo/legal/lang/es', label: 'Aviso legal' },
  { href: '/info/legal/tipo/privacidad/lang/es', label: 'Privacidad' },
  { href: '/info/legal/tipo/cookies/lang/es', label: 'Cookies' },
];
