if (Platform.isLoaded('zeta') && Platform.isLoaded('quark')) {
  NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').LOWEST,
    Java.loadClass('org.violetmoon.zetaimplforge.event.play.ForgeZRecipeCrawl$Digest'), event => {
      try {
        let start = Date.now()
        let digest = event.get()
        let released = 0
        let items = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM.iterator()
        while (items.hasNext()) {
          let item = items.next()

          let made = digest.get(item, false)
          released += made.size()
          made.clear()
          let from = digest.get(item, true)
          released += from.size()
          from.clear()
        }
        console.info(`zeta_recipe_index: released ${released} entries in ${Date.now() - start} ms`)
      } catch (e) {
        console.warn(`zeta_recipe_index: ${e}`)
      }
    })
}
