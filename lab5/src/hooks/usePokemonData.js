import { useEffect } from 'react';
import { fetchPokemons } from '../api/pokemonApi.js';
import useDashboardStore from '../store/useDashboardStore.js';

function usePokemonData(generation) {
  const reloadCount = useDashboardStore((state) => state.reloadCount);
  const startLoading = useDashboardStore((state) => state.startLoading);
  const addPokemon = useDashboardStore((state) => state.addPokemon);
  const finishLoading = useDashboardStore((state) => state.finishLoading);
  const failLoading = useDashboardStore((state) => state.failLoading);

  useEffect(() => {
    const { loadedGeneration, loading, error } = useDashboardStore.getState();
    // Якщо покоління вже завантажене, використовуємо дані зі сховища.
    if (loadedGeneration === generation && !loading && !error) return;

    const controller = new AbortController();
    async function loadPokemons() {
      startLoading(generation);
      try {
        const failed = await fetchPokemons(generation, controller.signal, (pokemon) => {
          if (!controller.signal.aborted) addPokemon(pokemon);
        });
        if (!controller.signal.aborted) finishLoading(failed);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          failLoading(requestError.message || 'Не вдалося завантажити покемонів.');
        }
      }
    }
    loadPokemons();
    return () => controller.abort();
  }, [generation, reloadCount, startLoading, addPokemon, finishLoading, failLoading]);
}

export default usePokemonData;
