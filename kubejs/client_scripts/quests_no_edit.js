const KsQuestFile = Java.loadClass('dev.ftb.mods.ftbquests.client.ClientQuestFile')
let ksQuestEditWarned = false

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Render$Pre'), event => {
  let ksScreen = event.getScreen()

  if (!String(ksScreen).startsWith('dev.ftb.mods.ftblibrary.ui.ScreenWrapper')) return
  try {
    let ksPanel = ksScreen.getGui().otherButtonsBottomPanel
    if (!ksPanel) return
    let ksFile = KsQuestFile.getInstance()
    if (ksFile && ksFile.hasEditorPermission()) {
      ksFile.setEditorPermission(false)
      ksScreen.getGui().refreshWidgets()
    }
    let ksWidgets = ksPanel.getWidgets()

    for (let i = ksWidgets.size() - 1; i >= 0; i--) {
      if (String(ksWidgets.get(i)) === 'ToggleEditModeButton') {
        ksWidgets.remove(ksWidgets.get(i))
        ksPanel.alignWidgets()
      }
    }
  } catch (e) {
    if (!ksQuestEditWarned) console.warn(`quests_no_edit: ${e}`)
    ksQuestEditWarned = true
  }
})
