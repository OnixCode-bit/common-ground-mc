#version 150

#moj_import <common_ground_palette.glsl>
#moj_import <common_ground_texture.glsl>

uniform sampler2D Sampler0;

uniform vec4 ColorModulator;
uniform vec4 FogColor;

in vec2 texCoord0;
flat in int cgFile;

out vec4 fragColor;

void main() {
    vec4 color = texture(Sampler0, texCoord0);
    if (color.a == 0.0) {
        discard;
    }
    if (FogColor.a < -1.5 && FogColor.a > -2.5 && textureSize(Sampler0, 0).x > 4096) {
        color.rgb = cg_icon(color.rgb);
    } else if (FogColor.a < 0.0 && cg_neutral(ColorModulator.rgb)) {
        color.rgb = cg_screen(Sampler0, texCoord0, color.rgb, cgFile == 0 && cg_mekanism(Sampler0, FogColor.a) ? 1 : cgFile, ColorModulator.rgb);
    }
    fragColor = color * ColorModulator;
}
