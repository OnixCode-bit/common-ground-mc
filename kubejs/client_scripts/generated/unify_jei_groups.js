const KS_JEI_ITEM_GROUPS = {}
const KS_JEI_FLUID_GROUPS = {}
const KS_JEI_GROUP_NAMES = {}
const KS_JEI_TAG_GROUPS = []
const KS_JEI_COLOR_GROUPS = {}

if (typeof CGEvents !== 'undefined') CGEvents.groups(event => {

  let label = (kind, g) => {
    let n = KS_JEI_GROUP_NAMES[kind + ':' + g] || {}
    let fb = n.en || g.replace(/_/g, ' ')

    if (n.src && Item.exists(n.src)) { try { fb = String(Item.of(n.src).getHoverName().getString()) } catch (e) {} }
    try { return String(Text['translatableWithFallback(java.lang.String,java.lang.String)']('ks_groups.' + kind + '.' + g, fb).getString()) } catch (e) { return fb }
  }
  event.source('kitchensink_unify', b => {
    Object.keys(KS_JEI_ITEM_GROUPS).forEach(g => {
      try {
        let ids = KS_JEI_ITEM_GROUPS[g].filter(id => Item.exists(id))
        if (ids.length < 2) return
        b.add('ks_item_' + g, label('item', g) + ' ×' + ids.length, b.any(ids.map(id => b.itemId(id))))
      } catch (e) { console.warn(`unify_jei_groups: item ${g} ignorado (${e})`) }
    })
    Object.keys(KS_JEI_COLOR_GROUPS).forEach(g => {
      try {
        let ids = KS_JEI_COLOR_GROUPS[g].ids.filter(id => Item.exists(id))
        if (ids.length < 10) return
        b.add('ks_color_' + g.replace(/[^a-z0-9_]/g, '_'), KS_JEI_COLOR_GROUPS[g].name + ' ×' + ids.length, b.any(ids.map(id => b.itemId(id))))
      } catch (e) { console.warn(`unify_jei_groups: cores ${g} ignorado (${e})`) }
    })
    KS_JEI_TAG_GROUPS.forEach(t => {
      try { b.add('ks_tag_' + t[0], t[1], b.itemTag(t[2])) } catch (e) { console.warn(`unify_jei_groups: tag ${t[2]} ignorada (${e})`) }
    })
    Object.keys(KS_JEI_FLUID_GROUPS).forEach(g => {
      try {
        let ids = KS_JEI_FLUID_GROUPS[g]
        b.add('ks_fluid_' + g, label('fluid', g) + ' ×' + ids.length, b.any(ids.map(id => b.fluidId(id))))
      } catch (e) { console.warn(`unify_jei_groups: fluido ${g} ignorado (${e})`) }
    })
  })
})
