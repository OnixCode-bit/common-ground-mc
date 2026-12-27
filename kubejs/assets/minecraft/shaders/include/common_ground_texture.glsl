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

// a panel, slot or list color at most 3 texels away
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
        if ((across && cg_beside(tex, at, size, v)) || (down && cg_beside(tex, at, size, h)) || ((across || down) && cg_beside(tex, at, size, ivec2(1, 1)))) {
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
