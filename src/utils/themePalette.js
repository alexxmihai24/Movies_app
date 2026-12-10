/**
 * Paletas de colores cinematográficas asociadas a los géneros principales de TMDB.
 * Permite cambiar dinámicamente el degradado de fondo según la película seleccionada
 * de forma 100% compatible con Expo Go (sin librerías nativas externas).
 */
const GENRE_PALETTES = {
  28: { primary: '#1E3A5F', secondary: '#E05A47' }, // Acción
  12: { primary: '#1B4332', secondary: '#D97706' }, // Aventura
  16: { primary: '#2563EB', secondary: '#F59E0B' }, // Animación
  35: { primary: '#D97706', secondary: '#FDE047' }, // Comedia
  80: { primary: '#1F2937', secondary: '#991B1B' }, // Crimen
  18: { primary: '#312E81', secondary: '#818CF8' }, // Drama
  14: { primary: '#4C1D95', secondary: '#C084FC' }, // Fantasía
  27: { primary: '#450A0A', secondary: '#B91C1C' }, // Terror
  10749: { primary: '#831843', secondary: '#F472B6' }, // Romance
  878: { primary: '#0F172A', secondary: '#06B6D4' }, // Ciencia ficción
  53: { primary: '#111827', secondary: '#4B5563' }, // Suspense
};

const FALLBACK_PALETTES = [
  { primary: '#0F4C75', secondary: '#3282B8' },
  { primary: '#3B185F', secondary: '#A12568' },
  { primary: '#1B4965', secondary: '#62B6CB' },
  { primary: '#5F0F40', secondary: '#FB8B24' },
  { primary: '#2D6A4F', secondary: '#74C69D' },
];

export function getPaletteForMovie(movie) {
  if (!movie) {
    return FALLBACK_PALETTES[0];
  }

  const genreIds = movie.genre_ids || [];
  for (const genreId of genreIds) {
    if (GENRE_PALETTES[genreId]) {
      return GENRE_PALETTES[genreId];
    }
  }

  const index = Math.abs(movie.id || 0) % FALLBACK_PALETTES.length;
  return FALLBACK_PALETTES[index];
}
