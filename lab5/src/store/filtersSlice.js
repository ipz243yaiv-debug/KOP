const initialFilters = {
  generation: 1,
  search: '',
  type: '',
  sortBy: 'name-asc',
  limit: 'all',
  onlyFavorites: false,
};

export function createFiltersSlice(set) {
  return {
    filters: initialFilters,

    setFilter: (name, value) => set((state) => ({
      filters: { ...state.filters, [name]: value },
    })),

    resetFilters: () => set({ filters: { ...initialFilters } }),
  };
}
