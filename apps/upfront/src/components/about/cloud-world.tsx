import { useEffect, useRef, type RefObject } from "react";

const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

// A flight over a sea of clouds. u_dawn takes it from deep night teal to full
// morning, while also climbing and pushing forward.
const FRAGMENT = `
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_dawn;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}

const float TOP = 1.5;

float density(vec3 p) {
  vec3 q = p * 0.95;
  q.y -= u_time * 0.015;
  float n = noise(q) * 0.56;
  n += noise(q * 2.13 + 3.1) * 0.29;
  n += noise(q * 4.41 + 7.7) * 0.15;
  float towers = noise(vec3(p.x * 0.16, 0.0, p.z * 0.16)) * 0.9;
  return clamp((n - 0.36) * 3.4 - (p.y - towers * 1.1) * 1.5, 0.0, 1.0);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution) / u_resolution.y;
  float day = smoothstep(0.1, 1.0, u_dawn);

  float horizon = mix(-0.02, 0.17, u_dawn);
  vec3 rd = normalize(vec3(uv.x, uv.y - horizon, 1.15));
  vec3 ro = vec3(0.0, mix(1.75, 2.15, u_dawn), u_time * 0.5 + u_dawn * 9.0);

  float spread = min(u_resolution.x / u_resolution.y, 1.6);
  vec3 sun = normalize(vec3(0.24 * spread, mix(-0.05, 0.13, u_dawn), 1.15));

  vec3 haze = mix(vec3(0.16, 0.42, 0.51), vec3(0.93, 0.84, 0.76), day);
  vec3 zenith = mix(vec3(0.02, 0.09, 0.14), vec3(0.22, 0.55, 0.70), day);
  float facing = max(dot(rd, sun), 0.0);
  vec3 warm = mix(vec3(0.45, 0.80, 0.90), vec3(1.0, 0.74, 0.52), day);

  vec3 sky = mix(haze, zenith, pow(clamp(rd.y * 1.9, 0.0, 1.0), 0.6));
  sky += warm * mix(1.0, 0.55, day) * (pow(facing, 16.0) * 0.22 + pow(facing, 260.0) * 0.4);
  sky += vec3(1.0, 0.97, 0.90) * smoothstep(0.99885, 0.9992, facing) * day;

  vec3 shade = mix(vec3(0.02, 0.10, 0.15), vec3(0.30, 0.53, 0.66), day);
  vec3 lit = mix(vec3(0.30, 0.62, 0.72), vec3(1.0, 0.985, 0.965), day);

  vec3 sum = vec3(0.0);
  float alpha = 0.0;
  if (rd.y < 0.03) {
    float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float t = rd.y < -0.001 ? max((TOP - ro.y) / rd.y, 0.0) : 40.0;
    t += grain * max(0.1, t * 0.03);
    for (int i = 0; i < 44; i++) {
      if (alpha > 0.97 || t > 42.0) break;
      vec3 p = ro + rd * t;
      if (p.y < -1.0) break;
      float d = density(p);
      if (d > 0.01) {
        float light = clamp((d - density(p + sun * vec3(1.0, 1.6, 1.0) * 0.4)) * 1.3 + 0.3, 0.0, 1.0);
        light = mix(light, 1.0, clamp(p.y * 0.35, 0.0, 0.4));
        vec3 c = mix(shade, lit, light);
        c += warm * pow(facing, 5.0) * light * 0.16;
        c = mix(c, haze + warm * pow(facing, 9.0) * 0.2, 1.0 - exp(-0.0032 * t * t));
        float a = d * 0.62 * (1.0 - alpha);
        sum += c * a;
        alpha += a;
      }
      t += max(0.09, t * 0.034);
    }
  }
  vec3 floorColor = rd.y < 0.0 ? mix(haze, shade, clamp(-rd.y * 2.2, 0.0, 1.0)) : sky;
  vec3 color = sum + mix(floorColor, sky, smoothstep(-0.02, 0.02, rd.y)) * (1.0 - alpha);

  float dither = fract(sin(dot(gl_FragCoord.xy + u_time, vec2(41.3, 289.1))) * 24634.6345) - 0.5;
  gl_FragColor = vec4(color + dither / 128.0, 1.0);
}
`;

/** Clouds are soft, so a small buffer scaled up looks the same and runs fast. */
const MAX_BUFFER_HEIGHT = 460;
const BUFFER_SCALE = 0.55;
const MIN_QUALITY = 0.45;

export function CloudWorld({ dawn, still }: { dawn: RefObject<number>; still: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas || !gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
      return shader;
    };
    const vertex = compile(gl.VERTEX_SHADER, VERTEX);
    const fragment = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram()!;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const resolution = gl.getUniformLocation(program, "u_resolution");
    const time = gl.getUniformLocation(program, "u_time");
    const dawnLevel = gl.getUniformLocation(program, "u_dawn");

    let frame = 0;
    let visible = false;
    let quality = 1;
    const resize = () => {
      const scale = Math.min(BUFFER_SCALE, MAX_BUFFER_HEIGHT / Math.max(canvas.clientHeight, 1)) * quality;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    // Slower devices get a smaller buffer instead of dropped frames.
    let last = 0;
    let slowFrames = 0;
    const adapt = (now: number) => {
      const elapsed = now - last;
      last = now;
      if (elapsed > 200) return; // paused or in the background, not slow
      slowFrames = elapsed > 26 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames < 20 || quality <= MIN_QUALITY) return;
      quality = Math.max(MIN_QUALITY, quality * 0.75);
      slowFrames = 0;
      resize();
    };

    const render = (now: number) => {
      adapt(now);
      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(time, still ? 8 : (now * 0.001) % 2000);
      gl.uniform1f(dawnLevel, dawn.current);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      frame = visible && !still ? requestAnimationFrame(render) : 0;
    };
    const start = () => {
      frame ||= requestAnimationFrame(render);
    };

    const sizes = new ResizeObserver(() => {
      resize();
      start();
    });
    sizes.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, [dawn, still]);

  return <canvas ref={canvasRef} aria-hidden className="h-full w-full" />;
}
