const KS_MAP_TRADES = [
  { type: 'com.Polarice3.Goety.utils.ModTradeUtil$TreasureMapForEmeralds', name: 'filled_map.goety.crypt', emeralds: 14, uses: 12, xp: 10, mult: 0.2 },
  { type: 'com.stal111.valhelsia_structures.common.event.EntityEventListener$$Lambda', level: 1,
    name: 'filled_map.valhelsia_structures.spawner_dungeon', emeralds: 10, uses: 12, xp: 5, mult: 1.0 },
  { type: 'com.stal111.valhelsia_structures.common.event.EntityEventListener$$Lambda', level: 2,
    name: 'filled_map.valhelsia_structures.castle', emeralds: 12, uses: 12, xp: 10, mult: 1.0 }
]

const KS_WANDERER_MAPS = ['ominous_blacksmith', 'wind_shrine', 'blighted_shack', 'ruined_monastery']

function ksSampleMapOffer(info) {
  try {
    let Offer = Java.loadClass('net.minecraft.world.item.trading.MerchantOffer')
    let Cost = Java.loadClass('net.minecraft.world.item.trading.ItemCost')
    let Items = Java.loadClass('net.minecraft.world.item.Items')
    let Components = Java.loadClass('net.minecraft.core.component.DataComponents')
    let Optional = Java.loadClass('java.util.Optional')
    let map = Item.of('minecraft:filled_map')
    map.set(Components.ITEM_NAME, Text.translate(info.name))
    return new Offer(new Cost(Items.EMERALD, info.emeralds), Optional.of(new Cost(Items.COMPASS)), map, info.uses, info.xp, info.mult)
  } catch (e) {
    console.warn(`trade_sim_skip: sample offer: ${e}`)
    return null
  }
}

MoreJS.villagerTrades(event => {
  try {
    let found = []
    event.forEachTrades((list, level, profession) => {
      list.forEach(listing => {
        let text = String(listing)
        let info = text.indexOf('TreasuredFishMapForEmeralds[') === 0
          ? { name: listing.displayName(), emeralds: listing.tier() === 1 ? 22 : 32, uses: listing.maxUses(), xp: listing.villagerXp(), mult: 0.2 }
          : KS_MAP_TRADES.find(t => text.indexOf(t.type) === 0 && (!t.level || t.level === Number(level)))
        if (info) found.push({ list: list, level: level, profession: profession, listing: listing, info: info })
      })
    })
    if (found.length === 0) return
    let professions = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').VILLAGER_PROFESSION
    let EasyVillager = Platform.isLoaded('easy_villagers')
      ? Java.loadClass('de.maxhenkel.easyvillagers.entity.EasyVillagerEntity') : null

    found.forEach(f => {
      let original = f.listing
      event.addTrade(professions.wrapAsHolder(f.profession), f.level, (trader, random) => {

        if (!trader) return null
        let simulated = !trader.isAddedToLevel() && !(EasyVillager && trader instanceof EasyVillager)
        return simulated ? ksSampleMapOffer(f.info) : original.getOffer(trader, random)
      })
      f.list.remove(original)
    })
    console.info(`trade_sim_skip: ${found.length} map trade(s) without a search in the JEI Stuff simulation`)
  } catch (e) {
    console.warn(`trade_sim_skip: ${e}`)
  }
})

MoreJS.wandererTrades(event => {
  try {
    let trades = event.getTrades(2)
    let found = []
    trades.forEach(listing => {
      if (String(listing).indexOf(KS_MAP_TRADES[0].type) === 0) found.push(listing)
    })
    if (found.length === 0) return
    if (found.length !== KS_WANDERER_MAPS.length) {
      console.warn(`trade_sim_skip: ${found.length} Goety maps in the wandering trader, expected ${KS_WANDERER_MAPS.length}`)
      return
    }
    found.forEach((original, i) => {
      let info = { name: `filled_map.goety.${KS_WANDERER_MAPS[i]}`, emeralds: 8, uses: 12, xp: 10, mult: 0.2 }
      event.addTrade(2, (trader, random) => {
        if (!trader) return null
        return trader.isAddedToLevel() ? original.getOffer(trader, random) : ksSampleMapOffer(info)
      })
      trades.remove(original)
    })
    console.info(`trade_sim_skip: ${found.length} wandering trader trade(s) without a search in the JEI Stuff simulation`)
  } catch (e) {
    console.warn(`trade_sim_skip (wandering trader): ${e}`)
  }
})
