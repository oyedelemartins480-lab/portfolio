import { loadImage, program } from "./gl";

/*
 * The project ring: real app screens bent around a cylinder and seen from above.
 * `pos` is the ring position in cards (2.0 = third project in front); it can be dragged
 * freely and springs to the nearest card on release.
 */

const SEG = 40;

const VS = `#version 300 es
precision highp float;
in vec2 a; // u 0..1 across, v 0..1 down
uniform float uAng,uArc,uR,uH,uTilt,uPersp,uMirror,uYaw; uniform vec2 uView; uniform float uCy;
out vec2 vUv; out float vZ;
void main(){
  float th=uAng+(a.x-.5)*uArc+uYaw;
  float y=(.5-a.y)*uH;
  if(uMirror>.5) y=-y-uH-uH*.06;
  vec3 p=vec3(uR*sin(th),y,uR*cos(th));
  float c=cos(uTilt),s=sin(uTilt);
  p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);
  p.z-=uR;
  float w=uPersp-p.z;
  vZ=cos(th);
  vUv=a;
  vec2 q=(p.xy+vec2(0.,uCy))*uPersp;
  gl_Position=vec4(q/(uView*.5),(-p.z/(uR*4.)*.5)*w,w);
}`;

const FS = `#version 300 es
precision highp float;
in vec2 vUv; in float vZ;
uniform sampler2D uTex; uniform vec2 uSize; uniform float uRad,uMirror,uAlpha,uHas; uniform vec3 uBg;
out vec4 o;
void main(){
  vec2 q=abs((vUv-.5)*uSize)-uSize*.5+uRad;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-uRad;
  float w=fwidth(d)+.001;
  float a=smoothstep(w*.5,-w*.5,d);
  if(a<.01) discard;
  vec3 col;
  float al=uAlpha*a;
  if(gl_FrontFacing==(uMirror>.5)){
    col=mix(uBg*.7+.1,texture(uTex,vUv).rgb,uHas);
    col*=mix(.45,1.,smoothstep(.1,.9,vZ));
  } else {
    // the inside of the ring: the product's colour, with the screen ghosting through
    vec3 t=texture(uTex,vUv).rgb;
    col=mix(uBg*.62,uBg*.62*(.55+dot(t,vec3(.33))*.9),uHas*.55);
    col*=mix(1.05,.72,smoothstep(-1.,-.1,vZ));
  }
  if(uMirror>.5) al*=.26*smoothstep(.45,1.,vUv.y);
  o=vec4(col*al,al);
}`;

export type RingCard = { shot: string; bg: string };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

export class Ring {
  pos = 0;
  target = 0;
  private vel = 0;
  private dragging = false;
  private raf = 0;
  private visible = false;
  private last = 0;
  private gl: WebGL2RenderingContext;
  private u: (n: string) => WebGLUniformLocation;
  private tex: { t: WebGLTexture; has: number; aspect: number }[];
  private W = 0; private H = 0;
  private R = 0; private h = 0; private persp = 0; private cy = 0;
  private tilt = 0.25; private yaw = 0; private yawTo = 0; private enter = 1;
  private bg: number[][];
  private io: IntersectionObserver; private ro: ResizeObserver;
  private started = false;

  constructor(private canvas: HTMLCanvasElement, private cards: RingCard[], private onIndex: (i: number) => void, private still: boolean) {
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true });
    if (!gl) throw new Error("no webgl2");
    this.gl = gl;
    const { p, u } = program(gl, VS, FS);
    this.u = u;
    gl.useProgram(p);
    const v: number[] = [];
    for (let i = 0; i <= SEG; i++) v.push(i / SEG, 1, i / SEG, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(p, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.bg = cards.map((c) => rgb(c.bg));
    this.tex = cards.map(() => {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([200, 200, 200, 255]));
      return { t, has: 0, aspect: 1.6 };
    });
    if (still) this.enter = 0;
    this.ro = new ResizeObserver(() => { this.layout(); this.kick(); });
    this.ro.observe(canvas);
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      if (this.visible && !this.started) { this.started = true; this.load(); }
      this.last = performance.now();
      this.kick();
    }, { rootMargin: "300px 0px" });
    this.io.observe(canvas);
  }

  private async load() {
    const gl = this.gl;
    const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    const order = this.cards.map((_, i) => i);
    for (const i of order) {
      const im = await loadImage(this.cards[i].shot).catch(() => null);
      if (!im) continue;
      // crop every screen to 16:10 from the top, at a size a phone can hold
      const cw = this.W < 760 ? 900 : 1440;
      const c = document.createElement("canvas");
      c.width = cw; c.height = cw / 1.6;
      const sh = im.naturalWidth / 1.6;
      c.getContext("2d")!.drawImage(im, 0, 0, im.naturalWidth, Math.min(sh, im.naturalHeight), 0, 0, c.width, c.height);
      gl.bindTexture(gl.TEXTURE_2D, this.tex[i].t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      this.tex[i].has = 1;
      this.kick();
    }
  }

  private layout() {
    const c = this.canvas, dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.W = c.clientWidth; this.H = c.clientHeight;
    c.width = Math.round(this.W * dpr); c.height = Math.round(this.H * dpr);
    this.gl.viewport(0, 0, c.width, c.height);
    const small = this.W < 760;
    const arc = this.arc();
    this.tilt = small ? 0.27 : 0.22;
    const sn = Math.sin(this.tilt), cs = Math.cos(this.tilt);
    // as large as fits: the front card low, the far wall just inside the top edge
    for (let front = this.W * (small ? 0.7 : 0.48); front > 80; front -= 4) {
      this.R = front / (2 * Math.sin(arc / 2));
      this.h = (this.R * arc) / 1.6;
      this.persp = this.R * (small ? 2.1 : 2.5);
      this.cy = -this.H / 2 + this.h * 0.14 + (cs * this.h) / 2 + sn * this.R;
      const back = (((cs * this.h) / 2 + sn * this.R + this.cy) * this.persp) / (this.persp + (1 + cs) * this.R - (sn * this.h) / 2);
      if (back < this.H / 2 - 6) break;
    }
  }
  private arc() { return ((Math.PI * 2) / this.cards.length) * 0.93; }

  private frame = (now: number) => {
    this.raf = 0;
    const dt = Math.min((now - this.last) / 1000, 0.033);
    this.last = now;
    if (!this.dragging) {
      if (this.still) { this.pos = this.target; this.vel = 0; }
      else {
        this.vel += ((this.target - this.pos) * 46 - this.vel * 11.5) * dt;
        this.pos += this.vel * dt;
      }
    }
    this.yaw += (this.yawTo - this.yaw) * Math.min(1, dt * 4);
    if (this.enter > 0 && this.tex[0].has) this.enter = Math.max(0, this.enter - dt / 1.5);
    this.draw();
    const moving = this.dragging || Math.abs(this.vel) > 0.0008 || Math.abs(this.target - this.pos) > 0.0008 || Math.abs(this.yaw - this.yawTo) > 0.0004 || (this.enter > 0 && this.tex[0].has > 0);
    if (moving) this.kick();
  };
  kick() { if (!this.raf && this.visible) { this.raf = requestAnimationFrame(this.frame); } }

  private draw() {
    const { gl, u } = this, N = this.cards.length, step = (Math.PI * 2) / N;
    if (!this.W) return;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const e = this.enter * this.enter * this.enter;
    gl.uniform1f(u("uArc"), this.arc());
    gl.uniform1f(u("uR"), this.R * (1 + e * 0.35));
    gl.uniform1f(u("uH"), this.h);
    gl.uniform1f(u("uTilt"), this.tilt + e * 0.7);
    gl.uniform1f(u("uPersp"), this.persp);
    gl.uniform1f(u("uYaw"), this.yaw);
    gl.uniform1f(u("uCy"), this.cy);
    gl.uniform2f(u("uView"), this.W, this.H);
    gl.uniform2f(u("uSize"), this.h * 1.6, this.h);
    gl.uniform1f(u("uRad"), this.h * 0.055);
    const list = this.cards.map((_, i) => {
      const ang = (i - this.pos - e * 2.2) * step;
      return { i, ang, z: Math.cos(ang) };
    }).sort((a, b) => a.z - b.z);
    for (const pass of [1, 0]) {
      gl.uniform1f(u("uMirror"), pass);
      for (const c of list) {
        const front = c.z > 0;
        if (pass && !front) continue;
        gl.bindTexture(gl.TEXTURE_2D, this.tex[c.i].t);
        gl.uniform1f(u("uHas"), this.tex[c.i].has);
        gl.uniform1f(u("uAng"), c.ang);
        gl.uniform1f(u("uAlpha"), 1);
        gl.uniform3fv(u("uBg"), this.bg[c.i]);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, (SEG + 1) * 2);
      }
    }
  }

  private announce() {
    const N = this.cards.length;
    this.onIndex(((Math.round(this.target) % N) + N) % N);
  }
  by(n: number) { this.target = Math.round(this.target) + n; this.announce(); this.last = performance.now(); this.kick(); }
  to(i: number) {
    const N = this.cards.length;
    const cur = ((Math.round(this.target) % N) + N) % N;
    let d = i - cur;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    this.by(d);
  }
  look(x: number) { this.yawTo = -x * 0.05; this.last = this.raf ? this.last : performance.now(); this.kick(); }
  private dragFrom = 0;
  dragStart() { this.dragging = true; this.dragFrom = this.pos; this.vel = 0; }
  dragMove(dx: number) {
    this.pos = this.dragFrom - dx / (this.R * this.arc() * 0.95);
    const t = Math.round(this.pos);
    if (t !== this.target) { this.target = t; this.announce(); }
    this.kick();
  }
  dragEnd(vx: number) {
    this.dragging = false;
    const throwBy = -vx / (this.R * this.arc()) * 0.22;
    this.target = Math.round(this.pos + Math.max(-2, Math.min(2, throwBy)));
    this.vel = -vx / (this.R * this.arc());
    this.announce();
    this.last = performance.now();
    this.kick();
  }
  /** which card is under this x, as an offset from the front card */
  hit(x: number) {
    const half = this.R * Math.sin(this.arc() / 2);
    const d = x - this.W / 2;
    return Math.abs(d) <= half ? 0 : d < 0 ? -1 : 1;
  }
  destroy() {
    cancelAnimationFrame(this.raf);
    this.visible = false;
    this.io.disconnect(); this.ro.disconnect();
    this.gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
}
