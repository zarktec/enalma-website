// Definición de los formularios del backoffice. Agregar un campo aquí lo hace editable.
export type Field = {
  name: string; label: string;
  type: 'text' | 'textarea' | 'image' | 'url' | 'date' | 'select' | 'lines' | 'list';
  options?: { value: string; label: string }[];
  fields?: Field[]; // para type 'list'
  help?: string;
};

const worldFields: Field[] = [
  { name: 'label', label: 'Etiqueta (ej. 01)', type: 'text' },
  { name: 'title', label: 'Título', type: 'text' },
  { name: 'image', label: 'Imagen', type: 'image' },
  { name: 'url', label: 'Enlace', type: 'text' },
];
const aboutFields: Field[] = [
  { name: 'kicker', label: 'Etiqueta (Quién / Qué / Por qué)', type: 'text' },
  { name: 'heading', label: 'Título', type: 'text' },
  { name: 'body', label: 'Texto', type: 'textarea' },
  { name: 'image', label: 'Imagen', type: 'image' },
];

export const SETTINGS_FORMS: Record<string, { title: string; fields: Field[] }> = {
  site: {
    title: 'Sitio y contacto',
    fields: [
      { name: 'brand', label: 'Nombre de marca', type: 'text' },
      { name: 'brandKicker', label: 'Cabecera editorial (ej. Editorial Identity)', type: 'text' },
      { name: 'tagline', label: 'Frase de marca', type: 'text' },
      { name: 'navHome', label: 'Menú: Inicio', type: 'text' },
      { name: 'navAbout', label: 'Menú: Sobre', type: 'text' },
      { name: 'navServices', label: 'Menú: Servicios', type: 'text' },
      { name: 'navExperiences', label: 'Menú: Experiencias', type: 'text' },
      { name: 'navJournal', label: 'Menú: Journal', type: 'text' },
      { name: 'instagram', label: 'Instagram (URL)', type: 'url' },
      { name: 'whatsapp', label: 'WhatsApp (solo números, con indicativo)', type: 'text' },
      { name: 'email', label: 'Email de contacto', type: 'text' },
      { name: 'footerText', label: 'Texto del pie', type: 'text' },
      { name: 'photoTone', label: 'Tono de las fotos', type: 'select', options: [{ value: 'natural', label: 'Natural' }, { value: 'desaturado', label: 'Desaturado (manual de marca)' }, { value: 'bw', label: 'Blanco y negro' }] },
      { name: 'seoTitle', label: 'Título SEO', type: 'text' },
      { name: 'seoDescription', label: 'Descripción SEO', type: 'textarea' },
      { name: 'ogImage', label: 'Imagen para compartir', type: 'image' },
    ],
  },
  home: {
    title: 'Inicio',
    fields: [
      { name: 'heroImage', label: 'Banner principal', type: 'image' },
      { name: 'heroEyebrow', label: 'Sobretítulo', type: 'text' },
      { name: 'heroTitle', label: 'Frase principal', type: 'text' },
      { name: 'heroSubtitle', label: 'Subtítulo', type: 'textarea' },
      { name: 'ctaLabel', label: 'Botón: texto', type: 'text' },
      { name: 'ctaUrl', label: 'Botón: enlace', type: 'text' },
      { name: 'worlds', label: 'Accesos a los mundos de la marca', type: 'list', fields: worldFields },
      { name: 'conceptTitle', label: 'Concepto: frase', type: 'text' },
      { name: 'conceptText', label: 'Concepto: texto', type: 'textarea' },
      { name: 'values', label: 'Valores de marca (uno por línea)', type: 'lines' },
      { name: 'quote', label: 'Frase del banner intermedio', type: 'textarea' },
      { name: 'quoteImage', label: 'Imagen del banner intermedio', type: 'image' },
    ],
  },
  about: {
    title: 'Sobre Enalma',
    fields: [
      { name: 'heroImage', label: 'Imagen de portada', type: 'image' },
      { name: 'title', label: 'Título', type: 'text' },
      { name: 'intro', label: 'Introducción', type: 'textarea' },
      { name: 'sections', label: 'Secciones de la historia', type: 'list', fields: aboutFields },
    ],
  },
  pages: {
    title: 'Textos de páginas',
    fields: [
      { name: 'servicesTitle', label: 'Servicios: título', type: 'text' },
      { name: 'servicesIntro', label: 'Servicios: introducción', type: 'textarea' },
      { name: 'experiencesTitle', label: 'Experiencias: título', type: 'text' },
      { name: 'experiencesIntro', label: 'Experiencias: introducción', type: 'textarea' },
      { name: 'journalTitle', label: 'Journal: título', type: 'text' },
      { name: 'journalIntro', label: 'Journal: introducción', type: 'textarea' },
      { name: 'contactTitle', label: 'Contacto: título', type: 'text' },
      { name: 'contactIntro', label: 'Contacto: introducción', type: 'textarea' },
    ],
  },
};

export const RESOURCES: Record<string, { type: string; title: string; singular: string; fields: Field[] }> = {
  servicios: {
    type: 'service', title: 'Servicios', singular: 'servicio',
    fields: [
      { name: 'title', label: 'Nombre', type: 'text' },
      { name: 'tagline', label: 'Frase corta', type: 'text' },
      { name: 'description', label: 'Descripción', type: 'textarea' },
      { name: 'scope', label: 'Alcance (uno por línea)', type: 'lines' },
      { name: 'priceLabel', label: 'Precio (texto visible, ej. "Desde $350.000 COP")', type: 'text' },
      { name: 'duration', label: 'Duración', type: 'text' },
      { name: 'image', label: 'Imagen', type: 'image' },
      { name: 'bookingLabel', label: 'Botón agenda: texto', type: 'text' },
      { name: 'bookingUrl', label: 'Agenda: enlace (Calendly, WhatsApp, etc.)', type: 'url' },
      { name: 'paymentLabel', label: 'Botón pago: texto', type: 'text' },
      { name: 'paymentUrl', label: 'Pago: enlace (Wompi, Mercado Pago, etc.)', type: 'url' },
    ],
  },
  experiencias: {
    type: 'experience', title: 'Experiencias', singular: 'experiencia',
    fields: [
      { name: 'title', label: 'Nombre', type: 'text' },
      { name: 'kind', label: 'Tipo', type: 'select', options: [{ value: 'presencial', label: 'Presencial' }, { value: 'virtual', label: 'Virtual' }, { value: 'proyecto', label: 'Proyecto' }] },
      { name: 'tagline', label: 'Frase corta', type: 'text' },
      { name: 'description', label: 'Descripción', type: 'textarea' },
      { name: 'date', label: 'Fecha', type: 'date' },
      { name: 'dateLabel', label: 'Etiqueta de fecha (ej. "Última fecha")', type: 'text' },
      { name: 'location', label: 'Lugar', type: 'text' },
      { name: 'priceLabel', label: 'Precio (texto visible)', type: 'text' },
      { name: 'image', label: 'Imagen', type: 'image' },
      { name: 'ctaLabel', label: 'Botón: texto', type: 'text' },
      { name: 'ctaUrl', label: 'Botón: enlace', type: 'url' },
    ],
  },
  journal: {
    type: 'article', title: 'Journal', singular: 'artículo',
    fields: [
      { name: 'title', label: 'Título', type: 'text' },
      { name: 'category', label: 'Categoría', type: 'text' },
      { name: 'excerpt', label: 'Resumen', type: 'textarea' },
      { name: 'cover', label: 'Imagen de portada', type: 'image' },
      { name: 'publishedAt', label: 'Fecha de publicación', type: 'date' },
      { name: 'author', label: 'Autor', type: 'text' },
      { name: 'body', label: 'Contenido (## título, > cita, ![](url) imagen, línea en blanco = párrafo)', type: 'textarea' },
    ],
  },
};
