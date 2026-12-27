let ksExportOn = () => {
  try { return !!JsonIO.read('kubejs/ks_export.json') } catch (e) { return false }
}

let ksEmcReader = () => {
  if (!Platform.isLoaded('projecte')) return null
  let proxy = Java.loadClass('moze_intel.projecte.api.proxy.IEMCProxy').INSTANCE
  let getValue = proxy['getValue(net.minecraft.world.item.ItemStack)']
  return make => {
    try { return Number(getValue.call(proxy, make())) } catch (e) { return -1 }
  }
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
    let emcOf = ksEmcReader()
    if (emcOf) {
      let reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
      let emc = {}
      let all = {}
      let comEmc = 0
      let semEmc = 0
      reg.ITEM.keySet().forEach(k => {
        let id = String(k)
        let v = emcOf(() => Item.of(id))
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
            emc[`extendedcrafting:singularity{${s.getId()}}`] = emcOf(() => SU.getItemForSingularity(s))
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

const KS_INDEX_DIR = 'kubejs/exported/index'
const KS_INDEX_PART = 4000
let KS_INDEX_LOADED = 0

let ksIndexWriter = (manifest, kind) => {
  let buf = []
  let part = 0
  let rows = 0
  let flush = () => {
    if (!buf.length) return
    let file = `${kind}_${part}.json`
    JsonIO.write(`${KS_INDEX_DIR}/${file}`, buf)
    manifest.parts.push({ file: file, kind: kind, rows: buf.length })
    rows += buf.length
    part++
    buf = []
  }
  return {
    add: line => { buf.push(String(line)); if (buf.length >= KS_INDEX_PART) flush() },
    end: () => { flush(); manifest.counts[kind] = rows }
  }
}

let ksIndexDump = server => {
  let reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
  let started = Date.now()
  let lang = null
  try { lang = String(Java.loadClass('net.minecraft.locale.Language').getInstance().getOrDefault('language.code')) } catch (e) { }
  let manifest = { format: 1, complete: false, started: started, loaded: KS_INDEX_LOADED, language: lang, minecraft: String(Platform.getMcVersion()), parts: [], counts: {}, errors: {} }
  let fail = (kind, id, e) => {
    let list = manifest.errors[kind] || (manifest.errors[kind] = [])
    if (list.length < 200) list.push(`${id}: ${String(e).substring(0, 300)}`)
  }
  let line = o => String(JsonIO.toString(o))
  JsonIO.write(`${KS_INDEX_DIR}/manifest.json`, manifest)

  let out = ksIndexWriter(manifest, 'mods')
  Platform.getMods().values().forEach(m => {
    out.add(line({ id: String(m.getId()), name: String(m.getName()), version: String(m.getVersion()) }))
  })
  out.end()

  let emcOf = ksEmcReader()
  out = ksIndexWriter(manifest, 'items')
  reg.ITEM.keySet().forEach(k => {
    let id = String(k)
    let row = { id: id, name: null, emc: null }
    try {
      let stack = Item.of(id)
      row.name = String(stack.getHoverName().getString())
      if (emcOf) row.emc = emcOf(() => stack)
    } catch (e) { fail('items', id, e) }
    out.add(line(row))
  })
  out.end()

  out = ksIndexWriter(manifest, 'tags')
  reg.ITEM.getTags().forEach(pair => {
    let id = String(pair.getFirst().location())
    try {
      let items = []
      pair.getSecond().forEach(h => items.push(String(h.getRegisteredName())))
      out.add(line({ id: id, items: items }))
    } catch (e) { fail('tags', id, e) }
  })
  out.end()

  let Recipe = Java.loadClass('net.minecraft.world.item.crafting.Recipe')
  let JsonOps = Java.loadClass('com.mojang.serialization.JsonOps')
  let RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
  let GsonHelper = Java.loadClass('net.minecraft.util.GsonHelper')
  let ops = server.registryAccess().createSerializationContext(JsonOps.INSTANCE)
  let files = server.getResourceManager()
  out = ksIndexWriter(manifest, 'recipes')
  server.getRecipeManager().getRecipes().forEach(h => {
    let id = String(h.id())
    let row = { id: id, type: null, pack: null, from: null }
    let raw = null
    let file = null
    try { row.type = String(reg.RECIPE_SERIALIZER.getKey(h.value().getSerializer())) } catch (e) { fail('recipes', id, e) }
    try {
      let found = files.getResource(RL.fromNamespaceAndPath(h.id().getNamespace(), `recipe/${h.id().getPath()}.json`))
      if (found.isPresent()) {
        file = found.get()
        row.pack = String(file.sourcePackId())
      }
    } catch (e) { fail('recipes', id, e) }
    try {
      raw = line(Recipe.CODEC.encodeStart(ops, h.value()).getOrThrow())
      row.from = 'game'
    } catch (e) {
      raw = null
      fail('recipes', id, e)
    }
    if (raw === null && file) {
      try {
        let reader = file.openAsReader()
        raw = line(GsonHelper['parse(java.io.Reader)'](reader))
        row.from = 'file'
        try { reader.close() } catch (e) { }
      } catch (e) {
        raw = null
        fail('recipes', id, e)
      }
    }
    let head = line(row)
    out.add(raw === null ? head : `${head.substring(0, head.length - 1)},"raw":${raw}}`)
  })
  out.end()

  manifest.finished = Date.now()
  manifest.complete = true
  JsonIO.write(`${KS_INDEX_DIR}/manifest.json`, manifest)
  return manifest
}

ServerEvents.commandRegistry(event => {
  if (!ksExportOn()) return
  KS_INDEX_LOADED = Date.now()
  event.register(event.commands.literal('ks_index_dump')
    .requires(src => src.hasPermission(2) || src.getServer().isSingleplayer())
    .executes(ctx => {
      let server = ctx.source.getServer()
      try {
        let m = ksIndexDump(server)
        let msg = `Index dump done in ${Math.round((m.finished - m.started) / 1000)} s: ${m.counts.mods} mods, ${m.counts.items} items, ${m.counts.tags} tags, ${m.counts.recipes} recipes.`
        console.info(`ks_index_dump: ${msg}`)
        server.tell(msg)
        return 1
      } catch (e) {
        console.error(`ks_index_dump: ${e}`)
        server.tell('Index dump failed: see logs/kubejs/server.log')
        return 0
      }
    }))
})
