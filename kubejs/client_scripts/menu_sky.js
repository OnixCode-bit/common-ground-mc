const KS_SKY_MC = Java.loadClass('net.minecraft.client.Minecraft').getInstance()
const KS_SKY = Java.loadClass('net.minecraft.resources.ResourceLocation').parse('kitchensink:textures/gui/menu_sky.png')
let ksSkyFailed = false

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$BackgroundRendered'), event => {
  if (KS_SKY_MC.level != null || ksSkyFailed) return
  try {
    let w = event.getScreen().width
    let h = event.getScreen().height
    let top = Math.max(0, h - 1080)
    event.getGuiGraphics().blit(KS_SKY, 0, top, 840 - Math.floor(w / 2), Math.max(0, 1080 - h), w, h - top, 1920, 1080)
  } catch (e) {
    ksSkyFailed = true
    console.warn(`menu_sky: ${e}`)
  }
})
