const KS_SORT_SKIP = /^net\.p3pp3rf1y\.|\.(InventoryScreen|CreativeModeInventoryScreen|CuriosScreen|AccessoriesExperimentalScreen)$/

const KS_SORT_PLACE = (group, rows, panel, busy) => {
  let hits = (x, y) => busy.some(b => x < b.x + b.w && b.x < x + group.w && y < b.y + b.h && b.y < y + group.h)
  if (!hits(group.x, group.y)) return null
  let spots = [[rows.right + 2, rows.top], [rows.left - 2 - group.w, rows.top]].filter(s => s[0] >= 4 && s[0] + group.w <= panel.w - 4)
  if (group.w <= 12 && panel.left + panel.w + 1 + group.w <= panel.screen) spots.push([panel.w + 1, rows.top])
  for (let i = 0; i < spots.length; i++) if (!hits(spots[i][0], spots[i][1])) return spots[i]
  return null
}

if (Platform.isLoaded('sophisticatedinventoryinteractions')) {
  NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').LOWEST,
    Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Init$Post'), event => {
      let screen = event.getScreen()
      try {
        if (!(screen instanceof Java.loadClass('net.minecraft.client.gui.screens.inventory.AbstractContainerScreen'))) return
        if (KS_SORT_SKIP.test(String(screen).split('@')[0])) return
        let Injected = Java.loadClass('net.p3pp3rf1y.sophisticatedcore.client.gui.controls.WidgetBase')
        let Widget = Java.loadClass('net.minecraft.client.gui.components.AbstractWidget')
        let Label = Java.loadClass('net.minecraft.client.gui.components.StringWidget')
        let Bag = Java.loadClass('net.minecraft.world.entity.player.Inventory')
        let left = screen.getGuiLeft(), top = screen.getGuiTop()
        let buttons = [], busy = [], mine = []
        event.getListenersList().forEach(child => {
          if (child instanceof Injected) buttons.push(child)

          else if (child instanceof Widget && child.visible && child.getHeight() <= 40 && !(child instanceof Label)) busy.push({ x: child.getX() - left, y: child.getY() - top, w: child.getWidth(), h: child.getHeight() })
        })
        if (buttons.length === 0) return
        screen.getMenu().slots.forEach(slot => {
          if (slot.x < 0 || slot.y < 0 || !slot.isActive()) return
          busy.push({ x: slot.x - 1, y: slot.y - 1, w: 18, h: 18 })
          if (slot.container instanceof Bag && slot.getContainerSlot() >= 9 && slot.getContainerSlot() < 36) mine.push({ x: slot.x, y: slot.y })
        })
        if (mine.length === 0) return
        let rows = { left: Math.min.apply(null, mine.map(s => s.x)) - 1, right: Math.max.apply(null, mine.map(s => s.x)) + 17, top: Math.min.apply(null, mine.map(s => s.y)) }

        buttons = buttons.filter(b => Math.abs(b.getY() - top - (rows.top - 14)) <= 2)
        if (buttons.length === 0) return
        let x = Math.min.apply(null, buttons.map(b => b.getX())), y = Math.min.apply(null, buttons.map(b => b.getY()))
        let group = { x: x - left, y: y - top, w: Math.max.apply(null, buttons.map(b => b.getX() + b.getWidth())) - x, h: 12 }
        let spot = KS_SORT_PLACE(group, rows, { w: screen.getXSize(), left: left, screen: screen.width }, busy)
        if (spot == null) return
        let Position = Java.loadClass('net.p3pp3rf1y.sophisticatedcore.client.gui.utils.Position')
        buttons.forEach(b => b.setPosition(new Position(b.getX() - group.x + spot[0], b.getY() - group.y + spot[1])))
      } catch (e) {
        console.warn(`sort_button: ${e}`)
      }
    })
}
