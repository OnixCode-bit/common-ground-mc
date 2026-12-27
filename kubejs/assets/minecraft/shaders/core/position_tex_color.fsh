#version 150

#moj_import <common_ground_palette.glsl>
#moj_import <common_ground_texture.glsl>

uniform sampler2D Sampler0;

uniform vec4 ColorModulator;
uniform vec4 FogColor;

in vec2 texCoord0;
in vec4 vertexColor;

out vec4 fragColor;

void main() {
    vec4 color = texture(Sampler0, texCoord0);
    if (FogColor.a < 0.0 && cg_neutral(ColorModulator.rgb) && cg_neutral(vertexColor.rgb)) {
        color.rgb = cg_mekanism(Sampler0, FogColor.a) ? cg_mekanism_texture(Sampler0, color.rgb) : cg_texture(Sampler0, texCoord0, color.rgb);
    }
    color *= vertexColor;
    if (color.a < 0.1) {
        discard;
    }
    fragColor = color * ColorModulator;
}
