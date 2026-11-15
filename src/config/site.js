export const site = {
  brand: {
    name: 'Refugio Alerces',
    tagline: 'Cabañas de montaña',
    colors: {
      bg: '#0d1117',
      surface: '#18202b',
      primary: '#24364c',
      accent: '#c8895a',
      button: '#c8895a',
    },
  },

  contact: {
    whatsapp: '5491123882616',
    email: 'reservas@refugioalerces.com',
    phone: '+54 9 11 2388-2616',
    address: 'San Martín de los Andes, Neuquén',
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
  },

  hero: {
    image: '/images/hero.jpg',
    eyebrow: 'San Martín de los Andes · Patagonia',
    title: 'Despertate frente al lago, rodeado de bosque.',
    subtitle:
      'Cabañas de madera pensadas para desconectar: fogón, silencio y montañas en cada ventana.',
    cta: 'Consultar disponibilidad',
  },

  intro: {
    eyebrow: 'Nuestro refugio',
    title: 'Un lugar para bajar el ritmo',
    paragraphs: [
      'Entre lengas y ciprés, a pocos minutos del centro y a pasos del lago, nuestras cabañas combinan la calidez de la madera con el confort de un hotel boutique.',
      'Hace más de 12 años recibimos familias, parejas y amigos que vienen a lo mismo: dormir con el crepitar de la salamandra, tomar mate frente a la montaña y volver distintos.',
    ],
    image: '/images/dormitorio-buhardilla.jpg',
    stats: [
      { value: '12', label: 'años recibiendo\nhuéspedes' },
      { value: '6', label: 'cabañas únicas' },
      { value: '4.9', label: 'puntaje promedio' },
    ],
  },

  cabins: {
    eyebrow: 'Alojamientos',
    title: 'Elegí tu cabaña',
    items: [
      {
        name: 'Cabaña Lenga',
        guests: 2,
        beds: '1 cama king',
        size: '45 m²',
        image: '/images/living-hogar.jpg',
        desc: 'Íntima y romántica, con jacuzzi en el deck y vista directa al lago.',
        tags: ['Jacuzzi', 'Vista al lago', 'Salamandra'],
      },
      {
        name: 'Cabaña Ciprés',
        guests: 4,
        beds: '1 king + 2 simples',
        size: '70 m²',
        image: '/images/living-estufa.jpg',
        desc: 'Ideal para familias: living amplio, cocina completa y galería con parrilla.',
        tags: ['Parrilla', 'Cocina completa', 'Pet friendly'],
      },
      {
        name: 'Cabaña Ñire',
        guests: 6,
        beds: '2 queen + 2 simples',
        size: '110 m²',
        image: '/images/living-piedra.jpg',
        desc: 'Nuestra cabaña grande, con dos plantas, dos baños y quincho propio.',
        tags: ['2 baños', 'Quincho', 'Fogonero'],
      },
    ],
  },

  amenities: {
    eyebrow: 'Servicios',
    title: 'Todo pensado para vos',
    items: [
      { icon: 'flame', title: 'Salamandra y leña', text: 'Calefacción a leña en todas las cabañas, leña incluida.' },
      { icon: 'croissant', title: 'Desayuno regional', text: 'Pan casero, dulces artesanales y facturas, listo en tu puerta.' },
      { icon: 'wifi', title: 'WiFi de fibra', text: 'Para trabajar o simplemente compartir el paisaje.' },
      { icon: 'bath', title: 'Jacuzzi y deck', text: 'Hidromasaje privado con vista a la cordillera.' },
      { icon: 'car', title: 'Cochera cubierta', text: 'Estacionamiento privado junto a cada cabaña.' },
      { icon: 'paw', title: 'Pet friendly', text: 'Tu mascota es bienvenida en cabañas seleccionadas.' },
      { icon: 'bed', title: 'Blanquería premium', text: 'Ropa de cama, toallas y amenities de cortesía.' },
      { icon: 'compass', title: 'Excursiones', text: 'Te armamos trekking, kayak, cabalgatas y ski.' },
    ],
  },

  gallery: {
    eyebrow: 'Galería',
    title: 'Mirá cómo se vive',
    items: [
      { src: '/images/cabana-deck.jpg', alt: 'Deck entre los árboles al atardecer', size: 'big' },
      { src: '/images/cabana-nieve.jpg', alt: 'Noche de nieve junto a la montaña', size: 'tall' },
      { src: '/images/living-hogar.jpg', alt: 'Living con hogar a leña' },
      { src: '/images/living-estufa.jpg', alt: 'Estufa y ventanales al bosque' },
      { src: '/images/cabana-bosque.jpg', alt: 'Cabaña escondida en el bosque', size: 'tall' },
      { src: '/images/living-piedra.jpg', alt: 'Hogar de piedra y vigas de madera', size: 'wide' },
      { src: '/images/dormitorio-madera.jpg', alt: 'Dormitorio con revestimiento de madera', size: 'tall' },
      { src: '/images/dormitorio-buhardilla.jpg', alt: 'Suite en la buhardilla', size: 'wide' },
    ],
  },

  experiences: {
    eyebrow: 'Experiencias',
    title: 'Cada estación tiene su magia',
    items: [
      { season: 'Verano', text: 'Playas de lago, kayak al amanecer y cenas bajo las estrellas.', image: '/images/cabana-bosque.jpg' },
      { season: 'Otoño', text: 'Bosques en rojo y dorado, el mejor momento para caminar.', image: '/images/cabana-deck.jpg' },
      { season: 'Invierno', text: 'A 25 minutos de Chapelco. Volvé y encontrá la cabaña calentita.', image: '/images/cabana-nieve.jpg' },
    ],
  },

  rates: {
    eyebrow: 'Tarifas',
    title: 'Precios por noche',
    note: 'Valores de referencia en pesos argentinos. Consultá por promociones de 5 noches o más.',
    columns: ['Lenga (2 pers.)', 'Ciprés (4 pers.)', 'Ñire (6 pers.)'],
    seasons: [
      { name: 'Temporada baja', months: 'Abr · May · Sep · Oct', prices: ['$85.000', '$130.000', '$195.000'] },
      { name: 'Temporada media', months: 'Jun · Nov', prices: ['$110.000', '$165.000', '$240.000'] },
      { name: 'Temporada alta', months: 'Jul · Dic · Ene · Feb', prices: ['$145.000', '$215.000', '$320.000'], featured: true },
    ],
  },

  testimonials: {
    eyebrow: 'Huéspedes',
    title: 'Lo que cuentan quienes nos eligieron',
    items: [
      { name: 'Lucía & Martín', from: 'Buenos Aires', text: 'Fue la escapada que necesitábamos. La cabaña es hermosa, la atención increíble y el desayuno, un lujo.' },
      { name: 'Familia Ferreyra', from: 'Córdoba', text: 'Los chicos no querían irse. Todo impecable, cálido y con detalles que se notan. Volveremos seguro.' },
      { name: 'Sofía R.', from: 'Rosario', text: 'Jacuzzi con vista a la montaña mientras nevaba. Una de las mejores experiencias de mi vida.' },
    ],
  },

  location: {
    eyebrow: 'Ubicación',
    title: 'Cerca de todo, lejos del ruido',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Plaza+San+Martin,+San+Martin+de+los+Andes,+Neuquen',
    points: [
      { label: 'Centro de San Martín', value: '8 min en auto' },
      { label: 'Lago Lácar', value: '5 min' },
      { label: 'Cerro Chapelco', value: '25 min' },
      { label: 'Aeropuerto Chapelco', value: '20 min' },
    ],
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    title: 'Antes de reservar',
    items: [
      { q: '¿Cuál es el horario de check-in y check-out?', a: 'Check-in desde las 14 hs y check-out hasta las 10 hs. Si necesitás otro horario, consultanos.' },
      { q: '¿Cómo reservo?', a: 'Nos escribís por WhatsApp o completás el formulario. Con una seña del 30% confirmás tu estadía.' },
      { q: '¿Aceptan mascotas?', a: 'Sí, en las cabañas Ciprés y Ñire, con aviso previo.' },
      { q: '¿Qué medios de pago aceptan?', a: 'Transferencia, tarjetas de crédito y efectivo.' },
      { q: '¿Cuál es la política de cancelación?', a: 'Cancelación gratuita hasta 15 días antes. Luego se retiene la seña.' },
    ],
  },

  footer: { copy: 'Todos los derechos reservados.' },
}
