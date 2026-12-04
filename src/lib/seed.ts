// Contenido inicial alineado al Manual de Identidad ENALMA (edición 02).
// Se carga en la BD la primera vez; después TODO se edita desde /admin.
// También es el respaldo de cualquier campo nuevo que aún no exista en la BD.
// Voz: experta, directa y cercana. Frases breves. El inglés identifica; el español explica.
const U = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80`;

export const SETTINGS_SEED: Record<string, Record<string, unknown>> = {
  site: {
    brand: 'ENALMA',
    brandKicker: 'Editorial Identity',
    tagline: 'Style is personal.',
    navHome: 'Inicio',
    navAbout: 'Sobre Enalma',
    navServices: 'Servicios',
    navExperiences: 'Experiencias',
    navJournal: 'The Journal',
    instagram: '',
    whatsapp: '',
    email: '',
    footerText: 'Personal styling / Image consulting',
    photoTone: 'desaturado',
    seoTitle: 'ENALMA — Style is personal',
    seoDescription: 'Firma personal de asesoría de imagen. Personal styling, experiencias y contenido editorial.',
    ogImage: U('photo-1490481651871-ab68de25d43d'),
  },
  pages: {
    servicesTitle: 'The styling edit.',
    servicesIntro: 'Cuatro formas de trabajar tu imagen. Cada una empieza con una conversación.',
    experiencesTitle: 'Compose with intention.',
    experiencesIntro: 'Encuentros, talleres y workshops. En persona y en línea.',
    journalTitle: 'Style with a point of view.',
    journalIntro: 'Ideas, conversaciones y referencias sobre estilo.',
    contactTitle: 'Agenda tu asesoría.',
    contactIntro: 'Cuéntanos qué buscas. Te respondemos pronto.',
  },
  home: {
    heroImage: U('photo-1490481651871-ab68de25d43d'),
    heroEyebrow: 'Personal styling / Image consulting',
    heroTitle: 'Style is personal.',
    heroSubtitle: 'Una firma personal de asesoría de imagen.',
    ctaLabel: 'Agenda tu asesoría',
    ctaUrl: '/services',
    worlds: [
      { label: '01 / Servicios', title: 'The styling edit.', image: U('photo-1509631179647-0177331693ae'), url: '/services' },
      { label: '02 / Experiencias', title: 'Compose with intention.', image: U('photo-1483985988355-763728e1935b'), url: '/experiences' },
      { label: '03 / Journal', title: 'Style with a point of view.', image: U('photo-1469334031218-e382a71b716b'), url: '/journal' },
    ],
    conceptTitle: 'El estilo no se impone. Se revela.',
    conceptText: 'ENALMA es una firma personal de asesoría de imagen. Su propósito es traducir la identidad de cada persona en decisiones de estilo conscientes y auténticas.',
    values: ['Criterio editorial', 'Elegancia atemporal', 'Cercanía y autenticidad'],
    quote: 'Dress like yourself.',
    quoteImage: U('photo-1515886657613-9f3515b0c78f'),
  },
  about: {
    heroImage: U('photo-1496747611176-843222e1e57c'),
    title: 'A signature.',
    intro: 'Una firma personal, con identidad y propósito.',
    sections: [
      { kicker: 'Quién', heading: 'La persona detrás.', body: 'Escribe aquí tu historia y trayectoria: de dónde vienes, qué has construido y qué mirada te define.', image: U('photo-1539109136881-3be0616acf4b') },
      { kicker: 'Qué', heading: 'Qué es ENALMA.', body: 'ENALMA es una firma personal de asesoría de imagen. Traduce la identidad de cada persona en decisiones de estilo conscientes y auténticas.', image: U('photo-1445205170230-053b83016050') },
      { kicker: 'Por qué', heading: 'Por qué nació.', body: 'Cuenta qué hay detrás de la filosofía de ENALMA y el propósito que la mueve.', image: U('photo-1558769132-cb1aea458c5e') },
    ],
  },
};

export type SeedItem = { slug: string; position: number; data: Record<string, unknown> };

const svc = (title: string, tagline: string, description: string, scope: string[], image: string) => ({
  title, tagline, description, scope, priceLabel: 'Consultar precio', duration: '', image,
  bookingUrl: '', bookingLabel: 'Agenda tu asesoría', paymentUrl: '', paymentLabel: 'Pagar',
});

export const ITEMS_SEED: Record<string, SeedItem[]> = {
  service: [
    { slug: 'personal-styling', position: 1, data: svc('Personal Styling', 'Asesoría de imagen personalizada.', 'The personal edit. Un proceso a tu medida para traducir quién eres en decisiones de estilo claras.', ['Sesión de diagnóstico', 'Colorimetría y siluetas', 'Guía de estilo personal'], U('photo-1509631179647-0177331693ae')) },
    { slug: 'complete-image-experience', position: 2, data: svc('The Complete Image Experience', 'Experiencia premium de imagen completa.', 'La experiencia más completa: del diagnóstico al clóset, las compras y el look final.', ['Diagnóstico profundo', 'Revisión de clóset', 'Acompañamiento de compras', 'Looks completos'], U('photo-1483985988355-763728e1935b')) },
    { slug: 'event-styling', position: 3, data: svc('Event Styling', 'Asesoría puntual para eventos especiales.', 'Para el momento que importa: una boda, un grado, una entrevista. Llegas con un look pensado.', ['Brief del evento', 'Propuesta de looks', 'Acompañamiento previo'], U('photo-1469334031218-e382a71b716b')) },
    { slug: 'monthly-biweekly-styling', position: 4, data: svc('Monthly / Biweekly Styling', 'Looks para oficina, eventos o viajes, cada mes o quincena.', 'Construcción de looks con una cadencia mensual o quincenal, ajustada a tu agenda.', ['Planeación de looks', 'Oficina, eventos y viajes', 'Ajustes continuos'], U('photo-1515886657613-9f3515b0c78f')) },
  ],
  experience: [
    { slug: 'codigo-siete', position: 1, data: { title: 'Código Siete', kind: 'proyecto', tagline: 'El proyecto y su última fecha.', description: 'Un proyecto ENALMA para mirar el estilo desde otro lugar.', date: '', dateLabel: 'Última fecha', location: '', image: U('photo-1539109136881-3be0616acf4b'), ctaLabel: 'Conocer más', ctaUrl: '', priceLabel: '' } },
    { slug: 'the-style-brunch', position: 2, data: { title: 'The Style Brunch', kind: 'presencial', tagline: 'Workshop de estilo personal, presencial.', description: 'Un encuentro para descubrir tu estilo personal en buena compañía.', date: '', dateLabel: '', location: '', image: U('photo-1441984904996-e0b6ba687e04'), ctaLabel: 'Reservar lugar', ctaUrl: '', priceLabel: '' } },
    { slug: 'the-style-lab', position: 3, data: { title: 'The Style Lab', kind: 'virtual', tagline: 'Workshop de estilo personal, virtual.', description: 'El laboratorio de estilo en línea: ejercicios, referencias y conversación, desde donde estés.', date: '', dateLabel: '', location: 'En línea', image: U('photo-1558769132-cb1aea458c5e'), ctaLabel: 'Reservar lugar', ctaUrl: '', priceLabel: '' } },
  ],
  article: [
    { slug: 'bienvenida-al-journal', position: 1, data: { title: 'Bienvenida al Journal', category: 'Editorial', excerpt: 'Un espacio para ideas, conversaciones y perspectivas sobre estilo.', cover: U('photo-1445205170230-053b83016050'), author: 'ENALMA', publishedAt: '2026-12-01', body: 'Este es el primer texto del Journal.\n\n## Style with a point of view.\n\nEdita o elimina este artículo desde el backoffice y publica el tuyo.\n\n> El estilo no se impone. Se revela.' } },
  ],
};
