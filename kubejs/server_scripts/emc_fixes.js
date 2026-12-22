const KS_EMC_FIXES = {
  'minecraft:wheat': 24,
  'supplementaries:flax_seeds': 16,
  'actuallyadditions:flax_seeds': 16,
  'culturaldelights:cucumber_seeds': 16,
  'culturaldelights:eggplant_seeds': 16,
  'culturaldelights:cucumber': 32,
  'supplementaries:flax': 24,
  'supplementaries:rope': 24,
  'undergarden:rogdorium_nugget': 512,
  'oritech:small_uranium_dust': 455,
  'minecraft:gilded_blackstone': 0,
  'ad_astra:raw_desh': 0,
  'ad_astra:raw_ostrum': 0,
  'ad_astra:raw_calorite': 0,
  'eternal_starlight:raw_deepsilver': 512,
  'malum:cthonic_gold': 2048,
  'galosphere:raw_palladium': 0,
}

const KS_SG_BLUEPRINTS = ['arrow', 'axe', 'binding', 'boots', 'bow', 'bracelet', 'chestplate', 'coating', 'cord',
  'crossbow', 'dagger', 'elytra', 'excavator', 'fishing_rod', 'fletching', 'grip', 'hammer', 'helmet', 'hoe', 'katana',
  'knife', 'leggings', 'lining', 'mace', 'machete', 'mattock', 'necklace', 'paxel', 'pickaxe', 'prospector_hammer',
  'ring', 'rod', 'saw', 'shears', 'shield', 'shovel', 'sickle', 'slingshot', 'spear', 'sword', 'tip', 'trident']

ProjectEEvents.setEMC(event => {
  for (let [id, value] of Object.entries(KS_EMC_FIXES)) {
    if (Item.exists(id)) event.setEMC(id, value)
  }
  for (let name of KS_SG_BLUEPRINTS) {
    let id = `silentgear:${name}_blueprint`
    if (Item.exists(id)) event.setEMC(id, 0)
  }
})
