// The landing picture: grainy ink on white, with the portrait surfacing inside it.
const INK_FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes, uMouse, uFace; uniform float uT, uHover, uShow, uBloom, uPh, uPhone;
uniform sampler2D uPic; uniform vec2 uPicRes;
out vec4 o;
float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float blob(vec2 p, vec2 c, vec2 r){ vec2 q = (p - c) / r; return exp(-dot(q, q)); }
void main(){
  vec2 px = gl_FragCoord.xy, uv = px / uRes; float asp = uRes.x / uRes.y;
  vec2 warp = vec2(n(uv*2.6 + uT*.05), n(uv*2.6 + 9. - uT*.04)) - .5;
  vec2 p = uv + warp * .07;
  float d = uPhone > .5
    ? blob(p, vec2(.5,.62), vec2(.62,.34)) * 1.5 + blob(p, vec2(.44,.25), vec2(.72,.28)) * 1.5
    : blob(p, vec2(.35,.47), vec2(.38,.38)) * 1.35 + blob(p, vec2(.68,.52), vec2(.25,.42)) * 1.35;
  vec2 m = (uv - uMouse) * vec2(asp, 1.);
  float near = exp(-dot(m, m) / .035) * uHover;
  d += near * .55;
  d *= uBloom;
  d = smoothstep(.10, 1.0, d);
  float g = h(floor(px / 1.5) + floor(uT * 9.) * 17.);
  d = clamp(d + (g - .5) * .62 * d * (1. - d) * 2.4, 0., 1.);
  float ink = .055 + (g - .5) * .035;

  // Portrait: sharp at the face, smeared sideways away from it. The pointer clears the smear.
  float ph = uPh, pw = ph * uPicRes.x / uPicRes.y / asp;
  vec2 q = vec2((uv.x - uFace.x) / pw + .5, (uFace.y - uv.y) / ph + .33);
  float away = length((q - vec2(.47,.30)) * vec2(1., 1.1));
  float smear = smoothstep(.26, .62, away) * .16 * (1. - near) + (1. - uShow) * .55;
  float lum = 0., al = 0.;
  for (int i = 0; i < 11; i++) {
    float k = (float(i) + g - .5) / 10. - .5;
    vec2 s = vec2(q.x + k * smear, q.y);
    vec4 c = (s.x > 0. && s.x < 1. && s.y > 0. && s.y < 1.) ? texture(uPic, s) : vec4(0.);
    lum += c.r * c.a; al += c.a;
  }
  lum /= max(al, .001); al /= 11.;
  al *= (1. - smoothstep(.62, .98, q.y + (g - .5) * .16)) * uShow;
  al *= smoothstep(.35, .85, d);
  lum = pow(lum, 1.12) * .98 + (g - .5) * .05;
  float col = mix(ink, lum, al);
  o = vec4(vec3(mix(1., col, d)), 1.);
}`;
function ink(canvas, src) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true });
  const state = { show: 1 }; if (!gl) { canvas.parentNode.classList.add('flat'); return state; }
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, '#version 300 es\nlayout(location=0) in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, INK_FRAG)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = {}; for (const k of ['uRes','uMouse','uFace','uT','uHover','uShow','uBloom','uPh','uPhone','uPicRes']) u[k] = gl.getUniformLocation(pr, k);
  const pic = new Image(); let ready = false, t0 = 0;
  pic.onload = () => { gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic);
    for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    gl.uniform2f(u.uPicRes, pic.naturalWidth, pic.naturalHeight); ready = true; go(); };
  pic.src = src;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let mx = .5, my = .5, tx = .5, ty = .5, over = 0, hov = 0, show = 0, raf = 0, seen = true;
  function frame(now) {
    raf = 0; if (!ready || !seen) return; t0 = t0 || now; const age = (now - t0) / 1000, still = calm.matches;
    const w = Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 1.5)), h = Math.round(canvas.clientHeight * Math.min(devicePixelRatio || 1, 1.5));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const k = still ? 1 : .09; mx += (tx - mx) * k; my += (ty - my) * k; hov += (over - hov) * k;
    const want = still || age > .5 ? state.show : 0; show += (want - show) * (still ? 1 : .07);
    const phone = canvas.clientWidth < 760;
    gl.viewport(0, 0, w, h); gl.uniform2f(u.uRes, w, h); gl.uniform2f(u.uMouse, mx, my); gl.uniform1f(u.uHover, hov); gl.uniform1f(u.uShow, show);
    gl.uniform1f(u.uT, still ? 3 : age); gl.uniform1f(u.uBloom, still ? 1 : 1 - Math.exp(-age * 2.6)); gl.uniform1f(u.uPhone, phone ? 1 : 0);
    gl.uniform2f(u.uFace, phone ? .53 : .71, phone ? .72 : .60); gl.uniform1f(u.uPh, phone ? .62 : 1.02);
    gl.drawArrays(gl.TRIANGLES, 0, 3); if (!still) go();
  }
  function go() { if (!raf) raf = requestAnimationFrame(frame); }
  const hero = canvas.parentNode;
  hero.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = 1 - (e.clientY - r.top) / r.height; over = 1; go(); });
  hero.addEventListener('pointerleave', () => { over = 0; go(); });
  const inView = new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (seen) go(); }); inView.observe(canvas);
  const sized = new ResizeObserver(go); sized.observe(canvas);
  return { set show(v) { state.show = v; go(); } };
}
