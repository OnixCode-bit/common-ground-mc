const KS_UNIFY_FLUID_HIDE = [
  "productivemetalworks:molten_aluminum",
  "productivemetalworks:molten_brass",
  "productivemetalworks:molten_bronze",
  "productivemetalworks:molten_constantan",
  "productivemetalworks:molten_copper",
  "productivemetalworks:molten_electrum",
  "productivemetalworks:molten_enderium",
  "productivemetalworks:molten_gold",
  "productivemetalworks:molten_invar",
  "productivemetalworks:molten_iridium",
  "productivemetalworks:molten_iron",
  "productivemetalworks:molten_lead",
  "productivemetalworks:molten_lumium",
  "productivemetalworks:molten_netherite",
  "productivemetalworks:molten_nickel",
  "productivemetalworks:molten_osmium",
  "productivemetalworks:molten_platinum",
  "productivemetalworks:molten_signalum",
  "productivemetalworks:molten_silver",
  "productivemetalworks:molten_steel",
  "productivemetalworks:molten_tin",
  "productivemetalworks:molten_uranium",
  "productivemetalworks:molten_zinc"
]

RecipeViewerEvents.removeEntries('fluid', event => {
  KS_UNIFY_FLUID_HIDE.forEach(id => {
    try { event.remove(id) } catch (e) { console.warn(`unify JEI: fluido ${id} ignorado (${e})`) }
  })
})
