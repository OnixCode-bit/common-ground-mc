const KS_REPLACE_DUPE_RECIPES = [
  'inventorypets:nugget_netherite',
  'inventorypets:nugget_netherite_alt',
  'cyclic:shapeless/netherite_nugget',
  'createdeco:netherite_nugget_from_netherite_ingot',
  'culturaldelights:salt_block',
  'utilitarian:snad/snad',
  'utilitarian:snad/red_snad',
  'pamhc2foodextended:carrotjuiceitem',
  'pamhc2foodextended:chocolatemilkitem',
  'pamhc2foodextended:powdereddonutitem',
  'the_bumblezone:honey_bucket/from_honey_block',
  'the_bumblezone:honey_bucket/from_honey_bottle',
  'quark:building/crafting/compressed/charcoal_block',
  'energizedpower:crafting/silicon_block',
  'actuallyadditions:crafter_on_a_stick',
  'energizedpower:crafting/silicon_from_silicon_block',
]

ServerEvents.recipes(event => {
  KS_REPLACE_DUPE_RECIPES.forEach(id => {
    try { event.remove({ id: id }) } catch (e) { console.warn(`replace_dupes: ${id} (${e})`) }
  })
})
