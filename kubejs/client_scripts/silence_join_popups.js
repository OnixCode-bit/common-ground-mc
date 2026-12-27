const KS_BLOCKED_SCREENS = [
  'dev.corgitaco.enhancedcelestials.client.gui.EC2AnnouncementScreen',
]
const KS_BLOCKED_MESSAGES = [
  '[Warning] Ender IO is in alpha',
]

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Opening'), event => {
  try {
    let ksScreen = event.getNewScreen()

    if (ksScreen != null && KS_BLOCKED_SCREENS.includes(String(ksScreen).split('@')[0])) {
      event.setCanceled(true)
    }
  } catch (e) {
    console.warn(`silence_join_popups (screen): ${e}`)
  }
})

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ClientChatReceivedEvent$System'), event => {
  try {
    let ksText = String(event.getMessage().getString())
    if (KS_BLOCKED_MESSAGES.some(prefix => ksText.startsWith(prefix))) event.setCanceled(true)
  } catch (e) {
    console.warn(`silence_join_popups (chat): ${e}`)
  }
})
