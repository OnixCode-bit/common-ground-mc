let ksExportOn = () => {
  try { return !!JsonIO.read('kubejs/ks_export.json') } catch (e) { return false }
}

ServerEvents.loaded(event => {
  if (!ksExportOn()) return
  try {
    let reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    let ids = []
    reg.ITEM.keySet().forEach(k => ids.push(String(k)))
    JsonIO.write('kubejs/exported/ks_items.json', { items: ids })
    console.info(`ks_registry_export: ${ids.length} itens registrados -> kubejs/exported/ks_items.json`)
  } catch (e) {
    console.warn(`ks_registry_export: itens: ${e}`)
  }

  try {
    let reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    let rx = /(^|\s)[a-z0-9_]+\.[a-z0-9_]+\.[a-z0-9_.\/]+/
    let bad = {}
    reg.ITEM.keySet().forEach(k => {
      let id = String(k)
      try {
        let n = String(Item.of(id).getHoverName().getString())
        if (rx.test(n)) bad[id] = n
      } catch (e) {}
    })
    JsonIO.write('kubejs/exported/ks_names_broken.json', bad)
    console.info(`ks_registry_export: ${Object.keys(bad).length} itens com nome quebrado -> kubejs/exported/ks_names_broken.json`)
  } catch (e) {
    console.warn(`ks_registry_export: nomes: ${e}`)
  }

  try {
    let reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    let DA = Java.loadClass('net.minecraft.world.entity.ai.attributes.DefaultAttributes')
    let A = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
    let mobs = {}
    reg.ENTITY_TYPE.keySet().forEach(k => {
      try {
        let t = reg.ENTITY_TYPE.get(k)
        if (!DA.hasSupplier(t)) return
        let s = DA.getSupplier(t)
        let g = a => { try { return s.hasAttribute(a) ? Number(s.getBaseValue(a)) : 0 } catch (e) { return 0 } }
        mobs[String(k)] = { health: g(A.MAX_HEALTH), armor: g(A.ARMOR), toughness: g(A.ARMOR_TOUGHNESS) }
      } catch (e) { }
    })
    JsonIO.write('kubejs/exported/ks_mobs.json', mobs)
    console.info(`ks_registry_export: ${Object.keys(mobs).length} mobs -> kubejs/exported/ks_mobs.json`)
  } catch (e) {
    console.warn(`ks_registry_export: mobs: ${e}`)
  }

  try {
    let reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
    let DC = Java.loadClass('net.minecraft.core.component.DataComponents')
    let foods = {}
    reg.ITEM.keySet().forEach(k => {
      try {
        let f = reg.ITEM.get(k).components().get(DC.FOOD)
        if (f) foods[String(k)] = { nutrition: Number(f.nutrition()), saturation: Number(f.saturation()) }
      } catch (e) { }
    })
    JsonIO.write('kubejs/exported/ks_foods.json', foods)
    console.info(`ks_registry_export: ${Object.keys(foods).length} comidas -> kubejs/exported/ks_foods.json`)
  } catch (e) {
    console.warn(`ks_registry_export: comidas: ${e}`)
  }
})

let KS_EMC_EXPORTED = false
PlayerEvents.loggedIn(event => {
  if (KS_EMC_EXPORTED || !ksExportOn()) return
  KS_EMC_EXPORTED = true
  try {
    if (Platform.isLoaded('projecte')) {
      let reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
      let proxy = Java.loadClass('moze_intel.projecte.api.proxy.IEMCProxy').INSTANCE

      let getValue = proxy['getValue(net.minecraft.world.item.ItemStack)']
      let emc = {}
      let all = {}
      let comEmc = 0
      let semEmc = 0
      reg.ITEM.keySet().forEach(k => {
        let id = String(k)
        let v = 0
        try { v = Number(getValue.call(proxy, Item.of(id))) } catch (e) { v = -1 }
        all[id] = v
        if (v > 0) comEmc++; else semEmc++
        if (id.indexOf('creative') < 0 && id.indexOf('kitchensink:') !== 0 && id.indexOf('infinity') < 0 &&
            id.indexOf('infinite') < 0 && id.indexOf('ultimate') < 0) return
        emc[id] = v
      })

      if (Platform.isLoaded('extendedcrafting')) {
        try {
          let SR = Java.loadClass('com.blakebr0.extendedcrafting.singularity.SingularityRegistry')
          let SU = Java.loadClass('com.blakebr0.extendedcrafting.singularity.SingularityUtils')
          SR.getInstance().getSingularities().forEach(s => {
            let v = 0
            try { v = Number(getValue.call(proxy, SU.getItemForSingularity(s))) } catch (e) { v = -1 }
            emc[`extendedcrafting:singularity{${s.getId()}}`] = v
          })
        } catch (e) {
          console.warn(`ks_registry_export: singularidades: ${e}`)
        }
      }
      JsonIO.write('kubejs/exported/ks_emc.json', emc)
      JsonIO.write('kubejs/exported/ks_emc_all.json', all)
      console.info(`ks_registry_export: EMC de ${Object.keys(all).length} itens (${comEmc} com EMC, ${semEmc} sem) -> kubejs/exported/ks_emc_all.json`)
    }
  } catch (e) {
    console.warn(`ks_registry_export: emc: ${e}`)
  }

  try {
    let ids = []
    event.server.getRecipeManager().getRecipes().forEach(h => ids.push(String(h.id())))
    JsonIO.write('kubejs/exported/ks_recipes.json', { recipes: ids })
    console.info(`ks_registry_export: ${ids.length} receitas ativas -> kubejs/exported/ks_recipes.json`)
  } catch (e) {
    console.warn(`ks_registry_export: receitas: ${e}`)
  }
})
