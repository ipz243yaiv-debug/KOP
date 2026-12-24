export function createFavoritesSlice(set) {
  return {
    favorites: [],

    toggleFavorite: (id) => set((state) => ({
      favorites: state.favorites.includes(id)
        ? state.favorites.filter((favoriteId) => favoriteId !== id)
        : [...state.favorites, id],
    })),
  };
}
