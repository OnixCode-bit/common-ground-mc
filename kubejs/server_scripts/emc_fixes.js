const KS_EMC_FIXES = {
  'minecraft:wheat': 24,
  'supplementaries:flax_seeds': 16,
  'actuallyadditions:flax_seeds': 16,
  'culturaldelights:cucumber_seeds': 16,
  'culturaldelights:eggplant_seeds': 16,
  'culturaldelights:cucumber': 32,
  'culturaldelights:cucumber_crate': 288,
  'supplementaries:flax': 24,
  'supplementaries:rope': 24,
  'undergarden:rogdorium_nugget': 512,
  'oritech:small_uranium_dust': 455,
  'eternal_starlight:raw_deepsilver': 512,
  'immersiveengineering:ingot_hop_graphite': 2048,
  'naturalist:moose_meat': 56,
  'naturalist:cooked_moose_meat': 56,
}

ProjectEEvents.setEMC(event => {
  for (let [id, value] of Object.entries(KS_EMC_FIXES)) {
    if (Item.exists(id)) event.setEMC(id, value)
  }
})
