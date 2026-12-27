const KS_INV_RL = Java.loadClass('net.minecraft.resources.ResourceLocation')
const KS_INV_MC = Java.loadClass('net.minecraft.client.Minecraft')
const KS_INV_RENDER = Java.loadClass('com.mojang.blaze3d.systems.RenderSystem')
const KS_INV_SCREENS = {}
const KS_INV_ADD = (prefix, names) => names.split(' ').forEach(name => { KS_INV_SCREENS[prefix + name] = true })
KS_INV_ADD('net.minecraft.client.gui.screens.inventory.', 'ContainerScreen InventoryScreen CraftingScreen FurnaceScreen BlastFurnaceScreen SmokerScreen ' +
  'ShulkerBoxScreen DispenserScreen HopperScreen CrafterScreen AnvilScreen GrindstoneScreen SmithingScreen StonecutterScreen LoomScreen ' +
  'CartographyTableScreen BrewingStandScreen EnchantmentScreen BeaconScreen HorseInventoryScreen MerchantScreen CreativeModeInventoryScreen')

KS_INV_ADD('', 'top.theillusivec4.curios.client.gui.CuriosScreen io.wispforest.accessories.client.gui.AccessoriesExperimentalScreen doggytalents.client.screen.DogInventoriesScreen')

KS_INV_ADD('', 'fuzs.easyanvils.client.gui.screens.inventory.ModAnvilScreen mekanism.client.gui.robit.GuiRobitRepair ' +
  'com.Polarice3.Goety.client.gui.screen.inventory.DarkAnvilScreen com.breakinblocks.auroral.client.gui.ColdBrewingStandScreen ' +
  'com.minecolonies.core.client.gui.containers.WindowBrewingstandCrafting commoble.morered.client.SolderingScreen ' +
  'codechicken.enderstorage.client.gui.GuiEnderItemStorage com.beanbot.instrumentus.client.inventory.KilnScreen ' +
  'org.cyclops.colossalchests.client.gui.container.ContainerScreenUncolossalChest ' +
  'com.crispytwig.naturalist.client.gui.screens.inventory.ElephantInventoryScreen ovh.corail.woodcutter.client.gui.WoodcutterScreen ' +
  'org.violetmoon.quark.content.management.client.screen.HeldShulkerBoxScreen com.mystchonky.arsocultas.content.altar.AltarScreen ' +
  'com.lance5057.extradelight.gui.StyleableScreen com.lance5057.extradelight.workstations.doughshaping.DoughShapingScreen ' +
  'tictim.paraglider.client.screen.BargainScreen fuzs.tradingpost.client.gui.screens.inventory.TradingPostScreen')
KS_INV_ADD('com.voxelforge.homesteads.screen.', 'HoneyBottlingStationScreen ForagerScreen LumberJackScreen ProspectorScreen TanningRackScreen')
KS_INV_ADD('com.devdyna.synergy.init.builder.magic.tiny_chests.', 'stone.StoneTinyChestScreen ornated.OrnatedTinyChestScreen')
KS_INV_ADD('dev.shadowsoffire.apothic_enchanting.table.', 'ApothEnchantmentScreen RavenEnchantmentScreen')
KS_INV_ADD('net.blay09.mods.cookingforblockheads.client.gui.screen.', 'CounterScreen FridgeScreen FruitBasketScreen')
KS_INV_ADD('dev.satherov.utilityvest.client.screen.', 'UVFilterScreen UVInventoryScreen')
KS_INV_ADD('', 'com.yogpc.qp.machine.module.FilterModuleScreen xfacthd.framedblocks.client.screen.FramedStorageScreen ' +
  'com.k1sak1.goetytwilight.client.gui.screen.inventory.SkeletonDruidServantScreen de.ellpeck.naturesaura.gui.GuiEnderCrate ' +
  'tfar.dankstorage.client.screens.DankStorageScreen sirttas.elementalcraft.item.spell.book.SpellBookScreen ' +
  'cn.leolezury.eternalstarlight.common.client.gui.screen.CrateScreen com.gizmo.luggage.client.LuggageScreen ' +
  'org.cyclops.integrateddynamics.client.gui.container.ContainerScreenVariablestore com.direwolf20.mininggadgets.client.screens.FilterScreen ' +
  'dev.rylex.nep.client.PatternDecoderScreen net.silentchaos512.gear.item.blueprint.book.BlueprintBookContainerScreen ' +
  'com.tacz.guns.client.gui.AmmoStorageScreen')
KS_INV_ADD('com.tiviacz.travelersbackpack.client.screens.', 'BackpackScreen BackpackSettingsScreen')
KS_INV_ADD('com.leobeliik.extremesoundmuffler.gui.', 'MufflerScreen')

const KS_INV_MODS = ('mekanism. fr.iglee42. com.jerry.mek meranha.mekaweapons. ' +
  'appeng. com.glodblock.github. net.pedroksl. dev.mehdi.appliedmetalworks. dev.lapis256.apprep. me.myogoo. com.suntide_20210418.advancedmemorycard. com.neuvillette.ae2ct. ' +
  'com.deadsix.ae2driveterminal. de.mari_023.ae2wtlib. es.degrassi.appexp. com.gali.applied_extended_crafting. eu.dsix.applied_thaumaturgy. com.loliball.appliedcreate. ' +
  'gripe._90. net.aichichikuwa.appliedhistory. com.wintercogs.appliedpneumatics. com.tom.stockbridge. lu.kolja.expandedae. com.almostreliable.merequester. com.schematicenergistics. ' +
  'com.refinedmods. com.ultramega. edivad.extrastorage. com.leclowndu93150.refined_equivalence. com.leclowndu93150.replication_rs2_bridge. sebastrn.refinedcooking. com.refinedschematics. ' +
  'com.enderio. me.jddev0. me.desht.pneumaticcraft. owmii.powah. rearth.oritech. com.lumengrid.oritechthings. com.hrznstudio.titanium. com.buuz135.industrial. com.buuz135.refinedstoragerequestify. com.buuz135.functionalstorage. com.buuz135.transfer_labels. ' +
  'com.direwolf20.justdirethings. com.direwolf20.laserio. com.devdyna.justdynathings. ironfurnaces. com.blakebr0. thelm. org.cyclops.integrated org.cyclops.cyclopscore. ' +
  'cy.jdkdigital. com.yogpc.qp. de.ellpeck.actuallyadditions. de.ellpeck.prettypipes. moze_intel.projecte. cool.furry.mc.projectexpansion. com.lothrazar.cyclic. ' +
  'net.silentchaos512.gear. mrtjp.projectred. com.smashingmods. net.blay09.mods.waystones. net.blay09.mods.cookingforblockheads. org.violetmoon.quark. ' +
  'net.natte. tfar.dankstorage. dev.aaronhowser.mods.excessive_utilities. net.mehvahdjukaar.supplementaries. velrondevs.botania. vectorwing.farmersdelight. wootrevived.').split(' ')

const KS_INV_KEEP = /\.(Auto)?(Ender|Flux)Crafter(PatternProvider)?Screen$|\.(FluxAlternator|Qed|UVLightBox|Pulley)Screen$|\.GUIArcaneTransmutationTablet$|\.GUITransmutation$|\.(AbstractCollectorScreen|GUICollector)\$|\.FusionCrafterScreen$|\.(AirCannon|JackHammerSetup|MinigunMagazine|Micromissile)Screen$|\.quark\..*\.(MatrixEnchanting|BackpackInventory)Screen$|\.supplementaries\..*\.CannonScreen$|\.(AdvancedBeehive|BreedingChamber)Screen$|\.MBAlvearyGui$|\.refinedschematics\..*\.CannonInterfaceScreen$/
const KS_INV_SLOTS = Java.loadClass('net.minecraft.client.gui.screens.inventory.AbstractContainerScreen')

const KS_INV_THEMED = (screen, name) => KS_INV_SCREENS[name] || name.startsWith('net.p3pp3rf1y.') || name.startsWith('mcjty.') ||
  (KS_INV_MODS.some(prefix => name.startsWith(prefix)) && screen instanceof KS_INV_SLOTS && !KS_INV_KEEP.test(name))

const KS_INV_ABGR = (rgb, alpha) => ((alpha << 24) | ((rgb & 0xFF) << 16) | (rgb & 0xFF00) | ((rgb >> 16) & 0xFF)) | 0
const KS_INV_GRAYS = { 0: 0x070B14, 55: 0x080D18, 85: 0x2A1B47, 139: 0x1E2D4C, 198: 0x162238, 255: 0x3A5A8F }

const KS_INV_LIGHTEN = (r, g, b) => {
  let max = Math.max(r, g, b)
  if (max >= 130 || max - Math.min(r, g, b) > 30) return -1
  let t = max / 130
  return (Math.round(237 - 127 * t) << 16) | (Math.round(242 - 112 * t) << 8) | Math.round(247 - 79 * t)
}

const KS_INV_PANEL = (r, g, b) => r === g && g === b && KS_INV_GRAYS[r] !== undefined ? KS_INV_GRAYS[r] : -1
const KS_INV_SPEAKER = (r, g, b) => r !== g || g !== b ? -1 : r < 80 ? 0xEDF2F7 : 0x23385C

const KS_INV_TAN = { 0xA09172: 0x23385C, 0xE0CA9F: 0x4A6FA8, 0x544C3B: 0x162238, 0x51493A: 0x121A2C, 0x332E24: 0x1C2A44, 0x211D17: 0x0B1220, 0x6B614C: 0x1C2A44,
  0xB688AE: 0x45398C, 0xFAB9EF: 0xA585FF, 0x654C61: 0x2A1B47 }
const KS_INV_WOOD = (r, g, b) => {
  if (r === g && g === b) return KS_INV_PANEL(r, g, b)
  let to = KS_INV_TAN[(r << 16) | (g << 8) | b]
  return to === undefined ? -1 : to
}

const KS_INV_BUTTONS = { 55: 0x070B14, 105: 0x162238, 139: 0x23385C, 152: 0x4A6FA8, 169: 0x4A6FA8 }
const KS_INV_BUTTON = (r, g, b) => r === g && g === b && KS_INV_BUTTONS[r] !== undefined ? KS_INV_BUTTONS[r] : -1
const KS_INV_GLYPH = (r, g, b) => r === g && g === b && r < 60 ? 0xCFE6FF : KS_INV_BUTTON(r, g, b)
const KS_INV_MARK = (r, g, b) => r === 255 && g === 255 && b === 255 ? 0x86BDFF : KS_INV_PANEL(r, g, b)
const KS_INV_DASH = (r, g, b) => r + g + b === 0 ? 0x5E6B86 : KS_INV_PANEL(r, g, b)

const KS_INV_BUCKET = (r, g, b) => r !== g || g !== b || r < 90 || r > 160 ? KS_INV_PANEL(r, g, b) : (Math.round(r * 0.216) << 16) | (Math.round(r * 0.324) << 8) | Math.round(r * 0.547)
const KS_INV_TICK = (r, g, b) => r === 55 ? 0x5E6B86 : -1

const KS_INV_TWEAKS = (r, g, b) => r !== g || g !== b || r === 0 || r > 230 ? -1 : r < 64 ? 0x162238 : r < 100 ? 0x1B2A48 : r < 160 ? 0x23385C : 0x4A6FA8
const KS_INV_EDGE = r => r < 80 ? 0x070B14 : 0x4A6FA8

const KS_INV_CELLS = [[2, 0], [4, 0], [6, 0], [11, 0], [13, 0], [2, 1], [10, 3], [0, 4], [1, 4], [2, 5], [4, 5], [1, 6], [2, 6], [3, 6], [12, 6], [14, 6], [0, 7]]
  .map(cell => [cell[0] * 16, cell[1] * 16, 16, 16]).concat([[12, 144, 51, 12], [0, 156, 12, 12], [48, 156, 12, 12]])

const KS_INV_TB = (file, cells) => ({ mod: 'travelersbackpack', texture: `travelersbackpack:textures/gui/${file}.png`, screens: 'travelersbackpack', cells: cells, rule: KS_INV_WOOD })
const KS_INV_PAINT = [
  { mod: 'craftingtweaks', texture: 'craftingtweaks:gui.png', screens: '', cells: [[0, 0, 112, 155]], rule: KS_INV_TWEAKS },
  { mod: 'sophisticatedcore', texture: 'sophisticatedcore:textures/gui/icons.png', screens: '', cells: KS_INV_CELLS, rule: KS_INV_LIGHTEN },
  { mod: 'extremesoundmuffler', texture: 'extremesoundmuffler:textures/gui/dark/icons.png', screens: '', cells: [[133, 48, 9, 9]], rule: KS_INV_SPEAKER, edge: [132, 47, 11, 11] },
  { mod: 'apothic_enchanting', texture: 'apothic_enchanting:textures/gui/enchanting_table.png', screens: 'apothic_enchanting', cells: [[0, 0, 203, 197], [148, 199, 108, 57]], rule: KS_INV_WOOD },
  { mod: 'extradelight', texture: 'extradelight:textures/gui/styleable.png', screens: 'extradelight.gui.Styleable', cells: [[0, 0, 256, 256]], rule: KS_INV_WOOD },
  KS_INV_TB('icons', [[0, 0, 23, 24], [24, 0, 18, 18, KS_INV_DASH], [0, 67, 23, 28], [1, 96, 1, 52, KS_INV_TICK], [0, 95, 18, 54], [4, 24, 10, 30, KS_INV_BUTTON],
    [46, 4, 10, 10, KS_INV_LIGHTEN], [47, 22, 8, 9, KS_INV_LIGHTEN], [65, 5, 8, 8, KS_INV_LIGHTEN], [2, 56, 22, 10, KS_INV_LIGHTEN],
    [187, 19, 16, 16, KS_INV_GLYPH], [187, 37, 16, 16, KS_INV_GLYPH], [133, 37, 16, 16, KS_INV_GLYPH], [96, 0, 108, 54, KS_INV_BUTTON],
    [44, 56, 10, 21, KS_INV_BUTTON], [63, 56, 10, 21, KS_INV_BUTTON], [78, 56, 48, 38, KS_INV_BUTTON]]),
  KS_INV_TB('tabs', [[7, 22, 16, 18, KS_INV_BUCKET], [28, 22, 16, 18, KS_INV_BUCKET], [14, 199, 12, 15, KS_INV_MARK], [162, 126, 16, 16, KS_INV_GLYPH], [180, 126, 16, 16, KS_INV_GLYPH], [0, 0, 256, 256]]),
  KS_INV_TB('tabs_2', [[0, 0, 211, 125]]),
  KS_INV_TB('tanks', [[0, 0, 112, 167]])
]

const KS_INV_REPAINT = paint => {
  let Image = Java.loadClass('com.mojang.blaze3d.platform.NativeImage')
  let id = KS_INV_RL.parse(paint.texture)
  let stream = KS_INV_MC.getInstance().getResourceManager().open(id)
  let image = null
  try {
    image = Image['read(java.io.InputStream)'](stream)
    if (image.getWidth() !== 256 || image.getHeight() !== 256) return
    let fill = (cell, rule) => {
      for (let y = cell[1]; y < cell[1] + cell[3]; y++) {
        for (let x = cell[0]; x < cell[0] + cell[2]; x++) {
          let p = image.getPixelRGBA(x, y)
          let alpha = p >>> 24
          if (alpha === 0) continue
          let rgb = rule(p & 0xFF, (p >> 8) & 0xFF, (p >> 16) & 0xFF)
          if (rgb >= 0) image.setPixelRGBA(x, y, KS_INV_ABGR(rgb, alpha))
        }
      }
    }
    paint.cells.forEach(cell => fill(cell, cell[4] || paint.rule))
    if (paint.edge) {
      let e = paint.edge
      ;[[e[0], e[1], e[2], 1], [e[0], e[1] + e[3] - 1, e[2], 1], [e[0], e[1] + 1, 1, e[3] - 2], [e[0] + e[2] - 1, e[1] + 1, 1, e[3] - 2]].forEach(cell => fill(cell, KS_INV_EDGE))
    }
    KS_INV_MC.getInstance().getTextureManager().getTexture(id).bind()
    image.upload(0, 0, 0, false)
  } finally {
    stream.close()
    if (image != null) image.close()
  }
}

const KS_INV_MEKANISM = /^(mekanism|fr\.iglee42|com\.jerry\.mek\w*|meranha\.mekaweapons)\./
let ksInvScreen = null
let ksInvMode = -1
let ksInvIcons = false
let ksInvFog = null

NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').LOWEST,
  Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Init$Post'), event => {
    let name = String(event.getScreen()).split('@')[0]
    ksInvScreen = null
    if (!KS_INV_THEMED(event.getScreen(), name)) return
    ksInvScreen = event.getScreen()
    ksInvMode = KS_INV_MEKANISM.test(name) ? -3 : -1
    ksInvIcons = /\.(CuriosScreen|AccessoriesExperimentalScreen)$/.test(name)
    KS_INV_PAINT.forEach(paint => {
      if (paint.done || !name.includes(paint.screens) || !Platform.isLoaded(paint.mod)) return
      paint.done = true
      try {
        KS_INV_REPAINT(paint)
      } catch (e) {
        console.warn(`inventory_theme: ${paint.texture}: ${e}`)
      }
    })
  })

const KS_INV_RESTORE = () => {
  if (ksInvFog == null) return
  let fog = ksInvFog
  ksInvFog = null
  KS_INV_RENDER.setShaderFogColor(fog[0], fog[1], fog[2], fog[3])
}

NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').LOWEST,
  Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Render$Pre'), event => {
    if (ksInvScreen == null || event.getScreen() != ksInvScreen) return
    try {
      event.getGuiGraphics().flush()
      let now = KS_INV_RENDER.getShaderFogColor()
      let fog = [now[0], now[1], now[2], Math.abs(now[3])]
      KS_INV_RENDER.setShaderFogColor(fog[0], fog[1], fog[2], ksInvMode)
      ksInvFog = fog
    } catch (e) {
      ksInvScreen = null
      console.warn(`inventory_theme: ${e}`)
    }
  })

NativeEvents.onEvent(Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Render$Post'), event => {
  if (ksInvFog == null) return
  try {
    event.getGuiGraphics().flush()
    KS_INV_RESTORE()
  } catch (e) {
    ksInvScreen = null
    console.warn(`inventory_theme: ${e}`)
  }
})

const KS_INV_ICONS = (event, alpha) => {
  if (!ksInvIcons || ksInvFog == null || event.getContainerScreen() != ksInvScreen) return
  try {
    KS_INV_RENDER.setShaderFogColor(ksInvFog[0], ksInvFog[1], ksInvFog[2], alpha)
  } catch (e) {
    ksInvIcons = false
    console.warn(`inventory_theme: ${e}`)
  }
}
NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').LOWEST,
  Java.loadClass('net.neoforged.neoforge.client.event.ContainerScreenEvent$Render$Background'), event => KS_INV_ICONS(event, -2))
NativeEvents.onEvent(Java.loadClass('net.neoforged.bus.api.EventPriority').HIGHEST,
  Java.loadClass('net.neoforged.neoforge.client.event.ContainerScreenEvent$Render$Foreground'), event => KS_INV_ICONS(event, -1))
