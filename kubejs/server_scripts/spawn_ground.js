const KS_SPAWN_RADIUS = 6
const KS_SPAWN_MAX_PLAYTIME = 100

function ksGroundSpot(level, x0, z0) {
  let BlockPos = Java.loadClass('net.minecraft.core.BlockPos')
  let Direction = Java.loadClass('net.minecraft.core.Direction')
  let BlockTags = Java.loadClass('net.minecraft.tags.BlockTags')
  let HM = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')
  let src = level.getChunkSource()
  let gen = src.getGenerator()
  let rs = src.randomState()
  let isTag = (st, tag) => st['is(net.minecraft.tags.TagKey)'](tag)
  let free = (pos) => {
    let st = level.getBlockState(pos)
    return st.getCollisionShape(level, pos).isEmpty() && st.getFluidState().isEmpty()
  }
  for (let r = 0; r <= KS_SPAWN_RADIUS; r++) {
    for (let dx = -r; dx <= r; dx++) {
      for (let dz = -r; dz <= r; dz++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) != r) continue
        let x = x0 + dx, z = z0 + dz
        let base = gen.getBaseHeight(x, z, HM.WORLD_SURFACE_WG, level, rs)
        for (let y = base + 3; y >= base - 3; y--) {
          let below = new BlockPos(x, y - 1, z)
          let bs = level.getBlockState(below)
          if (!bs.getFluidState().isEmpty() || isTag(bs, BlockTags.LEAVES) || isTag(bs, BlockTags.LOGS)) continue
          if (!bs.isFaceSturdy(level, below, Direction.UP)) continue
          if (free(new BlockPos(x, y, z)) && free(new BlockPos(x, y + 1, z))) return { x: x, y: y, z: z, base: base }
        }
      }
    }
  }
  return null
}

function ksSpawnToGround(player, why) {
  try {
    let level = player.level
    if (String(level.getDimension()) != 'minecraft:overworld') return
    let x0 = Math.floor(player.x), z0 = Math.floor(player.z)
    let HM = Java.loadClass('net.minecraft.world.level.levelgen.Heightmap$Types')
    let src = level.getChunkSource()
    let base = src.getGenerator().getBaseHeight(x0, z0, HM.WORLD_SURFACE_WG, level, src.randomState())
    if (player.y - base <= 2) return
    let spot = ksGroundSpot(level, x0, z0)
    if (!spot) {
      console.info(`[spawn_ground] ${why}: ${player.username} em y ${Math.floor(player.y)} (terreno ${base}), sem chão livre perto; fica`)
      return
    }
    player.teleportTo(spot.x + 0.5, spot.y, spot.z + 0.5)
    console.info(`[spawn_ground] ${why}: ${player.username} de ${x0} ${Math.floor(player.y)} ${z0} para ${spot.x} ${spot.y} ${spot.z} (terreno ${spot.base})`)
  } catch (e) {
    console.error(`[spawn_ground] ${why}: ${e}`)
  }
}

PlayerEvents.loggedIn(event => {
  let player = event.player
  try {
    let Stats = Java.loadClass('net.minecraft.stats.Stats')
    let played = player.getStats().getValue(Stats.CUSTOM.get(Stats.PLAY_TIME))
    if (played > KS_SPAWN_MAX_PLAYTIME) return
  } catch (e) {
    console.error(`[spawn_ground] tempo de jogo: ${e}`)
    return
  }
  event.server.scheduleInTicks(1, () => ksSpawnToGround(player, '1º login'))
})

PlayerEvents.respawned(event => {
  let player = event.player
  if (player.getRespawnPosition() != null) return
  event.server.scheduleInTicks(1, () => ksSpawnToGround(player, 'respawn'))
})
