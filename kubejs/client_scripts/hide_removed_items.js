const KS_REMOVED_ITEMS = ['extendedcrafting:handheld_table', 'actuallyadditions:crafter_on_a_stick']

RecipeViewerEvents.removeEntries('item', event => {
  KS_REMOVED_ITEMS.forEach(id => event.remove(id))
})
