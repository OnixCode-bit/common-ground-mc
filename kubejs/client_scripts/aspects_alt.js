const KS_ASPECT_HEADERS = ["'tooltip.thaumaturge.aspects.header'", "'tooltip.thaumaturge.filter.header'"]
const KS_ASPECT_CHIPS = 'AspectChipsTooltip['
let ksAspectScreen = null

function ksAspectHide(elements) {
  try {
    if (ksAspectScreen == null) ksAspectScreen = Java.loadClass('net.minecraft.client.gui.screens.Screen')
    if (ksAspectScreen.hasAltDown()) return
    let inBlock = false
    elements.removeIf(either => {
      let line = either.left().orElse(null)
      if (line == null) {
        inBlock = false
        return String(either.right().orElse(null)).startsWith(KS_ASPECT_CHIPS)
      }
      let contents = ''
      try { contents = String(line.getContents()) } catch (e) {  }
      if (KS_ASPECT_HEADERS.some(k => contents.includes(k))) {
        inBlock = true
        return true
      }

      inBlock = inBlock && contents === 'literal{  }' && !line.getSiblings().isEmpty()
      return inBlock
    })
  } catch (e) {
    console.warn(`aspects_alt: ${e}`)
  }
}

if (Platform.isLoaded('thaumaturge')) {
  NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').LOWEST,
    Java.loadClass('net.neoforged.neoforge.client.event.RenderTooltipEvent$GatherComponents'),
    event => ksAspectHide(event.getTooltipElements()))
}

if (Platform.isLoaded('thaumaturge') && Platform.isLoaded('iceberg') && global.ksOnce.add('aspects_iceberg')) {
  try {

    let iceEvents = Java.loadClass('com.anthonyhilyard.iceberg.events.client.RenderTooltipEvents')
    let IceGather = Java.loadClass('com.anthonyhilyard.iceberg.events.client.RenderTooltipEvents$Gather')
    let IceResult = Java.loadClass('com.anthonyhilyard.iceberg.events.client.RenderTooltipEvents$GatherResult')
    let Interaction = Java.loadClass('net.minecraft.world.InteractionResult')
    iceEvents.GATHER.register(Java.cast(IceGather, (stack, w, h, elements, maxWidth, index) => {
      ksAspectHide(elements)
      return new IceResult(Interaction.PASS, maxWidth, elements)
    }))
  } catch (e) {
    console.warn(`aspects_alt (Iceberg): ${e}`)
  }
}
