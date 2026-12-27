const KS_PAUSE_RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
const KS_PAUSE_PANEL = KS_PAUSE_RL.parse('kitchensink:textures/gui/pause_panel.png')
const KS_PAUSE_GOLD = KS_PAUSE_RL.parse('kitchensink:textures/gui/pause_gold.png')
let ksPauseScreen = null
let ksPauseBack = null

NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').LOWEST,
  Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Init$Post'), event => {
    ksPauseScreen = null
    ksPauseBack = null
    try {
      let screen = event.getScreen()
      if (String(screen).split('@')[0] !== 'net.minecraft.client.gui.screens.PauseScreen') return
      let title = null
      event.getListenersList().forEach(w => {
        try {
          let text = String(w.getMessage().getContents())
          if (text.includes("'menu.returnToGame'")) ksPauseBack = w
          else if (text.includes("'menu.game'")) title = w
        } catch (e) {  }
      })
      if (ksPauseBack == null || ksPauseBack.getWidth() !== 204) { ksPauseBack = null; return }
      if (title != null) {
        title.setY(ksPauseBack.getY() - 16)
        title.setColor(0xB39DDB)
      }
      ksPauseScreen = screen
    } catch (e) {
      console.warn(`pause_menu: ${e}`)
    }
  })

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$BackgroundRendered'), event => {
  if (ksPauseScreen == null || event.getScreen() != ksPauseScreen) return
  try {
    event.getGuiGraphics().blit(KS_PAUSE_PANEL, ksPauseBack.getX() - 28, ksPauseBack.getY() - 54, 0, 0, 260, 202, 260, 202)
  } catch (e) {
    ksPauseScreen = null
    console.warn(`pause_menu: ${e}`)
  }
})

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Render$Post'), event => {
  if (ksPauseScreen == null || event.getScreen() != ksPauseScreen) return
  try {
    let v = ksPauseBack.isHoveredOrFocused() ? 20 : 0
    event.getGuiGraphics().blit(KS_PAUSE_GOLD, ksPauseBack.getX(), ksPauseBack.getY(), 0, v, 204, 20, 204, 40)
  } catch (e) {
    ksPauseScreen = null
    console.warn(`pause_menu: ${e}`)
  }
})
