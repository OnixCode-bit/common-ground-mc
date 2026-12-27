const KS_SEASONAL_RULE = 'seasonalEvents'
const KS_SEASONAL_MARK = 'ks_seasonal_events_off'

ServerEvents.loaded(event => {
  try {
    let server = event.server
    if (server.persistentData.getBoolean(KS_SEASONAL_MARK)) return
    server.gameRules.set(KS_SEASONAL_RULE, 'false')
    if (String(server.gameRules.get(KS_SEASONAL_RULE)) !== 'false') {
      console.warn(`seasonal_events: gamerule ${KS_SEASONAL_RULE} not found`)
      return
    }
    server.persistentData.putBoolean(KS_SEASONAL_MARK, true)
    console.info(`seasonal_events: ${KS_SEASONAL_RULE} = false (once in this world)`)
  } catch (e) {
    console.warn(`seasonal_events: ${e}`)
  }
})
