const KS_TIP_ALIASES = "'jei.tooltip.item.search.aliases'"
const KS_TIP_LOWEST = Java.loadClass('net.neoforged.bus.api.EventPriority').LOWEST
let KS_TIP_FAIL = false

NativeEvents.onEvent(KS_TIP_LOWEST, Java.loadClass('net.neoforged.neoforge.client.event.RenderTooltipEvent$GatherComponents'), event => {
  try {
    let elements = event.getTooltipElements()
    let line = i => i < elements.size() ? elements.get(i).left().orElse(null) : null
    let text = i => {
      let l = line(i)
      try { return l == null ? '' : String(l.getContents()) } catch (e) { return '' }
    }
    let blank = i => { let l = line(i); return l != null && String(l.getString()) === '' }
    for (let i = elements.size() - 1; i >= 0; i--) {
      if (!text(i).includes(KS_TIP_ALIASES)) continue
      while (i + 1 < elements.size() && text(i + 1).startsWith('literal{\u2022 ')) elements.remove(i + 1)
      elements.remove(i)
      if (i > 0 && blank(i - 1)) elements.remove(i - 1)
      break
    }
    if (elements.size() > 2 && blank(1)) elements.remove(1)
  } catch (e) {
    console.warn(`tooltip_compact: ${e}`)
  }
})

function KS_TIP_SCALE() {
  let minecraft = Java.loadClass('net.minecraft.client.Minecraft')
  let Context = Java.loadClass('dev.xylonity.tooltipoverhaul.client.render.TooltipContext')
  let Renderer = Java.loadClass('dev.xylonity.tooltipoverhaul.client.render.TooltipRenderer')
  let Equipped = Java.loadClass('dev.xylonity.tooltipoverhaul.client.util.EquippedContextCalculator')
  let Scroll = Java.loadClass('dev.xylonity.tooltipoverhaul.client.util.TooltipScrollState')
  let ArrayList = Java.loadClass('java.util.ArrayList')

  Renderer.COUNTER = -1

  NativeEvents.onEvent(KS_TIP_LOWEST, Java.loadClass('net.neoforged.neoforge.client.event.RenderTooltipEvent$Pre'), event => {
    if (KS_TIP_FAIL || Renderer.COUNTER < 0) return
    let window = minecraft.getInstance().getWindow()
    let gui = window.getGuiScale()
    if (gui < 3) return
    let size = gui - 0.5
    let scale = size / gui
    let graphics = event.getGraphics()
    let pose = graphics.pose()
    pose.pushPose()
    try {
      let up = n => Math.round(n / scale)
      let x = up(event.getX()), y = up(event.getY()), w = up(event.getScreenWidth()), h = up(event.getScreenHeight())
      let font = event.getFont(), place = event.getTooltipPositioner(), stack = event.getItemStack()
      let main = new Context(graphics, font, new ArrayList(event.getComponents()), x, y, w, h, place, stack, true)
      let mainTip = new Renderer(main)
      let worn = Equipped.from(graphics, font, x, y, place, stack, w, h)
      let wornTip = null
      pose.scale(scale, scale, 1)
      if (worn != null) {
        wornTip = new Renderer(worn)
        main.setOtherTooltipContext(worn)
        worn.setOtherTooltipContext(main)
        wornTip.init()
      }
      mainTip.init()
      if (wornTip != null) {
        wornTip.adjustLayout()
        mainTip.adjustLayout()
      }
      if (!mainTip.canRender()) return

      let scroll = Scroll.isIsActive()
      if (scroll) window.setGuiScale(size)
      try {
        if (mainTip.render() && wornTip != null) wornTip.render()
      } finally {
        if (scroll) window.setGuiScale(gui)
      }
      Renderer.COUNTER = -1
      event.setCanceled(true)
    } catch (e) {
      KS_TIP_FAIL = true
      console.warn(`tooltip_compact, tamanho: ${e}`)
    } finally {
      pose.popPose()
    }
  })
}

if (Platform.isLoaded('tooltipoverhaul')) KS_TIP_SCALE()
