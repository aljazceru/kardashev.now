/* Backdrop for every scene: a planet's night side, sunrise at the limb, an orbital ring.
   Two inputs. p in [0, 1]: how far civilization has climbed from today's power toward
   Type I in the year being viewed; it raises city light and builds the ring.
   pose(name): where the camera is; it glides there. Illustration only; the numbers
   live in main.js. No libraries. WebGL 1. Falls back to a CSS picture without WebGL. */
window.Scene = (() => {
  const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uR;      // canvas size in pixels
uniform float uT;     // seconds
uniform float uP;     // progress toward Type I, 0..1
uniform vec3 uCam;    // pitch, yaw, focal length
uniform vec3 uL;      // direction to the sun
uniform vec3 uRN;     // orbital ring plane normal
uniform vec3 uRG;     // ring radius, half width
uniform vec3 uE1;     // in the ring plane, toward the sun
uniform vec2 uRS;     // ring angle from the sun point to each screen edge
uniform vec3 uSp;     // construction head: screen position and strength
uniform float uAlt;   // camera height above the centre, in planet radii
uniform float uX;     // exposure

float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec3(1.7,9.2,3.4);a*=.5;}return s;}
float fbm3(vec3 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.07+vec3(5.1,2.3,7.7);a*=.5;}return s;}
float sphT(vec3 ro,vec3 rd,float r){float b=dot(ro,rd),c=dot(ro,ro)-r*r,h=b*b-c;if(h<0.)return -1.;return -b-sqrt(h);}
vec3 rotY(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}

void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uR)/uR.y;
  float pitch=uCam.x,yaw=uCam.y,foc=uCam.z;
  vec3 ro=vec3(0.,uAlt,0.);
  vec3 fw=vec3(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch));
  vec3 rt=normalize(cross(fw,vec3(0.,1.,0.))),up=cross(rt,fw);
  vec3 rd=normalize(fw*foc+uv.x*rt+uv.y*up);
  vec3 L=uL;
  float P=uP;
  vec3 col=vec3(0.);
  float tp=sphT(ro,rd,1.);

  // where the limb is closest to this ray, and how much sun that part of the air gets
  float b=-dot(ro,rd);
  vec3 cp=ro+rd*max(b,0.);
  float d=length(cp);
  float sunSide=smoothstep(-.45,.3,dot(normalize(cp),L));
  float sdot=max(dot(rd,L),0.);
  vec3 air=mix(vec3(.06,.22,.85),vec3(.3,.7,1.),sunSide)*(.18+1.3*sunSide)
          +vec3(1.,.5,.18)*pow(sdot,6.)*sunSide*2.2;

  // planet coverage of this pixel: sky and surface blend across about a pixel at the limb
  float cov=b>0.?1.-smoothstep(1.-.3/(uR.y*foc),1.+.3/(uR.y*foc),d):0.;
  if(cov<1.){
    vec3 sky=vec3(0.);
    // stars, a faint galactic band, and the glowing limb
    vec3 sd=rd*230.;vec3 cell=floor(sd);float hs=h31(cell);
    float st=step(.9962,hs)*smoothstep(.45,0.,length(fract(sd)-.5));
    st*=.55+.45*sin(uT*1.7+hs*80.);
    sky+=mix(vec3(.7,.8,1.),vec3(1.,.85,.7),fract(hs*13.))*st*1.6;
    float gb=exp(-pow(dot(rd,normalize(vec3(.45,.75,.48))),2.)*14.);
    sky+=vec3(.14,.17,.34)*gb*fbm3(rd*6.)*.5;
    float limb=exp(-(d-1.)/.012)*1.3+.38*exp(-(d-1.)/.05)+.05*exp(-(d-1.)/.2);
    sky+=air*limb;
    col+=sky*(1.-cov);
  }
  if(cov>0.){
    vec3 srf=vec3(0.);
    float ts=sphT(ro,rd,max(1.,d+1e-5));
    vec3 n=normalize(ro+rd*ts);
    vec3 q=rotY(n,uT*.0035);
    float mu=max(dot(n,-rd),0.);
    float dl=dot(n,L);
    float c=fbm(q*4.3+vec3(4.,1.,2.));
    float land=smoothstep(.505,.52,c);
    float cl=smoothstep(.58,.82,fbm3(q*7.+vec3(uT*.004,0.,0.)));
    // day side: thin crescent near the sunrise
    float day=smoothstep(-.03,.3,dl);
    vec3 alb=mix(vec3(.01,.035,.085),vec3(.07,.075,.05)+vec3(.05,.04,.02)*vn(q*40.),land);
    srf+=(alb*1.7+vec3(.85,.88,.95)*cl*.8)*day*vec3(1.,.88,.75)*1.3;
    srf+=vec3(.004,.008,.02)*(1.-land);
    vec3 rf=reflect(rd,n);
    srf+=vec3(1.,.62,.32)*pow(max(dot(rf,L),0.),36.)*(1.-land)*(1.-cl)*smoothstep(-.12,.1,dl)*2.2;
    // night side: city light, spreading and brightening with power
    float night=1.-smoothstep(-.14,.06,dl);
    float lod=smoothstep(.16,.7,ts);                  // far surface: average instead of detail
    float shore=1.-smoothstep(0.,.03,abs(c-.512));
    float region=smoothstep(mix(.42,.28,P),mix(.56,.43,P),fbm3(q*11.+vec3(2.,7.,1.))+shore*.12)*land;
    float metro=smoothstep(.5,.8,vn(q*36.+vec3(3.,5.,1.))*.65+vn(q*90.)*.35+shore*.1);
    float D=region*(.3+.7*metro);
    // settlements: at most one light per cell, more cells lit as power grows
    float pts=0.;
    for(int k=0;k<2;k++){
      float K=k==0?300.:620.;
      vec3 id=floor(q*K);
      float h=h31(id+float(k)*31.);
      vec3 o=.25+.5*vec3(h31(id+3.1),h31(id+7.7),h31(id+1.3));
      vec3 e=fract(q*K)-o;
      float on=step(h,region*(k==0?.45+.55*metro:.12+.88*metro)*mix(.8,1.,P)+region*P*.3);
      pts+=on*exp(-dot(e,e)*(k==0?40.:55.))*(k==0?1.2:.9)*(.6+.8*h);
    }
    pts=mix(pts,D*mix(.3,.55,P),lod);
    float lights=pts*(2.1+1.6*P)*(.7+.8*metro)+region*metro*(.2+.4*P)+region*(.03+.07*P);
    vec3 lc=mix(vec3(1.,.56,.2),vec3(1.,.84,.6),P);
    float far=smoothstep(1.2,4.5,ts);                 // seen from deep space: a dimmer, warmer glow
    lc=mix(lc,vec3(1.,.6,.26),far*.6);
    srf+=lc*lights*night*(1.-cl*.5)*1.1*mix(1.,.42,far);
    // air seen edge-on near the limb, lit only toward the sun
    float rimSun=smoothstep(-.5,.2,dl);
    srf+=air*pow(1.-mu,6.)*(.12+.8*rimSun);
    col+=srf*cov;
  }

  // orbital ring: a thin arc above the limb, built outward from the point under the sun.
  // u runs 0 at that point to 1 at the edge of the screen, so p = 1 completes the visible arc.
  float dn=dot(rd,uRN);
  if(abs(dn)>1e-4){
    float tr=-dot(ro,uRN)/dn;
    if(tr>0.&&(tp<0.||tr<tp)){
      vec3 q=ro+rd*tr;
      float dr=length(q)-uRG.x;
      float px=tr/(uR.y*foc*max(abs(dn),.02));       // one pixel, measured across the ring
      // each profile keeps its energy when a pixel is wider than it: thinner and dimmer, never jagged
      float hw=uRG.y,w0=max(hw,px*.8),w1=max(hw*6.,px),w2=max(hw*30.,px);
      float core=exp(-dr*dr/(w0*w0))*hw/w0;
      float halo=exp(-abs(dr)/w1)*.2*hw*6./w1+exp(-abs(dr)/w2)*.05*hw*30./w2;
      float th=atan(dot(q,cross(uRN,uE1)),dot(q,uE1));
      float u=abs(th)/(th<0.?uRS.x:uRS.y);
      float built=1.-smoothstep(P-.008,P+.008,u);
      float sh=sphT(q,L,1.)>0.?.15:1.;
      float m=fract(th*80.);
      float mods=.72+.28*smoothstep(0.,.06,min(m,1.-m));
      float node=exp(-pow(fract(th*7.)-.5,2.)*2500.)*2.2;
      float flow=smoothstep(.95,1.,fract(u*6.-uT*.12))*1.1*step(u,P);
      float glint=1.+pow(sdot,8.)*2.5;
      col+=vec3(1.,.84,.6)*(core*(mods+node+flow)*1.5+halo*(1.+node*.4))*built*sh*glint;
      col+=vec3(.45,.65,1.)*core*(1.-built)*.22*step(.55,fract(th*70.));
    }
  }
  // the construction head: a spark where the ring ends
  if(uSp.z>0.){
    vec2 dv=(uv-uSp.xy)*vec2(1.,1.)*900.;
    float dd=length(dv),tw=.8+.2*sin(uT*6.3);
    col+=vec3(1.,.86,.62)*(exp(-dd*dd/5.)*1.6+exp(-dd/9.)*.32)*uSp.z*tw;
    col+=vec3(1.,.7,.45)*exp(-abs(dv.y)*.7)*exp(-abs(dv.x)/55.)*.3*uSp.z*tw;
  }

  // the sun: disc only when clear of the planet, glare bleeding over the limb
  float occl=1.-cov;
  col+=vec3(1.,.9,.72)*smoothstep(.99992,.99997,sdot)*occl*6.;
  col+=vec3(1.,.62,.3)*pow(sdot,120.)*1.2+vec3(1.,.6,.35)*pow(sdot,14.)*.09*(.35+.65*occl);
  vec3 sv=vec3(dot(L,rt),dot(L,up),dot(L,fw));
  vec2 su=sv.xy/max(sv.z,.05)*foc;
  col+=vec3(1.,.7,.45)*exp(-abs(uv.y-su.y)*120.)*exp(-abs(uv.x-su.x)*1.9)*.38*step(0.,sv.z);

  col*=1.-.28*dot(uv*vec2(.6,1.),uv*vec2(.6,1.));
  col=1.-exp(-col*1.35*uX);
  col=pow(col,vec3(.92));
  col+=(h31(vec3(gl_FragCoord.xy,fract(uT)*91.))-.5)/160.;
  gl_FragColor=vec4(col,1.);
}`;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let gl, cv, U = {}, p = 0, target = 0, time = 0, last = 0, raf = 0, onScreen = true;
  let quality = 1, frames = 0, slow = 0, mx = 0, my = 0, tmx = 0, tmy = 0;

  // Camera poses. hz: where the horizon sits on screen, as a fraction from the top.
  // pitch: set directly instead (deep looks straight down at the whole planet). ex: exposure.
  const POSES = {
    deep:  { alt: 6.2, pitch: -1.5, yaw: .02, foc: 1.12, ex: 1.05 },
    orbit: { alt: 1.14, hz: .6, yaw: .02, foc: 1, ex: 1 },
    high:  { alt: 1.75, hz: .7, yaw: .12, foc: 1, ex: .8 },
    sun:   { alt: 1.14, hz: .66, yaw: .36, foc: 1.05, ex: .85 },
    low:   { alt: 1.08, hz: .82, yaw: -.1, foc: 1.1, ex: .6 },
    rise:  { alt: 1.3, hz: .74, yaw: .5, foc: .95, ex: .9 }
  };
  let goal = 'orbit', cam = null, flash = 0;

  // Geometry in planet radii. The camera sits on the ring's axis above the night side, so from
  // low orbit the ring reads as an arc above the limb, and from far out as a full circle.
  const SUN = norm(sph(.52, -.48));
  const RING = { n: [0, 1, 0], r: 2.3, w: .0035 };
  const E1 = norm(sub(SUN, mul(RING.n, dot(SUN, RING.n)))), E2 = cross(RING.n, E1);

  function sph(az, el) { return [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(v) { const l = Math.hypot(v[0], v[1], v[2]); return mul(v, 1 / l); }
  function ringAt(th) { return E1.map((e, i) => (e * Math.cos(th) + E2[i] * Math.sin(th)) * RING.r); }

  // Screen position (the shader's uv) of a world point, or null if behind the camera or the planet.
  function project(pt, view, aspect) {
    const [pitch, yaw, foc, alt] = view, RO = [0, alt, 0];
    const fw = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];
    const rt = norm([-fw[2], 0, fw[0]]), up = cross(rt, fw);
    const v = sub(pt, RO), z = dot(v, fw), len = Math.hypot(...v);
    if (z <= 0) return null;
    const d = mul(v, 1 / len), b = dot(RO, d), h = b * b - (dot(RO, RO) - 1);
    if (h > 0 && -b - Math.sqrt(h) > 0 && -b - Math.sqrt(h) < len) return null;
    const x = foc * dot(v, rt) / z, y = foc * dot(v, up) / z;
    return Math.abs(x) <= aspect / 2 && Math.abs(y) <= .5 ? [x, y] : null;
  }

  // How far the visible arc reaches on each side of the sun point, and where its far end is now.
  function ringFrame(view, aspect) {
    let lo = 0, hi = 0;
    for (let i = -360; i <= 360; i++) {
      const th = i / 360 * Math.PI;
      if (project(ringAt(th), view, aspect)) { lo = Math.min(lo, th); hi = Math.max(hi, th); }
    }
    const span = [Math.max(-lo, .05), Math.max(hi, .05)];
    const far = span[0] >= span[1] ? -span[0] : span[1];
    const head = project(ringAt(far * p), view, aspect);
    const a = Math.min(1, p / .02) * (1 - Math.min(1, Math.max(0, (p - .97) / .03)));
    return { span, head: head ? [head[0], head[1], a] : [0, 0, 0] };
  }

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }

  function size() {
    const w = cv.clientWidth, h = cv.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 2) * (w < 700 ? .62 : .72) * quality;
    cv.width = Math.max(2, Math.round(w * scale));
    cv.height = Math.max(2, Math.round(h * scale));
    gl.viewport(0, 0, cv.width, cv.height);
  }

  // A pose as numbers for this screen. Portrait screens widen the lens and turn toward the sun.
  function solve(name, w, h) {
    const P = POSES[name] || POSES.orbit, aspect = w / h, portrait = aspect < 1;
    const foc = P.foc * (portrait ? Math.max(.5, Math.min(.85, aspect * 1.25)) : 1);
    const pitch = P.pitch ?? -Math.acos(1 / P.alt) - Math.atan((.5 - (portrait ? P.hz - .1 : P.hz)) / foc);
    return { alt: P.alt, pitch, yaw: P.yaw + (portrait && P.pitch == null ? .35 : 0), foc, ex: P.ex };
  }

  // Glide toward the goal pose; distance changes in log space so the pull-out from orbit feels even.
  function camera(dt) {
    const g = solve(goal, cv.clientWidth, cv.clientHeight);
    if (!cam || reduce) cam = { ...g };
    const k = 1 - Math.exp(-dt * 1.7);
    cam.alt = Math.exp(Math.log(cam.alt) + (Math.log(g.alt) - Math.log(cam.alt)) * k);
    for (const key of ['pitch', 'yaw', 'foc', 'ex']) cam[key] += (g[key] - cam[key]) * k;
    flash *= Math.exp(-dt * 2.6);
    const moving = Math.abs(g.alt - cam.alt) + Math.abs(g.pitch - cam.pitch) + Math.abs(g.yaw - cam.yaw) + Math.abs(g.ex - cam.ex) > 2e-4;
    return { c: [cam.pitch + my * .012, cam.yaw + mx * .035, cam.foc * (1 - .06 * flash), cam.alt], ex: cam.ex * (1 + 1.6 * flash), moving };
  }

  function frame(now) {
    raf = 0;
    const dt = Math.min(.05, (now - (last || now)) / 1000);
    last = now;
    if (!reduce) time += dt;
    p += (target - p) * (reduce ? 1 : Math.min(1, dt * 2.4));
    mx += (tmx - mx) * Math.min(1, dt * 2);
    my += (tmy - my) * Math.min(1, dt * 2);
    const C = camera(dt), [pitch, yaw, foc, alt] = C.c;
    gl.uniform2f(U.uR, cv.width, cv.height);
    gl.uniform1f(U.uT, time);
    gl.uniform1f(U.uP, p);
    gl.uniform3f(U.uCam, pitch, yaw, foc);
    gl.uniform1f(U.uAlt, alt);
    gl.uniform1f(U.uX, C.ex);
    const rf = ringFrame(C.c, cv.width / cv.height);
    gl.uniform2fv(U.uRS, rf.span);
    gl.uniform3fv(U.uSp, rf.head);
    const t0 = performance.now();
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // Drop resolution on slow devices: judge by the gap between frames.
    if (dt > .034) slow++;
    if (++frames === 45) { if (slow > 25 && quality > .45) { quality *= .8; size(); } frames = slow = 0; }
    if (onScreen && (!reduce || Math.abs(target - p) > .001 || C.moving || flash > .01)) kick();
    return t0;
  }

  function kick() { if (!raf && gl) raf = requestAnimationFrame(frame); }

  function init(canvas) {
    cv = canvas;
    try {
      gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
      if (!gl) throw new Error('no webgl');
      const pr = gl.createProgram();
      gl.attachShader(pr, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(pr, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
      gl.useProgram(pr);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, 'a');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      for (const k of ['uR', 'uT', 'uP', 'uCam', 'uL', 'uRN', 'uRG', 'uE1', 'uRS', 'uSp', 'uAlt', 'uX']) U[k] = gl.getUniformLocation(pr, k);
      gl.uniform3fv(U.uL, SUN);
      gl.uniform3fv(U.uRN, RING.n);
      gl.uniform3f(U.uRG, RING.r, RING.w, 0);
      gl.uniform3fv(U.uE1, E1);
    } catch (e) {
      gl = null;  // the canvas keeps its CSS background as the picture
      return false;
    }
    const ro = new ResizeObserver(() => { size(); kick(); });
    ro.observe(cv);
    const io = new IntersectionObserver(es => { onScreen = es[0].isIntersecting; if (onScreen) { last = 0; kick(); } });
    io.observe(cv);
    if (!reduce) addEventListener('pointermove', e => {
      tmx = e.clientX / innerWidth * 2 - 1;
      tmy = e.clientY / innerHeight * 2 - 1;
    }, { passive: true });
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; });
    size();
    kick();
    return true;
  }

  function set(v, instant) {
    target = Math.max(0, Math.min(1, v));
    if (instant) p = target;
    kick();
  }

  // Move the camera to a named pose. A flash brightens and pulls the lens for a moment.
  function pose(name, withFlash) { goal = name in POSES ? name : 'orbit'; if (withFlash && !reduce) flash = 1; kick(); }

  return { init, set, pose, ok: () => !!gl };
})();
