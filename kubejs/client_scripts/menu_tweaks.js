const KS_MENU_TITLE = 'net.minecraft.client.gui.screens.TitleScreen'
const KS_MENU_REALMS_KEY = "'menu.online'"

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Init$Post'), event => {
  try {
    if (String(event.getScreen()).split('@')[0] !== KS_MENU_TITLE) return
    let ksRealms = null
    event.getListenersList().forEach(w => {
      try {
        if (ksRealms == null && String(w.getMessage().getContents()).includes(KS_MENU_REALMS_KEY)) ksRealms = w
      } catch (e) {  }
    })
    if (ksRealms == null) return
    let ksY = ksRealms.getY()
    let ksStep = ksRealms.getHeight() + 4
    event.removeListener(ksRealms)
    event.getListenersList().forEach(w => {
      try {
        if (w.getY() > ksY) w.setY(w.getY() - ksStep)
      } catch (e) {  }
    })
  } catch (e) {
    console.warn(`menu_tweaks: ${e}`)
  }
})
