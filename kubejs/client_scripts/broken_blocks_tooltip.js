ItemEvents.modifyTooltips(event => {
  event.add('evolvedmekanism:chemixer', [
    Text.red('Temporarily disabled: crashes the game when placed.'),
    Text.gray('Make Plaslitherite in the Alloyer instead.')
  ])
  event.add('evolvedmekanism:lunar_neutron_activator', [
    Text.red('Temporarily disabled: crashes the game when placed.'),
    Text.gray('Use the Solar Neutron Activator instead.')
  ])
  event.add('mekanismengineering:artificial_solar_neutron_activator', [
    Text.red('Temporarily disabled: crashes the game when placed.'),
    Text.gray('Not compatible with Mekanism 10.7.20.86. Do not place it.'),
    Text.gray('Use the Large ASNA instead.')
  ])
  event.add('mekanismengineering:spallation_transmuter', [
    Text.red('Temporarily disabled: crashes the game when placed.'),
    Text.gray('Not compatible with Mekanism 10.7.20.86. Do not place it.'),
    Text.gray('Make Minor Actinides in the Isotopic Centrifuge instead.')
  ])

  event.add('appliedcreate:me_blueprint_cannon', [
    Text.red('Disabled in this modpack: crashes the game when it fires.'),
    Text.gray('Not compatible with Create 6.0.10. Do not use it.'),
    Text.gray('Use the Schematicannon instead.')
  ])

  ;['pastel:upgrade_yield', 'pastel:upgrade_yield2', 'pastel:upgrade_efficiency', 'pastel:upgrade_efficiency2'].forEach(id => {
    event.add(id, [
      Text.red('Disabled in this modpack: it gave free items.'),
      Text.gray('Speed and Experience upgrades still work.')
    ])
  })
})
