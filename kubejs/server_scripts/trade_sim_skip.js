MoreJS.villagerTrades(event => {
  try {
    let found = []
    event.forEachTrades((list, level, profession) => {
      list.forEach(listing => {
        if (String(listing).indexOf('TreasuredFishMapForEmeralds[') === 0) {
          found.push({ list: list, level: level, profession: profession, listing: listing })
        }
      })
    })
    if (found.length === 0) return
    let professions = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').VILLAGER_PROFESSION
    let EasyVillager = Platform.isLoaded('easy_villagers')
      ? Java.loadClass('de.maxhenkel.easyvillagers.entity.EasyVillagerEntity') : null

    let sample = original => {
      try {
        let Offer = Java.loadClass('net.minecraft.world.item.trading.MerchantOffer')
        let Cost = Java.loadClass('net.minecraft.world.item.trading.ItemCost')
        let Items = Java.loadClass('net.minecraft.world.item.Items')
        let Components = Java.loadClass('net.minecraft.core.component.DataComponents')
        let Optional = Java.loadClass('java.util.Optional')
        let map = Item.of('minecraft:filled_map')
        map.set(Components.ITEM_NAME, Text.translate(original.displayName()))
        let emeralds = original.tier() === 1 ? 22 : 32
        return new Offer(new Cost(Items.EMERALD, emeralds), Optional.of(new Cost(Items.COMPASS)), map,
          original.maxUses(), original.villagerXp(), 0.2)
      } catch (e) {
        console.warn(`trade_sim_skip: oferta de exemplo: ${e}`)
        return null
      }
    }

    found.forEach(f => {
      let original = f.listing
      event.addTrade(professions.wrapAsHolder(f.profession), f.level, (trader, random) => {

        if (!trader) return null
        let simulated = !trader.isAddedToLevel() && !(EasyVillager && trader instanceof EasyVillager)
        return simulated ? sample(original) : original.getOffer(trader, random)
      })
      f.list.remove(original)
    })
    console.info(`trade_sim_skip: ${found.length} troca(s) de mapa de peixe sem busca na simulação do JEI Stuff`)
  } catch (e) {
    console.warn(`trade_sim_skip: ${e}`)
  }
})
