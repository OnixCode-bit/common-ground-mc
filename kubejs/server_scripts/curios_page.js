ServerEvents.loaded(event => {
  if (!Platform.isLoaded('curios')) return
  try {
    let page = Java.loadClass('top.theillusivec4.curios.common.CuriosConfig').SERVER.maxSlotsPerPage
    page.set(Java.loadClass('java.lang.Integer').valueOf('1000'))
    page.clearCache()
  } catch (e) {
    console.warn(`curios_page: ${e}`)
  }
})
