// Contenido inicial. Se carga en la base de datos la primera vez y a partir de ahí
// TODO se edita desde el backoffice (/admin). También sirve de respaldo si la BD no responde.
const U = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80`;

export const SETTINGS_SEED: Record<string, Record<string, unknown>> = {
  site: {
    brand: 'ENALMA',
    tagline: 'Una manera distinta de relacionarte con tu estilo',
    navHome: 'Inicio',
    navAbout: 'Sobre Enalma',
    navServices: 'Servicios',
    navExperiences: 'Experiencias',
    navJournal: 'The Journal',
    instagram: '',
    whatsapp: '',
    email: '',
    footerText: 'Estilo con criterio, identidad y alma.',
    seoTitle: 'ENALMA — Estilo personal con alma',
    seoDescription: 'Enalma es un universo creativo de estilo: asesoría de imagen, experiencias y contenido editorial.',
    ogImage: U('photo-1490481651871-ab68de25d43d'),
  },
  pages: {
    servicesTitle: 'Servicios',
    servicesIntro: 'Cada experiencia está pensada como una conversación contigo, no como un paquete.',
    experiencesTitle: 'Experiencias',
    experiencesIntro: 'Encuentros, talleres y workshops para vivir el estilo en comunidad, en persona y en línea.',
    journalTitle: 'The Enalma Journal',
    journalIntro: 'Ideas, conversaciones, educación e inspiración sobre estilo.',
    contactTitle: 'Hablemos',
    contactIntro: 'Cuéntanos qué tienes en mente y te escribimos pronto.',
  },
  home: {
    heroImage: U('photo-1490481651871-ab68de25d43d'),
    heroEyebrow: 'Enalma — Universo de estilo',
    heroTitle: 'Tu estilo tiene alma',
    heroSubtitle: 'No vendemos asesorías de imagen. Te invitamos a descubrir una manera distinta de vestirte a ti.',
    ctaLabel: 'Descubre Enalma',
    ctaUrl: '/about',
    worlds: [
      { label: '01', title: 'Servicios', image: U('photo-1509631179647-0177331693ae'), url: '/services' },
      { label: '02', title: 'Experiencias', image: U('photo-1483985988355-763728e1935b'), url: '/experiences' },
      { label: '03', title: 'The Journal', image: U('photo-1469334031218-e382a71b716b'), url: '/journal' },
    ],
    quote: 'El estilo no se compra: se descubre, se construye y se habita.',
    quoteImage: U('photo-1515886657613-9f3515b0c78f'),
  },
  about: {
    heroImage: U('photo-1496747611176-843222e1e57c'),
    title: 'Sobre Enalma',
    intro: 'Una historia con identidad y propósito.',
    sections: [
      { kicker: 'Quién', heading: 'La persona detrás', body: 'Escribe aquí tu historia y trayectoria: de dónde vienes, qué has construido y qué mirada te define.', image: U('photo-1539109136881-3be0616acf4b') },
      { kicker: 'Qué', heading: 'Qué es Enalma', body: 'Describe qué propone Enalma y cómo se vive: una forma de relacionarse con el estilo desde lo personal.', image: U('photo-1445205170230-053b83016050') },
      { kicker: 'Por qué', heading: 'Por qué nació', body: 'Cuenta qué hay detrás de la filosofía de Enalma y el propósito que la mueve.', image: U('photo-1558769132-cb1aea458c5e') },
    ],
  },
};

export type SeedItem = { slug: string; position: number; data: Record<string, unknown> };

export const ITEMS_SEED: Record<string, SeedItem[]> = {
  service: [
    {
      slug: 'personal-styling', position: 1,
      data: { title: 'Personal Styling', tagline: 'Asesoría de imagen personalizada', description: 'Un proceso hecho a tu medida para entender quién eres, cómo quieres verte y construir un estilo propio y coherente.', scope: ['Sesión de diagnóstico', 'Análisis de colorimetría y siluetas', 'Guía de estilo personal'], priceLabel: 'Consultar precio', duration: '', image: U('photo-1509631179647-0177331693ae'), bookingUrl: '', bookingLabel: 'Agendar', paymentUrl: '', paymentLabel: 'Pagar' },
    },
    {
      slug: 'complete-image-experience', position: 2,
      data: { title: 'The Complete Image Experience', tagline: 'Experiencia premium de imagen completa', description: 'La experiencia más completa de Enalma: de la introspección al clóset, a las compras y al look final.', scope: ['Diagnóstico profundo', 'Revisión de clóset', 'Acompañamiento de compras', 'Looks completos'], priceLabel: 'Consultar precio', duration: '', image: U('photo-1483985988355-763728e1935b'), bookingUrl: '', bookingLabel: 'Agendar', paymentUrl: '', paymentLabel: 'Pagar' },
    },
    {
      slug: 'event-styling', position: 3,
      data: { title: 'Event Styling', tagline: 'Asesoría puntual para eventos especiales', description: 'Para ese momento que importa: bodas, grados, entrevistas o celebraciones. Llegas con un look pensado.', scope: ['Brief del evento', 'Propuesta de looks', 'Acompañamiento previo'], priceLabel: 'Consultar precio', duration: '', image: U('photo-1469334031218-e382a71b716b'), bookingUrl: '', bookingLabel: 'Agendar', paymentUrl: '', paymentLabel: 'Pagar' },
    },
    {
      slug: 'monthly-biweekly-styling', position: 4,
      data: { title: 'Monthly / Biweekly Styling', tagline: 'Looks para cada mes o quincena', description: 'Construcción de looks para oficina, eventos o viajes, con una cadencia mensual o quincenal.', scope: ['Planeación de looks', 'Oficina, eventos y viajes', 'Ajustes continuos'], priceLabel: 'Consultar precio', duration: '', image: U('photo-1515886657613-9f3515b0c78f'), bookingUrl: '', bookingLabel: 'Agendar', paymentUrl: '', paymentLabel: 'Pagar' },
    },
  ],
  experience: [
    { slug: 'codigo-siete', position: 1, data: { title: 'Código Siete', kind: 'proyecto', tagline: 'El proyecto', description: 'Un proyecto Enalma para explorar el estilo desde otro lugar.', date: '', dateLabel: 'Última fecha', location: '', image: U('photo-1539109136881-3be0616acf4b'), ctaLabel: 'Conocer más', ctaUrl: '', priceLabel: '' } },
    { slug: 'the-style-brunch', position: 2, data: { title: 'The Style Brunch', kind: 'presencial', tagline: 'Workshop de estilo personal presencial', description: 'Un encuentro presencial para descubrir tu estilo personal en buena compañía.', date: '', dateLabel: '', location: '', image: U('photo-1441984904996-e0b6ba687e04'), ctaLabel: 'Reservar lugar', ctaUrl: '', priceLabel: '' } },
    { slug: 'the-style-lab', position: 3, data: { title: 'The Style Lab', kind: 'virtual', tagline: 'Workshop de estilo personal virtual', description: 'El laboratorio de estilo en línea: ejercicios, referencias y conversación, desde donde estés.', date: '', dateLabel: '', location: 'En línea', image: U('photo-1558769132-cb1aea458c5e'), ctaLabel: 'Reservar lugar', ctaUrl: '', priceLabel: '' } },
  ],
  article: [
    { slug: 'bienvenida-al-journal', position: 1, data: { title: 'Bienvenida al Journal', category: 'Editorial', excerpt: 'Un espacio para ideas, conversaciones y perspectivas sobre estilo.', cover: U('photo-1445205170230-053b83016050'), author: 'Enalma', publishedAt: '2026-12-01', body: 'Este es el primer texto del Journal.\n\n## Un espacio para pensar el estilo\n\nEdita o elimina este artículo desde el backoffice y publica el tuyo.\n\n> El estilo es una conversación contigo misma.' } },
  ],
};
