export interface GoogleReview {
  author: string;
  rating: 5;
  badge: string;
  text: string;
}

export const GOOGLE_REVIEWS_SUMMARY = {
  rating: 5.0,
  ratingDisplay: '5,0',
  totalCount: 5,
} as const;

/** Written 5-star Google Maps reviews captured on 2026-12-25. No relative dates. */
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: 'Emilio Castellote',
    rating: 5,
    badge: 'Local Guide · 45 reseñas',
    text: 'Desde hace más de 10 años nos lleva los sistemas informáticos de la empresa incluyendo la ciberseguridad y puedo presumir de que son una empresa muy competente, siempre están atentos de todo lo que concierne sus asuntos y nunca han fallado. Personas muy recomendables.',
  },
  {
    author: 'Almudena Valenzuela',
    rating: 5,
    badge: '8 reseñas',
    text: 'Super recomendable. Llevo trabajando con ellos desde 2010 y siempre impecables tanto en la parte de servicio como en los ordenadores que Juan Pablo me ha hecho a medida. Top top!!',
  },
  {
    author: 'Jose Miguel Fernandez',
    rating: 5,
    badge: '2 reseñas',
    text: 'Son mis proveedores y resolutores de los problemas en que me meto a veces. Hace más de diez años hago todo lo relacionado con informática con sus servicios y nunca, nunca me han fallado. Pasé a mis amigos a este mismo servicio y todos opinan lo mismo que yo.',
  },
  {
    author: 'Maria Huerta',
    rating: 5,
    badge: 'Local Guide · 73 reseñas',
    text: 'es siempre rápido, amable y efectivo',
  },
];
