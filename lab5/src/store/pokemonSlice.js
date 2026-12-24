export function createPokemonSlice(set) {
  return {
    pokemons: [],
    loadedGeneration: null,
    loading: true,
    error: '',
    failedCount: 0,
    reloadCount: 0,

    startLoading: (generation) => set({
      pokemons: [],
      loadedGeneration: generation,
      loading: true,
      error: '',
      failedCount: 0,
    }),

    addPokemon: (pokemon) => set((state) => ({
      pokemons: [...state.pokemons, pokemon],
    })),

    finishLoading: (failedCount) => set({ loading: false, failedCount }),
    failLoading: (error) => set({ loading: false, error }),

    retryLoading: () => set((state) => ({
      reloadCount: state.reloadCount + 1,
      loadedGeneration: null,
    })),
  };
}
