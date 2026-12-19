const KsFtbClientUtils = Java.loadClass('dev.ftb.mods.ftblibrary.util.client.ClientUtils')
const KS_WARMUP_TICKS = 100
let ksWarmupTicks = 0

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ClientPlayerNetworkEvent$LoggingIn'), event => {
  ksWarmupTicks = KS_WARMUP_TICKS
})

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ClientTickEvent$Post'), event => {
  if (ksWarmupTicks <= 0) return
  ksWarmupTicks--
  if (ksWarmupTicks > 0) return
  try {
    let ksStart = Date.now()
    KsFtbClientUtils.rebuildAllCreativeTabsIfNeeded()
    console.info(`quests_warmup: abas do criativo prontas em ${Date.now() - ksStart} ms`)
  } catch (e) {
    console.warn(`quests_warmup: ${e}`)
  }
})
