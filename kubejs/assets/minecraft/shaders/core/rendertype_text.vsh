#version 150

#moj_import <fog.glsl>

in vec3 Position;
in vec4 Color;
in vec2 UV0;
in ivec2 UV2;

uniform sampler2D Sampler2;

uniform mat4 ModelViewMat;
uniform mat4 ProjMat;
uniform int FogShape;
uniform vec4 FogColor;

out float vertexDistance;
out vec4 vertexColor;
out vec2 texCoord0;

bool is(vec3 color, vec3 rgb255) {
    return all(lessThan(abs(color - rgb255 / 255.0), vec3(0.5 / 255.0)));
}

void main() {
    gl_Position = ProjMat * ModelViewMat * vec4(Position, 1.0);

    vec4 color = Color;
    // inventory_theme.js sets a negative fog alpha while a themed screen is drawn: there, dark label colors become light ones.
    // White text has a 0x3F3F3F shadow, one step away from label gray, so the tolerance is half a step.
    if (FogColor.a < 0.0) {
        if (is(color.rgb, vec3(64.0, 64.0, 64.0))) {            // 0x404040, labels
            color.rgb = vec3(201.0, 214.0, 238.0) / 255.0;
        } else if (is(color.rgb, vec3(104.0, 94.0, 74.0))) {    // 0x685E4A, enchanting table options
            color.rgb = vec3(201.0, 214.0, 238.0) / 255.0;
        } else if (is(color.rgb, vec3(52.0, 47.0, 37.0))) {     // 0x342F25, the ones the player cannot afford
            color.rgb = vec3(94.0, 107.0, 134.0) / 255.0;
        } else if (is(color.rgb, vec3(65.0, 63.0, 84.0)) || is(color.rgb, vec3(64.0, 64.0, 96.0))) {    // 0x413F54 AE2, 0x404060 PneumaticCraft
            color.rgb = vec3(201.0, 214.0, 238.0) / 255.0;
        } else if (Position.z < 390.0 && (is(color.rgb, vec3(44.0, 44.0, 44.0)) || is(color.rgb, vec3(50.0, 50.0, 50.0)) || is(color.rgb, vec3(60.0, 60.0, 60.0))
                || is(color.rgb, vec3(68.0, 68.0, 68.0)) || is(color.rgb, vec3(42.0, 38.0, 43.0)))) {
            // 0x2C2C2C Sophisticated Storage, 0x323232 Pastel, 0x3C3C3C Technolith, 0x444444 Powah, 0x2A262B Ad Astra. Grays that are mostly the
            // shadow of a light text (0x373737, 0x333333, 0x303030, 0x2A2A2A) must stay out: the shadow would be as light as the text.
            color.rgb = vec3(201.0, 214.0, 238.0) / 255.0;
        } else if (Position.z < 390.0 && (is(color.rgb, vec3(85.0, 85.0, 85.0)) || is(color.rgb, vec3(80.0, 80.0, 80.0)))) {
            color.rgb = vec3(148.0, 163.0, 184.0) / 255.0;      // 0x555555 and 0x505050, secondary labels; tooltips (z 400) keep theirs
        } else if (FogColor.a < -2.5 && is(color.rgb, vec3(32.0, 32.0, 32.0))) {      // 0x202020, Mekanism headings
            color.rgb = vec3(228.0, 236.0, 250.0) / 255.0;
        } else if (FogColor.a < -2.5 && Position.z < 390.0 && (is(color.rgb, vec3(120.0, 120.0, 120.0)) || is(color.rgb, vec3(122.0, 122.0, 122.0)))) {
            color.rgb = vec3(148.0, 163.0, 184.0) / 255.0;      // 0x787878 and 0x7A7A7A, Mekanism subheadings
        }
    }

    vertexDistance = fog_distance(Position, FogShape);
    vertexColor = color * texelFetch(Sampler2, UV2 / 16, 0);
    texCoord0 = UV0;
}
