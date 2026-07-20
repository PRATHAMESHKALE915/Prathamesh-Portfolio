import { useEffect, useRef } from 'react';
import { useScroll, useSpring } from 'motion/react';

const vertexShaderSource = `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShaderSource = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uScroll;

  // 2D Simplex Noise for procedural drifting coordinates
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
      dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    
    // Handle aspect ratio
    float aspect = uResolution.x / uResolution.y;
    vec2 st = uv;
    st.x *= aspect;

    // Extremely slow drift speed - breathing background (40s - 80s cycle)
    float t = uTime * 0.012;

    // Spring-loaded mouse parallax
    vec2 m = uMouse * 0.015;

    // Base Color #050505
    vec3 baseColor = vec3(5.0 / 255.0);
    vec3 color = baseColor;

    // Multi-frequency noise perturbation for completely organic light edges
    vec2 perturbCoord = st * 0.6 + vec2(t * 0.2, -t * 0.15);
    float perturb = snoise(perturbCoord) * 0.12;

    // --- LIGHT ONE: Top Left, Soft Warm Glow (Warm Charcoal / Deep Brown), 2.5% Opacity ---
    vec2 p1 = vec2(0.15, 0.85) + m * 0.8;
    p1.x *= aspect;
    p1 += vec2(snoise(vec2(t * 0.8, 1.2)), snoise(vec2(t * 0.6, 3.4))) * 0.15;
    float d1 = distance(st + perturb * 0.2, p1);
    float l1 = pow(max(0.0, 1.0 - d1 / 1.5), 2.5);
    color += vec3(45.0, 32.0, 24.0) / 255.0 * l1 * 0.025;

    // --- LIGHT TWO: Center, Very Subtle Emerald Glow (Very Dark Emerald), 2% Opacity ---
    vec2 p2 = vec2(0.5, 0.5) + m * 0.5;
    p2.x *= aspect;
    p2 += vec2(snoise(vec2(t * 0.5, 5.6)), snoise(vec2(t * 0.7, 7.8))) * 0.1;
    float d2 = distance(st + perturb * 0.15, p2);
    float l2 = pow(max(0.0, 1.0 - d2 / 1.3), 2.8);
    color += vec3(12.0, 35.0, 22.0) / 255.0 * l2 * 0.02;

    // --- LIGHT THREE: Bottom Right, Very Soft Charcoal Glow (Dark Graphite), 2% Opacity ---
    vec2 p3 = vec2(0.85, 0.15) + m * 0.6;
    p3.x *= aspect;
    p3 += vec2(snoise(vec2(t * 0.7, 9.1)), snoise(vec2(t * 0.9, 2.3))) * 0.12;
    float d3 = distance(st + perturb * 0.2, p3);
    float l3 = pow(max(0.0, 1.0 - d3 / 1.4), 2.6);
    color += vec3(22.0, 24.0, 26.0) / 255.0 * l3 * 0.02;

    // --- SCROLL ACTION SYSTEM ---
    color += vec3(12.0, 35.0, 22.0) / 255.0 * uScroll * 0.0005;

    // --- VIGNETTE (Extremely soft edge vignette, max 8% target opacity) ---
    vec2 d = abs(uv - 0.5) * 1.3;
    float vignette = d.x * d.x + d.y * d.y;
    color = mix(color, vec3(0.0), smoothstep(0.4, 1.4, vignette) * 0.4);

    // --- FILM GRAIN (Extremely fine animated texture, max 1.5% opacity) ---
    float grainNoise = fract(sin(dot(uv * (t + 17.0), vec2(12.9898, 78.233))) * 43758.5453);
    color += (grainNoise - 0.5) * 0.015;

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('Shader compiler error:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const grainCanvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  
  const scrollSpring = useSpring(scrollYProgress, {
    stiffness: 30,
    damping: 15,
    restDelta: 0.001
  });

  const mouseXSpring = useSpring(0, { stiffness: 45, damping: 20 });
  const mouseYSpring = useSpring(0, { stiffness: 45, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouseXSpring.set(x);
      mouseYSpring.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseXSpring, mouseYSpring]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const grainCanvas = grainCanvasRef.current;
    if (!canvas) return;

    let gl = canvas.getContext('webgl', { alpha: false, depth: false, antialias: true }) as WebGLRenderingContext | null;
    let isWebGL = !!gl;

    if (!gl) {
      console.warn('WebGL is disabled or unsupported. Initializing high fidelity procedural fallback.');
    }

    let animationId: number;
    let startTime = Date.now();

    let program: WebGLProgram | null = null;
    let vertexShader: WebGLShader | null = null;
    let fragmentShader: WebGLShader | null = null;
    let buffer: WebGLBuffer | null = null;

    let uTimeLoc: WebGLUniformLocation | null = null;
    let uResolutionLoc: WebGLUniformLocation | null = null;
    let uMouseLoc: WebGLUniformLocation | null = null;
    let uScrollLoc: WebGLUniformLocation | null = null;

    if (isWebGL && gl) {
      vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
      fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);

      if (vertexShader && fragmentShader) {
        program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vertexShader);
          gl.attachShader(program, fragmentShader);
          gl.linkProgram(program);

          if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.error('Program linkage error:', gl.getProgramInfoLog(program));
            isWebGL = false;
          } else {
            gl.useProgram(program);

            const vertices = new Float32Array([
              -1, -1,
               1, -1,
              -1,  1,
              -1,  1,
               1, -1,
               1,  1
            ]);

            buffer = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
            gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

            const positionLoc = gl.getAttribLocation(program, 'position');
            gl.enableVertexAttribArray(positionLoc);
            gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

            uTimeLoc = gl.getUniformLocation(program, 'uTime');
            uResolutionLoc = gl.getUniformLocation(program, 'uResolution');
            uMouseLoc = gl.getUniformLocation(program, 'uMouse');
            uScrollLoc = gl.getUniformLocation(program, 'uScroll');
          }
        } else {
          isWebGL = false;
        }
      } else {
        isWebGL = false;
      }
    }

    const ctx = !isWebGL ? canvas.getContext('2d') : null;
    const grainCtx = grainCanvas ? grainCanvas.getContext('2d') : null;

    const noiseFrames: HTMLCanvasElement[] = [];
    const numFrames = 6;
    const noiseSize = 256;

    for (let f = 0; f < numFrames; f++) {
      const frameCanvas = document.createElement('canvas');
      frameCanvas.width = noiseSize;
      frameCanvas.height = noiseSize;
      const frameCtx = frameCanvas.getContext('2d');
      if (frameCtx) {
        const imgData = frameCtx.createImageData(noiseSize, noiseSize);
        const data = imgData.data;
        for (let i = 0; i < data.length; i += 4) {
          const val = 128 + Math.floor((Math.random() - 0.5) * 44);
          data[i] = val;
          data[i+1] = val;
          data[i+2] = val;
          data[i+3] = 255;
        }
        frameCtx.putImageData(imgData, 0, 0);
        noiseFrames.push(frameCanvas);
      }
    }

    const resize = () => {
      if (isWebGL) {
        canvas.width = Math.floor(window.innerWidth * 0.5);
        canvas.height = Math.floor(window.innerHeight * 0.5);
        if (gl) {
          gl.viewport(0, 0, canvas.width, canvas.height);
          if (program) {
            gl.useProgram(program);
            gl.uniform2f(uResolutionLoc, canvas.width, canvas.height);
          }
        }
      } else {
        canvas.width = 480;
        canvas.height = 320;
      }

      if (grainCanvas) {
        grainCanvas.width = window.innerWidth;
        grainCanvas.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', resize);
    resize();

    const render = () => {
      const time = (Date.now() - startTime) / 1000.0;

      if (isWebGL && gl && program) {
        gl.useProgram(program);
        gl.uniform1f(uTimeLoc, time);
        gl.uniform2f(uMouseLoc, mouseXSpring.get(), mouseYSpring.get());
        gl.uniform1f(uScrollLoc, scrollSpring.get());

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      } else if (ctx) {
        const width = canvas.width;
        const height = canvas.height;

        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, width, height);

        const driftX = Math.sin(time * 0.04) * 0.12;
        const driftY = Math.cos(time * 0.03) * 0.12;

        const mx = mouseXSpring.get();
        const my = mouseYSpring.get();

        const fgX = mx * 10;
        const fgY = my * 10;

        const midX = mx * 6;
        const midY = my * 6;

        ctx.globalCompositeOperation = 'screen';

        // 1. Top Left: Soft warm glow (deep brown/warm charcoal, 2.5% opacity)
        const c1X = width * (0.15 + driftX) + fgX;
        const c1Y = height * (0.85 + driftY) + fgY;
        const g1 = ctx.createRadialGradient(c1X, c1Y, 0, c1X, c1Y, width * 0.8);
        g1.addColorStop(0, 'rgba(45, 32, 24, 0.025)');
        g1.addColorStop(1, 'rgba(45, 32, 24, 0)');
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, width, height);

        // 2. Center: Very subtle emerald glow (very dark emerald, 2.0% opacity)
        const c2X = width * (0.5 + driftX * 0.7) + midX;
        const c2Y = height * (0.5 + driftY * 0.7) + midY;
        const g2 = ctx.createRadialGradient(c2X, c2Y, 0, c2X, c2Y, width * 0.7);
        g2.addColorStop(0, 'rgba(12, 35, 22, 0.02)');
        g2.addColorStop(1, 'rgba(12, 35, 22, 0)');
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, width, height);

        // 3. Bottom Right: Very soft charcoal glow (dark graphite, 2.0% opacity)
        const c3X = width * (0.85 + driftX * 0.9) + midX;
        const c3Y = height * (0.15 + driftY * 0.9) + midY;
        const g3 = ctx.createRadialGradient(c3X, c3Y, 0, c3X, c3Y, width * 0.75);
        g3.addColorStop(0, 'rgba(22, 24, 26, 0.02)');
        g3.addColorStop(1, 'rgba(22, 24, 26, 0)');
        ctx.fillStyle = g3;
        ctx.fillRect(0, 0, width, height);

        ctx.globalCompositeOperation = 'source-over';

        const centerDist = width * 0.65;
        const vigGrad = ctx.createRadialGradient(width/2, height/2, width * 0.15, width/2, height/2, centerDist);
        vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        vigGrad.addColorStop(1, 'rgba(0, 0, 0, 0.48)');
        ctx.fillStyle = vigGrad;
        ctx.fillRect(0, 0, width, height);
      }

      if (grainCtx && grainCanvas && noiseFrames.length > 0) {
        grainCtx.clearRect(0, 0, grainCanvas.width, grainCanvas.height);
        
        const frameIndex = Math.floor(Math.random() * noiseFrames.length);
        const activeFrame = noiseFrames[frameIndex];
        const pattern = grainCtx.createPattern(activeFrame, 'repeat');
        
        if (pattern) {
          const xOffset = Math.floor(Math.random() * noiseSize);
          const yOffset = Math.floor(Math.random() * noiseSize);
          
          if ('setTransform' in pattern && typeof DOMMatrix !== 'undefined') {
            const matrix = new DOMMatrix().translate(xOffset, yOffset);
            pattern.setTransform(matrix);
          }
          
          grainCtx.fillStyle = pattern;
          grainCtx.fillRect(0, 0, grainCanvas.width, grainCanvas.height);
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
      if (isWebGL && gl) {
        if (program) gl.deleteProgram(program);
        if (vertexShader) gl.deleteShader(vertexShader);
        if (fragmentShader) gl.deleteShader(fragmentShader);
        if (buffer) gl.deleteBuffer(buffer);
      }
    };
  }, [mouseXSpring, mouseYSpring, scrollSpring]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" style={{ backgroundColor: '#050505' }}>
      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-cover"
        style={{
          filter: 'blur(55px) saturate(1.8)',
          transform: 'scale(1.2)'
        }}
      />
      <canvas
        ref={grainCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none mix-blend-overlay opacity-[0.015]"
      />
    </div>
  );
}
