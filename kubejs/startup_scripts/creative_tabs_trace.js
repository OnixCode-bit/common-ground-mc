try {
  let config = Java.loadClass('org.apache.logging.log4j.LogManager').getContext(false).getConfiguration()
  let removed = 0
  config.getFilter().getFiltersArray().forEach(filter => {
    if (String(filter) === 'LOADING') { config.removeFilter(filter); removed++ }
  })
  Java.loadClass('org.apache.logging.log4j.core.config.Configurator')['setLevel(java.lang.String,org.apache.logging.log4j.Level)'](
    'net.neoforged.fml.ModContainer', Java.loadClass('org.apache.logging.log4j.Level').DEBUG)
  console.info(`creative_tabs_trace: ${removed} LOADING filter removed`)
} catch (e) {
  console.warn(`creative_tabs_trace: ${e}`)
}
