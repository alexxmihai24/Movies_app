import { useCallback, useEffect, useRef, useState } from 'react';
import { tmdbService } from '../services/tmdbService';

/**
 * Hook que carga en paralelo las 4 categorías principales de películas
 * usando Promise.all y gestiona el scroll infinito (paginación)
 * para el apartado de Próximos estrenos (upcoming).
 */
export function useCatalogMovies() {
  const [loading, setLoading] = useState(true);
  const [loadingMoreUpcoming, setLoadingMoreUpcoming] = useState(false);
  const [error, setError] = useState(null);
  const [catalog, setCatalog] = useState({
    nowPlaying: [],
    popular: [],
    topRated: [],
    upcoming: [],
  });

  const upcomingPageRef = useRef(1);
  const upcomingTotalPagesRef = useRef(1);
  const isFetchingUpcomingRef = useRef(false);

  useEffect(() => {
    let isMounted = true;

    const loadMovies = async () => {
      try {
        const [nowPlayingRes, popularRes, topRatedRes, upcomingRes] =
          await Promise.all([
            tmdbService.getNowPlaying(),
            tmdbService.getPopular(),
            tmdbService.getTopRated(),
            tmdbService.getUpcoming(1),
          ]);

        if (!isMounted) return;

        upcomingPageRef.current = upcomingRes.page || 1;
        upcomingTotalPagesRef.current = upcomingRes.total_pages || 1;

        setCatalog({
          nowPlaying: nowPlayingRes.results || [],
          popular: popularRes.results || [],
          topRated: topRatedRes.results || [],
          upcoming: upcomingRes.results || [],
        });
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'No se pudieron cargar las películas');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadMovies();

    return () => {
      isMounted = false;
    };
  }, []);

  /**
   * Carga la siguiente página de próximos estrenos al acercarse al final del scroll horizontal.
   * Filtra duplicados por id para evitar claves repetidas en FlatList.
   */
  const loadMoreUpcoming = useCallback(async () => {
    if (isFetchingUpcomingRef.current) return;
    if (upcomingPageRef.current >= upcomingTotalPagesRef.current) return;

    isFetchingUpcomingRef.current = true;
    setLoadingMoreUpcoming(true);

    try {
      const nextPage = upcomingPageRef.current + 1;
      const response = await tmdbService.getUpcoming(nextPage);
      const nextMovies = response.results || [];

      upcomingPageRef.current = response.page || nextPage;
      upcomingTotalPagesRef.current =
        response.total_pages || upcomingTotalPagesRef.current;

      setCatalog((prev) => {
        const existingIds = new Set(prev.upcoming.map((movie) => movie.id));
        const uniqueNewMovies = nextMovies.filter(
          (movie) => !existingIds.has(movie.id)
        );
        return {
          ...prev,
          upcoming: [...prev.upcoming, ...uniqueNewMovies],
        };
      });
    } catch (err) {
      console.warn('Error cargando más próximos estrenos:', err.message);
    } finally {
      isFetchingUpcomingRef.current = false;
      setLoadingMoreUpcoming(false);
    }
  }, []);

  return {
    ...catalog,
    loading,
    loadingMoreUpcoming,
    loadMoreUpcoming,
    error,
  };
}
