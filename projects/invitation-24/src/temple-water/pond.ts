import { smooth, type Shot } from './motion'

type Painter = { draw: (s: Shot) => void; dispose: () => void }
const vertex = `
attribute vec2 pos;
varying vec2 uv;
void main() {
  uv=vec2(0.5+0.5*pos.x,0.5-0.5*pos.y);
  gl_Position=vec4(pos,0.,1.);
}`
const fragment = `
precision highp float;
varying vec2 uv;
uniform sampler2D bank, pond;
uniform vec4 framing; // shore y, bank width, bank height, optical reflection height
uniform vec4 tick;    // seconds, progress, aspect, ripple expansion
uniform vec2 impact;

float sq(float x){return x*x;}
float halo(vec2 x,float r){return exp(-dot(x,x)/(r*r));}
vec3 shore(vec2 v,float t) {
  v.y=abs(v.y);
  vec3 rgb=texture2D(bank,clamp(v,0.,1.)).rgb;
  float l=halo(v-vec2(.166,.769),.034)*(.92+.15*sin(t*5.3)+.11*sin(t*9.1));
  l+=halo(v-vec2(.834,.769),.034)*(.92+.11*sin(t*6.7)+.1*sin(t*11.3));
  l+=halo(v-vec2(.5,.666),.014)*(.76+.21*sin(t*3.7));
  return rgb+l*vec3(.225,.122,.024);
}
void main(){
  float t=tick.x;
  float p=tick.y;
  float d=uv.y-framing.x;
  float x=(uv.x-.5)/framing.y+.5;
  if (d<0.) {
    vec2 v=vec2(x,1.+d/framing.z);
    vec3 rgb=shore(v,t);
    float sweep=smoothstep(.615,.794,p);
    float flash=sin(sweep*3.14159265);
    vec2 g=v-vec2(.378+.245*sweep,.168);
    rgb+=vec3(.52,.34,.12)*flash*(halo(g,.018)+.19*halo(g,.072));
    gl_FragColor=vec4(rgb,1.);
    return;
  }
  // A petal lands on the pond. Its ring train distorts both transmitted
  // light and the reflected bank. The radius follows the user's scroll.
  float r=tick.w;
  vec2 offset=(uv-impact)*vec2(1.,1./(tick.z*.50));
  float radius=length(offset);
  float delta=radius-(.045+.387*r);
  float ring=exp(-sq(delta/.125))*smoothstep(.005,.12,r)*(1.-smoothstep(.58,1.,r))*smoothstep(.035,.102,radius);
  float wave=ring*sin(delta*98.);
  vec2 radial=offset/max(.01,radius);
  vec2 q=uv+radial*wave*vec2(.018,.008);
  // Intersecting wave trains. Shorter apparent wavelengths at the far shore.
  float phase=(q.y-.37*framing.x);
  float a=q.x*18.2+sin(q.y*28.+t)*1.9;
  float u=sin(phase*138.+a*.49+t*1.14)+.58*sin(phase*249.-a*.62-t*1.47);
  float b=sin(phase*413.+u*.84+q.x*13.+t*1.65);
  float m=sin(phase*698.+b*.62+sin(q.x*26.+t*1.2)-t*1.63);
  float micro=sin(phase*1392.+u*1.58+q.x*34.+t*2.1);
  vec2 displacement=vec2(u*.004+b*.002,m*.00068+b*.0014+u*.001);
  float tilt=smoothstep(.04,.79,p);
  vec2 wuv=vec2(.5+(q.x-.5)*(.944-.115*tilt),.94*q.y+.027);
  wuv.y=mix(wuv.y,.044+.86*(q.y-.55*framing.x),tilt);
  wuv.x+=.006*sin(.23*t+q.y*6.);
  vec3 water=texture2D(pond,wuv+displacement).rgb;
  float catchLight=clamp(b*.21+micro*.16+u*.21+.43,0.,1.);
  water+=smoothstep(.67,.98,water.r)*catchLight*vec3(.122,.097,.062);
  // Re-project the ONE upright scene about the exact same stone edge.
  float z=d/framing.w;
  float rise=smoothstep(.0,.074,d);
  vec2 warp=vec2(.0085*u+.0048*b+.0018*m,.0048*u+.0047*b+.0026*m+.00096*micro);
  vec2 reflected=vec2((q.x-.5)/framing.y+.5,1.-(q.y-framing.x)/framing.w);
  reflected+=warp*(.18+.82*rise);
  vec3 gold=shore(reflected,t);
  gold=mix(gold, .5*(texture2D(bank,reflected+vec2(.0035,.0017)).rgb+texture2D(bank,reflected-vec2(.0035,.0017)).rgb), .48);
  float strength=(.840-.090*smoothstep(.12,1.,z))*(1.-smoothstep(.855,1.045,z));
  strength*=smoothstep(.073,.185,p);
  // Sky reflection dissolves into deeper turquoise beyond the finials.
  strength*=1.-smoothstep(.03,.36,gold.b-gold.r)*.59;
  vec3 under=water*vec3(.61,.79,.86)+vec3(.01,.02,.024);
  water=mix(water,under,smoothstep(.04,.30,p));
  gold=gold*vec3(1.04,.995,.93);
  vec3 col=mix(water,gold,strength);
  col+=strength*(.037*b+.033*m+.018*micro)*vec3(1.,.94,.78);
  col+=vec3(1.,.86,.56)*smoothstep(1.12,1.72,micro+.51*b+.24*u)*.20*strength;
  col+=vec3(1.,.94,.80)*ring*(.21*pow(max(0.,cos(delta*98.)),4.)-.047);
  col*=.76+.24*smoothstep(.0,.033,d);
  col+=vec3(.18,.145,.088)*exp(-d*667.);
  gl_FragColor=vec4(col,1.);
}`

function hardware(
  canvas: HTMLCanvasElement,
  temple: HTMLImageElement,
  water: HTMLImageElement,
): Painter | null {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    preserveDrawingBuffer: true,
    powerPreference: 'low-power',
  })
  if (!gl) return null
  const prog = gl.createProgram()!
  for (const [kind, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(kind)!
    gl.shaderSource(shader, src)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader) || 'Shader compilation failed')
    gl.attachShader(prog, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error('Water shader unavailable')
  gl.useProgram(prog)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const pos = gl.getAttribLocation(prog, 'pos')
  gl.enableVertexAttribArray(pos)
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)
  const loc = (name: string) => gl.getUniformLocation(prog, name)
  const textures = [temple, water].map((img, i) => {
    const tex = gl.createTexture()
    gl.activeTexture(gl.TEXTURE0 + i)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
    gl.uniform1i(loc(['bank', 'pond'][i]), i)
    return tex
  })
  const framing = loc('framing'),
    tick = loc('tick'),
    impact = loc('impact')
  return {
    draw(s) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform4f(framing, s.edge, s.templeW, s.scaleH, s.mirrorH)
      gl.uniform4f(tick, s.seconds, s.p, s.aspect, s.ripple)
      gl.uniform2f(impact, s.px, s.py)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      textures.forEach((tex) => gl.deleteTexture(tex))
      gl.deleteBuffer(buffer)
      gl.deleteProgram(prog)
    },
  }
}

// No WebGL or context lost. Use a reflected stack of scanlines on a second
// canvas so that this path works even after WebGL claimed the first canvas.
function fallback(
  canvas: HTMLCanvasElement,
  temple: HTMLImageElement,
  water: HTMLImageElement,
): Painter {
  const c = canvas.getContext('2d', { alpha: false })!
  return {
    draw(s) {
      const w = canvas.width,
        h = canvas.height,
        edge = s.edge * h,
        tw = w * s.templeW,
        th = h * s.scaleH
      c.drawImage(water, 0, 0, w, h)
      c.fillStyle = 'rgba(0,67,81,' + 0.22 * smooth(0.1, 0.28, s.p) + ')'
      c.fillRect(0, 0, w, h)
      const mh = s.mirrorH * h,
        step = Math.max(2, Math.round(h / 370))
      c.save()
      c.translate(w / 2, edge)
      c.scale(1, -1)
      for (let k = Math.max(0, Math.floor(-edge)); k < Math.min(h - edge, mh); k += step) {
        const r = k / mh
        const d = Math.sin(r * 296 + s.seconds * 1.7) + 0.6 * Math.sin(r * 586 - s.seconds * 2.2)
        const y = Math.min(temple.height - 1, Math.max(0, temple.height * (1 - r) - step + d * 4))
        c.globalAlpha = 0.79 * (1 - smooth(0.83, 0.985, r)) * smooth(0.065, 0.18, s.p)
        c.drawImage(
          temple,
          0,
          y,
          temple.width,
          Math.min(temple.height - y, (temple.height * step) / mh + 1),
          -tw * 0.52 + w * d * 0.01,
          -k - step,
          tw * 1.04,
          step + 0.75,
        )
      }
      c.restore()
      c.fillStyle = '#3e9be8'
      if (edge > th) c.fillRect(0, 0, w, Math.ceil(edge - th) + 1)
      if (edge > 0) c.drawImage(temple, (w - tw) / 2, edge - th, tw, th + 0.6)
      c.save()
      c.translate(s.px * w, s.py * h)
      c.scale(1, 0.5)
      for (let i = 0; i < 3; i++) {
        const r = s.ripple * 0.41 - 0.065 * i
        if (r <= 0) continue
        c.strokeStyle = 'rgba(255,250,216,' + 0.6 * Math.sin(Math.PI * s.ripple) + ')'
        c.lineWidth = w * 0.003
        c.beginPath()
        c.arc(0, 0, w * r, 0, Math.PI * 2)
        c.stroke()
      }
      c.restore()
    },
    dispose() {},
  }
}

export function pond(
  glCanvas: HTMLCanvasElement,
  spare: HTMLCanvasElement,
  temple: HTMLImageElement,
  water: HTMLImageElement,
) {
  let active: Painter
  const useFallback = () => {
    glCanvas.hidden = true
    spare.hidden = false
    active = fallback(spare, temple, water)
  }
  const setup = () => {
    try {
      const init = hardware(glCanvas, temple, water)
      if (!init) return useFallback()
      glCanvas.hidden = false
      spare.hidden = true
      active = init
    } catch {
      useFallback()
    }
  }
  setup()
  const lost = (ev: Event) => {
    ev.preventDefault()
    useFallback()
  }
  glCanvas.addEventListener('webglcontextlost', lost)
  glCanvas.addEventListener('webglcontextrestored', setup)
  return {
    draw(s: Shot) {
      active.draw(s)
    },
    dispose() {
      glCanvas.removeEventListener('webglcontextlost', lost)
      glCanvas.removeEventListener('webglcontextrestored', setup)
      active.dispose()
    },
  }
}
