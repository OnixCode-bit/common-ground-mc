// Common Ground palette. The grays that Minecraft, Applied Energistics 2, Mekanism and other mods use in their screens, and the pack color of each.
// Used by position_tex, position_tex_color (textures) and rendertype_gui (rectangles), only while inventory_theme.js marks a themed screen
// with a negative fog alpha. A color that is not listed never changes.

int cg_key(vec3 color) {
    ivec3 c = ivec3(color * 255.0 + 0.5);
    return (c.r << 16) | (c.g << 8) | c.b;
}

vec3 cg_rgb(int key) {
    return vec3(float((key >> 16) & 255), float((key >> 8) & 255), float(key & 255)) / 255.0;
}

int cg_palette(int key) {
    switch (key) {
        case 0x6B6B6B:
        case 0x787878:
        case 0x8B8B8B: case 0x8C8C8C: case 0x9F9F9F:
        case 0xA1A1A1: case 0xA5A5A5: case 0xADB0C4:
            return 0x1E2D4C;  // slot
        case 0x595959: case 0x6D6D6D: case 0x6E6E6E: case 0x6F6F6F: case 0x707070: case 0x717171:
        case 0x9A9FB4: case 0xB9B9B9: case 0xBABABA: case 0xBBBBBB: case 0xD8D8D8: case 0xDEDFE3:
            return 0x23385C;  // button
        case 0x4F4F4F: case 0xADADAD: case 0xB2B2B2: case 0xBEBEBE: case 0xC6C6C6: case 0xCBCCD4:
        case 0xD0D1D4: case 0xD2D2D2:
            return 0x162238;  // panel
        case 0x373737: case 0x606060: case 0x686868:
            return 0x080D18;  // slot edge
        case 0x696D88: case 0xAAAAAA:
            return 0x4A6FA8;  // light edge
        case 0xDBDBDB: case 0xE1E1E1:
            return 0x111B2E;  // list
        case 0x383838:
            return 0x0B1220;  // search box
        case 0x555555: case 0x999999:
            return 0x2A1B47;  // panel shadow
        case 0x878FA5:
            return 0x2C4670;  // AE2 line
        case 0x413F54:
            return 0x070B14;  // AE2 outline
        case 0x565656:
            return 0x111A2C;  // button shadow
        case 0x727272: case 0x737373: case 0x747474: case 0x757575: case 0x767676: case 0x797979:
        case 0x7A7A7A: case 0x7B7B7B: case 0x7C7C7C: case 0x7D7D7D: case 0x7E7E7E: case 0x7F7F7F:
        case 0x808080:
            return 0x1D2C4B;  // slot with noise (Powah); not a panel for cg_beside
        case 0x666666:
            return 0x3A5A8F;  // edge
        case 0x777777:
            return 0x0B1220;  // search box, painted by code
    }
    return -1;
}
