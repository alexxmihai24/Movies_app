import { useEffect, useState } from 'react';
import { tmdbService } from '../services/tmdbService';

/**
 * Hook que obtiene el detalle completo de una película y su reparto (actores).
 */
export function useMovieInfo(movieId) {
  const [detailsState, setDetailsState] = useState({
    loading: true,
    movieFull: null,
    cast: [],
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    const loadDetails = async () => {
      try {
        const [movieFull, credits] = await Promise.all([
          tmdbService.getMovieById(movieId),
          tmdbService.getMovieCredits(movieId),
        ]);

        if (!isMounted) return;

        setDetailsState({
          loading: false,
          movieFull,
          cast: credits.cast || [],
          error: null,
        });
      } catch (err) {
        if (isMounted) {
          setDetailsState({
            loading: false,
            movieFull: null,
            cast: [],
            error: err.message || 'Error al cargar los detalles',
          });
        }
      }
    };

    loadDetails();

    return () => {
      isMounted = false;
    };
  }, [movieId]);

  return detailsState;
}
