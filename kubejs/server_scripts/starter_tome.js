const KS_TOME_ITEM = 'eccentrictome:tome'
const KS_TOME_FLAG = 'kitchensink_starter_tome'
const KS_TOME_BOOKS = [
  { id: 'ars_nouveau:worn_notebook', mod: 'ars_nouveau' },
  { id: 'astralsorcery:tome', mod: 'astralsorcery' },
  { id: 'silentgear:material_book', mod: 'silentgear' },
  { id: 'integrateddynamics:on_the_dynamics_of_integration', mod: 'integrateddynamics' },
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
  { id: 'nautec:nautec_guide', mod: 'nautec' },
  { id: 'patchouli:guide_book', book: 'bigreactors:erguide', mod: 'bigreactors' },

  { id: 'patchouli:guide_book', book: 'patchouli:guia', mod: 'patchouli' },
]

const KS_TOME_STRAYS = [
  { id: 'mekanismengineering:guide_book', tag: 'mekanismengineering.guide_given' },
]

const KS_KIT_BACKPACK = 'sophisticatedbackpacks:backpack'
const KS_KIT_KEEP = [KS_TOME_ITEM, KS_KIT_BACKPACK]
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
  console.info(`starter_tome: starter backpack given to ${name} with ${moved} item(s)`)
}

function ksTomeId() {
  let ksHex = '0123456789abcdef'
  let out = ''
  for (let i = 0; i < 36; i++) {
    if (i == 8 || i == 13 || i == 18 || i == 23) out += '-'
    else if (i == 14) out += '4'
    else if (i == 19) out += '8'
    else out += ksHex.charAt(Math.floor(Math.random() * 16))
  }
  return out
}

function ksTomeEntry(book) {
  if (!Item.exists(book.id) || !Platform.isLoaded(book.mod)) return null
  let ksComps = book.book ? `,components:{"patchouli:book":"${book.book}"}` : ''
  return `"${book.mod}":[{id:"${book.id}",count:1${ksComps}}]`
}

PlayerEvents.loggedIn(event => {
  let player = event.player
  try {
    if (player.tags.contains(KS_TOME_FLAG)) return
    if (!Item.exists(KS_TOME_ITEM)) return
    let ksEntries = KS_TOME_BOOKS.map(ksTomeEntry).filter(x => x != null)
    if (ksEntries.length === 0) return
    KS_TOME_STRAYS.forEach(st => { if (Item.exists(st.id)) player.addTag(st.tag) })

    let ksBefore = player.inventory.count(KS_TOME_ITEM)
    event.server.runCommandSilent(
      `give ${player.username} ${KS_TOME_ITEM}[eccentrictome:tome_data={tome_id:"${ksTomeId()}",books:{${ksEntries.join(',')}}}] 1`)

    player.addTag(KS_TOME_FLAG)
    if (player.inventory.count(KS_TOME_ITEM) <= ksBefore) {
      console.warn(`starter_tome: ${player.username}'s tome is not in the inventory (inventory full? dropped on the ground)`)
    }
    console.info(`starter_tome: tome given to ${player.username} with ${ksEntries.length} book(s)`)

    let ksName = player.username
    event.server.scheduleInTicks(KS_KIT_DELAY, () => {
      try {
        ksStarterKit(event.server, ksName)
      } catch (e2) {
        console.warn(`starter_tome (starter kit): ${e2}`)
      }
    })
  } catch (e) {
    console.warn(`starter_tome: ${e}`)
  }
})
