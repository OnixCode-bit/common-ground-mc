const KS_DEAD_COMPRESSED = [
  'atm_star_block', 'greg_star_block', 'ender_pearl_block',
  'ancient_rock', 'baobab_log', 'baobab_planks', 'emberstone_block', 'jade_block',
  'limonite_block', 'precasian_cobblestone', 'precasian_soil', 'precasian_stone',
  'raw_emberstone_block', 'raw_limonite_block', 'skeletal_ingot_block', 'stranglewood_log', 'stranglewood_planks',
  'crushed_blackstone', 'crushed_deepslate', 'crushed_end_stone', 'crushed_netherrack', 'dust',
]

RecipeViewerEvents.removeEntries('item', event => {
  KS_DEAD_COMPRESSED.forEach(base => {
    for (let n = 1; n <= 9; n++) {
      let id = `allthecompressed:${base}_${n}x`
      if (Item.exists(id)) event.remove(id)
    }
  })
})
