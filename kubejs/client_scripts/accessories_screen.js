const KS_ACC_SCREEN = 'io.wispforest.accessories.client.gui.AccessoriesExperimentalScreen'
const KS_ACC_ROWS = 7

let ksAccScreen = null
let ksAccSort = null
let ksAccPlaced = false

const KS_ACC_CLASS = object => String(object).split('@')[0]

const KS_ACC_PART = (screen, id) => screen.component(Java.loadClass('io.wispforest.owo.ui.core.Component'), id)

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Opening'), event => {
  let screen = event.getNewScreen()
  if (screen == null || KS_ACC_CLASS(screen) !== KS_ACC_SCREEN) return
  try {
    let menu = screen.getMenu()
    let player = menu.owner()

    let width = Java.loadClass('net.minecraft.client.Minecraft').getInstance().getWindow().getGuiScaledWidth()
    let cols = Math.min(18, Math.floor((width * 0.65 - 190) / 18), Math.ceil(menu.getVisibleAccessoriesSlots().size() / 2 / KS_ACC_ROWS))
    if (cols < 2 || player.accessoriesHolder().columnAmount() !== 1) return
    let property = Java.loadClass('io.wispforest.accessories.networking.holder.HolderProperty').COLUMN_AMOUNT_PROP
    let value = Java.loadClass('java.lang.Integer').valueOf(String(cols))
    property.setData(player, value)
    let Change = Java.loadClass('io.wispforest.accessories.networking.holder.SyncHolderChange')
    Java.loadClass('io.wispforest.accessories.networking.AccessoriesNetworking').sendToServer(new Change(property, value))
  } catch (e) {
    console.warn(`accessories_screen: ${e}`)
  }
})

NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').LOWEST,
  Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Init$Post'), event => {
    ksAccScreen = null
    ksAccSort = null
    if (KS_ACC_CLASS(event.getScreen()) !== KS_ACC_SCREEN) return
    try {
      event.getListenersList().forEach(widget => {
        if (KS_ACC_CLASS(widget) === 'net.p3pp3rf1y.sophisticatedcore.client.gui.controls.Button') ksAccSort = widget
      })
      ksAccPlaced = false
      ksAccScreen = event.getScreen()
    } catch (e) {
      console.warn(`accessories_screen: ${e}`)
    }
  })

const KS_ACC_TRASH = (screen, panel) => {
  if (!Platform.isLoaded('trashslot')) return
  let layout = Java.loadClass('net.blay09.mods.trashslot.client.LayoutManager').getLayout(screen)
  let settings = Java.loadClass('net.blay09.mods.trashslot.TrashSlotSaveState').getSettings(screen, layout)

  let x = panel.x() + panel.width() - 28 - screen.getGuiLeft() - Math.floor(screen.getXSize() / 2)
  let y = panel.y() + panel.height() - screen.getGuiTop() - Math.floor(screen.getYSize() / 2)
  let first = settings.getSlotX() === 60 && settings.getSlotY() === 83
  if (!first && settings.getSlotY() !== y) return
  settings.setSlotX(x)
  settings.setSlotY(y)
  if (first) settings.setEnabled(true)
}

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ContainerScreenEvent$Render$Foreground'), event => {
  if (ksAccScreen == null || event.getContainerScreen() != ksAccScreen) return
  try {
    let screen = ksAccScreen
    let g = event.getGuiGraphics()
    if (!ksAccPlaced) {
      ksAccPlaced = true
      let panel = KS_ACC_PART(screen, 'bottom_inventory_section')
      if (panel != null) KS_ACC_TRASH(screen, panel)
    }
    if (ksAccSort == null) return
    let grid = KS_ACC_PART(screen, 'crafting_grid_button')
    if (grid == null) return
    let x = grid.x() + 2
    let y = grid.y() + 20
    if (ksAccSort.getX() !== x || ksAccSort.getY() !== y) {
      let Position = Java.loadClass('net.p3pp3rf1y.sophisticatedcore.client.gui.utils.Position')
      ksAccSort.setPosition(new Position(x, y))
    }

    let pose = g.pose()
    pose.pushPose()
    try {
      pose['translate(float,float,float)'](-screen.getGuiLeft(), -screen.getGuiTop(), 50)
      ksAccSort.render(g, event.getMouseX(), event.getMouseY(), 0)
      g.flush()
    } finally {
      pose.popPose()
    }
  } catch (e) {
    ksAccScreen = null
    console.warn(`accessories_screen: ${e}`)
  }
})

NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').HIGHEST,
  Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$MouseButtonPressed$Pre'), event => {
    if (ksAccScreen == null || ksAccSort == null || event.getScreen() != ksAccScreen) return
    try {
      if (!ksAccSort.isMouseOver(event.getMouseX(), event.getMouseY())) return
      if (ksAccSort.mouseClicked(event.getMouseX(), event.getMouseY(), event.getButton())) event.setCanceled(true)
    } catch (e) {
      console.warn(`accessories_screen: ${e}`)
    }
  })
