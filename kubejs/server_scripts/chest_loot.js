const KS_CUBE_CHANCE = 0.12
const KS_HERB_CHANCE = 0.35
const KS_HERB_MODIFIER = /^herbsandharvest:add_(.+)_to_(chests\/.+)$/
const KS_LOOT_ORIGIN = Java.loadClass('net.minecraft.world.level.storage.loot.parameters.LootContextParams').ORIGIN
let KS_CUBE_LAST = ''

if (Platform.isLoaded('chancecubes')) {
  LootJS.modifiers(event => {
    event.addTableModifier(LootType.CHEST).addAction((context, loot) => {
      try {
        let table = context.getQueriedLootTableId()
        if (table == null || !String(table.getPath()).includes('chest')) return
        let level = context.getLevel()
        let chest = `${level.getDimension()} ${context.getParamOrNull(KS_LOOT_ORIGIN)} ${level.getTime()}`
        if (chest === KS_CUBE_LAST) return
        KS_CUBE_LAST = chest
        if (context.getRandom().nextFloat() < KS_CUBE_CHANCE) loot.addItem(Item.of('chancecubes:chance_cube'))
      } catch (e) {
        console.warn(`chest_loot, Chance Cubes: ${e}`)
      }
    })
  })
}

if (Platform.isLoaded('herbsandharvest')) {
  LootJS.modifiers(event => {
    let items = [], tables = {}
    event.getGlobalModifiers().forEach(id => {
      let m = KS_HERB_MODIFIER.exec(String(id))
      if (m == null) return
      let item = `herbsandharvest:${m[1]}`
      if (!items.includes(item) && Item.exists(item)) items.push(item)
      tables[`minecraft:${m[2]}`] = true
    })
    if (items.length === 0) {
      console.warn('chest_loot: no Herbs and Harvest chest modifier found; did the mod rename them?')
      return
    }
    event.removeGlobalModifiers(KS_HERB_MODIFIER)
    event.addTableModifier(/^minecraft:chests\/.*/).addAction((context, loot) => {
      try {
        if (!tables[String(context.getQueriedLootTableId())]) return
        let random = context.getRandom()
        if (random.nextFloat() >= KS_HERB_CHANCE) return
        loot.addItem(Item.of(items[random.nextInt(items.length)], 1 + random.nextInt(3)))
      } catch (e) {
        console.warn(`chest_loot, Herbs and Harvest: ${e}`)
      }
    })
  })
}
