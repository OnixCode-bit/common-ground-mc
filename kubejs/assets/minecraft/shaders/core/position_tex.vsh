#version 150

#moj_import <common_ground_files.glsl>

in vec3 Position;
in vec2 UV0;

uniform sampler2D Sampler0;

uniform mat4 ModelViewMat;
uniform mat4 ProjMat;
uniform vec4 FogColor;

out vec2 texCoord0;
flat out int cgFile;

void main() {
    gl_Position = ProjMat * ModelViewMat * vec4(Position, 1.0);

    texCoord0 = UV0;
    cgFile = FogColor.a < 0.0 ? cg_file(Sampler0) : 0;
}
