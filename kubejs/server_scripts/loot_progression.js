const KS_PROG_END = 'minecraft:the_end'
const KS_PROG_NETHER = 'minecraft:the_nether'
const KS_PROG_TO_SCRAP = ['minecraft:netherite_ingot', 'minecraft:ancient_debris']
const KS_PROG_REMOVE_OUTSIDE = ['minecraft:netherite_upgrade_smithing_template', 'minecraft:netherite_block']
const KS_PROG_HALF_IN_MODS = ['minecraft:enchanted_golden_apple', 'minecraft:totem_of_undying']

LootJS.modifiers(event => {
  event.addTableModifier(LootType.CHEST).addAction((context, loot) => {
    try {

      let dim = String(context.getLevel().getDimension())
      let tableId = context.getQueriedLootTableId()
      let fromMod = tableId != null && String(tableId.getNamespace()) !== 'minecraft'
      let netherOrEnd = dim === KS_PROG_END || dim === KS_PROG_NETHER
      let random = context.getRandom()
      loot.modifyItems(stack => {
        let id = String(stack.getId())
        if (id === 'minecraft:elytra' && dim !== KS_PROG_END) return null
        if (!netherOrEnd) {
          if (KS_PROG_REMOVE_OUTSIDE.includes(id)) return null
          if (KS_PROG_TO_SCRAP.includes(id)) return Item.of('minecraft:netherite_scrap', stack.getCount())
        }
        if (fromMod && KS_PROG_HALF_IN_MODS.includes(id) && random.nextFloat() < 0.5) return null
        return stack
      })
    } catch (e) {
      console.warn(`loot_progression: ${e}`)
    }
  })
})
