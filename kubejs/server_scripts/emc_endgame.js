const KS_EMC_ENDGAME = {
  allthemodium: 0,
  vibranium: 0,
  unobtainium: 0,
}

ProjectEEvents.setEMC(event => {
  for (let [metal, value] of Object.entries(KS_EMC_ENDGAME)) {
    let id = `allthemodium:raw_${metal}`
    if (Item.exists(id)) event.setEMC(id, value)
  }
})
