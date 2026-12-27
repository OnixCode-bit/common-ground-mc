if (Platform.isLoaded('farmersdelight') && Platform.isLoaded('jei')) {
  NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').HIGHEST,
    Java.loadClass('net.neoforged.neoforge.client.event.RecipesUpdatedEvent'), event => {
      try {
        let start = Date.now()
        let lists = {}
        let reused = 0
        let share = ingredient => {
          let custom = ingredient.getCustomIngredient()
          if (custom == null) return
          if (custom.getItemAbility) {
            let action = String(custom.getItemAbility().name())
            if (lists[action] === undefined) {
              let copy = []
              for (let stack of ingredient.getStackArray()) copy.push(stack)
              lists[action] = copy
            } else { ingredient.itemStacks = lists[action]; reused++ }
          } else if (custom.children) {
            custom.children().forEach(child => share(child))
          }
        }
        let id = Java.loadClass('net.minecraft.resources.ResourceLocation').parse('farmersdelight:cutting')
        let type = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').RECIPE_TYPE.get(id)
        event.getRecipeManager().getAllRecipesFor(type).forEach(holder => share(holder.value().getTool()))
        console.info(`jei_cutting_tools: ${Object.keys(lists).length} abilities, ${reused} lists reused in ${Date.now() - start} ms`)
      } catch (e) {
        console.warn(`jei_cutting_tools: ${e}`)
      }
    })
}
