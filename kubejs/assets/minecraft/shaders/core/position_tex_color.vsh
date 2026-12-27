#version 150

#moj_import <common_ground_files.glsl>

in vec3 Position;
in vec2 UV0;
in vec4 Color;

uniform sampler2D Sampler0;

uniform mat4 ModelViewMat;
uniform mat4 ProjMat;
uniform vec4 FogColor;

out vec2 texCoord0;
out vec4 vertexColor;
flat out int cgFile;

void main() {
    gl_Position = ProjMat * ModelViewMat * vec4(Position, 1.0);

    texCoord0 = UV0;
    vertexColor = Color;
    cgFile = FogColor.a < 0.0 ? cg_file(Sampler0) : 0;
}
