const KS_CUR_RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
const KS_CUR_MC = Java.loadClass('net.minecraft.client.Minecraft')
const KS_CUR_RENDER = Java.loadClass('com.mojang.blaze3d.systems.RenderSystem')
const KS_CUR_WIDGET = Java.loadClass('net.minecraft.client.gui.components.AbstractWidget')
const KS_CUR_PRIORITY = Java.loadClass('net.neoforged.bus.api.EventPriority')
const KS_CUR_PANEL = KS_CUR_RL.parse('kitchensink:textures/gui/curios_panel.png')
const KS_CUR_SLOTS = KS_CUR_RL.parse('kitchensink:textures/gui/curios_slots.png')
const KS_CUR_ART = KS_CUR_RL.parse('curios:textures/gui/curios/inventory.png')
const KS_CUR_NAME = 'top.theillusivec4.curios.client.gui.'
const KS_CUR_OWN = 46
const KS_CUR_HEAD = 17
const KS_CUR_GAP = 14
const KS_CUR_OUT = -4000

const KS_CUR_ORDER = ('head necklace amulet scroll spellstone heart_amulet back wing body sentient_armour_socket ' +
  'ring bracelet hands brooch geas rune ' +
  'belt feet charm curio ' +
  'trinket element_holder battery prism_monocle ' +
  'jetpack hdpe_elytra scuba_mask scuba_tank free_runners portable_hazmat_suit canteen energy_tablet portable_qio_dashboard qio ' +
  'portable_teleporter teleporter dosimeter geiger_counter magnetizer refinedstorage_curios_integration adv_pattern_encoder logistics_wrench psd ' +
  'rings waist talisman face pin pigment_palette an_focus bundle klein_star transmutation_tablet ' +
  'spellbook tome bindingkey tiab backpack quiver sheath crafting_on_a_stick deep_learner').split(' ')
const KS_CUR_RANK = {}
KS_CUR_ORDER.forEach((id, i) => { KS_CUR_RANK[id] = i })

const KS_CUR_GRID = (total, width, height) => {
  let rows = Math.max(1, Math.min(8, Math.floor((height - 49 - KS_CUR_HEAD - KS_CUR_GAP - 83) / 18)))
  let first = Math.max(9, Math.min(20, Math.ceil(total / rows)))
  let last = Math.max(first, Math.min(20, first + 4, Math.floor((width - 14) / 18)))
  let cols = first
  for (let c = first + 1; c <= last; c++) {
    if (Math.ceil(total / c) * c < Math.ceil(total / cols) * cols) cols = c
  }
  rows = Math.ceil(total / cols)
  return { cols: cols, rows: rows, width: 14 + 18 * cols, height: KS_CUR_HEAD + 18 * rows + KS_CUR_GAP + 83 }
}

let ksCurScreen = null
let ksCurGrid = null
let ksCurToggles = []
let ksCurButton = null
let ksCurBroken = false

const KS_CUR_CLASS = object => String(object).split('@')[0]

const KS_CUR_LAYOUT = screen => {
  let menu = screen.getMenu()
  let slots = menu.slots
  let total = slots.size() - KS_CUR_OWN
  let grid = KS_CUR_GRID(total, screen.width, screen.height)
  let place = (index, x, y) => { let slot = slots.get(index); slot.x = x; slot.y = y }
  for (let i = 0; i < 9; i++) place(i, KS_CUR_OUT, KS_CUR_OUT)
  place(45, KS_CUR_OUT, KS_CUR_OUT)
  let left = (grid.width - 160) / 2
  let top = KS_CUR_HEAD + 18 * grid.rows + KS_CUR_GAP + 1
  for (let i = 0; i < 27; i++) place(9 + i, left + 18 * (i % 9), top + 18 * Math.floor(i / 9))
  for (let i = 0; i < 9; i++) place(36 + i, left + 18 * i, top + 58)
  let order = []
  for (let i = 0; i < total; i++) {
    let rank = KS_CUR_RANK[String(slots.get(KS_CUR_OWN + i).getIdentifier())]
    order.push({ slot: KS_CUR_OWN + i, rank: rank === undefined ? 999 : rank })
  }
  order.sort((a, b) => a.rank - b.rank || a.slot - b.slot)
  order.forEach((entry, i) => place(entry.slot, 8 + 18 * (i % grid.cols), KS_CUR_HEAD + 1 + 18 * Math.floor(i / grid.cols)))
  screen.imageWidth = grid.width
  screen.imageHeight = grid.height
  screen.leftPos = Math.floor((screen.width - grid.width) / 2)
  screen.topPos = 24 + Math.max(0, Math.floor((screen.height - 49 - grid.height) / 2))
  screen.updateRenderButtons()
  ksCurButton = null
  screen.children().forEach(widget => {
    if (KS_CUR_CLASS(widget) !== KS_CUR_NAME + 'CosmeticButton') return
    ksCurButton = widget
    widget.visible = false
  })

  ksCurToggles = screen.children().stream().filter(widget => KS_CUR_CLASS(widget) === KS_CUR_NAME + 'RenderButton').toList()
  screen.renderables.removeAll(ksCurToggles)

  menu.grid.clear()
  menu.hasCosmetics = false
  menu.panelWidth = 0
  ksCurGrid = grid
}

const KS_CUR_WIDGETS = (screen, widgets) => {
  let right = screen.leftPos + ksCurGrid.width - 8
  let head = right
  let under = screen.leftPos + 6
  let bottom = screen.topPos + ksCurGrid.height
  widgets.forEach(widget => {
    let type = KS_CUR_CLASS(widget)
    if (type.startsWith(KS_CUR_NAME)) return
    if (type === 'net.p3pp3rf1y.sophisticatedcore.client.gui.controls.Button') {
      let Position = Java.loadClass('net.p3pp3rf1y.sophisticatedcore.client.gui.utils.Position')
      widget.setPosition(new Position(screen.leftPos + (ksCurGrid.width + 162) / 2 - 12, bottom - 83 - 13))
      return
    }
    if (!(widget instanceof KS_CUR_WIDGET)) return
    if (type === 'net.minecraft.client.gui.components.ImageButton') { widget.visible = false; return }
    let x = widget.getX()
    let y = widget.getY()
    if (x + widget.getWidth() <= screen.leftPos || x >= screen.leftPos + ksCurGrid.width || y + widget.getHeight() <= screen.topPos || y >= bottom) return
    if (widget.getWidth() <= 12 && widget.getHeight() <= 12) {
      head -= widget.getWidth()
      widget.setPosition(head, screen.topPos + 4)
      head -= 2
    } else {
      widget.setPosition(under, bottom + 2)
      under += widget.getWidth() + 2
    }
  })
}

const KS_CUR_TRASH = screen => {
  if (!Platform.isLoaded('trashslot')) return
  let layout = Java.loadClass('net.blay09.mods.trashslot.client.LayoutManager').getLayout(screen)
  let settings = Java.loadClass('net.blay09.mods.trashslot.TrashSlotSaveState').getSettings(screen, layout)
  let x = settings.getSlotX()
  let y = settings.getSlotY()
  let auto = x === 60 && y === 83
  for (let cols = 9; cols <= 20 && !auto; cols++) auto = x === 9 * cols - 21 && (y - (KS_CUR_HEAD + KS_CUR_GAP + 83) / 2) % 9 === 0
  if (!auto) return
  settings.setSlotX(ksCurGrid.width / 2 - 28)
  settings.setSlotY(ksCurGrid.height / 2)
}

const KS_CUR_FAIL = (screen, e) => {
  ksCurBroken = true
  ksCurScreen = null
  console.warn(`curios_screen: ${e}`)
  try {
    screen.imageWidth = 176
    screen.imageHeight = 166
    screen.leftPos = Math.floor((screen.width - 176) / 2)
    screen.topPos = Math.floor((screen.height - 166) / 2)
    screen.getMenu().resetSlots()
    screen.updateRenderButtons()
  } catch (e2) {
    console.warn(`curios_screen: ${e2}`)
  }
}

NativeEvents.onEvent(KS_CUR_PRIORITY.HIGHEST, Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Init$Post'), event => {
  ksCurScreen = null
  let screen = event.getScreen()
  if (ksCurBroken || KS_CUR_CLASS(screen) !== KS_CUR_NAME + 'CuriosScreen') return
  try {
    if (screen.getMenu().slots.size() <= KS_CUR_OWN) return
    if (screen.getMenu().panelWidth === 0) screen.getMenu().resetSlots()
    KS_CUR_LAYOUT(screen)
    KS_CUR_TRASH(screen)
    ksCurScreen = screen
  } catch (e) {
    KS_CUR_FAIL(screen, e)
  }
})

NativeEvents.onEvent(KS_CUR_PRIORITY.LOWEST, Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Init$Post'), event => {
  if (ksCurScreen == null || event.getScreen() != ksCurScreen) return
  try {
    KS_CUR_WIDGETS(ksCurScreen, event.getListenersList())
  } catch (e) {
    KS_CUR_FAIL(event.getScreen(), e)
  }
})

NativeEvents.onEvent(KS_CUR_PRIORITY.HIGHEST, Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Render$Pre'), event => {
  if (ksCurScreen == null || event.getScreen() != ksCurScreen || ksCurScreen.getMenu().panelWidth === 0) return
  try {
    KS_CUR_LAYOUT(ksCurScreen)
    KS_CUR_WIDGETS(ksCurScreen, ksCurScreen.children())
  } catch (e) {
    KS_CUR_FAIL(event.getScreen(), e)
  }
})

ClientEvents.loggedIn(event => {
  if (!Platform.isLoaded('curios')) return
  try {
    let page = Java.loadClass('top.theillusivec4.curios.common.CuriosConfig').SERVER.maxSlotsPerPage
    page.set(Java.loadClass('java.lang.Integer').valueOf('1000'))
    page.clearCache()
  } catch (e) {
    console.warn(`curios_screen: ${e}`)
  }
})

const KS_CUR_ON_BUTTON = (mouseX, mouseY) => ksCurButton != null &&
  mouseX >= ksCurScreen.leftPos + 8 && mouseX < ksCurScreen.leftPos + 28 && mouseY >= ksCurScreen.topPos - 18 && mouseY < ksCurScreen.topPos - 1

NativeEvents.onEvent(KS_CUR_PRIORITY.HIGHEST, Java.loadClass('net.neoforged.neoforge.client.event.ContainerScreenEvent$Render$Background'), event => {
  if (ksCurScreen == null || event.getContainerScreen() != ksCurScreen) return
  try {
    let g = event.getGuiGraphics()
    let x = ksCurScreen.leftPos
    let y = ksCurScreen.topPos
    let w = ksCurGrid.width / 2
    let h = Math.floor(ksCurGrid.height / 2)
    let low = ksCurGrid.height - h
    g.flush()
    KS_CUR_RENDER.disableDepthTest()
    KS_CUR_RENDER.enableBlend()
    if (ksCurButton != null) {
      g.blit(KS_CUR_ART, x + 4, y - 23, 32, 0, 28, 24, 256, 256)
      let state = (ksCurScreen.getMenu().isViewingCosmetics ? 'on' : 'off') + (KS_CUR_ON_BUTTON(event.getMouseX(), event.getMouseY()) ? '_highlighted' : '')
      g.blitSprite(KS_CUR_RL.parse('curios:cosmetic_' + state), x + 8, y - 18, 20, 17)
    }
    g.blit(KS_CUR_PANEL, x, y, 0, 0, w, h, 384, 320)
    g.blit(KS_CUR_PANEL, x + w, y, 384 - w, 0, w, h, 384, 320)
    g.blit(KS_CUR_PANEL, x, y + h, 0, 320 - low, w, low, 384, 320)
    g.blit(KS_CUR_PANEL, x + w, y + h, 384 - w, 320 - low, w, low, 384, 320)

    g.blit(KS_CUR_SLOTS, x + 7, y + KS_CUR_HEAD, 0, 0, 18 * ksCurGrid.cols, 18 * ksCurGrid.rows, 512, 256)
    if (ksCurScreen.getMenu().isViewingCosmetics) {
      let slots = ksCurScreen.getMenu().slots
      for (let i = KS_CUR_OWN; i < slots.size(); i++) {
        let slot = slots.get(i)
        if (slot.isCosmetic()) g.blit(KS_CUR_ART, x + slot.x - 1, y + slot.y - 1, 32, 50, 18, 18, 256, 256)
      }
    }
    let left = x + (ksCurGrid.width - 162) / 2
    let bottom = y + ksCurGrid.height
    g.blit(KS_CUR_SLOTS, left, bottom - 83, 0, 0, 162, 54, 512, 256)
    g.blit(KS_CUR_SLOTS, left, bottom - 25, 0, 144, 162, 18, 512, 256)
    KS_CUR_RENDER.clear(256, false)
  } catch (e) {
    KS_CUR_FAIL(event.getContainerScreen(), e)
  }
})

NativeEvents.onEvent(KS_CUR_PRIORITY.HIGHEST, Java.loadClass('net.neoforged.neoforge.client.event.ContainerScreenEvent$Render$Foreground'), event => {
  if (ksCurScreen == null || event.getContainerScreen() != ksCurScreen) return
  try {
    let g = event.getGuiGraphics()
    let font = KS_CUR_MC.getInstance().font
    let write = (text, x, y) => g['drawString(net.minecraft.client.gui.Font,java.lang.String,int,int,int,boolean)'](font, text, x, y, 0xC9D6EE, false)
    let pose = g.pose()
    pose.pushPose()
    try {
      pose['translate(float,float,float)'](-ksCurScreen.leftPos, -ksCurScreen.topPos, 0)
      ksCurToggles.forEach(toggle => toggle.renderButtonOverlay(g, event.getMouseX(), event.getMouseY(), 0))
    } finally {
      pose.popPose()
    }
    let old = font['width(java.lang.String)'](ksCurScreen.getTitle().getString())
    g['fill(int,int,int,int,int)'](96, 5, 98 + old, 15, 0xFF162238 | 0)
    write('Curios', 8, 6)
    write('Inventory', (ksCurGrid.width - 160) / 2, ksCurGrid.height - 83 - 11)
    if (KS_CUR_ON_BUTTON(event.getMouseX(), event.getMouseY())) {
      ksCurScreen['setTooltipForNextRenderPass(net.minecraft.network.chat.Component)'](Text.translate('gui.curios.toggle.cosmetics'))
    }
  } catch (e) {
    KS_CUR_FAIL(event.getContainerScreen(), e)
  }
})

NativeEvents.onEvent(KS_CUR_PRIORITY.HIGHEST, Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$MouseButtonPressed$Pre'), event => {
  if (ksCurScreen == null || event.getScreen() != ksCurScreen || event.getButton() !== 0) return
  try {
    if (!KS_CUR_ON_BUTTON(event.getMouseX(), event.getMouseY())) return
    event.setCanceled(true)
    ksCurButton.playDownSound(KS_CUR_MC.getInstance().getSoundManager())
    ksCurButton.onPress()
  } catch (e) {
    console.warn(`curios_screen: ${e}`)
  }
})
