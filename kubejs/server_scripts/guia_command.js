const KS_GUIA_API = Java.loadClass('vazkii.patchouli.api.PatchouliAPI')
const KS_GUIA_RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
const KS_GUIA_BOOK = 'patchouli:guia'

ServerEvents.commandRegistry(event => {
  let Commands = event.commands
  let Arguments = event.arguments

  let open = (ctx, entry) => {
    let player = ctx.source.playerOrException
    let api = KS_GUIA_API.get()
    let book = KS_GUIA_RL.parse(KS_GUIA_BOOK)
    if (entry && KS_GUIA_ENTRIES.indexOf(entry) >= 0) {
      api.openBookEntry(player, book, KS_GUIA_RL.parse('patchouli:' + entry), 0)
    } else {
      api.openBookGUI(player, book)
    }
    return 1
  }

  event.register(Commands.literal('guia')
    .requires(src => true)
    .executes(ctx => open(ctx, null))
    .then(Commands.argument('entrada', Arguments.GREEDY_STRING.create(event))
      .suggests((ctx, builder) => {
        let typed = String(builder.remaining).toLowerCase()
        KS_GUIA_ENTRIES.forEach(e => { if (e.indexOf(typed) >= 0) builder.suggest(e) })
        return builder.buildFuture()
      })
      .executes(ctx => open(ctx, String(Arguments.GREEDY_STRING.getResult(ctx, 'entrada')).trim()))))
})
