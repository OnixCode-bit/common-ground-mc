const KS_EMC_ENDGAME = {
  allthemodium: 65536,
  vibranium: 262144,
  unobtainium: 1048576,
}

ProjectEEvents.setEMC(event => {
  for (let [metal, value] of Object.entries(KS_EMC_ENDGAME)) {
    let id = `allthemodium:raw_${metal}`
    if (Item.exists(id)) event.setEMC(id, value)
  }
})
