#version 150

#moj_import <common_ground_palette.glsl>

in vec3 Position;
in vec4 Color;

uniform mat4 ModelViewMat;
uniform mat4 ProjMat;
uniform vec4 FogColor;

out vec4 vertexColor;

void main() {
    gl_Position = ProjMat * ModelViewMat * vec4(Position, 1.0);

    vertexColor = Color;
    // Rectangles that mods paint in panel grays, only while inventory_theme.js marks a themed screen with a negative fog alpha.
    if (FogColor.a < 0.0) {
        int to = cg_palette(cg_key(Color.rgb));
        if (to >= 0) {
            vertexColor.rgb = cg_rgb(to);
        }
    }
}
