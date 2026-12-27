ServerEvents.recipes(event => {

  event.remove({ id: 'extradelight:salt_to_block' })
  event.remove({ id: 'extradelight:salt_from_block' })

  event.remove({ id: 'quark:building/crafting/compressed/vanilla_nether_wart_block_4x4' })

  event.remove({ id: 'extradelight:cutting/packed_ice_axe' })
  event.remove({ id: 'utilitarian:utility/ice' })
  event.remove({ id: 'utilitarian:utility/packed_ice' })
  event.remove({ id: 'extradelight:cutting/blue_ice_axe' })

  event.remove({ id: 'appliedpneumatics:amadron/sky_stone_block_to_emerald' })
  event.remove({ id: 'pneumaticcraft:amadron/diesel_to_emerald' })
  event.remove({ id: 'pneumaticcraft:amadron/diesel_to_emerald_ks_createdieselgenerators_diesel' })
  event.remove({ id: 'pneumaticcraft:amadron/diesel_to_emerald_ks_immersivepetroleum_diesel' })
  event.remove({ id: 'pneumaticcraft:amadron/diesel_to_emerald_ks_oritech_still_diesel' })
  event.remove({ id: 'pneumaticcraft:amadron/gasoline_to_emerald' })
  event.remove({ id: 'pneumaticcraft:amadron/gasoline_to_emerald_ks_createdieselgenerators_gasoline' })
  event.remove({ id: 'pneumaticcraft:amadron/gasoline_to_emerald_ks_immersivepetroleum_gasoline' })
  event.remove({ id: 'pneumaticcraft:amadron/kerosene_to_emerald' })
  event.remove({ id: 'pneumaticcraft:amadron/kerosene_to_emerald_ks_immersivepetroleum_kerosene' })
  event.remove({ id: 'pneumaticcraft:amadron/lpg_to_emerald' })
  event.remove({ id: 'pneumaticcraft:amadron/lubricant_to_emerald' })
  event.remove({ id: 'pneumaticcraft:amadron/lubricant_to_emerald_ks_immersivepetroleum_lubricant' })
  event.remove({ id: 'pneumaticcraft:amadron/oil_to_emerald' })
  event.remove({ id: 'pneumaticcraft:amadron/oil_to_emerald_ks_ad_astra_oil' })
  event.remove({ id: 'pneumaticcraft:amadron/oil_to_emerald_ks_createdieselgenerators_crude_oil' })
  event.remove({ id: 'pneumaticcraft:amadron/oil_to_emerald_ks_immersivepetroleum_crudeoil' })
  event.remove({ id: 'pneumaticcraft:amadron/oil_to_emerald_ks_nautec_oil' })
  event.remove({ id: 'pneumaticcraft:amadron/oil_to_emerald_ks_oritech_still_oil' })

  event.remove({ id: 'evolvedmekanism:chemixer' })
  event.remove({ id: 'evolvedmekanism:lunar_neutron_activator' })

  event.remove({ id: 'mekanismengineering:artificial_solar_neutron_activator' })
  event.remove({ id: 'mekanismengineering:spallation_transmuter' })

  event.remove({ id: 'advanced_ae:quartzcrystal' })
  event.custom({
    type: 'advanced_ae:reaction',
    input_energy: 50000,
    input_fluid: { amount: 500, ingredient: { fluid: 'minecraft:water' } },
    input_items: [
      { amount: 16, ingredient: { item: 'ae2:charged_certus_quartz_crystal' } },
      { amount: 16, ingredient: { tag: 'c:dusts/certus_quartz' } }
    ],
    output: { '#': 32, '#t': 'ae2:i', id: 'ae2:certus_quartz_crystal' }
  }).id('kitchensink:advanced_ae/certus_quartz_crystal_32')

  event.remove({ id: 'productivemetalworks:melting/geore/aluminum_block' })
  event.remove({ id: 'productivemetalworks:melting/geore/lead_block' })
  event.remove({ id: 'productivemetalworks:melting/geore/nickel_block' })
  event.remove({ id: 'productivemetalworks:melting/geore/osmium_block' })
  event.remove({ id: 'productivemetalworks:melting/geore/platinum_block' })
  event.remove({ id: 'productivemetalworks:melting/geore/ruby_block' })
  event.remove({ id: 'productivemetalworks:melting/geore/sapphire_block' })
  event.remove({ id: 'productivemetalworks:melting/geore/silver_block' })
  event.remove({ id: 'productivemetalworks:melting/geore/tin_block' })
  event.remove({ id: 'productivemetalworks:melting/geore/uranium_block' })
  event.remove({ id: 'productivemetalworks:melting/geore/zinc_block' })

  event.remove({ id: 'herbsandharvest:ground_cinnamon' })
  event.shapeless('4x herbsandharvest:ground_cinnamon', ['herbsandharvest:cinnamon']).id('kitchensink:herbsandharvest/ground_cinnamon')

  event.remove({ id: 'pastel:blasting/pure_resources/echo' })
  event.remove({ id: 'pastel:blasting/pure_resources/glowstone' })
  event.remove({ id: 'pastel:blasting/pure_resources/netherite_scrap' })
  event.remove({ id: 'pastel:blasting/pure_resources/quartz' })
  event.remove({ id: 'pastel:cinderhearth/pure_resources/echo' })
  event.remove({ id: 'pastel:cinderhearth/pure_resources/glowstone' })
  event.remove({ id: 'pastel:cinderhearth/pure_resources/netherite_scrap' })
  event.remove({ id: 'pastel:cinderhearth/pure_resources/quartz' })
  event.remove({ id: 'pastel:anvil_crushing/crystallarieum_growables/echo_shard_from_cluster' })
  event.remove({ id: 'pastel:anvil_crushing/crystallarieum_growables/glowstone_from_cluster' })
  event.remove({ id: 'pastel:anvil_crushing/crystallarieum_growables/netherite_scrap_from_cluster' })
  event.remove({ id: 'pastel:anvil_crushing/crystallarieum_growables/quartz_from_cluster' })
  event.remove({ id: 'pastel:mod_integration/ae2/crystallarieum/certus_quartz_crystal' })

  event.remove({ id: 'pastel:pedestal/tier4/upgrade_yield' })
  event.remove({ id: 'pastel:pedestal/tier4/upgrade_yield2' })
  event.remove({ id: 'pastel:pedestal/tier3/upgrade_efficiency' })
  event.remove({ id: 'pastel:pedestal/tier4/upgrade_efficiency2' })

  event.remove({ id: 'eternal_starlight:geyser_smoking/wither_skeleton_skull_from_skeleton_skull' })

  event.remove({ id: 'neovitae:athanor/cutting_fluids/fragments_from_raw_deepsilver' })
  event.custom({
    type: 'neovitae:athanor',
    tool: { tag: 'neovitae:athanor_tool/cutting_fluids' },
    inputs: [{ tag: 'c:raw_materials/deepsilver' }],
    guaranteed_outputs: [{ id: 'neovitae:deepsilver_fragment', count: 1 }]
  }).id('kitchensink:neovitae/fragments_from_raw_deepsilver')
  event.remove({ id: 'neovitae:alchemytable/corrupted_deepsilver' })
  event.custom({
    type: 'neovitae:alchemytable',
    syphon: 200,
    ticks: 50,
    upgradeLevel: 3,
    input: [{ tag: 'c:fragments/deepsilver' }, { tag: 'c:fragments/deepsilver' }, { item: 'neovitae:corrupted_dust' }],
    output: { id: 'neovitae:deepsilver_gravel', count: 2 }
  }).id('kitchensink:neovitae/corrupted_deepsilver')
})
