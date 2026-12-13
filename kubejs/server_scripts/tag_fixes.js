ServerEvents.tags('item', event => {
  event.remove('c:glass_blocks/tinted', /^dyenamics:.*_stained_glass$/)
})

ServerEvents.tags('item', event => {
  event.remove('accessories:back', /^sophisticatedbackpacks:.*backpack$/)
})
