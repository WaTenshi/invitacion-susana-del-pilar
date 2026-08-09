export const PENDING = '[PENDIENTE]' as const

export type GalleryImage = {
  src: string
  alt: string
  caption?: string
}

const publicPath = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const invitationData = {
  baby: {
    fullName: 'Susana del Pilar Cárdenas Silva',
    displayName: 'Susana del Pilar',
  },
  parents: {
    mother: 'Natasha Silva',
    father: 'Ángel Cárdenas',
  },
  event: {
    title: 'Baby Shower',
    date: '2026-09-05T15:00:00',
    displayDate: 'Sábado 5 de septiembre de 2026',
    displayTime: '15:00 horas',
  },
  location: {
    venueName: 'Rodolfo Briceño con Abtao',
    address: 'Rodolfo Briceño con Abtao, Lorenzo Arenas, Concepción',
    sector: 'Lorenzo Arenas',
    city: 'Concepción',
    googleMapsUrl: 'https://maps.app.goo.gl/YCZiKSm1CwFK3wcR8',
    googleMapsEmbedUrl: 'https://www.google.com/maps?q=-36.8176891,-73.0712772&z=18&output=embed',
  },
  messages: {
    welcome:
      'La dulce espera de nuestra pequeña Susana del Pilar. Nos encantaría que nos acompañaras en este día tan especial para celebrar juntos su pronta llegada.',
    special:
      'Susana del Pilar, todavía no conocemos tu mirada ni hemos escuchado tu voz, pero ya eres profundamente amada. Esperamos con mucha ilusión el momento de tenerte en nuestros brazos.',
    gifts:
      'Lo más importante para nosotros es compartir este día contigo. Si deseas tener un detalle con Susana del Pilar, nos serían de mucha ayuda:',
    final: 'Gracias por acompañarnos en esta dulce espera.',
  },
  media: {
    coverImage: publicPath('images/cover-static.webp'),
    desktopCoverImage: publicPath('images/cover-desktop-static.webp'),
    movingCoverImage: publicPath('images/cover.webp'),
    movingDesktopCoverImage: publicPath('images/cover-desktop.webp'),
    familyImage: '',
    welcomeImage: publicPath('images/bebe-generica.webp'),
    audio: publicPath('audio/background-music.mp3'),
    socialPreview: publicPath('images/social-preview.webp'),
  },
  gallery: [] as GalleryImage[],
  gifts: [
    'Pañales talla M en adelante',
    'Toallitas húmedas a base de agua',
  ],
  bankAccount: {
    holder: 'Natasha Danixa Silva Sepúlveda',
    rut: '20.451.801-7',
    rutCopyValue: '204518017',
    bank: 'Mercado Pago',
    accountType: 'Cuenta Vista',
    accountNumber: '1065602325',
  },
  faq: [
    { question: '¿Debo confirmar mi asistencia?', answer: 'Sí, por favor confírmanos para que podamos contar contigo.' },
    { question: '¿Puedo asistir con acompañante?', answer: 'Consúltanos por WhatsApp para coordinarlo contigo.' },
    { question: '¿Puedo llevar niños?', answer: 'Consúltanos por WhatsApp y con gusto te orientaremos.' },
    { question: '¿Dónde se realizará el baby shower?', answer: 'En la intersección de Rodolfo Briceño con Abtao, sector Lorenzo Arenas.' },
    { question: '¿Existe una sugerencia de regalo?', answer: 'Tu presencia es nuestro mejor regalo. Más arriba encontrarás ideas opcionales y los datos para realizar un aporte si así lo prefieres.' },
    { question: '¿Cómo puedo llegar al lugar?', answer: 'Podrás abrir la ubicación con los botones de la sección “Te esperamos en”.' },
  ],
} as const

export const isPending = (value: string) => value.startsWith('[') && value.endsWith(']')
