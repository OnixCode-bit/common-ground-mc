const KS_TOME_FLAG = 'kitchensink_starter_tome'
const KS_TOME_BOOKS = [
  { id: 'ars_nouveau:worn_notebook', mod: 'ars_nouveau' },
  { id: 'astralsorcery:tome', mod: 'astralsorcery' },
  { id: 'silentgear:material_book', mod: 'silentgear' },
  { id: 'integrateddynamics:on_the_dynamics_of_integration', mod: 'integrateddynamics', defined: 'integratedtunnels' },
  { id: 'herbsandharvest:guide_book', mod: 'herbsandharvest' },
  { id: 'patchouli:guide_book', book: 'merrymaking:merrymanual', mod: 'merrymaking' },
  { id: 'patchouli:guide_book', book: 'mffs:handbook', mod: 'mffs' },
  { id: 'patchouli:guide_book', book: 'animal_pen:guide_book', mod: 'animal_pen' },
  { id: 'linkingbooks:guidebook', mod: 'linkingbooks' },
  { id: 'woot_revived:guide', mod: 'woot_revived' },
  { id: 'mekanismengineering:guide_book', mod: 'mekanismengineering' },
  { id: 'patchouli:guide_book', book: 'industrialforegoing:industrial_foregoing', mod: 'industrialforegoing' },
  { id: 'patchouli:guide_book', book: 'pneumaticcraft:book', mod: 'pneumaticcraft' },
  { id: 'ae2:guide', mod: 'ae2' },
  { id: 'powah:book', mod: 'powah' },
  { id: 'patchouli:guide_book', book: 'bigreactors:erguide', mod: 'bigreactors' },

  { id: 'patchouli:guide_book', book: 'patchouli:guia', mod: 'patchouli' },
]

const KS_TOME_STRAYS = [
  { id: 'mekanismengineering:guide_book', tag: 'mekanismengineering.guide_given' },
]

const KS_KIT_BACKPACK = 'sophisticatedbackpacks:backpack'
const KS_KIT_KEEP = ['akashictome:tome', KS_KIT_BACKPACK]
const KS_KIT_DELAY = 40

function ksStarterKit(server, name) {
  let player = server.getPlayerList().getPlayerByName(name)
  if (!player) return
  let inv = player.inventory
  let EMPTY = Java.loadClass('net.minecraft.world.item.ItemStack').EMPTY
  let slots = []
  for (let i = 0; i < 36; i++) slots.push(i)
  slots.push(40)

  slots.forEach(i => {
    let st = inv.getItem(i)
    if (!st.isEmpty() && KS_TOME_STRAYS.some(x => x.id == st.id)) inv.setItem(i, EMPTY)
  })
  if (!Item.exists(KS_KIT_BACKPACK)) return
  let bp = Item.of(KS_KIT_BACKPACK)
  let handler = Java.loadClass('net.p3pp3rf1y.sophisticatedbackpacks.backpack.wrapper.BackpackWrapper')
    .fromStack(bp).getInventoryHandler()
  let moved = 0
  slots.forEach(i => {
    let st = inv.getItem(i)
    if (st.isEmpty() || KS_KIT_KEEP.indexOf(String(st.id)) >= 0) return
    let rest = handler.insertItem(st.copy(), false)
    inv.setItem(i, rest.isEmpty() ? EMPTY : rest)
    if (rest.isEmpty()) moved++
  })
  player.give(bp)
  console.info(`starter_tome: mochila inicial entregue a ${name} com ${moved} item(ns)`)
}

function ksTomeEntry(book) {
  if (!Item.exists(book.id) || !Platform.isLoaded(book.mod)) return null
  let ksComps = [`"akashictome:defined_mod":"${book.defined || book.mod}"`]
  if (book.book) ksComps.push(`"patchouli:book":"${book.book}"`)
  return `{id:"${book.id}",count:1,components:{${ksComps.join(',')}}}`
}

PlayerEvents.loggedIn(event => {
  let player = event.player
  try {
    if (player.tags.contains(KS_TOME_FLAG)) return
    if (!Item.exists('akashictome:tome')) return
    let ksEntries = KS_TOME_BOOKS.map(ksTomeEntry).filter(x => x != null)
    if (ksEntries.length === 0) return
    KS_TOME_STRAYS.forEach(st => { if (Item.exists(st.id)) player.addTag(st.tag) })

    let ksBefore = player.inventory.count('akashictome:tome')
    event.server.runCommandSilent(
      `give ${player.username} akashictome:tome[akashictome:tool_content=[${ksEntries.join(',')}]] 1`)

    player.addTag(KS_TOME_FLAG)
    if (player.inventory.count('akashictome:tome') <= ksBefore) {
      console.warn(`starter_tome: tome de ${player.username} não está no inventário (inventário cheio? caiu no chão)`)
    }
    console.info(`starter_tome: tome entregue a ${player.username} com ${ksEntries.length} livro(s)`)

    let ksName = player.username
    event.server.scheduleInTicks(KS_KIT_DELAY, () => {
      try {
        ksStarterKit(event.server, ksName)
      } catch (e2) {
        console.warn(`starter_tome (kit inicial): ${e2}`)
      }
    })
  } catch (e) {
    console.warn(`starter_tome: ${e}`)
  }
})
