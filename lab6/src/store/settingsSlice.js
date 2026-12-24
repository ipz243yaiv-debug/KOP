export function createSettingsSlice(set) {
  return {
    isDarkTheme: false,
    chartType: 'bar',

    toggleTheme: () => set((state) => ({ isDarkTheme: !state.isDarkTheme })),
    setChartType: (chartType) => set({ chartType }),
  };
}
