const KS_ATM_ESSENCE_OUTPUT = {
  allthemodium: 'allthemodium:allthemodium_ingot',
  vibranium: 'allthemodium:vibranium_ingot',
  unobtainium: 'allthemodium:unobtainium_ingot'
}

ServerEvents.recipes(event => {
  Object.keys(KS_ATM_ESSENCE_OUTPUT).forEach(mat => {
    let essence = ['mysticalcustomization', 'mysticalagriculture']
      .map(ns => `${ns}:${mat}_essence`)
      .find(id => Item.exists(id))
    if (!essence) {
      console.warn(`ATM essence: no essence item found for ${mat}, recipe not created`)
      return
    }
    event.shaped(KS_ATM_ESSENCE_OUTPUT[mat], ['EEE', 'E E', 'EEE'], { E: essence })
      .id(`kubejs:mystical/${mat}_ingot_from_essence`)
    console.info(`ATM essence: ${essence} -> ${KS_ATM_ESSENCE_OUTPUT[mat]}`)
  })
})
