# Common Ground

Source of the **Common Ground** modpack for **Minecraft 1.21.1 + NeoForge 21.1.268**:
a ~980-mod kitchen sink where the mods share one set of ores, items and recipes.

Play it from the CurseForge app. This repository holds everything the pack adds on top of the mods.

## Layout

| Path | Contents |
|---|---|
| `config/` | mod configs, default options and keybinds |
| `kubejs/` | KubeJS scripts, datapacks (recipes, tags, loot, EMC) and assets |
| `manifest.json` | CurseForge manifest: exact file of every mod |
| `MODS.md` | mod list with links |
| `MOD_ISSUES.md` | where to report bugs that belong to a specific mod |
| `keybinds.toml` | keybind scheme and radial menus |
| `unify.toml` | items and fluids treated as the same across mods |

The folders mirror a game instance: copy them over an installed copy of the pack to try changes. To build a
CurseForge zip, put them inside an `overrides/` folder next to `manifest.json`.

## Reporting issues

Use the issue templates. Crashes and pack-level problems (recipes, unification, EMC, keybinds) belong here; a bug
that is clearly inside one mod goes to that mod's tracker, listed in [MOD_ISSUES.md](MOD_ISSUES.md). Attach the crash
report or `logs/latest.log`.

## License

The files in this repository are under the [MIT License](LICENSE). The mods are not included here and each one
keeps its own license.
