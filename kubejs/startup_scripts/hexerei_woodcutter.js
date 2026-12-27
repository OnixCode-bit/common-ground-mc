if (Platform.isLoaded('hexerei')) {
  let before = null

  NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.event.server.ServerAboutToStartEvent'), event => {
    try {
      let woodcutter = Java.loadClass('net.joefoxe.hexerei.data.recipes.WoodcutterRecipes')
      before = woodcutter.ALL
      Java.loadClass('net.neoforged.neoforge.common.NeoForge').EVENT_BUS.unregister(woodcutter)
    } catch (e) {
      console.warn(`hexerei_woodcutter: ${e}`)
    }
  })

  NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').LOWEST,
    Java.loadClass('net.neoforged.neoforge.event.server.ServerStartedEvent'), event => {
      let woodcutter = null
      let server = event.getServer()
      let done = false
      try {
        woodcutter = Java.loadClass('net.joefoxe.hexerei.data.recipes.WoodcutterRecipes')
        if (woodcutter.ALL != before) {
          console.warn('hexerei_woodcutter: the original listener still ran')
          return
        }
        let start = Date.now()
        let Tags = Java.loadClass('net.minecraft.tags.ItemTags')
        let registry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ITEM
        let crafting = Java.loadClass('net.minecraft.world.item.crafting.RecipeType').CRAFTING
        let items = new (Java.loadClass('java.util.HashSet'))()
        let tags = [Tags.BOATS, Tags.SIGNS, Tags.WOODEN_SLABS, Tags.WOODEN_STAIRS, Tags.WOODEN_DOORS, Tags.WOODEN_TRAPDOORS,
          Tags.WOODEN_BUTTONS, Tags.WOODEN_FENCES, Tags.FENCE_GATES, Tags.WOODEN_PRESSURE_PLATES]
        tags.forEach(tag => registry.getTagOrEmpty(tag).forEach(holder => { items.add(holder.value()) }))

        let manager = server.getRecipeManager()
        let access = server.registryAccess()
        let wooden = new (Java.loadClass('java.util.LinkedHashMap'))()
        manager.getRecipes().forEach(holder => {
          let recipe = holder.value()
          if (recipe.getType() == crafting && items.contains(recipe.getResultItem(access).getItem())) wooden.put(holder.id(), holder)
        })

        let all = manager.byName
        try {
          manager.byName = wooden
          woodcutter.createRecipes(server)
          done = true
        } finally {
          manager.byName = all
        }
        console.info(`hexerei_woodcutter: ${woodcutter.ALL.size()} recipes from ${wooden.size()} wooden ones in ${Date.now() - start} ms`)
      } catch (e) {
        console.warn(`hexerei_woodcutter: ${e}`)
        try {
          if (woodcutter != null && !done) woodcutter.createRecipes(server)
        } catch (e2) {
          console.error(`hexerei_woodcutter: ${e2}`)
        }
      }
    })
}
