const KS_COMPONENTS = [
  ['tech_core', 'kitchensink:item/tech_core'],
  ['arcane_essence', 'kitchensink:item/arcane_essence'],
  ['dragon_heart', 'kitchensink:item/dragon_heart'],
  ['primordial_matter', 'kitchensink:item/primordial_matter'],
  ['dimensional_shard', 'kitchensink:item/dimensional_shard'],
  ['creation_seed', 'kitchensink:item/creation_seed'],
  ['infinite_gear', 'kitchensink:item/infinite_gear'],
  ['network_crystal', 'kitchensink:item/network_crystal'],
  ['atm_core', 'kitchensink:item/atm_core'],
  ['energy_core', 'kitchensink:item/energy_core'],
  ['machine_core', 'kitchensink:item/machine_core'],
  ['arsenal_core', 'kitchensink:item/arsenal_core'],
  ['blade_nexus', 'kitchensink:item/blade_nexus'],
]

StartupEvents.registry('item', event => {
  KS_COMPONENTS.forEach(c => {
    event.create(`kitchensink:${c[0]}`)
      .texture(c[1])
      .rarity('epic')
      .glow(true)
      .maxStackSize(16)
  })
})
