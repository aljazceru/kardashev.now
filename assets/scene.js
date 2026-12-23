/* The Earth at night behind the briefing and the topic pages: measured city lights, sunrise at
   the limb, an orbital ring. Two inputs. p in [0, 1]: how far the world shown has climbed from
   today's power toward Type I; it grows the lights and builds the ring. pose(name): where the
   camera is and which place it looks at; it glides there.
   At p = 0 the lights are data (NASA Black Marble 2016). Everything above 0 is illustration.
   No libraries. WebGL 1. Without WebGL the canvas keeps its CSS picture. */
window.Scene = (() => {
  const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uR;      // canvas size in pixels
uniform vec2 uO;      // where the camera axis sits on screen, from the centre, in screen heights
uniform float uT;     // seconds
uniform float uP;     // progress toward Type I, 0..1
uniform vec3 uCam;    // pitch, yaw, focal length
uniform mat3 uG;      // world to geographic axes: x at 0N 0E, y at the north pole
uniform vec3 uL;      // direction to the sun
uniform vec3 uRN;     // orbital ring plane normal
uniform vec3 uRG;     // ring radius, half width
uniform vec3 uE1;     // in the ring plane, toward the sun
uniform vec2 uRS;     // ring angle from the sun point to each screen edge
uniform vec3 uSp;     // construction head: screen position and strength
uniform float uAlt;   // camera height above the centre, in planet radii
uniform float uX;     // exposure
uniform float uMap;   // 0 until the maps have loaded, then 1
uniform sampler2D uNight; // city lights
uniform sampler2D uLand;  // land and sea colour

float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm3(vec3 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.07+vec3(5.1,2.3,7.7);a*=.5;}return s;}
float sphT(vec3 ro,vec3 rd,float r){float b=dot(ro,rd),c=dot(ro,ro)-r*r,h=b*b-c;if(h<0.)return -1.;return -b-sqrt(h);}

void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uR)/uR.y-uO;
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

  // the ground under this pixel; rays that miss use the nearest point of the limb, so the maps
  // are sampled everywhere and never inside a branch
  float ts=sphT(ro,rd,max(1.,d+1e-5));
  vec3 n=normalize(ro+rd*ts);
  vec3 g=uG*n;
  vec2 ll=vec2(atan(-g.z,g.x)*.15915494+.5,acos(clamp(g.y,-1.,1.))*.31830989);
  vec3 ground=texture2D(uLand,ll).rgb*uMap;
  float city=texture2D(uNight,ll).r*uMap;
  float around=texture2D(uNight,ll,3.4).r*uMap;  // the same lights, blurred: where people are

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
    float mu=max(dot(n,-rd),0.);
    float dl=dot(n,L);
    float land=smoothstep(.0,.07,ground.r-.55*ground.b);
    float cl=smoothstep(.56,.84,fbm3(g*6.+vec3(uT*.003,0.,0.)));
    // day side: thin crescent near the sunrise
    float day=smoothstep(-.03,.3,dl);
    srf+=(ground*ground*1.5+vec3(.85,.88,.95)*cl*.7)*day*vec3(1.,.88,.75)*1.3;
    // night side: the shape of the land under starlight, and a darker, bluer sea
    srf+=mix(vec3(.004,.009,.024),vec3(.010,.013,.022)+ground*.045,land);
    vec3 rf=reflect(rd,n);
    srf+=vec3(1.,.62,.32)*pow(max(dot(rf,L),0.),36.)*(1.-land)*(1.-cl)*smoothstep(-.12,.1,dl)*2.2*uMap;
    float night=1.-smoothstep(-.14,.06,dl);
    // more power: the lit places brighten, then a web of new ones spreads out from them over the land
    float grain=fbm3(g*13.+vec3(2.,7.,1.));
    float seed=max(city,around*1.7);
    float region=smoothstep(mix(.2,.1,P),mix(.75,.5,P),seed+P*land*(.06+.5*grain+around*1.6));
    float metro=smoothstep(.45,.85,vn(g*40.+vec3(3.,5.,1.))*.6+vn(g*96.)*.4);
    vec3 w=g+vec3(vn(g*21.),vn(g*21.+9.),vn(g*21.+17.))*.022;
    float web=pow(1.-abs(2.*vn(w*17.)-1.),10.)+.7*pow(1.-abs(2.*vn(w*39.+5.)-1.),9.)+.5*pow(1.-abs(2.*vn(w*88.+11.)-1.),8.);
    // settlements: at most one light per cell, more cells lit where the map is bright
    float pts=0.;
    for(int k=0;k<2;k++){
      float K=k==0?310.:640.;
      vec3 id=floor(g*K);
      float h=h31(id+float(k)*31.);
      vec3 o=.25+.5*vec3(h31(id+3.1),h31(id+7.7),h31(id+1.3));
      vec3 e=fract(g*K)-o;
      float on=step(h,region*(k==0?.42+.5*metro:.1+.85*metro)*mix(.85,.55+.45*min(web,1.),P)+city*.35);
      pts+=on*exp(-dot(e,e)*(k==0?40.:55.))*(k==0?1.2:.9)*(.6+.8*h);
    }
    float lod=smoothstep(.2,.75,ts);                  // far surface: the map itself is detail enough
    float close=pts*(1.7+.9*P)*(.7+.7*metro)+city*(.75+.5*P)+around*.35+region*P*(.03+.42*web);
    float far=city*(1.7+.9*P)+around*(.35+.6*P)+region*P*(.05+.62*web+.3*metro*web);
    float lights=mix(close,far,lod);
    vec3 lc=mix(vec3(1.,.60,.24),vec3(1.,.74,.40),P);
    lc=mix(lc,vec3(1.,.88,.66),min(city*(.55+.35*P)+P*web*region*.25,1.));
    srf+=lc*lights*night*(1.-cl*.45)*mix(1.1,.95,lod);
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
      col+=vec3(.45,.65,1.)*core*(1.-built)*.16*step(.55,fract(th*70.))*smoothstep(0.,.02,P);
    }
  }
  // the construction head: a spark where the ring ends
  if(uSp.z>0.){
    vec2 dv=(uv-uSp.xy)*900.;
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

  vec2 vg=(uv+uO)*vec2(.6,1.);
  col*=1.-.28*dot(vg,vg);
  col=1.-exp(-col*1.35*uX);
  col=pow(col,vec3(.92));
  col+=(h31(vec3(gl_FragCoord.xy,fract(uT)*91.))-.5)/160.;
  gl_FragColor=vec4(col,1.);
}`;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const RAD = Math.PI / 180, SPIN = .0022;  // slow turn of the ground, radians a second
  let gl, cv, U = {}, p = 0, target = 0, time = 0, last = 0, raf = 0, onScreen = true;
  let quality = 1, frames = 0, slow = 0, mx = 0, my = 0, tmx = 0, tmy = 0, map = 0, maps = 0;

  // Camera poses. hz: where the horizon sits on screen, as a fraction from the top.
  // pitch: set directly instead (deep looks straight down at the whole planet). x, y: where the
  // camera axis sits on a wide screen, as fractions. ex: exposure. r: radius of the ring, so that
  // it frames the text of a chapter instead of crossing it.
  // at: [latitude, longitude, heading] of the camera; the view reaches 10 to 28 degrees ahead.
  const POSES = {
    deep:   { alt: 4.2, pitch: -1.5, yaw: .02, foc: 1.12, ex: 1.1, x: .77, r: 1.7, at: [27, 42, 0] },
    end:    { alt: 3.6, pitch: -1.5, yaw: .02, foc: 1.12, ex: .95, x: .5, y: .98, r: 3.1, at: [30, 60, 0] },
    nile:   { alt: 1.16, hz: .83, yaw: .1, foc: 1, ex: .95, at: [10, 33, 0] },
    limb:   { alt: 1.12, hz: .93, yaw: .16, foc: 1.05, ex: .75, at: [24, 14, 4] },
    china:  { alt: 1.12, hz: .9, yaw: .2, foc: 1.05, ex: .75, at: [19, 110, 14] },
    europe: { alt: 1.1, hz: .94, yaw: .05, foc: 1.05, ex: .7, at: [33, 4, 4] },
    us:     { alt: 1.12, hz: .91, yaw: .16, foc: 1.02, ex: .75, at: [20, -90, 12] },
    // topic pages: a place that carries the topic, in a picture taller than the screen
    scale:    { alt: 1.17, hz: .66, yaw: .12, foc: 1, ex: 1, at: [9, 38, 0] },
    fission:  { alt: 1.17, hz: .66, yaw: .12, foc: 1, ex: 1, at: [16, 112, 10] },
    fusion:   { alt: 1.15, hz: .66, yaw: .1, foc: 1, ex: 1, at: [31, 3, 6] },
    solar:    { alt: 1.17, hz: .66, yaw: .12, foc: 1, ex: 1, at: [5, 77, 2] },
    hydro:    { alt: 1.17, hz: .66, yaw: .12, foc: 1, ex: 1, at: [-7, -46, 192] },
    space:    { alt: 1.18, hz: .66, yaw: .12, foc: 1, ex: 1, at: [11, -85, 4] },
    act:      { alt: 1.12, hz: .66, yaw: .08, foc: 1, ex: 1, at: [36, -5, 8] },
    paths:    { alt: 1.17, hz: .66, yaw: .12, foc: 1, ex: 1, at: [20, 130, 14] }
  };
  let goal = 'nile', cam = null;

  // Geometry in planet radii. The camera sits on the ring's axis above the night side, so from
  // low orbit the ring reads as an arc above the limb, and from far out as a full circle.
  const SUN = norm(sph(.52, -.48));
  const RING = { n: [0, 1, 0], r: 2.3, w: .0035 };  // r unless the pose says otherwise
  const E1 = norm(sub(SUN, mul(RING.n, dot(SUN, RING.n)))), E2 = cross(RING.n, E1);

  function sph(az, el) { return [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(v) { const l = Math.hypot(v[0], v[1], v[2]); return mul(v, 1 / l); }
  function ringAt(th) { return E1.map((e, i) => (e * Math.cos(th) + E2[i] * Math.sin(th)) * cam.r); }

  // World axes in geographic coordinates: +Y points at the place below the camera, -Z along the heading.
  function globe(lat, lon, hdg) {
    const cl = Math.cos(lat), sl = Math.sin(lat), co = Math.cos(lon), so = Math.sin(lon);
    const upv = [cl * co, sl, -cl * so], north = [-sl * co, cl, sl * so], east = [-so, 0, -co];
    const f = north.map((v, i) => v * Math.cos(hdg) + east[i] * Math.sin(hdg)), r = cross(f, upv);
    return [...r, ...upv, -f[0], -f[1], -f[2]];
  }

  // Screen position (the shader's uv) of a world point, or null if off screen, behind the camera or the planet.
  function project(pt, view, aspect) {
    const [pitch, yaw, foc, alt, ox, oy] = view, RO = [0, alt, 0];
    const fw = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];
    const rt = norm([-fw[2], 0, fw[0]]), up = cross(rt, fw);
    const v = sub(pt, RO), z = dot(v, fw), len = Math.hypot(...v);
    if (z <= 0) return null;
    const d = mul(v, 1 / len), b = dot(RO, d), h = b * b - (dot(RO, RO) - 1);
    if (h > 0 && -b - Math.sqrt(h) > 0 && -b - Math.sqrt(h) < len) return null;
    const x = foc * dot(v, rt) / z, y = foc * dot(v, up) / z;
    return Math.abs(x + ox) <= aspect / 2 && Math.abs(y + oy) <= .5 ? [x, y] : null;
  }

  // How far the visible arc reaches on each side of the sun point, and where its far end is now.
  function ringFrame(view, aspect) {
    let lo = 0, hi = 0;
    for (let i = -180; i <= 180; i++) {
      const th = i / 180 * Math.PI;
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

  function texture(unit, format, src) {
    const img = new Image();
    img.onload = () => {
      if (!gl) return;
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, format, format, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.generateMipmap(gl.TEXTURE_2D);
      maps++;
      kick();
    };
    img.src = src;
  }

  function size() {
    const w = cv.clientWidth, h = cv.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 2) * (w < 700 ? .62 : .8) * quality;
    cv.width = Math.max(2, Math.round(w * scale));
    cv.height = Math.max(2, Math.round(h * scale));
    gl.viewport(0, 0, cv.width, cv.height);
  }

  // A pose as numbers for this screen. Portrait screens widen the lens and keep the planet low,
  // under the text that scrolls over it.
  function solve(name, w, h) {
    const P = POSES[name], aspect = w / h, portrait = aspect < 1, far = P.pitch != null;
    const foc = P.foc * (portrait ? Math.max(.5, Math.min(.85, aspect * 1.25)) : 1);
    const hz = portrait && P.hz > .7 ? P.hz + .06 : P.hz;
    const pitch = P.pitch ?? -Math.acos(1 / P.alt) - Math.atan((.5 - hz) / foc);
    return {
      alt: P.alt, pitch, yaw: P.yaw + (portrait && !far ? .25 : 0), foc, ex: P.ex, r: portrait && far ? Math.min(P.r, 2) : P.r ?? RING.r,
      ox: portrait ? 0 : ((P.x ?? .5) - .5) * aspect, oy: .5 - (P.y ?? (portrait && far ? .86 : .5)),
      lat: P.at[0] * RAD, lon: P.at[1] * RAD, hdg: P.at[2] * RAD
    };
  }

  // Glide toward the goal pose; distance changes in log space so the pull-out from orbit feels even,
  // and longitude and heading take the short way round.
  function camera(dt) {
    const g = solve(goal, cv.clientWidth, cv.clientHeight);
    if (!cam || reduce) cam = { ...g };
    const k = 1 - Math.exp(-dt * 1.5);
    let far = Math.abs(Math.log(g.alt / cam.alt));
    cam.alt = Math.exp(Math.log(cam.alt) + (Math.log(g.alt) - Math.log(cam.alt)) * k);
    for (const key of ['pitch', 'yaw', 'foc', 'ex', 'r', 'ox', 'oy', 'lat', 'lon', 'hdg']) {
      let dv = g[key] - cam[key];
      if (key === 'lon' || key === 'hdg') dv = Math.atan2(Math.sin(dv), Math.cos(dv));
      cam[key] += dv * k;
      far += Math.abs(dv);
    }
    return { v: [cam.pitch + my * .012, cam.yaw + mx * .035, cam.foc, cam.alt, cam.ox, cam.oy], moving: far > 5e-4 };
  }

  function frame(now) {
    raf = 0;
    const dt = Math.min(.05, (now - (last || now)) / 1000);
    last = now;
    if (!reduce) time += dt;
    p += (target - p) * (reduce ? 1 : Math.min(1, dt * 2.4));
    map += ((maps === 2 ? 1 : 0) - map) * (reduce ? 1 : Math.min(1, dt * 3));
    mx += (tmx - mx) * Math.min(1, dt * 2);
    my += (tmy - my) * Math.min(1, dt * 2);
    const C = camera(dt), [pitch, yaw, foc, alt, ox, oy] = C.v;
    gl.uniform2f(U.uR, cv.width, cv.height);
    gl.uniform2f(U.uO, ox, oy);
    gl.uniform1f(U.uT, time);
    gl.uniform1f(U.uP, p);
    gl.uniform3f(U.uCam, pitch, yaw, foc);
    gl.uniformMatrix3fv(U.uG, false, globe(cam.lat, cam.lon + time * SPIN, cam.hdg));
    gl.uniform1f(U.uAlt, alt);
    gl.uniform1f(U.uX, cam.ex);
    gl.uniform1f(U.uMap, map);
    gl.uniform3f(U.uRG, cam.r, RING.w, 0);
    const rf = ringFrame(C.v, cv.width / cv.height);
    gl.uniform2fv(U.uRS, rf.span);
    gl.uniform3fv(U.uSp, rf.head);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // Drop resolution on slow devices: judge by the gap between frames.
    if (dt > .034) slow++;
    if (++frames === 45) { if (slow > 25 && quality > .45) { quality *= .8; size(); } frames = slow = 0; }
    if (onScreen && (!reduce || Math.abs(target - p) > .001 || C.moving || (maps === 2 && map < .999))) kick();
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
      for (const k of ['uR', 'uO', 'uT', 'uP', 'uCam', 'uG', 'uL', 'uRN', 'uRG', 'uE1', 'uRS', 'uSp', 'uAlt', 'uX', 'uMap', 'uNight', 'uLand']) U[k] = gl.getUniformLocation(pr, k);
      gl.uniform3fv(U.uL, SUN);
      gl.uniform3fv(U.uRN, RING.n);
      gl.uniform3fv(U.uE1, E1);
      gl.uniform1i(U.uNight, 0);
      gl.uniform1i(U.uLand, 1);
      texture(0, gl.LUMINANCE, cv.dataset.lights);
      texture(1, gl.RGB, cv.dataset.land);
    } catch (e) {
      gl = null;  // the canvas keeps its CSS background as the picture
      return false;
    }
    new ResizeObserver(() => { size(); kick(); }).observe(cv);
    new IntersectionObserver(es => { onScreen = es[0].isIntersecting; if (onScreen) { last = 0; kick(); } }).observe(cv);
    if (!reduce) addEventListener('pointermove', e => {
      tmx = e.clientX / innerWidth * 2 - 1;
      tmy = e.clientY / innerHeight * 2 - 1;
    }, { passive: true });
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; });
    size();
    kick();
    return true;
  }

  function set(v) { target = Math.max(0, Math.min(1, v)); kick(); }

  // Move the camera to a named pose. The first call places it there without a glide.
  function pose(name) { goal = name in POSES ? name : 'nile'; kick(); }

  return { init, set, pose, POSES };
})();
