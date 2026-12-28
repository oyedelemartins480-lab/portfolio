import { STROKES } from "./logo";
import { loadImage, program } from "./gl";

/*
 * The hero: the MARS logo as liquid mercury.
 * The logo's centrelines are turned into a small distance field once, on load.
 * Each pixel then finds its nearest stroke, builds a round tube from it, and
 * reflects a virtual studio. Droplets that follow the pointer fuse with the
 * letters. The portrait is composited in the same pass, so the metal can run
 * behind the head and turn to glass where it crosses the shirt.
 */

const LO = [-120, -120];
const HI = [1520, 527];
const CELL = 4;
const DROPS = 4;
const RIPS = 3;

function field() {
  const pts: number[] = []; // ax, ay, bx, by
  const ns = "http://www.w3.org/2000/svg";
  for (const s of STROKES) {
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", s.d);
    const len = path.getTotalLength();
    const n = Math.ceil(len / 7);
    let a = path.getPointAtLength(0);
    const start = pts.length;
    for (let i = 1; i <= n; i++) {
      const b = path.getPointAtLength((len * i) / n);
      const k = pts.length - 4;
      // a straight run stays one long segment
      if (k >= start && Math.abs((a.x - pts[k]) * (b.y - a.y) - (a.y - pts[k + 1]) * (b.x - a.x)) < 0.05 * Math.hypot(a.x - pts[k], a.y - pts[k + 1])) {
        pts[k + 2] = b.x; pts[k + 3] = b.y;
      } else pts.push(a.x, a.y, b.x, b.y);
      a = b;
    }
  }
  const w = Math.round((HI[0] - LO[0]) / CELL);
  const h = Math.round((HI[1] - LO[1]) / CELL);
  const out = new Float32Array(w * h * 4);
  const near = new Float32Array(pts.length / 2);
  const dist = new Float32Array(pts.length / 4);
  for (let j = 0, o = 0; j < h; j++) {
    const y = LO[1] + (j + 0.5) * CELL;
    for (let i = 0; i < w; i++, o += 4) {
      const x = LO[0] + (i + 0.5) * CELL;
      let best = 1e12;
      for (let k = 0; k < pts.length; k += 4) {
        const ax = pts[k], ay = pts[k + 1];
        const dx = pts[k + 2] - ax, dy = pts[k + 3] - ay;
        let t = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy);
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const ex = x - ax - t * dx, ey = y - ay - t * dy;
        const d = ex * ex + ey * ey;
        if (d < best) best = d;
        near[k >> 1] = ex; near[(k >> 1) + 1] = ey; dist[k >> 2] = d;
      }
      // blend the direction where strokes meet, so joints flow instead of creasing
      best = Math.sqrt(best);
      let vx = 0, vy = 0, sum = 0;
      for (let k = 0; k < dist.length; k++) {
        if (dist[k] > (best + 26) * (best + 26)) continue;
        const wgt = Math.exp((best - Math.sqrt(dist[k])) / 4.5);
        vx += near[k * 2] * wgt; vy += near[k * 2 + 1] * wgt; sum += wgt;
      }
      vx /= sum; vy /= sum;
      out[o] = vx; out[o + 1] = vy; out[o + 2] = best; out[o + 3] = 1;
    }
  }
  return { w, h, out };
}

const VS = `#version 300 es
in vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }`;

const FS = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uDpr,uTime,uPhotoOn;
uniform vec3 uLogo;   // x, y, css px per logo unit
uniform float uTube;  // tube radius, css px
uniform vec3 uPhoto;  // x, y, size
uniform vec4 uMoon[2]; // upright screens: two orbits behind the head. radii x, y (0 = off), bead angle, bead radius
uniform vec2 uLight;
uniform vec3 uDrops[${DROPS}];
uniform vec4 uRip[${RIPS}]; // x, y, radius, strength
uniform sampler2D uField,uPic;
out vec4 o;
const vec2 LO=vec2(${LO[0]}.,${LO[1]}.),HI=vec2(${HI[0]}.,${HI[1]}.);

float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }

// signed distance (px) to the liquid surface; n is the normal's xy
float liquid(vec2 p, out vec2 n){
  vec2 q=p;
  for(int i=0;i<${RIPS};i++){
    vec4 r=uRip[i]; if(r.w<=.01) continue;
    vec2 d=p-r.xy; float l=length(d)+.001; float w=(l-r.z)/46.;
    q-=d/l*r.w*exp(-w*w);
  }
  vec2 u=(q-uLogo.xy)/uLogo.z, c=clamp(u,LO,HI);
  vec3 t=texture(uField,(c-LO)/(HI-LO)).xyz;
  float f=(t.z+length(u-c))*uLogo.z-uTube;
  f+=.035*uTube*sin(q.x*.021+uTime*.9)*sin(q.y*.03-uTime*.7);
  n=t.xy*uLogo.z/uTube;
  float R=uTube, fuse=0.;
  for(int i=0;i<${DROPS};i++){
    vec3 m=uDrops[i]; if(m.z<.5) continue;
    vec2 d=q-m.xy; float g=length(d)-m.z;
    float k=uTube*2.7;
    float h=clamp(.5+.5*(f-g)/k,0.,1.);
    f=mix(f,g,h)-k*h*(1.-h);
    n=mix(n,d/m.z,h); R=mix(R,m.z,h);
    fuse=max(fuse*(1.-h),4.*h*(1.-h));
  }
  float l=length(n)+1e-4;
  n=n/l*clamp(mix(min(l,1.),1.+f/R,fuse),0.,.999);
  return f;
}

// a dark studio: one long overhead softbox, two strips, a low bounce
vec3 studio(vec3 r){
  float y=r.y+.07*sin(r.x*4.+uTime*.35);
  float az=atan(r.x,abs(r.z)+.15)-uLight.x*.9;
  float v=.035;
  v+=1.05*smoothstep(.14,.34,y)*(1.-smoothstep(.72,.98,y))*(.72+.28*cos(az*1.3));
  v+=.95*exp(-pow((az-1.02)/.17,2.))*smoothstep(-.75,-.1,y);
  v+=.5*exp(-pow((az+1.12)/.13,2.))*smoothstep(-.75,-.1,y);
  v+=.34*smoothstep(-.18,-.8,y+uLight.y*.15);
  v+=.16*smoothstep(.06,0.,abs(y+.04));
  return v*mix(vec3(.88,.96,1.12),vec3(1.,1.,1.),smoothstep(.05,.7,v));
}

// one thin chrome orbit and its bead, drawn behind the portrait
void orbit(vec4 m, vec2 p, inout vec3 col){
  if(m.x<1.) return;
  vec2 d=p-(uPhoto.xy+uPhoto.z*vec2(.502,.42));
  const float C=.927,S=.375; // tilt, 22 degrees
  vec2 q=vec2(d.x*C-d.y*S,d.x*S+d.y*C);
  float k=length(q/m.xy), e=abs(k-1.)*k/max(length(q/(m.xy*m.xy)),1e-5);
  float a=atan(q.y/m.y,q.x/m.x);
  float lead=mod(m.z-a,6.2832);                 // how far the bead has moved on from here
  float glow=.2+.62*exp(-lead*1.15)+.16*pow(.5+.5*cos(a*2.-1.1+uLight.x),3.);
  col+=vec3(.86,.93,1.)*glow*smoothstep(1.25,.35,e);
  vec2 b=vec2(cos(m.z)*m.x,sin(m.z)*m.y), v=(q-b)/m.w; float l=length(v);
  col*=1.-.4*exp(-max(l-1.,0.)*1.6);
  if(l<1.1){
    vec2 w=vec2(v.x*C+v.y*S,-v.x*S+v.y*C);
    vec3 N=vec3(w.x,-w.y,sqrt(max(0.,1.-l*l)));
    col=mix(col,studio(reflect(vec3(0.,0.,-1.),N)),smoothstep(1.+.6/m.w,1.-.6/m.w,l));
  }
}

vec4 pic(vec2 p){
  vec2 uv=(p-uPhoto.xy)/uPhoto.z;
  if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.) return vec4(0.);
  vec4 c=texture(uPic,uv); c.rgb/=max(c.a,.001);
  float edge=smoothstep(0.,.13,uv.x)*smoothstep(1.,.87,uv.x);
  c.a*=mix(1.,edge,smoothstep(.66,.8,uv.y))*smoothstep(1.,.86,uv.y);
  c.rgb=pow(c.rgb,vec3(.93))*1.06;
  return c;
}

void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr, S=uRes/uDpr;
  vec2 c=uPhoto.xy+uPhoto.z*vec2(.5,.46);
  float g=length((p-c)/vec2(uPhoto.z*1.02,uPhoto.z*.82));
  vec3 bg=mix(vec3(.40,.425,.455),vec3(.036,.04,.046),smoothstep(0.,1.12,g));
  bg=mix(bg,vec3(.036,.04,.046),smoothstep(.62,1.,p.y/S.y));

  orbit(uMoon[0],p,bg); orbit(uMoon[1],p,bg);

  vec2 n; float f=liquid(p,n);
  float px=1./uDpr;
  float cov=smoothstep(px,-px,f);
  vec4 ph=pic(p); ph.a*=uPhotoOn;
  vec2 uv=(p-uPhoto.xy)/uPhoto.z;
  float body=smoothstep(.98,1.1,length((uv-vec2(.502,.40))/vec2(.245,.375)))*smoothstep(.6,.68,uv.y);

  // soft shade the metal throws on the backdrop and the shirt
  float sh=exp(-max(f,0.)/(uTube*1.7));
  bg*=1.-.55*sh*(1.-cov);

  vec3 metal=vec3(0.); float fres=0.; vec3 N=vec3(0.,0.,1.);
  if(cov>0.){
    N=vec3(n.x,-n.y,sqrt(max(0.,1.-dot(n,n))));
    N.xy+=.05*vec2(sin(p.y*.019+uTime*.6),cos(p.x*.013-uTime*.5));
    N=normalize(N);
    metal=studio(reflect(vec3(0.,0.,-1.),N));
    fres=pow(1.-max(N.z,0.),2.2);
    metal=mix(metal,vec3(.13,.14,.155),smoothstep(.86,1.,length(n)));
  }

  vec3 col=mix(bg,metal,cov);
  vec3 person=ph.rgb*(1.-.35*sh*(1.-cov)*body);
  if(cov*ph.a*body>0.){
    vec4 bent=pic(p-n*uTube*1.15);
    vec3 under=mix(bg,bent.rgb,bent.a);
    vec3 glass=under*.7+vec3(.25,.265,.285)+metal*(.5+.5*fres);
    person=mix(person,glass,cov*body);
  }
  col=mix(col,person,ph.a);
  col+=(hash(gl_FragCoord.xy+fract(uTime))-.5)*.014;
  o=vec4(col,1.);
}`;

type Handle = { destroy: () => void };

export async function mercury(
  canvas: HTMLCanvasElement,
  stage: HTMLElement,
  logoEl: HTMLElement,
  photoEl: HTMLImageElement,
  onReady: () => void,
): Promise<Handle> {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl) throw new Error("no webgl2");
  const { p, u } = program(gl, VS, FS);
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(p, 0, "a");
  gl.vertexAttribPointer(gl.getAttribLocation(p, "a"), 2, gl.FLOAT, false, 0, 0);

  const tex = (unit: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  };
  const f = field();
  tex(0);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, f.w, f.h, 0, gl.RGBA, gl.FLOAT, f.out);
  const im = await loadImage(photoEl.currentSrc || photoEl.src);
  tex(1);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.uniform1i(u("uField"), 0);
  gl.uniform1i(u("uPic"), 1);

  let dpr = 1, W = 0, H = 0, scale = 1, tube = 18, lx = 0, ly = 0;
  let quality = 1;
  const layout = () => {
    const r = stage.getBoundingClientRect();
    W = r.width; H = r.height;
    dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.3), W < 760 ? 2 : 1.6) * quality;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    // offsets, not rects: the stage may be scaled by the section transition
    lx = logoEl.offsetLeft; ly = logoEl.offsetTop;
    scale = logoEl.offsetWidth / 1400;
    tube = Math.max(19.5 * scale, 6);
    gl.uniform2f(u("uRes"), canvas.width, canvas.height);
    gl.uniform1f(u("uDpr"), canvas.width / W);
    gl.uniform3f(u("uLogo"), lx, ly, scale);
    gl.uniform1f(u("uTube"), tube);
    gl.uniform3f(u("uPhoto"), photoEl.offsetLeft, photoEl.offsetTop, photoEl.offsetWidth);
    gl.uniform1f(u("uPhotoOn"), 1);
  };
  layout();

  const drops = Array.from({ length: DROPS }, () => ({ x: lx, y: ly, vx: 0, vy: 0 }));
  const rips = Array.from({ length: RIPS }, () => ({ x: 0, y: 0, t: 9 }));
  const light = { x: 0, y: 0 };
  let px = 0, py = 0, lastMove = -9999, rip = 0;

  const at = (e: PointerEvent) => {
    const r = stage.getBoundingClientRect();
    px = ((e.clientX - r.left) / r.width) * W;
    py = ((e.clientY - r.top) / r.height) * H;
    lastMove = performance.now();
  };
  const down = (e: PointerEvent) => {
    at(e);
    rips[rip] = { x: px, y: py, t: 0 };
    rip = (rip + 1) % RIPS;
  };
  stage.addEventListener("pointermove", at, { passive: true });
  stage.addEventListener("pointerdown", down, { passive: true });

  let raf = 0, visible = true, last = performance.now(), slow = 0, first = true;
  const t0 = last;
  const buf = new Float32Array(DROPS * 3);
  const rbuf = new Float32Array(RIPS * 4);
  const moons = new Float32Array(8);

  const frame = (now: number) => {
    raf = 0;
    const raw = (now - last) / 1000;
    const dt = Math.min(raw, 0.033);
    last = now;
    const t = (now - t0) / 1000;
    // weak phones: drop the resolution rather than the frame rate
    if (t > 1 && raw > 0.034 && raw < 0.25) slow++; else if (slow > 0) slow -= 0.25;
    if (slow > 24 && quality > 0.55) { quality *= 0.78; slow = 0; layout(); }

    if (now - lastMove > 2600) {
      // nobody is stirring: a bead of mercury wanders along the letters
      px = lx + scale * (700 + 640 * Math.sin(t * 0.31));
      py = ly + scale * (205 + 215 * Math.sin(t * 0.83 + 1));
    }
    let tx = px, ty = py;
    for (let i = 0; i < DROPS; i++) {
      const d = drops[i];
      const k = 120 - i * 14, c = 15;
      d.vx += ((tx - d.x) * k - d.vx * c) * dt;
      d.vy += ((ty - d.y) * k - d.vy * c) * dt;
      d.x += d.vx * dt; d.y += d.vy * dt;
      tx = d.x; ty = d.y;
      const rad = tube * [1.45, 1.05, 0.75, 0.5][i];
      buf.set([d.x, d.y, rad], i * 3);
    }
    rips.forEach((r, i) => {
      r.t += dt;
      const s = r.t < 2 ? tube * 1.1 * Math.exp(-r.t * 2.1) : 0;
      rbuf.set([r.x, r.y, r.t * Math.max(420, W * 0.42), s], i * 4);
    });
    light.x += ((px / W) * 2 - 1 - light.x) * Math.min(1, dt * 3);
    light.y += ((py / H) * 2 - 1 - light.y) * Math.min(1, dt * 3);
    gl.uniform1f(u("uTime"), t);
    gl.uniform2f(u("uLight"), light.x, light.y);
    gl.uniform3fv(u("uDrops[0]"), buf);
    gl.uniform4fv(u("uRip[0]"), rbuf);
    // Mars has two moons; on phones and upright tablets they circle behind the portrait
    const m = H > W ? photoEl.offsetWidth : 0;
    moons.set([m * 0.47, m * 0.25, t * 0.42 - 2.2, m * 0.022, m * 0.64, m * 0.31, t * 0.25 + 3, m * 0.034]);
    gl.uniform4fv(u("uMoon[0]"), moons);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (first) { first = false; onReady(); }
    run();
  };
  const run = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; last = performance.now(); run(); });
  io.observe(stage);
  const ro = new ResizeObserver(() => { layout(); });
  ro.observe(stage);
  const vis = () => { last = performance.now(); run(); };
  document.addEventListener("visibilitychange", vis);
  run();

  return {
    destroy() {
      cancelAnimationFrame(raf);
      visible = false;
      io.disconnect(); ro.disconnect();
      stage.removeEventListener("pointermove", at);
      stage.removeEventListener("pointerdown", down);
      document.removeEventListener("visibilitychange", vis);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
