import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

const destinations = [
  {id:"company",number:"01",name:"UUCC OFFICE",subtitle:"About, mission & values",position:[-18,0,-12],color:"#d9c49a"},
  {id:"services",number:"02",name:"SERVICES",subtitle:"Eight technology services",position:[18,0,-12],color:"#9eb9b4"},
  {id:"solutions",number:"03",name:"SOLUTIONS",subtitle:"Practical digital solutions",position:[-18,0,15],color:"#b6a5ce"},
  {id:"projects",number:"04",name:"PROJECTS",subtitle:"Selected work & Rayzers",position:[18,0,15],color:"#c5a68d"},
  {id:"team",number:"05",name:"OUR PEOPLE",subtitle:"Meet the team",position:[0,0,-34],color:"#d8c49f"},
  {id:"case-studies",number:"06",name:"CASE STUDIES",subtitle:"Stories behind the work",position:[-35,0,-34],color:"#b8c3b5"},
  {id:"insights",number:"07",name:"INSIGHTS",subtitle:"Ideas & updates",position:[35,0,-34],color:"#b8b1a2"},
  {id:"faq",number:"08",name:"FAQ CENTRE",subtitle:"Common questions",position:[-35,0,34],color:"#a9b9bf"},
  {id:"packages",number:"09",name:"SERVICE PACKAGES",subtitle:"Ways to work together",position:[35,0,34],color:"#c8b69b"},
  {id:"careers",number:"10",name:"CAREERS",subtitle:"Build with us",position:[-18,0,42],color:"#b9b2a6"},
  {id:"testimonials",number:"11",name:"TESTIMONIALS",subtitle:"Client experiences",position:[18,0,42],color:"#b3c0b5"},
  {id:"project-brief",number:"12",name:"PROJECT BRIEF",subtitle:"Tell us your idea",position:[-42,0,0],color:"#c5b69c"},
  {id:"portal",number:"13",name:"CLIENT PORTAL",subtitle:"Client access",position:[42,0,0],color:"#aab8bd"},
  {id:"contact",number:"14",name:"CONTACT",subtitle:"Start a conversation",position:[0,0,-48],color:"#d8c49f"}
];
const content = {
 company:{kicker:"01 / THE COMPANY",title:"Technology That Connects Ideas to Possibilities.",intro:"UUCC is a technology and digital solutions company delivering practical software, digital infrastructure and IT services, built to be dependable today and ready to grow tomorrow. We combine engineering discipline with careful design, and prefer clear, maintainable solutions over complexity for its own sake.",items:[["Our mission","To deliver practical, dependable technology that helps organisations work better and grow with confidence."],["Our vision","To be a trusted technology partner known for dependable engineering, thoughtful design and long-term support."],["Practicality","Technology should solve a real problem."],["Reliability","We build things that keep working."],["Clarity","Plain language, honest estimates and clear ownership."],["Craft","Details matter, in code and in design."],["Accountability","We stand behind what we deliver."],["Why organisations choose UUCC","Practical solutions, reliable technology, user-focused design, scalable systems and long-term support."]]},
 services:{kicker:"02 / CAPABILITIES",title:"Eight ways we put technology to work.",intro:"From a first website to the network behind it, our services are designed to work together or stand alone.",items:[["Website Development","Responsive websites and digital platforms that help organisations reach customers."],["Software Development","Custom web applications, business systems, dashboards and workflow tools."],["IT Infrastructure","Dependable IT environments, deployment, cloud and system administration."],["Network Solutions","Network planning, configuration, monitoring and troubleshooting."],["UI/UX Design","Clear, accessible interfaces shaped around the people who use them."],["Digital Transformation","Practical improvements to processes through connected digital tools."],["Technology Consulting","Technology guidance, planning and architecture aligned with real needs."],["Custom Digital Solutions","Purpose-built integrations and tools for unique operational challenges."]]},
 projects:{kicker:"03 / SELECTED WORK",title:"Built for the real world.",intro:"A growing body of practical digital work across business operations, customer experiences and infrastructure.",items:[["Business platforms","Websites, booking flows, management dashboards and custom business tools."],["Digital commerce","Product discovery, service workflows, online enquiries and customer journeys."],["Infrastructure tools","Network visibility, support workflows and operational dashboards."]],note:"Project stories and live case studies are being prepared."},
 team:{kicker:"04 / THE PEOPLE",title:"Good work is a team sport.",intro:"A collaborative team combining engineering, design, analysis and business thinking.",items:[["Engineering","Software architecture, frontend and backend development."],["Design","UI/UX thinking and clear, human-centred interfaces."],["Operations","Analysis, coordination, marketing and client relationships."]],note:"We believe in clear communication, shared ownership and building things that last."},
 solutions:{kicker:"03 / SOLUTIONS",title:"Technology shaped around your work.",intro:"We connect software, infrastructure and support into practical solutions that address the way organisations actually operate.",items:[["Business systems","Connected tools for daily operations, reporting and customer workflows."],["Digital presence","Websites and digital platforms that explain your value and help customers reach you."],["Connected infrastructure","Networks, cloud services and integrations designed to work together."]]},
 projects:{kicker:"04 / SELECTED WORK",title:"Built for the real world.",intro:"A growing body of practical digital work across business operations, customer experiences and infrastructure.",items:[["Kathmandu Rayzers","Official sports club website bringing the club identity, news, sponsors, projects and updates together. Built with Flask, Python, HTML, CSS and JavaScript. Visit kathmandurayzers.uucc.org.np."],["Business platforms","Websites, booking flows, management dashboards and custom business tools."],["Infrastructure tools","Network visibility, support workflows and operational dashboards."]],note:"Explore the live Kathmandu Rayzers project from the project website."},
 team:{kicker:"05 / OUR PEOPLE",title:"Good work is a team sport.",intro:"A collaborative team combining engineering, design, analysis and business thinking.",items:[["Argon Bhujel — Founder","Founder of UUCC. Full-stack development and technology direction."],["Manzil Bhujel","Frontend Developer and CEO of UUCC."],["Nirjala Subedi","Backend Developer and MERN specialist."],["Bishal Niraula","Network Engineer."],["Tularam Limbu","Video Editor and UI/UX Designer."],["Prasant Gadaily","UI Designer."],["AD Adesh Dhimal","Network Engineer."]]},
 "case-studies":{kicker:"06 / CASE STUDIES",title:"The thinking behind the build.",intro:"Case studies show the challenge, the decisions and the outcome behind each delivery.",items:[["Kathmandu Rayzers","A central digital home for club identity, news, sponsors and updates."],["Business workflows","Practical systems that reduce manual work and bring information together."]],note:"Detailed case studies will be published here."},
 insights:{kicker:"07 / INSIGHTS",title:"Ideas, notes and updates.",intro:"Perspectives on software, digital infrastructure, design and technology that solves practical problems.",items:[["Engineering notes","Lessons from building and maintaining digital products."],["Technology updates","Useful developments across software and infrastructure."]],note:"New insights will appear here."},
 faq:{kicker:"08 / FAQ CENTRE",title:"A few useful answers.",intro:"A quick guide to how UUCC works with organisations.",items:[["What does UUCC build?","Websites, software, business systems, networks and IT infrastructure."],["Can you maintain an existing system?","Yes. We can assess, support, improve and maintain existing digital systems."],["How do we start?","Send a project brief or contact our team to discuss your goals."],["Where are you based?","Urlabari-5, Morang, Nepal. We work with clients remotely too."]]},
 packages:{kicker:"09 / SERVICE PACKAGES",title:"A clear way to get started.",intro:"Engagements are shaped around scope, complexity and ongoing support needs.",items:[["Website packages","A focused digital presence for organisations and businesses."],["Custom software","Scoped business platforms and workflow tools."],["Infrastructure support","Network, deployment and maintenance services."]],note:"Request a quote for a scope-based proposal."},
 careers:{kicker:"10 / CAREERS",title:"Make useful things with us.",intro:"We value thoughtful people who care about craft, clarity and dependable technology.",items:[["Engineering","Frontend, backend and infrastructure skills."],["Design","UI/UX and visual communication."],["Collaboration","Bring curiosity, accountability and a willingness to learn."]],note:"Introduce yourself at argonbhujel1@gmail.com."},
 testimonials:{kicker:"11 / TESTIMONIALS",title:"Relationships matter.",intro:"We believe the best measure of our work is whether it helps people do their work better.",items:[["Our commitment","Clear communication, realistic timelines and dependable delivery."],["Our approach","Listen carefully, deliver thoughtfully and support what we build."]],note:"Client stories will be added with permission."},
 "project-brief":{kicker:"12 / PROJECT BRIEF",title:"Tell us what you have in mind.",intro:"Share the problem, the people it affects and what a good outcome would look like.",items:[["Start with the goal","What are you trying to improve or make possible?"],["Share the essentials","Timeline, useful features, existing systems and budget range."],["Next step","Email argonbhujel1@gmail.com or use the contact form."]]},
 portal:{kicker:"13 / CLIENT PORTAL",title:"A space for client work.",intro:"Existing clients can continue to their dedicated portal for project-related access.",items:[["Client access","Use the secure client portal to continue."],["Need access?","Contact the UUCC team for account assistance."]],link:"https://admin.uucc.org.np/"},
 contact:{kicker:"14 / CONTACT",title:"Let's talk about what comes next.",intro:"Tell us what you are trying to achieve. We will reply with practical next steps.",items:[["Email","argonbhujel1@gmail.com"],["Phone","+977 9714064931"],["Address","Urlabari-5, Morang, Nepal."],["Hours","7 AM to 9 PM"],["WhatsApp","+977 9712031505"]],link:"https://wa.me/9779712031505"}
};
function Building({position,size=[9,9,10],tone="#777d7d",label,detail,onOpen}){
 const [w,h,d]=size;
 return <group position={position}>
  <mesh position={[0,h/2,0]} castShadow receiveShadow><boxGeometry args={[w,h,d]}/><meshStandardMaterial color={tone} roughness={0.82}/></mesh>
  <mesh position={[0,h+0.06,0]} castShadow><boxGeometry args={[w+0.28,.16,d+0.28]}/><meshStandardMaterial color="#343a3b" roughness={.8}/></mesh>
  {Array.from({length:Math.max(1,Math.floor(h/2.8))},(_,floor)=>Array.from({length:Math.max(2,Math.floor(w/1.65))},(_,i)=><group key={floor+"-"+i} position={[-w/2+.85+i*(w-1.7)/Math.max(1,Math.floor(w/1.65)-1),1.5+floor*2.5,d/2+.012]}>
   <mesh><boxGeometry args={[.88,1.25,.035]}/><meshStandardMaterial color="#243b47" metalness={.25} roughness={.25}/></mesh>
   <mesh position={[0,0,.025]}><boxGeometry args={[.72,1.08,.018]}/><meshStandardMaterial color="#aab8b2" emissive="#728b8c" emissiveIntensity={.12} roughness={.3}/></mesh>
  </group>))}
  {label&&<group position={[0,1.9,d/2+.08]}>
   <mesh><boxGeometry args={[Math.min(w-1,5.8),.85,.12]}/><meshStandardMaterial color="#222c2c" roughness={.55}/></mesh>
   <Html center distanceFactor={13} position={[0,0,.09]}><div className="building-sign"><b>{label}</b><small>{detail}</small></div></Html>
   <mesh position={[0,.2,.35]} onClick={onOpen}><boxGeometry args={[w,.25,1]}/><meshBasicMaterial transparent opacity={0}/></mesh>
  </group>}
 </group>
}
function Person({refGroup,walkRef}){
 return <group ref={refGroup} position={[0,0,0]}>
  <group position={[0,0,0]}>
   <mesh position={[0,1.48,0]} castShadow><capsuleGeometry args={[.29,.65,6,10]}/><meshStandardMaterial color="#e7e5dc" roughness={.88}/></mesh>
   <mesh position={[0,1.98,0]} castShadow><sphereGeometry args={[.205,20,16]}/><meshStandardMaterial color="#b98769" roughness={.82}/></mesh>
   <mesh position={[0,2.08,-.035]}><sphereGeometry args={[.207,18,12,0,Math.PI*2,0,Math.PI*.48]}/><meshStandardMaterial color="#171513" roughness={1}/></mesh>
   <mesh position={[0,1.91,-.194]} rotation={[.1,0,0]}><boxGeometry args={[.19,.045,.045]}/><meshStandardMaterial color="#211b17" roughness={1}/></mesh>
   <mesh position={[0,2.19,-.005]} rotation={[.15,0,0]}><sphereGeometry args={[.22,18,12,0,Math.PI*2,0,Math.PI*.52]}/><meshStandardMaterial color="#171513" roughness={1}/></mesh>
   <mesh position={[0,1.05,0]} castShadow><boxGeometry args={[.48,.18,.31]}/><meshStandardMaterial color="#202d32" roughness={.9}/></mesh>
   {[-1,1].map((s)=><group key={s} position={[s*.36,1.63,0]} ref={el=>{if(el&&walkRef.current)walkRef.current.arms[s===-1?0:1]=el;}}>
    <mesh position={[0,-.28,0]} castShadow><capsuleGeometry args={[.095,.42,5,8]}/><meshStandardMaterial color="#b98769" roughness={.85}/></mesh>
   </group>)}
   {[-1,1].map((s)=><group key={s} position={[s*.14,1.02,0]} ref={el=>{if(el&&walkRef.current)walkRef.current.legs[s===-1?0:1]=el;}}>
    <mesh position={[0,-.42,0]} castShadow><capsuleGeometry args={[.12,.58,5,8]}/><meshStandardMaterial color="#303238" roughness={.95}/></mesh>
    <mesh position={[0,-.78,-.09]} castShadow><boxGeometry args={[.22,.14,.38]}/><meshStandardMaterial color="#171d20" roughness={.95}/></mesh>
   </group>)}
  </group>
 </group>
}
function World({started,keysRef,cameraYaw,cameraPitch,setNearby,onOpen}){
 const person=useRef(),walk=useRef({legs:[],arms:[]}),velocity=useRef(new THREE.Vector3()),cam=useRef(new THREE.Vector3()),last=useRef("");
 const blocks=useMemo(()=>[
  [-29,-12,9,12,"#777b77"],[29,-12,9,12,"#77746d"],[-29,15,9,12,"#85847a"],[29,15,9,12,"#727b78"],
  [-17,-29,12,8,"#7c817d"],[17,-29,12,8,"#827e75"],[-17,29,12,8,"#747b78"],[17,29,12,8,"#858077"]
 ],[]);
 useFrame(({camera},delta)=>{
  if(!person.current)return; const dt=Math.min(delta,.04), p=person.current.position;
  const k=keysRef.current||{}, forward=(k.forward?1:0)-(k.back?1:0), side=(k.right?1:0)-(k.left?1:0);
  const direction=new THREE.Vector3(side,0,-forward);
  if(direction.lengthSq()>0)direction.normalize().applyAxisAngle(new THREE.Vector3(0,1,0),cameraYaw.current);
  const target=direction.multiplyScalar(started?5.2:0);
  velocity.current.lerp(target,1-Math.exp(-8*dt));
  const next=p.clone().addScaledVector(velocity.current,dt);
  const blocked=blocks.some(([x,z,w,d])=>Math.abs(next.x-x)<w/2+.55&&Math.abs(next.z-z)<d/2+.55);
  if(!blocked&&Math.abs(next.x)<50&&Math.abs(next.z)<55)p.copy(next);
  const moving=velocity.current.length()>.25;
  if(moving){person.current.rotation.y=Math.atan2(-velocity.current.x,-velocity.current.z);const phase=performance.now()*.009;walk.current.legs.forEach((o,i)=>{if(o)o.rotation.x=Math.sin(phase+i*Math.PI)*.55});walk.current.arms.forEach((o,i)=>{if(o)o.rotation.x=-Math.sin(phase+i*Math.PI)*.32});}
  else{walk.current.legs.forEach(o=>{if(o)o.rotation.x=THREE.MathUtils.damp(o.rotation.x,0,8,dt)});walk.current.arms.forEach(o=>{if(o)o.rotation.x=THREE.MathUtils.damp(o.rotation.x,0,8,dt)});}
  const behind=new THREE.Vector3(Math.sin(cameraYaw.current)*7,3.1+cameraPitch.current*2,Math.cos(cameraYaw.current)*7);
  const desired=p.clone().add(behind);cam.current.lerp(desired,1-Math.exp(-4*dt));camera.position.copy(cam.current);camera.lookAt(p.x,p.y+1.2,p.z);
  const nearest=destinations.map(d=>({...d,dist:Math.hypot(p.x-d.position[0],p.z-d.position[2])})).sort((a,b)=>a.dist-b.dist)[0];
  const found=nearest?.dist<8?nearest.id:"";if(found!==last.current){last.current=found;setNearby(found);}
 });
 return <>
  <color attach="background" args={["#aeb9b8"]}/><fog attach="fog" args={["#aeb9b8",65,125]}/>
  <ambientLight intensity={1.5}/><hemisphereLight args={["#dce5e3","#5b5d55",1.4]}/>
  <directionalLight position={[-22,34,12]} intensity={2.6} castShadow shadow-mapSize={[2048,2048]} shadow-camera-far={100}/>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.14,0]} receiveShadow><planeGeometry args={[180,180]}/><meshStandardMaterial color="#657068" roughness={1}/></mesh>
  {[-30,-15,0,15,30].map((x,i)=><mesh key={"roadx"+i} rotation={[-Math.PI/2,0,0]} position={[x,-.1,0]} receiveShadow><planeGeometry args={[i===2?13:10,100]}/><meshStandardMaterial color="#353a3a" roughness={.96}/></mesh>)}
  {[-30,-15,0,15,30].map((z,i)=><mesh key={"roadz"+i} rotation={[-Math.PI/2,0,0]} position={[0,-.095,z]} receiveShadow><planeGeometry args={[100, i===2?13:10]}/><meshStandardMaterial color="#353a3a" roughness={.96}/></mesh>)}
  {Array.from({length:22},(_,i)=><mesh key={"line"+i} rotation={[-Math.PI/2,0,0]} position={[0,-.085,-48+i*4.5]}><planeGeometry args={[.12,1.8]}/><meshBasicMaterial color="#c7c2a8"/></mesh>)}
  {blocks.map(([x,z,w,d,t],i)=><Building key={i} position={[x,0,z]} size={[w, i%3===0?10:7.5,d]} tone={t}/>)}
  {destinations.map((d,i)=><group key={d.id} position={d.position}>
   <Building position={[0,0,0]} size={[10,i===0?8:6,8]} tone={["#777a74","#777e7b","#7b7770","#7d7b76","#747d7a"][i]} label={d.name} detail={d.subtitle} onOpen={()=>onOpen(d.id)}/>
   <mesh position={[0,.02,5.3]} onClick={()=>onOpen(d.id)}><boxGeometry args={[10,.08,2]}/><meshBasicMaterial transparent opacity={0}/></mesh>
  </group>)}
  {Array.from({length:26},(_,i)=>{const x=((i*17)%78)-39,z=((i*29)%86)-43;return <group key={"lamp"+i} position={[x,0,z]}><mesh position={[0,2.6,0]}><cylinderGeometry args={[.055,.08,5.2,8]}/><meshStandardMaterial color="#353a37" metalness={.55}/></mesh><mesh position={[0,5.15,0]}><boxGeometry args={[.5,.12,.2]}/><meshStandardMaterial color="#c6c1a8" emissive="#b9b294" emissiveIntensity={.45}/></mesh></group>})}
  <group position={[0,0,5.9]}>
   <mesh position={[0,.62,-1.1]} castShadow><boxGeometry args={[3.5,1.2,1.05]}/><meshStandardMaterial color="#684d38" roughness={.72}/></mesh>
   <mesh position={[0,1.25,-1.1]}><boxGeometry args={[3.2,.08,.9]}/><meshStandardMaterial color="#b6a184"/></mesh>
   <mesh position={[0,1.78,-1.38]}><boxGeometry args={[1.8,.9,.07]}/><meshStandardMaterial color="#1d292a" emissive="#253b3b" emissiveIntensity={.18}/></mesh>
   <mesh position={[0,1.78,-1.33]}><boxGeometry args={[1.6,.7,.025]}/><meshStandardMaterial color="#647e7b" emissive="#344d4a" emissiveIntensity={.3}/></mesh>
   <mesh position={[-1.05,1.38,-1.05]}><cylinderGeometry args={[.06,.06,.08,16]}/><meshStandardMaterial color="#c7b68f" metalness={.6}/></mesh>
   <group position={[0,0,-2.35]}>
    <mesh position={[0,1.43,0]} castShadow><capsuleGeometry args={[.3,.62,6,10]}/><meshStandardMaterial color="#273a3c"/></mesh>
    <mesh position={[0,1.98,0]} castShadow><sphereGeometry args={[.22,20,16]}/><meshStandardMaterial color="#b98769"/></mesh>
    <mesh position={[0,2.2,0]}><sphereGeometry args={[.23,18,12,0,Math.PI*2,0,Math.PI*.48]}/><meshStandardMaterial color="#211c18"/></mesh>
    <mesh position={[0,1.92,-.2]}><boxGeometry args={[.18,.045,.04]}/><meshStandardMaterial color="#211b17"/></mesh>
    <mesh position={[0,1.08,-.01]}><boxGeometry args={[.08,.08,.08]}/><meshStandardMaterial color="#c6b68e" metalness={.6}/></mesh>
    <Html position={[0,2.65,0]} center distanceFactor={9}><div className="reception-greeting"><b>WELCOME TO UUCC</b><span>Hello! I’m the receptionist.</span><small>Walk to the desk to get directions.</small></div></Html>
   </group>
   <Html position={[0,1.45,-.55]} center distanceFactor={8}><div className="reception-desk-label">RECEPTION · INFORMATION</div></Html>
  </group>
  <Person refGroup={person} walkRef={walk}/>
  <ContactShadows position={[0,-.13,0]} opacity={.32} scale={9} blur={2.5} far={4}/>
 </>
}
function InteriorWorld({keysRef,cameraYaw,cameraPitch,roomId,onNearbySpot}) {
 const person=useRef(),walk=useRef({legs:[],arms:[]}),cam=useRef(new THREE.Vector3()),velocity=useRef(new THREE.Vector3()),lastSpot=useRef(-1),spawned=useRef(false);
 const info=content[roomId]||content.company;
 const names=roomId==="services"?["Web & Software","Infrastructure","Design Studio","Consulting"]:roomId==="team"?["Leadership","Engineering","Design","Operations"]:roomId==="projects"?["Featured Projects","Business Platforms","Digital Commerce","Infrastructure"]:roomId==="company"?["Company Overview","Mission & Vision","Core Values","Why UUCC"]:roomId==="contact"?["Contact Team","Phone & WhatsApp","Email Enquiries","Visit UUCC"]:["Department One","Department Two","Department Three","Department Four"];
 const items=info.items||[];
 const rooms=names.map((name,i)=>({name,x:i%2===0?-4.4:4.4,z:i<2?-3.3:-6.8,index:i}));
 const spots=items.slice(0,8).map((item,i)=>{const room=Math.floor(i/2),slot=i%2;return {title:item[0],detail:item[1],index:i,position:[rooms[room]?.x+(slot===0?-1.35:1.35),0,rooms[room]?.z]};});
 useFrame(({camera},delta)=>{
  if(!person.current)return;
  const dt=Math.min(delta,.04),p=person.current.position,k=keysRef.current||{};
  if(!spawned.current){p.set(0,0,7.2);spawned.current=true;}
  const forward=(k.forward?1:0)-(k.back?1:0),side=(k.right?1:0)-(k.left?1:0);
  const dir=new THREE.Vector3(side,0,-forward);
  if(dir.lengthSq())dir.normalize().applyAxisAngle(new THREE.Vector3(0,1,0),cameraYaw.current);
  velocity.current.lerp(dir.multiplyScalar(4.2),1-Math.exp(-9*dt));
  const next=p.clone().addScaledVector(velocity.current,dt);
  // Keep the visitor inside the building; the central doorway connects reception to departments.
  next.x=THREE.MathUtils.clamp(next.x,-8.1,8.1);
  next.z=THREE.MathUtils.clamp(next.z,-8.1,8.1);
  p.copy(next);
  const close=spots.map((spot)=>({...spot,dist:Math.hypot(p.x-spot.position[0],p.z-spot.position[2])})).sort((x,y)=>x.dist-y.dist)[0];
  const deskDistance=Math.hypot(p.x,p.z-5.15),deskNearby=deskDistance<2.65?{title:"UUCC Reception",detail:"Hello and welcome to UUCC. I can guide you to the right department, explain our services, or help you contact the team. What would you like to know?",index:-2}:null;
  const active=deskNearby||(close&&close.dist<2.4?close:null);
  if((active?.index??-1)!==lastSpot.current){lastSpot.current=active?.index??-1;onNearbySpot(active||null);}
  if(velocity.current.length()>.2){person.current.rotation.y=Math.atan2(-velocity.current.x,-velocity.current.z);const phase=performance.now()*.008;walk.current.legs.forEach((o,i)=>{if(o)o.rotation.x=Math.sin(phase+i*Math.PI)*.45});walk.current.arms.forEach((o,i)=>{if(o)o.rotation.x=-Math.sin(phase+i*Math.PI)*.25});}
  else{walk.current.legs.forEach(o=>{if(o)o.rotation.x=THREE.MathUtils.damp(o.rotation.x,0,8,dt)});walk.current.arms.forEach(o=>{if(o)o.rotation.x=THREE.MathUtils.damp(o.rotation.x,0,8,dt)});}
  const offset=new THREE.Vector3(Math.sin(cameraYaw.current)*5,2.7+cameraPitch.current*1.3,Math.cos(cameraYaw.current)*5);
  cam.current.lerp(p.clone().add(offset),1-Math.exp(-4*dt));camera.position.copy(cam.current);camera.lookAt(p.x,p.y+1.1,p.z);
 });
 return <>
  <color attach="background" args={["#222a28"]}/><fog attach="fog" args={["#222a28",22,38]}/>
  <ambientLight intensity={1.25}/><hemisphereLight args={["#d9e2dc","#343a35",1.15]}/><directionalLight position={[-4,9,5]} intensity={2.1} castShadow/>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.12,0]} receiveShadow><planeGeometry args={[18,18]}/><meshStandardMaterial color="#888579" roughness={.92}/></mesh>
  <mesh position={[0,4.35,0]}><boxGeometry args={[18,.18,18]}/><meshStandardMaterial color="#343b38"/></mesh>
  <mesh position={[0,2.1,-9]}><boxGeometry args={[18,4.2,.2]}/><meshStandardMaterial color="#b4b1a5"/></mesh>
  <mesh position={[-9,2.1,0]}><boxGeometry args={[.2,4.2,18]}/><meshStandardMaterial color="#a5a69b"/></mesh>
  <mesh position={[9,2.1,0]}><boxGeometry args={[.2,4.2,18]}/><meshStandardMaterial color="#a5a69b"/></mesh>
  {/* Reception-to-department wall with a wide central doorway. */}
  <mesh position={[-5.1,2.1,1.2]}><boxGeometry args={[7.8,4.2,.18]}/><meshStandardMaterial color="#c1beb2"/></mesh>
  <mesh position={[5.1,2.1,1.2]}><boxGeometry args={[7.8,4.2,.18]}/><meshStandardMaterial color="#c1beb2"/></mesh>
  {/* Back department divider with a walk-through opening. */}
  <mesh position={[0,2.1,-5.3]}><boxGeometry args={[.16,4.2,5.4]}/><meshStandardMaterial color="#c1beb2"/></mesh>
  <mesh position={[-4.5,2.1,-1.6]}><boxGeometry args={[.16,4.2,2.8]}/><meshStandardMaterial color="#c1beb2"/></mesh>
  <mesh position={[4.5,2.1,-1.6]}><boxGeometry args={[.16,4.2,2.8]}/><meshStandardMaterial color="#c1beb2"/></mesh>
  {[-5.8,0,5.8].map((x,i)=><group key={"window"+i} position={[x,2.5,-8.87]}><mesh><boxGeometry args={[2.3,1.65,.05]}/><meshStandardMaterial color="#304653" metalness={.2} roughness={.25}/></mesh></group>)}
  {/* Reception furniture and a dedicated receptionist in every building. */}
  <group position={[0,0,5.15]}>
   <mesh position={[0,.62,-.1]} castShadow><boxGeometry args={[4.3,1.15,1.05]}/><meshStandardMaterial color="#684d38" roughness={.72}/></mesh>
   <mesh position={[0,1.22,-.1]}><boxGeometry args={[4.12,.08,.95]}/><meshStandardMaterial color="#b6a184"/></mesh>
   <mesh position={[0,1.72,-.5]} rotation={[-.18,0,0]}><boxGeometry args={[1.65,.42,.06]}/><meshStandardMaterial color="#1d292a" roughness={.6}/></mesh>
   <mesh position={[-1.05,1.31,-.05]}><boxGeometry args={[.28,.12,.22]}/><meshStandardMaterial color="#d5c49d" metalness={.5}/></mesh>
   <mesh position={[1.15,1.32,-.05]}><boxGeometry args={[.2,.16,.18]}/><meshStandardMaterial color="#293c3c"/></mesh>
  </group>
  {roomId!=="team"&&rooms.map(room=><group key={room.index} position={[room.x,0,room.z]}>
   <mesh rotation={[-Math.PI/2,0,0]} position={[0,.015,0]}><planeGeometry args={[8.5,5.8]}/><meshStandardMaterial color={["#89877b","#7d8983","#85818a","#8a8175"][room.index]} roughness={.95}/></mesh>
   <mesh position={[0,.85,-1.25]} castShadow><boxGeometry args={[2.6,.12,1.1]}/><meshStandardMaterial color="#75543b"/></mesh>
   <mesh position={[0,1.35,-1.6]}><boxGeometry args={[1.2,.72,.06]}/><meshStandardMaterial color="#1c292b" emissive="#24383c" emissiveIntensity={.2}/></mesh>
   <mesh position={[-2.7,.55,1.2]}><boxGeometry args={[1.15,.18,1.05]}/><meshStandardMaterial color="#59645e"/></mesh>
   <mesh position={[-2.7,1.1,.78]}><boxGeometry args={[1.15,.95,.16]}/><meshStandardMaterial color="#59645e"/></mesh>
   <group position={[2.7,0,1.2]}><mesh position={[0,.55,0]}><boxGeometry args={[1.1,.18,1]}/><meshStandardMaterial color="#6b5945"/></mesh><mesh position={[0,1.2,-.38]}><boxGeometry args={[1.1,1.1,.15]}/><meshStandardMaterial color="#6b5945"/></mesh></group>
  </group>)}
  {roomId==="team"&&<group>
   <mesh rotation={[-Math.PI/2,0,0]} position={[0,.02,-4.8]}><planeGeometry args={[15.5,6.2]}/><meshStandardMaterial color="#777d75" roughness={.95}/></mesh>
   {[
    {name:"Argon Bhujel",role:"Founder",slug:"argon",x:-5.7,z:-3.1,initials:"AB"},
    {name:"Manzil Bhujel",role:"Frontend Developer · CEO",slug:"manzil",x:-1.9,z:-3.1,initials:"MB"},
    {name:"Nirjala Subedi",role:"Backend Developer · MERN",slug:"nirjala",x:1.9,z:-3.1,initials:"NS"},
    {name:"Bishal Niraula",role:"Network Engineer",slug:"bishal",x:5.7,z:-3.1,initials:"BN"},
    {name:"Tularam Limbu",role:"Video Editor · UI/UX",slug:"tularam",x:-3.8,z:-6.4,initials:"TL"},
    {name:"Prasant Gadaily",role:"UI Designer",slug:"prasant",x:0,z:-6.4,initials:"PG"},
    {name:"AD Adesh Dhimal",role:"Network Engineer",slug:"adesh",x:3.8,z:-6.4,initials:"AD"}
   ].map((member,i)=><group key={member.slug} position={[member.x,0,member.z]}>
    {/* Individual workstation and chair */}
    <mesh position={[0,.82,0]} castShadow><boxGeometry args={[2.25,.14,1.05]}/><meshStandardMaterial color="#74563e" roughness={.72}/></mesh>
    <mesh position={[0,.43,-.05]}><boxGeometry args={[.12,.78,.12]}/><meshStandardMaterial color="#424b46"/></mesh>
    <mesh position={[0,.18,0]}><boxGeometry args={[1.45,.12,.78]}/><meshStandardMaterial color="#39433e"/></mesh>
    <mesh position={[0,1.02,-.29]}><boxGeometry args={[1.12,.68,.055]}/><meshStandardMaterial color="#172321" emissive="#263c38" emissiveIntensity={.24}/></mesh>
    <mesh position={[.72,.94,.16]}><boxGeometry args={[.24,.08,.18]}/><meshStandardMaterial color="#d6c59e" metalness={.3}/></mesh>
    {/* Seated teammate: chair, torso and head */}
    <mesh position={[0,.62,1.03]}><boxGeometry args={[.78,.12,.72]}/><meshStandardMaterial color="#343e39"/></mesh>
    <mesh position={[0,1.12,1.28]}><boxGeometry args={[.82,.9,.18]}/><meshStandardMaterial color="#343e39"/></mesh>
    <mesh position={[0,1.42,.92]}><capsuleGeometry args={[.24,.5,5,10]}/><meshStandardMaterial color={i%2?"#b9b6a9":"#344d4a"}/></mesh>
    <mesh position={[0,2.02,.92]}><sphereGeometry args={[.19,16,12]}/><meshStandardMaterial color="#b98769"/></mesh>
    {/* Portrait frame mounted behind the workstation, not a floating popup */}
    <group position={[0,2.55,-.62]}>
     <mesh><boxGeometry args={[1.22,1.38,.12]}/><meshStandardMaterial color="#202a27"/></mesh>
     <mesh position={[0,0,.071]}><boxGeometry args={[1.08,1.24,.025]}/><meshStandardMaterial color="#d5c49d"/></mesh>
     <Html position={[0,0,.095]} center distanceFactor={8} transform>
      <div className="team-portrait-frame">
       <img src={"/team/"+member.slug+".jpg"} alt={member.name} onError={e=>{e.currentTarget.style.display="none";e.currentTarget.nextElementSibling.style.display="grid"}}/>
       <span style={{display:"none"}}>{member.initials}</span>
      </div>
     </Html>
    </group>
    {/* Name and role printed on the desk plaque */}
    <Html position={[0,.94,.24]} center distanceFactor={7} transform>
     <div className="team-desk-name"><b>{member.name}</b><small>{member.role}</small></div>
    </Html>
   </group>)}
   <Html position={[0,3.7,-8.2]} center distanceFactor={12}><div className="team-room-wall-title">UUCC · OUR PEOPLE</div></Html>
  </group>}
  {roomId!=="team"&&spots.map(spot=><group key={"station"+spot.index} position={spot.position}><mesh position={[0,.62,0]} castShadow><boxGeometry args={[1.25,1.15,.18]}/><meshStandardMaterial color={spot.index%2?"#52645d":"#6b5945"} roughness={.75}/></mesh><mesh position={[0,1.48,0]}><boxGeometry args={[1.55,.72,.1]}/><meshStandardMaterial color="#202a28" emissive="#243b39" emissiveIntensity={.15}/></mesh></group>)}
   <Person refGroup={person} walkRef={walk}/>
  <ContactShadows position={[0,-.1,0]} opacity={.3} scale={12} blur={2} far={3}/>
 </>;
}
export default function App(){
 const [started,setStarted]=useState(false),[nearby,setNearby]=useState(""),[panel,setPanel]=useState(""),[interiorId,setInteriorId]=useState(""),[interiorSpot,setInteriorSpot]=useState(null),[inspectedSpot,setInspectedSpot]=useState(null),[mapOpen,setMapOpen]=useState(false),[stick,setStick]=useState({x:0,y:0});
 const keysRef=useRef({}),cameraYaw=useRef(0),cameraPitch=useRef(0),drag=useRef(null),touchStart=useRef(null),stickRef=useRef(null);
 const active=destinations.find(d=>d.id===nearby),data=content[panel];
 const openPanel=id=>{setPanel("");setNearby(id);setInteriorId(id);setInteriorSpot(null);setInspectedSpot(null)};
 useEffect(()=>{const map={ArrowUp:"forward",w:"forward",ArrowDown:"back",s:"back",ArrowLeft:"left",a:"left",ArrowRight:"right",d:"right"};const down=e=>{if(map[e.key]){keysRef.current[map[e.key]]=true;e.preventDefault()}if((e.key==="e"||e.key==="Enter")&&interiorId){if(interiorSpot)setInspectedSpot(interiorSpot)}else if((e.key==="e"||e.key==="Enter")&&active)openPanel(active.id);if(e.key==="Escape"){if(interiorId){setInteriorId("");setInteriorSpot(null);setInspectedSpot(null)}else setPanel("")}};const up=e=>{if(map[e.key])keysRef.current[map[e.key]]=false};window.addEventListener("keydown",down);window.addEventListener("keyup",up);return()=>{window.removeEventListener("keydown",down);window.removeEventListener("keyup",up)}},[nearby,interiorId,interiorSpot]);
 const pointerDown=e=>{if(e.target.closest("button,a,.mobile-controls"))return;drag.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)};
 const pointerMove=e=>{if(!drag.current)return;const dx=e.clientX-drag.current.x,dy=e.clientY-drag.current.y;cameraYaw.current-=dx*.004;cameraPitch.current=THREE.MathUtils.clamp(cameraPitch.current-dy*.003,-.45,.45);drag.current={x:e.clientX,y:e.clientY}};
 const moveStick=e=>{if(!stickRef.current)return;const r=stickRef.current.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,len=Math.hypot(dx,dy),scale=Math.min(1,38/(len||1)),x=dx*scale,y=dy*scale;setStick({x,y});keysRef.current.forward=y< -10;keysRef.current.back=y>10;keysRef.current.left=x< -10;keysRef.current.right=x>10};
 const releaseStick=()=>{setStick({x:0,y:0});keysRef.current.forward=keysRef.current.back=keysRef.current.left=keysRef.current.right=false};
 const pointerUp=()=>{drag.current=null};
 return <main className="game-shell" onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp}>
  <Canvas shadows camera={{position:[0,3,8],fov:55}} dpr={[1,1.75]} gl={{antialias:true,alpha:false}}><Suspense fallback={null}>{interiorId?<InteriorWorld keysRef={keysRef} cameraYaw={cameraYaw} cameraPitch={cameraPitch} roomId={interiorId} onNearbySpot={setInteriorSpot}/>:<World started={started} keysRef={keysRef} cameraYaw={cameraYaw} cameraPitch={cameraPitch} setNearby={setNearby} onOpen={openPanel}/>}</Suspense></Canvas>
  <div className="world-grain"/><header className="game-header"><a className="game-brand" href="#" onClick={e=>{e.preventDefault();setStarted(false);setPanel("");setInteriorId("");setInteriorSpot(null);setInspectedSpot(null)}}><span className="game-mark">U.</span><span>UUCC<small>UNIVERSAL UTILITY & COMPUTING COMPANY</small></span></a><div className="game-header-right"><span className="world-status"><i/> EXPLORE THE CITY</span><button className="hud-button" onClick={()=>setMapOpen(v=>!v)}>LOCATIONS <b>⌖</b></button></div></header>
  {!interiorId&&<div className="game-title"><span>UNIVERSAL UTILITY & COMPUTING COMPANY</span><h1>A place to<br/><em>explore ideas.</em></h1><p>Walk the streets. Discover our work, our people and what we can build together.</p></div>}
  {!interiorId&&<div className="game-footer"><span>W A S D / ARROWS · WALK</span><span>DRAG MOUSE · LOOK AROUND</span><span>E · EXPLORE</span></div>}
  {started&&<div className="mobile-controls"><div className="move-pad" ref={stickRef} onPointerDown={e=>{e.stopPropagation();e.currentTarget.setPointerCapture(e.pointerId);moveStick(e)}} onPointerMove={e=>{e.stopPropagation();if(e.buttons)moveStick(e)}} onPointerUp={e=>{e.stopPropagation();releaseStick()}} onPointerCancel={releaseStick}><div className="stick-ring"/><div className="stick-knob" style={{transform: `translate(calc(-50% + ${stick.x}px),calc(-50% + ${stick.y}px))`}}/></div><div className="look-hint">DRAG RIGHT SIDE<br/>TO LOOK AROUND</div><button className="mobile-action" onClick={()=>interiorId?(interiorSpot&&setInspectedSpot(interiorSpot)):active&&openPanel(active.id)}>{interiorId?"INSPECT":"ENTER"}</button></div>}
  {!started&&<div className="start-screen"><div className="start-card"><div className="start-kicker"><i/> UUCC / INTERACTIVE EXPERIENCE</div><div className="start-logo">U<span>.</span></div><h2>Explore UUCC<br/>at your <em>own pace.</em></h2><p>Walk through our digital neighbourhood and discover what happens at every stop.</p><button className="start-button" onClick={()=>setStarted(true)}>ENTER THE STREETS <span>↗</span></button><small>MOBILE: LEFT JOYSTICK TO WALK · DRAG RIGHT SIDE TO LOOK</small></div></div>}
  {started&&!interiorId&&active&&!panel&&<button className="nearby-prompt" onClick={()=>openPanel(active.id)}><small>YOU ARE NEAR</small><strong>{active.name}</strong><span>PRESS E OR CLICK TO EXPLORE ↗</span></button>}
  {mapOpen&&!interiorId&&<div className="map-panel"><div className="panel-top"><span>PLACES TO DISCOVER</span><button onClick={()=>setMapOpen(false)}>×</button></div><h3>Where would you like to go?</h3>{destinations.map(d=><button key={d.id} className="map-destination" onClick={()=>{setMapOpen(false);openPanel(d.id)}}><span>{d.number}</span><strong>{d.name}</strong><b>↗</b></button>)}</div>}
  {interiorId&&<div className="interior-minimal"><span>{content[interiorId]?.kicker||interiorId.toUpperCase()}</span><button onClick={()=>{setInteriorId("");setInteriorSpot(null);setInspectedSpot(null)}}>EXIT ↗</button></div>}{interiorId&&interiorSpot&&!inspectedSpot&&<button className="inspect-prompt inspect-minimal" onClick={()=>setInspectedSpot(interiorSpot)}>{interiorSpot.index===-2?"TALK TO RECEPTION":"INSPECT"} ↗</button>}{interiorId&&inspectedSpot&&<div className="inspect-detail chat-detail"><div className="chat-heading"><span className="chat-avatar">U.</span><span><b>{inspectedSpot.index===-2?"UUCC Reception":"UUCC Information"}</b><small>Visitor assistant</small></span></div><div className="chat-bubble"><small>{inspectedSpot.index===-2?"RECEPTION":"INFORMATION"}</small><p>{inspectedSpot.detail}</p></div><div className="chat-options"><button onClick={()=>setInspectedSpot({...inspectedSpot,title:"Our departments",detail:"Walk through the doorway to explore the departments in this building. Each room has its own desks, equipment and information."})}>Explore departments</button><button onClick={()=>setInspectedSpot({...inspectedSpot,title:"Contact UUCC",detail:"Email: argonbhujel1@gmail.com · Phone: +977 9714064931 · WhatsApp: +977 9712031505 · Urlabari-5, Morang, Nepal."})}>Contact UUCC</button><button onClick={()=>setInspectedSpot(null)}>Close</button></div></div>}
  <a className="admin-link" href="https://admin.uucc.org.np/" target="_blank" rel="noreferrer">ADMIN ↗</a>
 </main>
}