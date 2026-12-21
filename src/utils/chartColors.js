// One fixed colour per category.
// The colour belongs to the CATEGORY, not to its position in a list:
// Food is always blue, even if a filter hides Bills or Food becomes the biggest.
// These are tested to stay distinguishable for colour-blind readers, in this order.
export const categoryColors = {
  Food: '#257de0', // blue
  Bills: '#f47230', // orange
  Transport: '#00b894', // aqua
  Fun: '#f2a600', // yellow
  Other: '#ee7fac', // magenta
}

// For charts with a single series (like monthly totals).
export const primaryColor = '#257de0'
