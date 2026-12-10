import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Html, Sparkles } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

const services = [
  ["01", "Software & Platforms", "Purpose-built web applications, business systems and digital products."],
  ["02", "Digital Infrastructure", "Reliable networks, cloud foundations and systems that keep work moving."],
  ["03", "Technology Support", "Practical technical support, maintenance and operational problem-solving."],
  ["04", "Product & Experience Design", "Clear interfaces and thoughtful digital experiences built around people."]
];

function Building({ position, size = [1, 1, 1], color = "#172b4d", glow = "#72a8ff" }) {
  return <group position={position}>
    <mesh position={[0, size[1] / 2, 0]} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} metalness={0.5} roughness={0.35} />
    </mesh>
    {Array.from({ length: Math.max(2, Math.floor(size[1] * 2)) }, (_, i) =>
      <mesh key={i} position={[0, 0.22 + i * 0.32, size[2] / 2 + 0.006]}>
        <boxGeometry args={[size[0] * 0.72, 0.055, 0.018]} />
        <meshBasicMaterial color={glow} />
      </mesh>
    )}
    <mesh position={[0, size[1] + 0.035, 0]}>
      <boxGeometry args={[size[0] * 1.12, 0.07, size[2] * 1.12]} />
      <meshStandardMaterial color="#253e68" metalness={0.6} roughness={0.25} />
    </mesh>
  </group>;
}

function Landmark({ position, label, color = "#8eb7ff" }) {
  return <group position={position}>
    <Float speed={1.6} floatIntensity={0.12}>
      <mesh position={[0, 1.35, 0]}>
        <octahedronGeometry args={[0.28, 0]} />
        <meshBasicMaterial color={color} wireframe />
      </mesh>
    </Float>
    <mesh position={[0, 0.8, 0]}>
      <cylinderGeometry args={[0.018, 0.018, 1.25, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.55} />
    </mesh>
    <Html position={[0, 1.85, 0]} center distanceFactor={10} style={{ pointerEvents: "none" }}>
      <div className="world-label">{label}</div>
    </Html>
  </group>;
}

function Vehicle({ car }) {
  return <group ref={car} position={[0, 0.28, 2.5]}>
    <mesh castShadow position={[0, 0.22, 0]}>
      <boxGeometry args={[0.72, 0.3, 1.25]} />
      <meshStandardMaterial color="#d9e6ff" metalness={0.75} roughness={0.2} />
    </mesh>
    <mesh castShadow position={[0, 0.46, -0.08]}>
      <boxGeometry args={[0.52, 0.24, 0.58]} />
      <meshStandardMaterial color="#31558e" metalness={0.5} roughness={0.18} />
    </mesh>
    {[[-0.39, 0.12, -0.38], [0.39, 0.12, -0.38], [-0.39, 0.12, 0.38], [0.39, 0.12, 0.38]].map((p, i) =>
      <mesh key={i} position={p} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.13, 0.13, 0.09, 18]} />
        <meshStandardMaterial color="#080d18" roughness={0.85} />
      </mesh>
    )}
    <mesh position={[0, 0.23, -0.64]}>
      <boxGeometry args={[0.42, 0.08, 0.035]} />
      <meshBasicMaterial color="#83b7ff" />
    </mesh>
    <pointLight position={[0, 0.4, -0.8]} color="#75aaff" intensity={2} distance={3} />
  </group>;
}

function World({ drive, setZone }) {
  const car = useRef();
  const velocity = useRef(0);
  const keys = useRef({ forward: false, back: false, left: false, right: false });
  const { camera } = useThreeSafe();
  useEffect(() => {
    const map = { ArrowUp: "forward", w: "forward", ArrowDown: "back", s: "back", ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right" };
    const down = (e) => { const k = map[e.key]; if (k) { keys.current[k] = true; e.preventDefault(); } };
    const up = (e) => { const k = map[e.key]; if (k) keys.current[k] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);
  useEffect(() => { keys.current = { ...keys.current, ...drive }; }, [drive]);
  useFrame((state, delta) => {
    if (!car.current) return;
    const dt = Math.min(delta, 0.04);
    const k = keys.current;
    velocity.current = THREE.MathUtils.damp(velocity.current, k.forward ? 5 : k.back ? -2.5 : 0, 2.6, dt);
    car.current.rotation.y += ((k.left ? 1 : 0) - (k.right ? 1 : 0)) * dt * (0.9 + Math.abs(velocity.current) * 0.12);
    const direction = new THREE.Vector3(0, 0, -1).applyQuaternion(car.current.quaternion);
    car.current.position.addScaledVector(direction, velocity.current * dt);
    car.current.position.x = THREE.MathUtils.clamp(car.current.position.x, -11, 11);
    car.current.position.z = THREE.MathUtils.clamp(car.current.position.z, -11, 11);
    const target = car.current.position.clone().add(new THREE.Vector3(0, 4.3, 7.2).applyQuaternion(car.current.quaternion));
    camera.position.lerp(target, 1 - Math.exp(-3.2 * dt));
    camera.lookAt(car.current.position.x, car.current.position.y + 0.3, car.current.position.z - 1.5);
    const x = car.current.position.x, z = car.current.position.z;
    if (Math.hypot(x + 6, z + 4) < 2.5) setZone("company");
    else if (Math.hypot(x - 6, z + 3) < 2.5) setZone("services");
    else if (Math.hypot(x + 5, z - 6) < 2.5) setZone("work");
    else setZone("");
  });
  return <>
    <fog attach="fog" args={["#07101e", 15, 36]} />
    <ambientLight intensity={1.3} />
    <hemisphereLight args={["#a9c7ff", "#15223a", 1.2]} />
    <directionalLight position={[8, 12, 6]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} />
    <pointLight position={[-7, 5, -5]} intensity={35} color="#356bff" distance={18} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} receiveShadow>
      <planeGeometry args={[200, 200]} />
      <meshStandardMaterial color="#0b1729" roughness={0.88} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]}>
      <ringGeometry args={[7.8, 9.3, 96]} />
      <meshStandardMaterial color="#263e62" metalness={0.45} roughness={0.45} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.065, 0]}>
      <ringGeometry args={[9.32, 9.38, 96]} />
      <meshBasicMaterial color="#6e9fff" />
    </mesh>
    <gridHelper args={[80, 80, "#1b3558", "#12233b"]} position={[0, -0.1, 0]} />
    <Building position={[-6, 0, -4]} size={[2.6, 3.5, 2.2]} color="#1b3153" />
    <Building position={[-3.6, 0, -5.2]} size={[1.2, 2.1, 1.3]} color="#182a48" />
    <Building position={[6, 0, -3]} size={[2.8, 4.7, 2.5]} color="#1b3153" glow="#a1c5ff" />
    <Building position={[8.1, 0, -4.5]} size={[1.25, 2.7, 1.4]} color="#182a48" />
    <Building position={[-5, 0, 6]} size={[2.5, 2.8, 2.1]} color="#203858" glow="#9c9aff" />
    <Building position={[5.8, 0, 6]} size={[2.1, 3.2, 2.1]} color="#172a47" />
    <Landmark position={[-6, 0, -4]} label="UUCC HQ" />
    <Landmark position={[6, 0, -3]} label="CAPABILITIES" color="#9bbdff" />
    <Landmark position={[-5, 0, 6]} label="PROJECT LAB" color="#b0a5ff" />
    <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[1.1, 48]} />
      <meshBasicMaterial color="#243d65" />
    </mesh>
    <Sparkles count={90} scale={[25, 5, 25]} size={1.6} speed={0.25} color="#8cb4ff" opacity={0.65} />
    <Vehicle car={car} />
  </>;
}

// Keep the camera hook inside the Canvas tree.
function useThreeSafe() {
  return requireThree();
}
function requireThree() {
  return useThree();
}

const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };

function DriveButton({ dir, drive, setDrive, children }) {
  return <button className={`drive-key ${drive[dir] ? "is-active" : ""}`} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrive(v => ({ ...v, [dir]: true })); }} onPointerUp={() => setDrive(v => ({ ...v, [dir]: false }))} onPointerCancel={() => setDrive(v => ({ ...v, [dir]: false }))} onPointerLeave={() => setDrive(v => ({ ...v, [dir]: false }))}>{children}</button>;
}

export default function App() {
  const [drive, setDrive] = useState({ forward: false, back: false, left: false, right: false });
  const [zone, setZone] = useState("");
  const [sound, setSound] = useState(false);
  const zoneInfo = {
    company: ["UUCC HEADQUARTERS", "A technology partner built around practical outcomes.", "#about"],
    services: ["CAPABILITIES DISTRICT", "Explore software, infrastructure and digital services.", "#services"],
    work: ["PROJECT LAB", "Ideas become useful products here.", "#work"]
  };
  const active = zoneInfo[zone];
  return <div className="site-shell">
    <div className="noise" aria-hidden="true" />
    <header className="header">
      <a className="brand" href="#top" aria-label="UUCC home"><span className="brand-mark">U<span>.</span></span><span className="brand-name">UUCC<small>UNIVERSAL UTILITY & COMPUTING COMPANY</small></span></a>
      <nav><a href="#about">Company</a><a href="#services">Capabilities</a><a href="#work">Projects</a></nav>
      <a className="header-cta" href="mailto:hello@uucc.org.np?subject=Project%20enquiry%20for%20UUCC">Start a conversation <span>↗</span></a>
    </header>
    <main id="top">
      <section className="world-hero">
        <div className="world-copy">
          <motion.p className="eyebrow" initial="hidden" animate="visible" variants={reveal}><i /> WELCOME TO THE UUCC DIGITAL WORLD</motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={reveal}>A world of<br/><em>what's possible.</em></motion.h1>
          <p className="world-lead">Take the wheel. Explore how thoughtful technology connects ideas, people and possibilities.</p>
          <div className="world-hint"><span className="keycap">W</span><span className="keycap">A</span><span className="keycap">S</span><span className="keycap">D</span><span>or arrow keys to drive</span></div>
          <a className="button button-primary" href="#about">Explore UUCC <span>↓</span></a>
        </div>
        <div className="world-stage">
          <div className="world-topline"><span><i className="live-dot"/> LIVE SIMULATION</span><span>WORLD 001 / UUCC</span></div>
          <Canvas shadows camera={{ position: [0, 5, 9], fov: 48 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: false }}>
            <Suspense fallback={null}><World drive={drive} setZone={setZone}/></Suspense>
          </Canvas>
          <div className="world-bottomline"><span>INTERACTIVE ENVIRONMENT</span><span>MOVE TO DISCOVER <b>✳</b></span></div>
          {active && <motion.a className="zone-pop" href={active[2]} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><small>YOU FOUND A LOCATION</small><strong>{active[0]}</strong><span>{active[1]}</span><b>Explore zone ↗</b></motion.a>}
          <div className="drive-controls">
            <div className="drive-left"><DriveButton dir="left" drive={drive} setDrive={setDrive}>←</DriveButton><DriveButton dir="right" drive={drive} setDrive={setDrive}>→</DriveButton></div>
            <div className="drive-right"><DriveButton dir="forward" drive={drive} setDrive={setDrive}>↑</DriveButton><DriveButton dir="back" drive={drive} setDrive={setDrive}>↓</DriveButton></div>
          </div>
        </div>
        <div className="world-scroll">SCROLL TO EXPLORE <span>↓</span></div>
      </section>
      <section className="intro section-wrap" id="about">
        <div className="section-index"><span>01 / THE COMPANY</span><div className="index-line"/></div>
        <div className="intro-content"><p className="eyebrow">A PRACTICAL TECHNOLOGY PARTNER</p><h2>Good technology should make things <em>simpler.</em></h2><div className="intro-bottom"><p>UUCC is a technology company focused on building useful digital experiences, dependable systems and practical solutions. We bring software, infrastructure and design together to help people and organisations move forward.</p><a className="round-link" href="#services" aria-label="Explore capabilities">↗</a></div></div>
      </section>
      <section className="services-section" id="services"><div className="section-wrap">
        <div className="services-heading"><div><p className="eyebrow">02 / WHAT WE DO</p><h2>Capabilities built<br/><em>around outcomes.</em></h2></div><p>From the first sketch to the systems running behind the scenes, we focus on the details that make technology work in the real world.</p></div>
        <div className="service-list">{services.map(([n,t,d],i)=><motion.a className="service-row" href="mailto:hello@uucc.org.np?subject=Enquiry%20about%20services" key={n} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.55,delay:i*.07}}><span className="service-number">{n}</span><h3>{t}</h3><p>{d}</p><span className="service-arrow">↗</span></motion.a>)}</div>
      </div></section>
      <section className="approach section-wrap" id="work"><div className="section-index"><span>03 / OUR APPROACH</span><div className="index-line"/></div><div className="approach-grid"><div><p className="eyebrow">LESS NOISE. MORE PURPOSE.</p><h2>Thoughtful by nature.<br/><em>Reliable by design.</em></h2></div><div className="principles"><article><span>01</span><div><h3>Understand first</h3><p>We start with the real problem, not a favourite technology or a template.</p></div></article><article><span>02</span><div><h3>Build with intention</h3><p>Every decision should make the product clearer, faster or more dependable.</p></div></article><article><span>03</span><div><h3>Stay accountable</h3><p>We value honest communication, practical delivery and long-term thinking.</p></div></article></div></div></section>
      <section className="contact-band" id="contact"><div className="section-wrap contact-inner"><p className="eyebrow">HAVE A CHALLENGE IN MIND?</p><h2>Let's make technology<br/><em>work for you.</em></h2><a className="button button-light" href="mailto:hello@uucc.org.np?subject=Project%20enquiry">Talk to our team <span>↗</span></a></div><div className="contact-orbit" aria-hidden="true"/></section>
    </main>
    <footer className="footer"><div className="footer-main"><a className="brand" href="#top"><span className="brand-mark">U<span>.</span></span><span className="brand-name">UUCC<small>UNIVERSAL UTILITY & COMPUTING COMPANY</small></span></a><p>Practical technology services,<br/>digital infrastructure and software.</p><a className="footer-contact" href="mailto:hello@uucc.org.np">hello@uucc.org.np ↗</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} UUCC. ALL RIGHTS RESERVED.</span><span>BUILT WITH PURPOSE <b>✳</b></span><a href="https://admin.uucc.org.np/">ADMIN</a></div></footer>
  </div>;
}
