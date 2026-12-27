// Recolors one texel of a mod screen. White only changes on the thin bright edge of a panel or slot, so white icons stay white.

bool cg_white(int key) {
    return key == 0xFFFFFF || key == 0xF2F2F2 || key == 0xF5F5F5 || key == 0xF1F1F1 || key == 0xE5E5E5 || key == 0xCDCDCD;
}

int cg_texel(sampler2D tex, ivec2 at, ivec2 size) {
    if (any(lessThan(at, ivec2(0))) || any(greaterThanEqual(at, size))) {
        return -1;
    }
    vec4 color = texelFetch(tex, at, 0);
    return color.a < 0.78 ? -1 : cg_key(color.rgb);
}

// at least 6 equal texels in a row along the step
bool cg_line(sampler2D tex, ivec2 at, ivec2 size, ivec2 dir, int key) {
    int count = 1;
    for (int i = 1; i < 6 && cg_texel(tex, at + dir * i, size) == key; i++) {
        count++;
    }
    for (int i = 1; i < 6 && cg_texel(tex, at - dir * i, size) == key; i++) {
        count++;
    }
    return count >= 6;
}

// a panel, slot or list color near on at least three sides
bool cg_beside(sampler2D tex, ivec2 at, ivec2 size, ivec2 dir) {
    for (int i = 1; i < 4; i++) {
        int a = cg_palette(cg_texel(tex, at + dir * i, size));
        int b = cg_palette(cg_texel(tex, at - dir * i, size));
        if (a == 0x162238 || a == 0x1E2D4C || a == 0x111B2E || a == 0x2A1B47 || b == 0x162238 || b == 0x1E2D4C || b == 0x111B2E || b == 0x2A1B47) {
            return true;
        }
    }
    return false;
}

// a tint with a hue is a fluid, a gas or a colored tab: it keeps its texture
bool cg_neutral(vec3 tint) {
    return max(tint.r, max(tint.g, tint.b)) - min(tint.r, min(tint.g, tint.b)) < 0.02;
}

// an empty slot icon of any mod: one color, a little lighter where the drawing is light
vec3 cg_icon(vec3 color) {
    float light = dot(color, vec3(0.299, 0.587, 0.114));
    return mix(cg_rgb(0x7383A6), cg_rgb(0xB4C3E0), smoothstep(0.4, 1.0, light));
}

vec3 cg_texture(sampler2D tex, vec2 uv, vec3 color) {
    int key = cg_key(color);
    // empty slot icons live in the block atlas, the only one this wide: their dark gray is a drawing, not a panel shadow
    if (key == 0x555555 && textureSize(tex, 0).x > 4096) {
        return cg_rgb(0x7383A6);
    }
    int to = cg_palette(key);
    if (to >= 0) {
        return cg_rgb(to);
    }
    if (cg_white(key)) {
        ivec2 size = textureSize(tex, 0);
        ivec2 at = ivec2(uv * vec2(size));
        ivec2 h = ivec2(1, 0);
        ivec2 v = ivec2(0, 1);
        bool across = cg_line(tex, at, size, h, key);
        bool down = cg_line(tex, at, size, v, key);
        if ((across && cg_beside(tex, at, size, v)) || (down && cg_beside(tex, at, size, h)) || ((across || down) && (cg_beside(tex, at, size, ivec2(1, 1)) || cg_beside(tex, at, size, ivec2(1, -1))))) {
            return cg_rgb(0x3A5A8F);
        }
        // inner corner of a two texel wide edge
        if (cg_texel(tex, at - h, size) == key && cg_texel(tex, at - v, size) == key && cg_beside(tex, at, size, ivec2(1, 1)) && cg_line(tex, at - v, size, h, key) && cg_line(tex, at - h, size, v, key)) {
            return cg_rgb(0x3A5A8F);
        }
    }
    return color;
}

// Mekanism and its addons (fog alpha -3). Their buttons, tabs and displays are drawn with noise, so every gray of a range gets one color,
// and their icons are almost black, so they turn light. Each part is a file of its own, never an atlas: files up to 300 texels only.
bool cg_clear(sampler2D tex, ivec2 at) {
    return texelFetch(tex, at, 0).a < 0.1;
}

// an icon, an arrow or a gauge ruler has a transparent background; a panel, slot, tab or button does not
bool cg_drawing(sampler2D tex, ivec2 size) {
    if (size == ivec2(16, 18) || size == ivec2(26, 13)) {
        return true;    // progress/bidirectional and progress/flame reach the corners
    }
    if (size.x > 64 || size.y > 64 || size.x < 8 || size.y < 8) {
        return false;
    }
    int clear = 0;
    clear += cg_clear(tex, ivec2(1, 1)) ? 1 : 0;
    clear += cg_clear(tex, ivec2(size.x - 2, 1)) ? 1 : 0;
    clear += cg_clear(tex, ivec2(1, size.y - 2)) ? 1 : 0;
    clear += cg_clear(tex, size - 2) ? 1 : 0;
    return clear >= 2;
}

int cg_face(int gray) {
    if (gray < 0x10) return 0x070B14;   // outline
    if (gray < 0x28) return 0x0B111E;   // display
    if (gray < 0x3E) return 0x121B2E;   // disabled button, slot edge
    if (gray == 0x43) return 0x2A1B47;  // panel shadow
    if (gray < 0x50) return 0x162238;   // dark edge
    if (gray < 0x5C) return 0x1E2D4C;   // tab
    if (gray < 0x73) return 0x23385C;   // button
    if (gray < 0x92) return 0x1E2D4C;   // slot
    if (gray < 0x9E) return 0x4A6FA8;   // light edge
    if (gray < 0xAA) return 0x2C4670;   // list entry under the mouse
    if (gray < 0xB5) return 0x4A6FA8;   // light edge
    if (gray < 0xBD) return 0x1E2D4C;   // list
    if (gray < 0xD5) return 0x162238;   // panel
    if (gray < 0xE3) return 0x23385C;
    if (gray < 0xEB) return 0x86BDFF;   // filled part of a bar
    return 0x3A5A8F;                    // edge
}

bool cg_mekanism(sampler2D tex, float mode) {
    ivec2 size = textureSize(tex, 0);
    return mode < -2.5 && size.x <= 300 && size.y <= 300;
}

vec3 cg_mekanism_texture(sampler2D tex, vec3 color) {
    float top = max(color.r, max(color.g, color.b));
    if (top - min(color.r, min(color.g, color.b)) > 10.5 / 255.0) {
        return color;
    }
    int gray = int(top * 255.0 + 0.5);
    if (textureSize(tex, 0) == ivec2(200, 60) && gray >= 0x43) {    // gui/button.png, where the noise of an edge crosses two ranges
        return cg_rgb(gray < 0x5A ? 0x162238 : gray < 0x80 ? 0x23385C : 0x4A6FA8);
    }
    if (!cg_drawing(tex, textureSize(tex, 0))) {
        return cg_rgb(cg_face(gray));
    }
    if (gray >= 0xB0 || (gray > 0x40 && gray < 0x45)) {
        return color;   // filled arrow, and the dark stripes of a warning
    }
    if (gray == 0x55 || gray >= 0x82) {
        return cg_rgb(0x3A5A8F);    // empty arrow
    }
    return mix(cg_rgb(0xEDF2F7), cg_rgb(0x6E82A8), float(gray) / 130.0);
}
int cg_run(sampler2D tex, ivec2 at, ivec2 size, ivec2 dir, int key) {
    int count = 0;
    while (count < 6 && cg_texel(tex, at + dir * (count + 1), size) == key) {
        count++;
    }
    return count;
}

// the first different texel in a direction is transparent
bool cg_open(sampler2D tex, ivec2 at, ivec2 size, ivec2 dir, int run) {
    ivec2 p = at + dir * (run + 1);
    return run < 6 && all(greaterThanEqual(p, ivec2(0))) && all(lessThan(p, size)) && texelFetch(tex, p, 0).a < 0.1;
}

// true: the shading and noise rules also run on files that are not in the list
const bool CG_SHADED = false;

// 0 to 255, or -1 for a color or a transparent texel
int cg_gray(sampler2D tex, ivec2 at, ivec2 size) {
    int key = cg_texel(tex, at, size);
    ivec3 c = ivec3((key >> 16) & 255, (key >> 8) & 255, key & 255);
    int top = max(c.r, max(c.g, c.b));
    return key < 0 || top - min(c.r, min(c.g, c.b)) > 8 ? -1 : top;
}

// a gray that no screen uses as a flat color: the shading of a drawing
bool cg_shade(sampler2D tex, ivec2 at, ivec2 size) {
    int gray = cg_gray(tex, at, size);
    int key = cg_texel(tex, at, size);
    return gray > 0x27 && gray < 0xF8 && cg_palette(key) < 0 && !cg_white(key);
}

bool cg_shade_near(sampler2D tex, ivec2 at, ivec2 size, ivec2 dir) {
    return cg_shade(tex, at + dir, size) || cg_shade(tex, at + dir * 2, size);
}

// Part of a drawing and not of a panel: changing only the listed grays would leave holes in it, so it stays as it is.
bool cg_drawn(sampler2D tex, ivec2 at, ivec2 size, int key) {
    ivec2 h = ivec2(1, 0);
    ivec2 v = ivec2(0, 1);
    // the middle of a flat area, most of any screen, ends here
    if (cg_texel(tex, at + h, size) == key && cg_texel(tex, at - h, size) == key && cg_texel(tex, at + v, size) == key && cg_texel(tex, at - v, size) == key &&
        cg_texel(tex, at + h * 3, size) == key && cg_texel(tex, at - h * 3, size) == key && cg_texel(tex, at + v * 3, size) == key && cg_texel(tex, at - v * 3, size) == key) {
        return cg_white(key);
    }
    int gray = key & 255;
    int noise = 0;
    int shades = 0;
    for (int y = -2; y < 3; y++) {
        for (int x = -2; x < 3; x++) {
            int other = cg_gray(tex, at + ivec2(x, y), size);
            if (other >= 0 && cg_shade(tex, at + ivec2(x, y), size)) {
                noise += abs(other - gray) < 7 ? 1 : 0;     // almost the same gray, but not listed: noise or a gradient, never two parts of a screen
                shades++;
            }
        }
    }
    if (noise > 2) {
        return true;
    }
    int l = cg_run(tex, at, size, -h, key);
    int r = cg_run(tex, at, size, h, key);
    int u = cg_run(tex, at, size, -v, key);
    int d = cg_run(tex, at, size, v, key);
    bool flat_area = l + r >= 5 || u + d >= 5;
    bool ol = cg_open(tex, at, size, -h, l);
    bool or = cg_open(tex, at, size, h, r);
    bool ou = cg_open(tex, at, size, -v, u);
    bool od = cg_open(tex, at, size, v, d);
    if (key != 0x555555 && ((ol && or) || (ou && od) || (!flat_area && (ol || or || ou || od)))) {   // 0x555555 alone is an empty slot icon
        return true;
    }
    if (!flat_area) {
        return shades > 6;
    }
    if (size.x > 512 && cg_white(key)) {   // a white fluid of the atlas, next to another one: an edge is never this thick
        int count = 0;
        for (int y = -3; y < 4; y++) {
            for (int x = -3; x < 4; x++) {
                count += cg_texel(tex, at + ivec2(x, y), size) == key ? 1 : 0;
            }
        }
        if (count > 20) {
            return true;
        }
    }
    return int(cg_shade_near(tex, at, size, h)) + int(cg_shade_near(tex, at, size, -h)) + int(cg_shade_near(tex, at, size, v)) + int(cg_shade_near(tex, at, size, -v)) > 2;
}

// The stone button that many mods copy from old versions of the game: a noisy 0x6F6F6F face, a 0xAAAAAA light edge and a 0x565656 dark one.
// Returns the color of a texel of it, or -1.
int cg_stone(sampler2D tex, ivec2 at, ivec2 size) {
    int gray = cg_gray(tex, at, size);
    if (gray < 0x4A || gray > 0xAE || (gray > 0x60 && gray < 0x64) || (gray > 0x7A && gray < 0xA4)) {
        return -1;
    }
    int face = 0;
    int light = 0;
    int dark = 0;
    int other = 0;
    for (int y = -2; y < 3; y++) {
        for (int x = -2; x < 3; x++) {
            int near = cg_gray(tex, at + ivec2(x, y), size);
            face += near > 0x6A && near < 0x75 ? 1 : 0;
            light += near > 0xA4 && near < 0xAC ? 1 : 0;
            dark += near > 0x51 && near < 0x5A ? 1 : 0;
            other += (near > 0x7A && near < 0xA0) || (near > 0x5D && near < 0x64) || (near > 0x1F && near < 0x48) ? 1 : 0;
        }
    }
    if (other > 1) {
        return -1;
    }
    if (gray < 0x61) {
        return dark > 3 && dark < 16 && face > 2 ? 0x111A2C : -1;
    }
    if (gray < 0x7B) {
        return face > 6 ? 0x23385C : -1;
    }
    return light > 3 && face > 2 ? 0x4A6FA8 : -1;
}

// a button with noise, normal, disabled or under the mouse
vec3 cg_button(vec3 color) {
    ivec3 c = ivec3(color * 255.0 + 0.5);
    if (c.r > 0x40 && c.b - c.r > 0x28 && c.b - c.r < 0x50 && c.g >= c.r && c.g - c.r < 0x13) {
        return cg_rgb(c.r < 0x72 ? 0x45298A : c.r < 0x98 ? 0x35529A : 0x86BDFF);
    }
    if (max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b)) > 2) {
        return color;
    }
    if (c.r < 0x20) return cg_rgb(0x070B14);
    if (c.r < 0x3A) return cg_rgb(0x0B1220);
    if (c.r < 0x50) return cg_rgb(0x121A2C);
    if (c.r < 0x64) return cg_rgb(0x162238);
    if (c.r < 0x7C) return cg_rgb(0x23385C);
    if (c.r < 0x86) return cg_rgb(0x35527F);
    if (c.r < 0xB0) return cg_rgb(0x4A6FA8);
    return color;
}

// Traveler's Backpack: flat buttons with shaded icons, only the grays of the button change
vec3 cg_flat_button(sampler2D tex, ivec2 at, ivec2 size, int key, vec3 color) {
    switch (key) {
        case 0x373737: return cg_rgb(0x070B14);
        case 0x8B8B8B: return cg_rgb(0x1E2D4C);
        case 0x838383: return cg_rgb(0x1E2D4C);
        case 0x696969: case 0x5D5D5D: case 0xC6C6C6: return cg_rgb(0x162238);
        case 0x555555: return cg_rgb(0x2A1B47);
        case 0xA9A9A9: return cg_texel(tex, at + ivec2(1, 0), size) == 0x989898 && cg_texel(tex, at + ivec2(0, 1), size) == 0x989898 ? cg_rgb(0x4A6FA8) : color;
        case 0x989898:
            ivec2 h = ivec2(1, 0);
            return cg_run(tex, at, size, h, key) + cg_run(tex, at, size, -h, key) >= 5 || cg_run(tex, at, size, h.yx, key) + cg_run(tex, at, size, -h.yx, key) >= 5 ? cg_rgb(0x4A6FA8) : color;
    }
    return color;
}

bool cg_in(ivec2 at, int x, int y, int w, int h) {
    return at.x >= x && at.y >= y && at.x < x + w && at.y < y + h;
}

// a dark drawing on a dark button: the darker the texel, the lighter it becomes. Colors stay.
vec3 cg_lighten(vec3 color) {
    float top = max(color.r, max(color.g, color.b)) * 255.0;
    if (top > 129.5 || top - min(color.r, min(color.g, color.b)) * 255.0 > 30.5) {
        return color;
    }
    return mix(cg_rgb(0xEDF2F7), cg_rgb(0x6E82A8), top / 130.0);
}

// The icon sheet of Sophisticated Core, in cells of 16: the ones drawn only in black and dark gray. The dark outline of a colored icon stays.
bool cg_dark_icon(ivec2 at) {
    ivec2 cell = at / 16;
    int row = cell.y == 0 ? 0x2854 : cell.y == 1 ? 0x0004 : cell.y == 3 ? 0x0400 : cell.y == 4 ? 0x0003 : cell.y == 5 ? 0x0014 : cell.y == 6 ? 0x500E : cell.y == 7 ? 0x0001 : 0;
    return (row >> cell.x & 1) == 1 || cg_in(at, 12, 144, 51, 12) || cg_in(at, 0, 156, 12, 12) || cg_in(at, 48, 156, 12, 12);
}

// The letters and dark drawings of Traveler's Backpack, in icons.png (file 5) and tabs.png (file 9)
bool cg_dark_glyph(ivec2 at, int file) {
    return file == 9 ? cg_in(at, 162, 126, 16, 16) || cg_in(at, 180, 126, 16, 16)
        : cg_in(at, 187, 19, 16, 16) || cg_in(at, 187, 37, 16, 16) || cg_in(at, 133, 37, 16, 16) || cg_in(at, 46, 4, 10, 10) || cg_in(at, 47, 22, 8, 9)
            || cg_in(at, 65, 5, 8, 8) || cg_in(at, 2, 56, 22, 10);
}

// inside a button of Iron Furnaces: its black outline is on the four sides
bool cg_outlined(sampler2D tex, ivec2 at, ivec2 size) {
    if (cg_texel(tex, at, size) == 0x191919) {
        return true;
    }
    ivec4 found = ivec4(0);
    for (int i = 1; i < 14; i++) {
        found.x |= cg_texel(tex, at + ivec2(i, 0), size) == 0x191919 ? 1 : 0;
        found.y |= cg_texel(tex, at - ivec2(i, 0), size) == 0x191919 ? 1 : 0;
        found.z |= cg_texel(tex, at + ivec2(0, i), size) == 0x191919 ? 1 : 0;
        found.w |= cg_texel(tex, at - ivec2(0, i), size) == 0x191919 ? 1 : 0;
    }
    return found == ivec4(1);
}

// the button of Curios, a small gray gem in the atlas of the interface: its 0x212121 outline is near on at least three sides
bool cg_gem(sampler2D tex, ivec2 at, ivec2 size, int key) {
    if (size.x < 512 || (key != 0xC6C6C6 && key != 0x767676)) {
        return false;
    }
    int sides = 0;
    for (int d = 0; d < 4; d++) {
        ivec2 dir = d == 0 ? ivec2(1, 0) : d == 1 ? ivec2(-1, 0) : d == 2 ? ivec2(0, 1) : ivec2(0, -1);
        for (int i = 1; i < 6; i++) {
            if (cg_texel(tex, at + dir * i, size) == 0x212121) {
                sides++;
                break;
            }
        }
    }
    return sides > 2;
}

vec3 cg_screen(sampler2D tex, vec2 uv, vec3 color, int file, vec3 tint) {
    ivec2 size = textureSize(tex, 0);
    ivec2 at = ivec2(uv * vec2(size));
    int key = cg_key(color);
    if (file == 1) {
        return cg_mekanism_texture(tex, color);
    }
    if (file == 6) {
        return cg_dark_icon(at) ? cg_lighten(color) : color;
    }
    if (file == 4 || (size.x > 512 && min(tint.r, min(tint.g, tint.b)) < 0.98)) {
        return color;   // icons only, or a gray fluid or gas
    }
    if (cg_gem(tex, at, size, key)) {
        return color;
    }
    if (file == 2 && key != 0x8B8B8B && key != 0xC6C6C6 && key != 0x555555) {
        if (cg_outlined(tex, at, size)) {
            return cg_button(color);
        }
        // where the side panel meets the furnace
        return key == 0xFFFFFF && cg_open(tex, at, size, ivec2(1, 0), cg_run(tex, at, size, ivec2(1, 0), key)) ? cg_rgb(0x3A5A8F) : key == 0xFFFFFF ? cg_texture(tex, uv, color) : color;
    }
    if ((file == 5 || file == 9) && !cg_white(key)) {
        if (cg_dark_glyph(at, file) && color.r < 0.32) {
            return cg_lighten(color);
        }
        return cg_flat_button(tex, at, size, key, color);
    }
    if (file == 3 && at.x < 50 && at.y > 24 && at.y < 65) {
        return cg_button(color);
    }
    // Most screens only need the palette. The shading and noise rules are for the files where they were measured to be better (7), and for
    // the atlases, where fluids and gases live next to the parts of the screens.
    if (file == 7 || (file == 0 && (CG_SHADED || size.x > 512))) {
        int stone = size.x > 512 ? -1 : cg_stone(tex, at, size);
        if (stone >= 0) {
            return cg_rgb(stone);
        }
        if ((cg_palette(key) >= 0 || cg_white(key)) && cg_drawn(tex, at, size, key)) {
            return color;
        }
    }
    return cg_texture(tex, uv, color);
}
