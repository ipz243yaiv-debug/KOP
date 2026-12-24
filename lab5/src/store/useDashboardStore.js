import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createFiltersSlice } from './filtersSlice.js';
import { createFavoritesSlice } from './favoritesSlice.js';
import { createSettingsSlice } from './settingsSlice.js';
import { createPokemonSlice } from './pokemonSlice.js';

const useDashboardStore = create(
  persist(
    (set) => ({
      ...createFiltersSlice(set),
      ...createFavoritesSlice(set),
      ...createSettingsSlice(set),
      ...createPokemonSlice(set),
    }),
    {
      name: 'pokemon-dashboard-lab5',
      partialize: (state) => ({
        filters: state.filters,
        isDarkTheme: state.isDarkTheme,
        favorites: state.favorites,
        chartType: state.chartType,
      }),
    },
  ),
);

export default useDashboardStore;
