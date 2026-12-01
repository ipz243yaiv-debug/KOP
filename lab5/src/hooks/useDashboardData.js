import { useMemo } from 'react';
import useDashboardStore from '../store/useDashboardStore.js';
import useDebounce from './useDebounce.js';
import { filterPokemons } from '../utils/filterPokemons.js';

function useDashboardData() {
  const filters = useDashboardStore((state) => state.filters);
  const debouncedFilters = useDebounce(filters, 400);
  const pokemons = useDashboardStore((state) => state.pokemons);
  const favorites = useDashboardStore((state) => state.favorites);
  const loadedGeneration = useDashboardStore((state) => state.loadedGeneration);
  const loading = useDashboardStore((state) => state.loading);
  const error = useDashboardStore((state) => state.error);
  const failedCount = useDashboardStore((state) => state.failedCount);
  const retry = useDashboardStore((state) => state.retryLoading);
  const generation = debouncedFilters.generation;

  const data = useMemo(() => {
    if (loadedGeneration !== generation) return [];
    return filterPokemons(pokemons, debouncedFilters, favorites);
  }, [pokemons, favorites, loadedGeneration, generation, debouncedFilters]);

  return {
    data,
    generation,
    loading: loading || loadedGeneration !== generation,
    error: loadedGeneration === generation ? error : '',
    failedCount: loadedGeneration === generation ? failedCount : 0,
    retry,
  };
}

export default useDashboardData;
