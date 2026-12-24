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
})
