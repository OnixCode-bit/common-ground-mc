const KS_CHISEL_HIDE_TOOLS = [

  'chipped:alchemy_bench',
  'chipped:botanist_workbench',
  'chipped:carpenters_table',
  'chipped:chisel',
  'chipped:glassblower',
  'chipped:loom_table',
  'chipped:mason_table',
  'chipped:tinkering_table',

  'rechiseled:chisel',

  'rechiseledcreate:mechanical_chisel'
]

RecipeViewerEvents.removeEntries('item', event => {
  ;['@chipped', '@rechiseled', '@rechiseledcreate'].forEach(mod => {
    event.remove(Ingredient.of(mod).except(Ingredient.of(KS_CHISEL_HIDE_TOOLS)))
  })
})
