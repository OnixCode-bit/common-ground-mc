ServerEvents.recipes(event => {
  let flag = null
  try { flag = JsonIO.read('kubejs/ato_check.json') } catch (e) { flag = null }
  if (!flag) return
  if (typeof ATO_LOOT_UNIFY_ITEMS === 'undefined') {
    console.warn('ATO check: mapa ATO_LOOT_UNIFY_ITEMS não encontrado (generated/ato_loot_unify.js)')
    return
  }
  let dups = Object.keys(ATO_LOOT_UNIFY_ITEMS).filter(id => Item.exists(id))
  let needles = dups.map(id => `"${id}"`)
  let total = 0, hits = 0
  let byType = {}
  let examples = []
  event.forEachRecipe({}, recipe => {
    total++
    let text
    try { text = String(recipe.json) } catch (e) { return }
    let found = needles.filter(n => text.indexOf(n) >= 0)
    if (found.length === 0) return
    hits++
    let type = String(recipe.type)
    byType[type] = (byType[type] || 0) + 1
    if (examples.length < 40) examples.push(`${recipe.getId()} (${type}): ${found.slice(0, 3).join(', ')}`)
  })
  console.info(`ATO check: ${hits} de ${total} receitas ainda citam item duplicado do ATO`)
  Object.keys(byType).sort((a, b) => byType[b] - byType[a]).forEach(t => console.info(`ATO check:   ${t}: ${byType[t]}`))
  examples.forEach(x => console.info(`ATO check:   ex.: ${x}`))
})
