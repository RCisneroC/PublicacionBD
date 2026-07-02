// Configuración común para Kendo React Grid (BCRA)
// Mantener estilos y comportamiento homogéneos en todos los templates

export const gridDefaults = {
  size: 'small',
  height: '450px',
  pageable: { buttonCount: 4, pageSizes: [5, 10, 15, 'All'] },
  sortable: true,
  filterable: false,
  groupable: true,
  resizable: true,
  scrollable: 'scrollable'
};

// Utilitario para construir props del Grid fácilmente
export const buildGridProps = (overrides = {}) => ({
  size: gridDefaults.size,
  pageable: gridDefaults.pageable,
  sortable: gridDefaults.sortable,
  filterable: gridDefaults.filterable,
  groupable: gridDefaults.groupable,
  resizable: gridDefaults.resizable,
  scrollable: gridDefaults.scrollable,
  ...overrides
});
