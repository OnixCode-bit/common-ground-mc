const KS_TAB_RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
const KS_TAB_OFF = KS_TAB_RL.parse('kitchensink:textures/gui/tab_off.png')
const KS_TAB_ON = KS_TAB_RL.parse('kitchensink:textures/gui/tab_on.png')
const KS_TAB_HOVER = KS_TAB_RL.parse('kitchensink:textures/gui/tab_hover.png')
const KS_TAB_W = 26
const KS_TAB_H = 27
const KS_TAB_MC = Java.loadClass('net.minecraft.client.Minecraft')

const KS_TABS = [
  {
    name: 'Inventory', icon: 'minecraft:chest', mod: 'minecraft',
    screen: 'net.minecraft.client.gui.screens.inventory.InventoryScreen',
    open: player => {
      let Close = Java.loadClass('net.minecraft.network.protocol.game.ServerboundContainerClosePacket')
      let Inventory = Java.loadClass('net.minecraft.client.gui.screens.inventory.InventoryScreen')
      player.connection.send(new Close(player.containerMenu.containerId))
      player.containerMenu = player.inventoryMenu
      KS_TAB_MC.getInstance().setScreen(new Inventory(player))
    }
  },
  {
    name: 'Curios', sprite: 'curios:button',
    mod: 'curios',
    screen: 'top.theillusivec4.curios.client.gui.CuriosScreen',
    open: () => {
      let Packet = Java.loadClass('top.theillusivec4.curios.common.network.client.CPacketOpenCurios')
      let Stack = Java.loadClass('net.minecraft.world.item.ItemStack')
      Java.loadClass('net.neoforged.neoforge.network.PacketDistributor').sendToServer(new Packet(Stack.EMPTY))
    }
  },
  {
    name: 'Accessories', icon: 'aether:golden_pendant', mod: 'accessories',
    screen: 'io.wispforest.accessories.client.gui.AccessoriesExperimentalScreen',
    open: () => Java.loadClass('io.wispforest.accessories.client.AccessoriesClient').attemptToOpenScreen()
  },
  {
    name: 'Dog Inventories', icon: 'doggytalents:treat_bag', mod: 'doggytalents',
    screen: 'doggytalents.client.screen.DogInventoriesScreen',
    open: () => {
      let Target = Java.loadClass('doggytalents.common.network.PacketDistributor')
      let Data = Java.loadClass('doggytalents.common.network.packet.data.OpenDogScreenData')
      Java.loadClass('doggytalents.common.network.PacketHandler').send(Target.SERVER.noArg(), Data.dogInventory(false))
    }
  }
].filter(tab => tab.mod === 'minecraft' || Platform.isLoaded(tab.mod))

const KS_TAB_CLASS = object => String(object).split('@')[0]
let ksTabScreen = null
let ksTabCurrent = -1
let ksTabMouse = null
let ksTabHidden = false

const KS_TAB_ORIGIN = screen => {
  let right = screen.getGuiLeft() + screen.getXSize()
  let top = screen.getGuiTop()
  if (KS_TABS[ksTabCurrent].name === 'Accessories') {
    screen.children().forEach(child => {
      if (!child.rootComponent) return
      let Part = Java.loadClass('io.wispforest.owo.ui.core.Component')
      let row = child.rootComponent.childById(Part, 'armor_entity_layout')
      let doll = child.rootComponent.childById(Part, 'entity_rendering_component')
      if (row != null && doll != null) { right = doll.x() + Math.floor(doll.width() / 2) + 60; top = row.y() }
    })
  }
  return { x: right - 4 - KS_TABS.length * (KS_TAB_W + 1), y: top - KS_TAB_H + 4 }
}

const KS_TAB_MOUSE = () => {
  let saved = ksTabMouse
  ksTabMouse = null
  if (saved == null || Date.now() - saved.time > 2000) return
  let mc = KS_TAB_MC.getInstance()
  let window = mc.getWindow()

  if (mc.mouseHandler.xpos() !== Math.floor(window.getScreenWidth() / 2) || mc.mouseHandler.ypos() !== Math.floor(window.getScreenHeight() / 2)) return

  Java.loadClass('com.mojang.blaze3d.platform.InputConstants').grabOrReleaseMouse(window.getWindow(), 212993, saved.x, saved.y)
}

const KS_TAB_AT = (screen, mouseX, mouseY) => {
  let o = KS_TAB_ORIGIN(screen)
  if (mouseY < o.y || mouseY >= o.y + KS_TAB_H - 4 || mouseX < o.x) return -1
  let i = Math.floor((mouseX - o.x) / (KS_TAB_W + 1))
  return i < KS_TABS.length ? i : -1
}

NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').LOWEST,
  Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Init$Post'), event => {
    ksTabScreen = null
    try {
      let screen = event.getScreen()
      let name = KS_TAB_CLASS(screen)
      ksTabCurrent = KS_TABS.findIndex(tab => tab.screen === name)
      if (ksTabCurrent < 0 || KS_TABS.length < 2) return
      KS_TAB_MOUSE()
      event.getListenersList().forEach(widget => {
        let type = KS_TAB_CLASS(widget)
        if (type === 'top.theillusivec4.curios.client.gui.CuriosButton' || type === 'doggytalents.client.screen.widget.DogInventoryButton') widget.visible = false
      })
      KS_TABS.forEach(tab => { if (!tab.stack && tab.icon) tab.stack = Item.of(tab.icon) })
      ksTabHidden = false
      ksTabScreen = screen
    } catch (e) {
      console.warn(`inventory_tabs: ${e}`)
    }
  })

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ContainerScreenEvent$Render$Foreground'), event => {
  if (ksTabScreen == null || event.getContainerScreen() != ksTabScreen) return
  try {
    let screen = ksTabScreen
    if (!ksTabHidden) {
      ksTabHidden = true

      if (Platform.isLoaded('accessories')) screen.owo$getInstancesView().forEach(layer => layer.adapter.rootComponent.children().forEach(child => { child.visible = false }))
    }
    let g = event.getGuiGraphics()
    let o = KS_TAB_ORIGIN(screen)
    let hovered = KS_TAB_AT(screen, event.getMouseX(), event.getMouseY())
    KS_TABS.forEach((tab, i) => {
      let x = o.x + i * (KS_TAB_W + 1) - screen.getGuiLeft()
      let y = o.y - screen.getGuiTop()
      let on = i === ksTabCurrent
      g.blit(on ? KS_TAB_ON : i === hovered ? KS_TAB_HOVER : KS_TAB_OFF, x, y, 0, 0, KS_TAB_W, on ? KS_TAB_H : KS_TAB_H - 4, KS_TAB_W, KS_TAB_H)
      if (tab.sprite) {

        g.setColor(1, 1, 0.97, 1)
        g.blitSprite(KS_TAB_RL.parse(tab.sprite + (i === hovered ? '_highlighted' : '')), x + 8, y + 9, 10, 10)
        g.setColor(1, 1, 1, 1)
      } else {
        g.renderItem(tab.stack, x + 5, y + 6)
      }
    })

    if (hovered >= 0) screen['setTooltipForNextRenderPass(net.minecraft.network.chat.Component)'](Text.of(KS_TABS[hovered].name))
  } catch (e) {
    ksTabScreen = null
    console.warn(`inventory_tabs: ${e}`)
  }
})

NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').HIGHEST,
  Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$MouseButtonPressed$Pre'), event => {
    if (ksTabScreen == null || event.getScreen() != ksTabScreen || event.getButton() !== 0) return
    try {
      let i = KS_TAB_AT(ksTabScreen, event.getMouseX(), event.getMouseY())
      if (i < 0) return
      event.setCanceled(true)
      let player = KS_TAB_MC.getInstance().player
      if (i === ksTabCurrent || !player.containerMenu.getCarried().isEmpty()) return
      let mouse = KS_TAB_MC.getInstance().mouseHandler
      ksTabMouse = { x: mouse.xpos(), y: mouse.ypos(), time: Date.now() }
      KS_TABS[i].open(player)
    } catch (e) {
      console.warn(`inventory_tabs: ${e}`)
    }
  })
