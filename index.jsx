import { useState, useEffect, useRef, useCallback } from "react";

const SCENES = [
  { id: "superposition", label: "SUPERPOZIȚIE", num: "01", index: "// CONCEPT 01", title: "Superpoziție", body: 'Un electron există simultan în toate stările posibile. Observarea sa "colapsează" funcția de undă într-o singură stare definită.', fact: "💡 Pisica lui Schrödinger e vie ȘI moartă — până deschizi cutia.", formula: "|ψ⟩ = α|0⟩ + β|1⟩", color: "#00e5ff" },
  { id: "entanglement", label: "ENTANGLEMENT", num: "02", index: "// CONCEPT 02", title: "Entanglement Cuantic", body: "Două particule entangled rămân conectate instantaneu, indiferent de distanță. Măsurând una, știi imediat starea celeilalte.", fact: '💡 Einstein a numit asta "acțiune fantomatică la distanță" și era deranjat de ea toată viața.', formula: "|Φ⁺⟩ = (|00⟩ + |11⟩) / √2", color: "#aa00ff" },
  { id: "tunnel", label: "TUNEL CUANTIC", num: "03", index: "// CONCEPT 03", title: "Tunel Cuantic", body: 'O particulă poate traversa o barieră de energie imposibilă clasic. Există o probabilitate reală de a "apărea" pe cealaltă parte.', fact: "💡 Fără tunel cuantic, Soarele nu ar putea fuziona hidrogen. Nu am exista.", formula: "T ≈ e^(-2κL)", color: "#ff5500" },
  { id: "atom", label: "ATOM CUANTIC", num: "04", index: "// CONCEPT 04", title: "Atomul Cuantic", body: "Electronii nu orbitează fix ca planete — există în nori probabilistici numiți orbitali. Poziția exactă e fundamental incertă.", fact: "💡 Principiul Heisenberg: nu poți cunoaște simultan poziția și impulsul exact al unui electron.", formula: "ΔxΔp ≥ ℏ/2", color: "#00ff88" },
  { id: "waveparticle", label: "DUALITATE", num: "05", index: "// CONCEPT 05", title: "Dualitate Undă-Particulă", body: "Lumina și materia se comportă CA undă și CA particulă, în funcție de cum le observi. Experimentul dublei fante o demonstrează perfect.", fact: "💡 Un electron singur trece prin AMBELE fante simultan și interferă cu el însuși.", formula: "λ = h/mv  (de Broglie)", color: "#ffcc00" },
  { id: "blackhole", label: "RAD. HAWKING", num: "06", index: "// CONCEPT 06", title: "Radiația Hawking", body: "La orizontul evenimentelor, perechi de particule virtuale se separă — una absorbită, cealaltă scapă. Găurile negre se evaporă lent.", fact: "💡 O gaură neagră de masa Soarelui ar dura 2×10⁶⁷ ani să se evapore complet.", formula: "T = ℏc³ / (8πGMkB)", color: "#ff0066" },
  { id: "strings", label: "TEORIA CORZILOR", num: "07", index: "// CONCEPT 07", title: "Teoria Corzilor", body: "La scara Planck, particulele sunt corzi vibrante unidimensionale de energie. Diferite moduri de vibrație produc particule diferite.", fact: "💡 Teoria necesită 10 sau 11 dimensiuni. Celelalte 6-7 sunt compactificate la scale infinitezimale.", formula: "S = -1/4α' ∫d²σ (∂X)²", color: "#00aaff" },
];

// ── THREE.JS loader ──────────────────────────────────────────────
function useThree(canvasRef) {
  const threeRef = useRef(null);
  useEffect(() => {
    if (!canvasRef.current) return;
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.onload = () => { threeRef.current = { loaded: true }; };
    document.head.appendChild(script);
    return () => { try { document.head.removeChild(script); } catch(e){} };
  }, []);
  return threeRef;
}

// ── Main Component ───────────────────────────────────────────────
export default function QuantumWorld() {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [loadMsg, setLoadMsg] = useState("INITIALIZING QUANTUM FIELD...");

  // Loading animation
  useEffect(() => {
    const msgs = ["INITIALIZING QUANTUM FIELD...", "CALIBRATING WAVE FUNCTIONS...", "ENTANGLING PARTICLES...", "LOADING UNIVERSE...", "READY."];
    let i = 0;
    const iv = setInterval(() => { if (i < msgs.length) setLoadMsg(msgs[i++]); else clearInterval(iv); }, 500);
    setTimeout(() => setLoadPct(100), 150);
    setTimeout(() => setLoaded(true), 2600);
    return () => clearInterval(iv);
  }, []);

  // Boot Three.js engine
  useEffect(() => {
    if (!loaded || !canvasRef.current) return;

    const loadThree = () => {
      if (window.THREE) { initEngine(); return; }
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
      s.onload = initEngine;
      document.head.appendChild(s);
    };

    function initEngine() {
      const T = window.THREE;
      const canvas = canvasRef.current;
      const renderer = new T.WebGLRenderer({ canvas, antialias: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      renderer.setClearColor(0x010206, 1);

      const scene = new T.Scene();
      scene.fog = new T.FogExp2(0x010206, 0.02);
      const camera = new T.PerspectiveCamera(55, canvas.clientWidth / canvas.clientHeight, 0.01, 500);

      // Lights
      scene.add(new T.AmbientLight(0x112233, 0.8));
      const pt1 = new T.PointLight(0x00e5ff, 4, 60), pt2 = new T.PointLight(0x5500ff, 3, 50), pt3 = new T.PointLight(0xff5500, 2, 40);
      scene.add(pt1, pt2, pt3);

      // Stars
      const N = 3000, sGeo = new T.BufferGeometry(), sPos = new Float32Array(N * 3), sCol = new Float32Array(N * 3);
      const pal = [[.5,.8,1],[.8,.6,1],[.6,1,.8],[1,.9,.7]];
      for (let i = 0; i < N; i++) { sPos[i*3]=(Math.random()-.5)*300; sPos[i*3+1]=(Math.random()-.5)*300; sPos[i*3+2]=(Math.random()-.5)*300; const c=pal[Math.floor(Math.random()*pal.length)]; sCol[i*3]=c[0]; sCol[i*3+1]=c[1]; sCol[i*3+2]=c[2]; }
      sGeo.setAttribute("position", new T.BufferAttribute(sPos, 3));
      sGeo.setAttribute("color", new T.BufferAttribute(sCol, 3));
      scene.add(new T.Points(sGeo, new T.PointsMaterial({ size:.07, vertexColors:true, transparent:true, opacity:.5 })));

      // Camera state
      let camTheta=.3, camPhi=1.3, camRadius=10, tgtTheta=.3, tgtPhi=1.3, tgtRadius=10;
      let isDragging=false, lastX=0, lastY=0, autoRot=true;

      const updateCam = () => {
        camTheta += (tgtTheta-camTheta)*.07;
        camPhi   += (tgtPhi-camPhi)*.07;
        camRadius+= (tgtRadius-camRadius)*.07;
        camera.position.x = camRadius*Math.sin(camPhi)*Math.sin(camTheta);
        camera.position.y = camRadius*Math.cos(camPhi);
        camera.position.z = camRadius*Math.sin(camPhi)*Math.cos(camTheta);
        camera.lookAt(0,0,0);
      };

      // Drag on canvas
      const onDown = e => { isDragging=true; lastX=e.clientX; lastY=e.clientY; autoRot=false; };
      const onUp   = () => { isDragging=false; };
      const onMove = e => {
        if (!isDragging) return;
        tgtTheta -= (e.clientX-lastX)*.006;
        tgtPhi   -= (e.clientY-lastY)*.006;
        tgtPhi = Math.max(.25, Math.min(Math.PI-.25, tgtPhi));
        lastX=e.clientX; lastY=e.clientY;
      };
      const onWheel = e => { tgtRadius+=e.deltaY*.012; tgtRadius=Math.max(3,Math.min(22,tgtRadius)); };

      let prevTouch=null;
      const onTStart = e => { prevTouch={x:e.touches[0].clientX,y:e.touches[0].clientY}; autoRot=false; };
      const onTMove  = e => {
        if(!prevTouch) return;
        tgtTheta -= (e.touches[0].clientX-prevTouch.x)*.006;
        tgtPhi   -= (e.touches[0].clientY-prevTouch.y)*.006;
        tgtPhi = Math.max(.25,Math.min(Math.PI-.25,tgtPhi));
        prevTouch={x:e.touches[0].clientX,y:e.touches[0].clientY};
        e.preventDefault();
      };
      canvas.addEventListener("mousedown", onDown);
      window.addEventListener("mouseup",   onUp);
      window.addEventListener("mousemove", onMove);
      canvas.addEventListener("wheel",     onWheel, {passive:true});
      canvas.addEventListener("touchstart",onTStart);
      canvas.addEventListener("touchmove", onTMove, {passive:false});

      // Scene group
      let curGroup = null, sceneObjs = [];

      const helpers = {
        sphere: (r,seg,col,emi,op=1)=>new T.Mesh(new T.SphereGeometry(r,seg,seg),new T.MeshPhongMaterial({color:col,emissive:emi||col,emissiveIntensity:.7,transparent:op<1,opacity:op})),
        glow: (r,col)=>new T.Mesh(new T.SphereGeometry(r,16,16),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.07,side:T.BackSide})),
        pts: (arr,col,sz=.05,op=.4)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(new Float32Array(arr),3));return new T.Points(g,new T.PointsMaterial({color:col,size:sz,transparent:true,opacity:op}));},
        tube: (pts,r,col,op=.6)=>{const c=new T.CatmullRomCurve3(pts);return {mesh:new T.Mesh(new T.TubeGeometry(c,80,r,6,false),new T.MeshBasicMaterial({color:col,transparent:true,opacity:op})),curve:c};},
        line: (a,b,col,op=.4)=>{const g=new T.BufferGeometry().setFromPoints([a,b]);return new T.Line(g,new T.LineBasicMaterial({color:col,transparent:true,opacity:op}));},
      };

      function clearScene() {
        if (!curGroup) return;
        scene.remove(curGroup);
        curGroup.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){const m=o.material;Array.isArray(m)?m.forEach(x=>x.dispose()):m.dispose();}});
        curGroup=null; sceneObjs=[];
      }

      function buildScene(idx) {
        const g = new T.Group();
        const builders = [buildSuperposition,buildEntanglement,buildTunnel,buildAtom,buildWaveParticle,buildBlackHole,buildStrings];
        builders[idx](g, sceneObjs, helpers, T);
        return g;
      }

      function switchScene(idx) {
        clearScene();
        autoRot=true; tgtTheta=.3; tgtPhi=1.3; tgtRadius=10;
        curGroup = buildScene(idx);
        scene.add(curGroup);
      }

      // Animation loop
      let animT = 0, rafId;
      function animate() {
        rafId = requestAnimationFrame(animate);
        animT += .016;
        if (autoRot) tgtTheta += .004;
        updateCam();
        pt1.position.set(Math.sin(animT*.4)*10, Math.cos(animT*.3)*7, 6);
        pt2.position.set(Math.cos(animT*.5)*8,  Math.sin(animT*.35)*5,-5);
        pt3.position.set(-6, Math.sin(animT*.6)*5, Math.cos(animT*.4)*6);

        sceneObjs.forEach(obj => {
          obj._t = (obj._t||0)+.016;
          const t = obj._t;
          tickScene(obj, t, T);
        });

        renderer.render(scene, camera);
      }
      animate();

      // Resize
      const onResize = () => {
        const w=canvas.clientWidth, h=canvas.clientHeight;
        renderer.setSize(w,h,false);
        camera.aspect=w/h; camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize);

      engineRef.current = {
        switchScene,
        destroy: () => {
          cancelAnimationFrame(rafId);
          canvas.removeEventListener("mousedown",onDown);
          window.removeEventListener("mouseup",onUp);
          window.removeEventListener("mousemove",onMove);
          canvas.removeEventListener("wheel",onWheel);
          canvas.removeEventListener("touchstart",onTStart);
          canvas.removeEventListener("touchmove",onTMove);
          window.removeEventListener("resize",onResize);
          renderer.dispose();
        }
      };

      // Initial scene
      switchScene(0);
    }

    loadThree();
    return () => { if (engineRef.current) engineRef.current.destroy(); };
  }, [loaded]);

  // Switch scene instantly — no cinematic
  const goScene = useCallback((idx) => {
    setActiveIdx(idx);
    if (engineRef.current) engineRef.current.switchScene(idx);
  }, []);

  // Keyboard
  useEffect(() => {
    const onKey = e => {
      if (e.key==="ArrowRight"||e.key==="d") goScene((activeIdx+1)%7);
      if (e.key==="ArrowLeft" ||e.key==="a") goScene((activeIdx+6)%7);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, goScene]);

  const sc = SCENES[activeIdx];

  return (
    <div style={{ width:"100vw", height:"100vh", background:"#010206", overflow:"hidden", fontFamily:"'Share Tech Mono', monospace", position:"relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&display=swap');
        * { box-sizing: border-box; margin:0; padding:0; }
        ::-webkit-scrollbar { display:none; }
        .qtab {
          font-family:'Orbitron',monospace; font-size:.48rem; letter-spacing:.1em;
          padding:8px 14px; border:1px solid rgba(0,229,255,.18);
          background:rgba(0,229,255,.03); color:rgba(160,220,255,.4);
          cursor:pointer; transition:all .2s; position:relative; overflow:hidden;
          clip-path:polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%);
          white-space:nowrap; user-select:none;
        }
        .qtab:hover { border-color:#00e5ff; color:#00e5ff; text-shadow:0 0 10px #00e5ff; background:rgba(0,229,255,.06); }
        .qtab.active { border-color:#00e5ff; color:#00e5ff; text-shadow:0 0 10px #00e5ff; background:rgba(0,229,255,.08); box-shadow:0 0 18px rgba(0,229,255,.14); }
        .qdot { width:4px; height:4px; border-radius:50%; background:rgba(0,229,255,.18); transition:all .3s; cursor:pointer; }
        .qdot.active { width:18px; border-radius:2px; }
        @keyframes logoPulse { 0%,100%{text-shadow:0 0 40px #00e5ff,0 0 80px rgba(0,229,255,.4)} 50%{text-shadow:0 0 60px #00e5ff,0 0 130px rgba(0,229,255,.6)} }
        @keyframes scanMove { from{background-position:0 0} to{background-position:0 100px} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        .panel-anim { animation: fadeIn .35s ease forwards; }
      `}</style>

      {/* Canvas */}
      <canvas ref={canvasRef} style={{ position:"fixed", inset:0, width:"100%", height:"100%", zIndex:0, display:"block" }} />

      {/* Scanlines */}
      <div style={{ position:"fixed", inset:0, zIndex:2, pointerEvents:"none", background:"repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,229,255,0.012) 3px,rgba(0,229,255,0.012) 4px)", animation:"scanMove 8s linear infinite" }} />

      {/* Vignette */}
      <div style={{ position:"fixed", inset:0, zIndex:2, pointerEvents:"none", background:"radial-gradient(ellipse at center,transparent 42%,rgba(0,0,4,.92) 100%)" }} />

      {/* Corners */}
      {[["tl","top:13px;left:13px"],["tr","top:13px;right:13px;transform:scaleX(-1)"],["bl","bottom:13px;left:13px;transform:scaleY(-1)"],["br","bottom:13px;right:13px;transform:scale(-1)"]].map(([k,s])=>(
        <div key={k} style={{ position:"fixed", width:28, height:28, zIndex:10, pointerEvents:"none", ...Object.fromEntries(s.split(";").filter(Boolean).map(x=>{ const[p,v]=x.split(":"); return[p.trim().replace(/-([a-z])/g,(_,c)=>c.toUpperCase()),v.trim()]; })) }}>
          <div style={{ position:"absolute", width:"100%", height:1, top:0, left:0, background:"#00e5ff", opacity:.3 }} />
          <div style={{ position:"absolute", width:1, height:"100%", top:0, left:0, background:"#00e5ff", opacity:.3 }} />
        </div>
      ))}

      {/* TOP HUD */}
      <div style={{ position:"fixed", top:0, left:0, right:0, zIndex:10, padding:"18px 28px 50px", background:"linear-gradient(to bottom,rgba(1,2,6,.98),transparent)", display:"flex", justifyContent:"space-between", alignItems:"flex-start", pointerEvents:"none" }}>
        <div>
          <div style={{ fontFamily:"'Orbitron',monospace", fontSize:"1.05rem", fontWeight:900, color:"#00e5ff", letterSpacing:".4em", textShadow:"0 0 20px #00e5ff" }}>⚛ QUANTUM WORLD</div>
          <div style={{ fontSize:".5rem", color:"rgba(160,220,255,.4)", letterSpacing:".25em", marginTop:5 }}>EXPLOREAZĂ FIZICA CUANTICĂ ÎN 3D</div>
        </div>
        <div style={{ fontSize:".5rem", color:"rgba(160,220,255,.4)", textAlign:"right", lineHeight:2.2 }}>
          <span style={{ color:"#00e5ff" }}>DRAG</span> ROTIRE &nbsp; <span style={{ color:"#00e5ff" }}>SCROLL</span> ZOOM<br />
          <span style={{ color:"#00e5ff" }}>← →</span> NAVIGARE
        </div>
      </div>

      {/* SCENE COUNTER — left */}
      <div style={{ position:"fixed", left:22, top:"50%", transform:"translateY(-50%)", zIndex:10, display:"flex", flexDirection:"column", alignItems:"center", gap:14 }}>
        <div style={{ fontFamily:"'Orbitron',monospace", fontSize:"1.7rem", fontWeight:900, color:sc.color, textShadow:`0 0 20px ${sc.color}`, transition:"color .3s, text-shadow .3s" }}>{sc.num}</div>
        <div style={{ width:1, height:70, background:`linear-gradient(to bottom,${sc.color},transparent)`, transition:"background .3s" }} />
        <div style={{ fontSize:".5rem", color:"rgba(160,220,255,.4)", letterSpacing:".2em" }}>/ 07</div>
      </div>

      {/* SIDE PANEL — right */}
      <div key={activeIdx} className="panel-anim" style={{
        position:"fixed", right:22, top:"50%", transform:"translateY(-50%)", zIndex:10,
        width:252, background:"rgba(0,8,20,.9)", backdropFilter:"blur(18px)",
        border:"1px solid rgba(0,229,255,.18)",
        clipPath:"polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))",
        padding:"22px 18px"
      }}>
        <div style={{ fontSize:".47rem", letterSpacing:".35em", color:sc.color, opacity:.55, marginBottom:9, transition:"color .3s" }}>{sc.index}</div>
        <div style={{ fontFamily:"'Orbitron',monospace", fontSize:".88rem", fontWeight:700, color:sc.color, textShadow:`0 0 14px ${sc.color}`, marginBottom:11, lineHeight:1.3, transition:"color .3s, text-shadow .3s" }}>{sc.title}</div>
        <div style={{ fontFamily:"'Rajdhani',sans-serif", fontSize:".78rem", lineHeight:1.7, color:"#d0eeff", opacity:.9 }}>{sc.body}</div>
        <div style={{ marginTop:13, padding:"10px 11px", borderLeft:`2px solid ${sc.color}`, background:"rgba(0,229,255,.04)", fontFamily:"'Rajdhani',sans-serif", fontSize:".7rem", lineHeight:1.6, color:sc.color, opacity:.85, transition:"border-color .3s, color .3s" }}>{sc.fact}</div>
        <div style={{ marginTop:11, padding:"8px 11px", background:"rgba(0,229,255,.06)", fontSize:".6rem", color:"rgba(0,229,255,.7)", textAlign:"center", letterSpacing:".08em" }}>{sc.formula}</div>
      </div>

      {/* PROGRESS DOTS */}
      <div style={{ position:"fixed", bottom:62, left:"50%", transform:"translateX(-50%)", zIndex:10, display:"flex", gap:7, alignItems:"center" }}>
        {SCENES.map((s, i) => (
          <div key={i} className={`qdot${i===activeIdx?" active":""}`} onClick={() => goScene(i)}
            style={{ background: i===activeIdx ? s.color : undefined, boxShadow: i===activeIdx ? `0 0 8px ${s.color}` : undefined }} />
        ))}
      </div>

      {/* BOTTOM TABS */}
      <div style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:10, padding:"44px 14px 14px", background:"linear-gradient(to top,rgba(1,2,6,.98),transparent)" }}>
        <div style={{ display:"flex", justifyContent:"center", gap:5, flexWrap:"wrap" }}>
          {SCENES.map((s, i) => (
            <div key={i} className={`qtab${i===activeIdx?" active":""}`} onClick={() => goScene(i)}>
              <span style={{ fontSize:".42rem", color:i===activeIdx?sc.color:"rgba(160,220,255,.35)", marginRight:4 }}>{s.num}</span>
              {s.label}
            </div>
          ))}
        </div>
      </div>

      {/* LOADING SCREEN */}
      {!loaded && (
        <div style={{ position:"fixed", inset:0, zIndex:200, background:"#010206", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:0 }}>
          <div style={{ width:1, height:55, background:"linear-gradient(to bottom,transparent,#00e5ff,transparent)", marginBottom:36, animation:"loadLine 1s ease-in-out infinite alternate" }} />
          <div style={{ fontFamily:"'Orbitron',monospace", fontSize:"clamp(2rem,6vw,4rem)", fontWeight:900, color:"#00e5ff", letterSpacing:".5em", animation:"logoPulse 2s ease-in-out infinite", marginBottom:8 }}>QUANTUM</div>
          <div style={{ fontSize:".65rem", color:"rgba(160,220,255,.4)", letterSpacing:".4em", marginBottom:44 }}>WORLD // INTERACTIVE PHYSICS</div>
          <div style={{ width:280, height:1, background:"rgba(0,229,255,.1)", position:"relative", overflow:"visible" }}>
            <div style={{ height:1, background:"#00e5ff", boxShadow:"0 0 12px #00e5ff, 0 0 30px #00e5ff", width:`${loadPct}%`, transition:"width 2s cubic-bezier(.4,0,.2,1)" }} />
          </div>
          <div style={{ fontSize:".52rem", color:"rgba(160,220,255,.4)", letterSpacing:".3em", marginTop:18 }}>{loadMsg}</div>
          <div style={{ width:1, height:55, background:"linear-gradient(to bottom,#00e5ff,transparent)", marginTop:36 }} />
          <style>{`@keyframes loadLine{from{opacity:.3;transform:scaleY(.5)}to{opacity:1;transform:scaleY(1)}}`}</style>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SCENE BUILDERS  (pure functions, no React deps)
// ═══════════════════════════════════════════════════════════════

function buildSuperposition(g, objs, h, T) {
  const colors = [0x00e5ff,0x0088ff,0xaa00ff,0x00ff88,0xff00aa,0xffcc00];
  const states = [];
  for (let i=0;i<6;i++) {
    const a=(i/6)*Math.PI*2, r=2.8;
    const s=h.sphere(.3,32,colors[i],colors[i],.35); s.position.set(Math.cos(a)*r,Math.sin(a*1.1)*.8,Math.sin(a)*r*.6); g.add(s);
    const gw=h.glow(.68,colors[i]); gw.position.copy(s.position); g.add(gw);
    const wf=new T.Mesh(new T.SphereGeometry(.33,12,12),new T.MeshBasicMaterial({color:colors[i],wireframe:true,transparent:true,opacity:.1})); wf.position.copy(s.position); g.add(wf);
    states.push({mesh:s,glow:gw,wf,phase:Math.random()*Math.PI*2});
  }
  const center=h.sphere(.5,32,0xffffff,0x00e5ff,.95); g.add(center);
  const cg=h.glow(1.35,0x00e5ff); g.add(cg);
  const cpts=[];for(let i=0;i<1500;i++){const th=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1),rr=1+(Math.random()-.5)*3.8;cpts.push(rr*Math.sin(ph)*Math.cos(th),rr*Math.sin(ph)*Math.sin(th)*.7,rr*Math.cos(ph));}
  g.add(h.pts(cpts,0x00e5ff,.032,.18));
  for(let i=0;i<3;i++){const ring=new T.Mesh(new T.TorusGeometry(1+i*.55,.012,8,100),new T.MeshBasicMaterial({color:0x00e5ff,transparent:true,opacity:.1-i*.025}));ring.rotation.x=Math.PI/2+i*.4;ring.rotation.z=i*.7;g.add(ring);}
  objs.push({type:"superposition",states,center,cg});
}

function buildEntanglement(g, objs, h, T) {
  const colA=0x00e5ff, colB=0xaa00ff;
  const sA=h.sphere(.55,32,colA,colA,.95); sA.position.set(-3.5,0,0); g.add(sA);
  const sB=h.sphere(.55,32,colB,colB,.95); sB.position.set(3.5,0,0); g.add(sB);
  const gA=h.glow(1.5,colA); gA.position.set(-3.5,0,0); g.add(gA);
  const gB=h.glow(1.5,colB); gB.position.set(3.5,0,0); g.add(gB);
  for(let i=0;i<4;i++){
    const rA=new T.Mesh(new T.TorusGeometry(.85+i*.25,.013,8,64),new T.MeshBasicMaterial({color:colA,transparent:true,opacity:.2-i*.04})); rA.position.set(-3.5,0,0); rA.rotation.x=Math.PI/2; g.add(rA);
    const rB=new T.Mesh(new T.TorusGeometry(.85+i*.25,.013,8,64),new T.MeshBasicMaterial({color:colB,transparent:true,opacity:.2-i*.04})); rB.position.set(3.5,0,0); rB.rotation.x=Math.PI/2; g.add(rB);
  }
  const bv=[];for(let i=0;i<=60;i++){const x=-3.5+(i/60)*7;bv.push(new T.Vector3(x,Math.sin((i/60)*Math.PI*4)*.14,Math.cos((i/60)*Math.PI*3)*.1));}
  const {mesh:beamMesh,curve}=h.tube(bv,.01,0xffffff,.45); g.add(beamMesh);
  const bpts=[];for(let i=0;i<300;i++){const p=curve.getPoint(Math.random());bpts.push(p.x+(Math.random()-.5)*.2,p.y+(Math.random()-.5)*.2,p.z+(Math.random()-.5)*.2);}
  g.add(h.pts(bpts,0xffffff,.034,.2));
  const photons=[];
  for(let i=0;i<10;i++){const ph=h.sphere(.065,8,0xffffff,0xffffff,1);g.add(ph);photons.push({mesh:ph,t:Math.random(),speed:.25+Math.random()*.35,dir:Math.random()>.5?1:-1,curve});}
  objs.push({type:"entanglement",sA,sB,photons});
}

function buildTunnel(g, objs, h, T) {
  const wall=new T.Mesh(new T.BoxGeometry(.22,5.5,5.5),new T.MeshPhongMaterial({color:0xff4400,emissive:0x441100,transparent:true,opacity:.28})); g.add(wall);
  g.add(new T.Mesh(new T.BoxGeometry(.24,5.52,5.52),new T.MeshBasicMaterial({color:0xff6600,wireframe:true,transparent:true,opacity:.15})));
  const wpts=[];for(let i=0;i<600;i++)wpts.push((Math.random()-.5)*.2,(Math.random()-.5)*5.5,(Math.random()-.5)*5.5);
  g.add(h.pts(wpts,0xff6600,.027,.28));
  for(let y=-2.5;y<=2.5;y+=.8) g.add(h.line(new T.Vector3(-8,y,0),new T.Vector3(8,y,0),0x002233,.12));
  const particles=[];
  for(let i=0;i<18;i++){
    const col=i%3===0?0xff6600:i%3===1?0x00e5ff:0xaa00ff;
    const p=h.sphere(.1,12,col,col,1); p.position.set(-7+Math.random()*14,(Math.random()-.5)*4,(Math.random()-.5)*4); g.add(p);
    const gw=h.glow(.22,col); gw.position.copy(p.position); g.add(gw);
    particles.push({mesh:p,glow:gw,speed:.7+Math.random()*1.3,tunneled:Math.random()>.42,phase:Math.random()*Math.PI*2});
  }
  const wvPts=[];for(let i=0;i<100;i++)wvPts.push(new T.Vector3(-7+(i/99)*6.7,0,0));
  const wGeo=new T.BufferGeometry().setFromPoints(wvPts);
  const wave=new T.Line(wGeo,new T.LineBasicMaterial({color:0x00e5ff,transparent:true,opacity:.5})); g.add(wave);
  objs.push({type:"tunnel",particles,wave,waveGeo:wGeo,T});
}

function buildAtom(g, objs, h, T) {
  const nuc=h.sphere(.45,32,0xff6600,0xff3300,1); g.add(nuc); g.add(h.glow(1.15,0xff6600));
  const nucleons=[];
  for(let i=0;i<8;i++){const a=(i/8)*Math.PI*2,col=i%2===0?0xff4400:0x4488ff;const n=h.sphere(.13,12,col,col,1);n.position.set(Math.cos(a)*.32,Math.sin(a)*.32,(Math.random()-.5)*.25);g.add(n);nucleons.push({mesh:n,phase:Math.random()*Math.PI*2});}
  const orbData=[{r:2.2,tilt:0,rotZ:0,speed:.9,col:0x00e5ff,phase:0},{r:3.0,tilt:Math.PI/3,rotZ:Math.PI/4,speed:.6,col:0x0088ff,phase:1.2},{r:3.8,tilt:Math.PI/5,rotZ:Math.PI/2.5,speed:.4,col:0x8800ff,phase:2.4}];
  const orbitals=[];
  orbData.forEach(od=>{
    const ring=new T.Mesh(new T.TorusGeometry(od.r,.016,8,128),new T.MeshBasicMaterial({color:od.col,transparent:true,opacity:.16})); ring.rotation.x=od.tilt; ring.rotation.z=od.rotZ; g.add(ring);
    const cpts=[];for(let j=0;j<450;j++){const a=Math.random()*Math.PI*2,rr=od.r+(Math.random()-.5)*.7;const x=Math.cos(a)*rr,y=Math.sin(a)*rr*Math.cos(od.tilt),z=Math.sin(a)*rr*Math.sin(od.tilt)+(Math.random()-.5)*.8,rZ=od.rotZ;cpts.push(x*Math.cos(rZ)-y*Math.sin(rZ),x*Math.sin(rZ)+y*Math.cos(rZ),z);}
    g.add(h.pts(cpts,od.col,.037,.27));
    const el=h.sphere(.16,16,od.col,od.col,1); g.add(el);
    const elGlow=h.glow(.37,od.col); g.add(elGlow);
    orbitals.push({...od,electron:el,glow:elGlow});
  });
  objs.push({type:"atom",nuc,nucleons,orbitals});
}

function buildWaveParticle(g, objs, h, T) {
  const wm=new T.MeshPhongMaterial({color:0x334455,emissive:0x112233});
  [[0,-1.6,0,2],[0,1.6,0,2],[0,.4,0,.8],[0,-.4,0,.8]].forEach(([x,y,z,ht])=>{const w=new T.Mesh(new T.BoxGeometry(.14,ht,.1),wm);w.position.set(x,y,z);g.add(w);});
  const scGeo=new T.PlaneGeometry(4,8,1,200);
  const scV=scGeo.attributes.position,scC=new Float32Array(scV.count*3),cc=new T.Color();
  for(let i=0;i<scV.count;i++){const y=scV.getY(i),it=Math.pow(Math.cos(y*3.5),2)*Math.pow(Math.cos(y*1.2),2);cc.setHSL(.55,1,it*.5);scC[i*3]=cc.r;scC[i*3+1]=cc.g;scC[i*3+2]=cc.b;}
  scGeo.setAttribute("color",new T.BufferAttribute(scC,3));
  const screen=new T.Mesh(scGeo,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.7,side:T.DoubleSide}));
  screen.position.set(3,0,0);screen.rotation.y=Math.PI/2;g.add(screen);
  const particles=[];
  for(let i=0;i<28;i++){const p=h.sphere(.05,8,0xffcc00,0xffcc00,.9);p.position.set(-5+Math.random()*2,(Math.random()-.5)*.8,0);g.add(p);particles.push({mesh:p,speed:.7+Math.random()*.4,phase:Math.random()*Math.PI*2,x0:-5+Math.random()*2});}
  const waveObjs=[];
  for(let wi=0;wi<6;wi++){const wg=new T.BufferGeometry();const wpts=[];for(let i=0;i<80;i++)wpts.push(new T.Vector3(-5+(i/79)*4,0,wi*.06-.15));wg.setFromPoints(wpts);const wl=new T.Line(wg,new T.LineBasicMaterial({color:0xffcc00,transparent:true,opacity:.13-wi*.018}));g.add(wl);waveObjs.push({line:wl,pts:wpts,geo:wg,phase:wi*.5});}
  g.add(h.line(new T.Vector3(-6,0,0),new T.Vector3(4,0,0),0x223344,.18));
  objs.push({type:"waveparticle",particles,waveObjs,T});
}

function buildBlackHole(g, objs, h, T) {
  const dpts=[],dcol=[];const dC=new T.Color();
  for(let i=0;i<4000;i++){const a=Math.random()*Math.PI*2,r=1.5+Math.random()*3.8,ht=1-(r-1.5)/4.5;dpts.push(Math.cos(a)*r,(Math.random()-.5)*.06*r,Math.sin(a)*r);dC.setHSL(ht*.09,.95,.5+ht*.4);dcol.push(dC.r,dC.g,dC.b);}
  const dGeo=new T.BufferGeometry();dGeo.setAttribute("position",new T.BufferAttribute(new Float32Array(dpts),3));dGeo.setAttribute("color",new T.BufferAttribute(new Float32Array(dcol),3));
  const disk=new T.Points(dGeo,new T.PointsMaterial({size:.038,vertexColors:true,transparent:true,opacity:.85}));g.add(disk);
  g.add(new T.Mesh(new T.SphereGeometry(1,32,32),new T.MeshBasicMaterial({color:0x000000})));
  for(let i=0;i<5;i++){const ring=new T.Mesh(new T.TorusGeometry(1.06+i*.07,.009,8,128),new T.MeshBasicMaterial({color:0xff6600,transparent:true,opacity:.27-i*.05}));ring.rotation.x=Math.PI/2;g.add(ring);}
  const pairs=[];
  for(let i=0;i<24;i++){const a=Math.random()*Math.PI*2;const p1=h.sphere(.055,8,0xff0066,0xff0066,1),p2=h.sphere(.055,8,0x00aaff,0x00aaff,1);p1.position.set(Math.cos(a)*1.18,0,Math.sin(a)*1.18);p2.position.copy(p1.position);g.add(p1,p2);pairs.push({p1,p2,angle:a,phase:Math.random()*Math.PI*2,r2:1.18+Math.random()*.5});}
  const jpts=[];for(let i=0;i<250;i++){const tt=i/249*9,r=(1-Math.exp(-tt*.5))*.45,a=i*.7;jpts.push(r*Math.cos(a),(i/249)*9-4.5,r*Math.sin(a));jpts.push(-r*Math.cos(a),-(i/249)*9+4.5,-r*Math.sin(a));}
  g.add(h.pts(jpts,0x8899ff,.037,.36));
  objs.push({type:"blackhole",pairs,disk,g});
}

function buildStrings(g, objs, h, T) {
  const colors=[0x00aaff,0x00e5ff,0xaa00ff,0x00ff88,0xff00aa,0xffcc00,0xff5500,0x00ffcc];
  const strings=[];
  for(let s=0;s<22;s++){
    const pts=[],N=52,cx=(Math.random()-.5)*7,cy=(Math.random()-.5)*5.5,cz=(Math.random()-.5)*4.5,len=.8+Math.random()*1.6;
    for(let i=0;i<N;i++)pts.push(new T.Vector3(cx+Math.cos((i/N)*Math.PI*2)*len,cy+Math.sin((i/N)*Math.PI*2)*len*.6,cz+Math.sin((i/N)*Math.PI*4)*len*.3));
    pts.push(pts[0].clone());
    const geo=new T.BufferGeometry().setFromPoints(pts),col=colors[s%colors.length];
    const line=new T.Line(geo,new T.LineBasicMaterial({color:col,transparent:true,opacity:.55+Math.random()*.3}));g.add(line);
    const dp=[];pts.forEach(p=>dp.push(p.x,p.y,p.z));g.add(h.pts(dp,col,.054,.33));
    strings.push({line,geo,pts,basePts:pts.map(p=>p.clone()),freq:1+Math.random()*3,phase:Math.random()*Math.PI*2,amp:.14+Math.random()*.22,N,T});
  }
  for(let i=0;i<8;i++){const t=new T.Mesh(new T.TorusGeometry(.5+i*.18,.04+i*.01,6,40),new T.MeshBasicMaterial({color:colors[i],wireframe:true,transparent:true,opacity:.1}));t.rotation.x=i*.4;t.rotation.y=i*.7;t.rotation.z=i*.3;g.add(t);}
  objs.push({type:"strings",strings});
}

// ═══════════════════════════════════════════════════════════════
//  PER-FRAME TICK  (called from animate loop)
// ═══════════════════════════════════════════════════════════════
function tickScene(obj, t, T) {
  if(obj.type==="superposition"){
    obj.center.rotation.y=t*.5; obj.center.material.emissiveIntensity=.5+Math.sin(t*2)*.3;
    obj.states.forEach(s=>{const p=Math.sin(t*1.8+s.phase)*.5+.5;s.mesh.material.opacity=.1+p*.52;s.mesh.material.emissiveIntensity=.3+p*.9;s.glow.material.opacity=.03+p*.07;s.wf.material.opacity=p*.12;s.mesh.position.y+=Math.sin(t*.6+s.phase)*.003;s.glow.position.copy(s.mesh.position);s.wf.position.copy(s.mesh.position);});
  }
  if(obj.type==="entanglement"){
    obj.sA.rotation.y=t*1.5; obj.sB.rotation.y=-t*1.5;
    const p=Math.sin(t*2.5); obj.sA.material.emissiveIntensity=.8+p*.6; obj.sB.material.emissiveIntensity=.8-p*.6;
    obj.photons.forEach(ph=>{ph.t+=ph.speed*.016*ph.dir;if(ph.t>1){ph.t=0;ph.dir=Math.random()>.5?1:-1;}if(ph.t<0)ph.t=1;const pp=ph.curve.getPoint(Math.abs(ph.t));ph.mesh.position.copy(pp);});
  }
  if(obj.type==="tunnel"){
    obj.particles.forEach(p=>{
      p.mesh.position.x+=p.speed*.016;
      const atW=Math.abs(p.mesh.position.x)<.14;
      if(atW){p.mesh.material.opacity=p.tunneled?.5+Math.abs(Math.sin(t*14))*.5:.08+Math.random()*.18;p.mesh.material.emissiveIntensity=p.tunneled?1.5:.2;}
      else p.mesh.material.opacity=.9;
      p.glow.position.copy(p.mesh.position);p.glow.material.opacity=p.mesh.material.opacity*.12;
      if(p.mesh.position.x>7.5){p.mesh.position.x=-7.5;p.mesh.position.y=(Math.random()-.5)*4;p.mesh.position.z=(Math.random()-.5)*4;p.tunneled=Math.random()>.42;}
    });
    const wv=[];for(let i=0;i<100;i++){const x=-7+(i/99)*6.7;wv.push(new T.Vector3(x,Math.sin(x*1.5+t*2.2)*Math.exp(-Math.abs(x+.5)*.38)*.85,0));}
    obj.wave.geometry.setFromPoints(wv);
  }
  if(obj.type==="atom"){
    obj.nuc.rotation.y=t*.4;
    obj.nucleons.forEach(n=>{n.mesh.position.x+=Math.sin(t*2.5+n.phase)*.003;n.mesh.position.y+=Math.cos(t*2.8+n.phase)*.003;});
    obj.orbitals.forEach(od=>{const a=t*od.speed+od.phase,x=Math.cos(a)*od.r,y=Math.sin(a)*od.r*Math.cos(od.tilt),z=Math.sin(a)*od.r*Math.sin(od.tilt);od.electron.position.set(x*Math.cos(od.rotZ)-y*Math.sin(od.rotZ),x*Math.sin(od.rotZ)+y*Math.cos(od.rotZ),z);od.glow.position.copy(od.electron.position);od.electron.material.emissiveIntensity=1.5+Math.sin(t*3+od.phase)*.5;});
  }
  if(obj.type==="waveparticle"){
    obj.particles.forEach(p=>{p.mesh.position.x+=p.speed*.016;if(p.mesh.position.x>4.5){p.mesh.position.x=p.x0;p.mesh.position.y=(Math.random()-.5)*.8;}if(p.mesh.position.x>0)p.mesh.position.y+=Math.sin(t*4+p.phase)*.01;p.mesh.material.opacity=.5+Math.sin(t*5+p.phase)*.35;});
    obj.waveObjs.forEach(wo=>{const pts=wo.pts.map((pp)=>new T.Vector3(pp.x,Math.sin((((pp.x+5)/4)*Math.PI*3)-(t*2.8)+wo.phase)*.38,pp.z));wo.geo.setFromPoints(pts);});
  }
  if(obj.type==="blackhole"){
    if(obj.disk)obj.disk.rotation.y=t*.18;
    obj.pairs.forEach(p=>{p.phase+=.04;p.r2+=.012;const a=p.angle+p.phase*.08;p.p1.position.set(Math.cos(a)*1.18,Math.sin(p.phase*.3)*.1,Math.sin(a)*1.18);p.p2.position.set(Math.cos(a+Math.PI*.18)*p.r2,Math.sin(p.phase*.5)*.4,Math.sin(a+Math.PI*.18)*p.r2);p.p2.material.opacity=Math.max(0,1-p.r2/5.5);if(p.r2>5.5){p.r2=1.18;p.angle=Math.random()*Math.PI*2;p.phase=Math.random()*Math.PI*2;}});
  }
  if(obj.type==="strings"){
    obj.strings.forEach(s=>{const pts=s.basePts.map((bp,i)=>{const n=Math.sin(i*.5+t*s.freq+s.phase)*s.amp+Math.sin(i*.3+t*s.freq*1.3)*s.amp*.5;return new T.Vector3(bp.x+n,bp.y+Math.cos(i*.4+t*s.freq*.8)*s.amp*.6,bp.z+Math.sin(i*.6+t*s.freq*1.1)*s.amp*.4);});s.geo.setFromPoints(pts);s.line.material.opacity=.35+Math.sin(t*s.freq+s.phase)*.27;});
  }
}