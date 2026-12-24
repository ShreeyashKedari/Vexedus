import {Canvas, useFrame, useThree} from '@react-three/fiber';
import {Html, OrbitControls, useGLTF} from '@react-three/drei';
import {useEffect, useMemo, useRef} from 'react';
import * as THREE from 'three';

export type VisualQuality = 'mobile' | 'balanced' | 'high';

const skyVertex = `varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const skyFragment = `precision highp float;
varying vec2 vUv; uniform float uTime; uniform float uStrength;
float hash21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float stars(vec2 p,float scale,float threshold){ vec2 cell=floor(p*scale); vec2 local=fract(p*scale); float seed=hash21(cell); vec2 point=vec2(hash21(cell+seed*3.17),hash21(cell+seed*9.73)); float d=length(local-point); return (1.0-smoothstep(0.001,0.018,d))*step(threshold,seed)*(0.45+seed*2.5); }
void main(){ vec2 p=vUv-0.5; float r=length(p); vec2 dir=p/max(r,0.0001); float bend=min(0.30,uStrength*0.018/max(r,0.035)); vec2 warped=p+dir*bend; float s=stars(warped,64.0,0.982)+stars(warped,128.0,0.991)+stars(warped,220.0,0.996); float arc=(exp(-abs(r-0.19)*85.0)+0.52*exp(-abs(r-0.34)*54.0))*uStrength*0.17; vec3 col=vec3(0.004,0.009,0.018)+s*vec3(0.57,0.77,0.95)+arc*vec3(0.18,0.53,0.72); gl_FragColor=vec4(col,1.0); }`;
const diskVertex = `varying vec2 vUv; varying float vRadius; varying float vAngle;
void main(){ vUv=uv; vRadius=length(position.xy); vAngle=atan(position.y,position.x); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const diskFragment = `precision highp float;
varying vec2 vUv; varying float vRadius; varying float vAngle; uniform float uTime; uniform float uMass;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
void main(){ float spin=vAngle-uTime*(0.45+0.3/uMass); vec2 q=vec2(vUv.x*13.0+spin*1.2,vUv.y*5.0-spin*0.25); float turbulence=noise(q)+0.52*noise(q*2.4+uTime*0.1)+0.2*noise(q*5.1-uTime*0.13); float bands=0.63+0.37*sin(spin*21.0+turbulence*6.0); float inner=1.25; float outer=4.2; float heat=1.0-smoothstep(inner,outer,vRadius); float innerRim=exp(-abs(vRadius-1.38)*4.8); vec3 cool=vec3(1.0,0.93,0.74); vec3 hot=vec3(0.9,0.27,0.075); vec3 edge=vec3(0.17,0.035,0.018); vec3 col=mix(edge,hot,smoothstep(0.0,0.7,heat)); col=mix(col,cool,smoothstep(0.73,1.0,heat)); float grain=0.48+0.52*turbulence; float alpha=smoothstep(0.0,0.1,vUv.y)*(1.0-smoothstep(0.9,1.0,vUv.y)); float brightness=(0.22+heat*0.82+innerRim*0.32)*bands*grain; gl_FragColor=vec4(col*brightness,alpha*(0.40+0.5*turbulence)); }`;

function LensingField({strength}:{strength:number}){
  const {camera}=useThree(); const mesh=useRef<THREE.Mesh>(null); const material=useMemo(()=>new THREE.ShaderMaterial({vertexShader:skyVertex,fragmentShader:skyFragment,uniforms:{uTime:{value:0},uStrength:{value:strength}},depthWrite:false,depthTest:false}),[]);
  useFrame(({clock})=>{if(!mesh.current)return;const direction=new THREE.Vector3();camera.getWorldDirection(direction);mesh.current.position.copy(camera.position).addScaledVector(direction,32);mesh.current.quaternion.copy(camera.quaternion);material.uniforms.uTime.value=clock.elapsedTime;material.uniforms.uStrength.value=strength});
  return <mesh ref={mesh} frustumCulled={false} renderOrder={-10}><planeGeometry args={[64,64]}/><primitive object={material} attach="material"/></mesh>;
}
function Disk({quality,mass}:{quality:VisualQuality;mass:number}){
  const material=useMemo(()=>new THREE.ShaderMaterial({vertexShader:diskVertex,fragmentShader:diskFragment,uniforms:{uTime:{value:0},uMass:{value:mass}},transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}),[]);
  const segments=quality==='mobile'?96:quality==='high'?256:160,radial=quality==='mobile'?18:quality==='high'?56:36;
  const geometry=useMemo(()=>new THREE.RingGeometry(1.25,4.2,segments,radial),[segments,radial]);
  useFrame(({clock})=>{material.uniforms.uTime.value=clock.elapsedTime;material.uniforms.uMass.value=mass});
  return <group><mesh rotation={[Math.PI/2,0,0]} geometry={geometry}><primitive object={material} attach="material"/></mesh><mesh rotation={[Math.PI/2+0.035,0,0]} scale={[1.08,1.08,0.72]}><ringGeometry args={[1.12,4.55,segments,radial]}/><meshBasicMaterial color="#e86a32" transparent opacity={0.055} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} depthWrite={false}/></mesh></group>;
}
const diskAssetUrl=`${window.location.pathname.startsWith('/Vexedus/')?'/Vexedus':''}/models/vexedus_accretion_disk.glb?v=2`;
function VolumetricDisk(){const gltf=useGLTF(diskAssetUrl);const scene=useMemo(()=>{const copy=gltf.scene.clone(true);copy.traverse(node=>{if(node instanceof THREE.Mesh){for(const mat of Array.isArray(node.material)?node.material:[node.material]){mat.transparent=true;mat.opacity=Math.min(mat.opacity,0.16);mat.depthWrite=false;mat.blending=THREE.AdditiveBlending}}});return copy},[gltf.scene]);return <primitive object={scene} rotation={[Math.PI/2,0,0]} scale={0.72}/>}
function StarField({quality}:{quality:VisualQuality}){
  const count=quality==='mobile'?450:quality==='high'?2400:1200;
  const geometry=useMemo(()=>{const g=new THREE.BufferGeometry(),positions=new Float32Array(count*3),colors=new Float32Array(count*3);for(let i=0;i<count;i++){const a=i*2.399963,r=30+(i%43)*0.72;positions[i*3]=Math.cos(a)*r;positions[i*3+1]=Math.sin(a*1.41)*r*.5;positions[i*3+2]=Math.sin(a)*r;const bright=.25+(i%7)*.1;colors[i*3]=bright*.75;colors[i*3+1]=bright*.9;colors[i*3+2]=bright}g.setAttribute('position',new THREE.BufferAttribute(positions,3));g.setAttribute('color',new THREE.BufferAttribute(colors,3));return g},[count]);
  return <points geometry={geometry}><pointsMaterial size={.07} sizeAttenuation vertexColors transparent opacity={.85} depthWrite={false} blending={THREE.AdditiveBlending}/></points>;
}
const cameraPoses:THREE.Vector3[]=[new THREE.Vector3(5.8,3.25,7.1),new THREE.Vector3(6.7,2.35,5.6),new THREE.Vector3(3.55,0.72,4.15),new THREE.Vector3(4.65,3.45,4.9),new THREE.Vector3(5.6,-1.65,6.2)];
function CinematicCamera({stage,enabled,reducedMotion}:{stage:number;enabled:boolean;reducedMotion:boolean}){
  const {camera}=useThree(),start=useRef<THREE.Vector3|null>(null),startedAt=useRef(0),lastStage=useRef(stage);
  useEffect(()=>{if(lastStage.current!==stage){lastStage.current=stage;if(enabled&&!reducedMotion){start.current=camera.position.clone();startedAt.current=performance.now()/1000}else{camera.position.copy(cameraPoses[stage]);camera.lookAt(0,0,0);start.current=null}}},[camera,stage,enabled,reducedMotion]);
  useFrame(()=>{if(!enabled||!start.current)return;const t=Math.min(1,(performance.now()/1000-startedAt.current)/1.65),smooth=t*t*(3-2*t);camera.position.lerpVectors(start.current,cameraPoses[stage],smooth);camera.lookAt(0,0,0);if(t>=1)start.current=null});
  return null;
}
function Scene({vr,onGaze,quality,mass,lensing,narrating,gazeDwell,gazeStep,recenterKey,reducedMotion,stage}:{vr:boolean;onGaze?:(action:'next'|'exit')=>void;quality:VisualQuality;mass:number;lensing:number;narrating:boolean;gazeDwell:number;gazeStep:number;recenterKey:number;reducedMotion:boolean;stage:number}){
  const {camera}=useThree(),horizon=useRef<THREE.Mesh>(null),exitTarget=useRef<THREE.Mesh>(null),gazeTime=useRef(0),gazeAction=useRef<'next'|'exit'|null>(null),fired=useRef(false),orientationOffset=useRef<THREE.Quaternion|null>(null),raycaster=useMemo(()=>new THREE.Raycaster(),[]),center=useMemo(()=>new THREE.Vector2(0,0),[]);
  const scale=1+Math.max(-0.12,Math.min(0.12,Math.log10(Math.max(mass,1)/10)*0.11));
  useEffect(()=>{orientationOffset.current=null},[recenterKey]);
  useEffect(()=>{gazeTime.current=0;gazeAction.current=null;fired.current=false},[gazeStep]);
  useEffect(()=>{if(!vr)return;const onOrientation=(event:DeviceOrientationEvent)=>{const alpha=THREE.MathUtils.degToRad(event.alpha??0),beta=THREE.MathUtils.degToRad(event.beta??0),gamma=THREE.MathUtils.degToRad(event.gamma??0),orient=THREE.MathUtils.degToRad(screen.orientation?.angle??0),sensor=new THREE.Quaternion().setFromEuler(new THREE.Euler(beta,alpha,-gamma,'YXZ')).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),-orient));if(!orientationOffset.current)orientationOffset.current=sensor.clone().invert().multiply(camera.quaternion.clone());camera.quaternion.copy(sensor).multiply(orientationOffset.current)};window.addEventListener('deviceorientation',onOrientation);return()=>window.removeEventListener('deviceorientation',onOrientation)},[camera,vr]);
  useFrame((_,delta)=>{if(!vr||!onGaze||!horizon.current||!exitTarget.current||fired.current)return;raycaster.setFromCamera(center,camera);const action: 'next'|'exit'|null=raycaster.intersectObject(horizon.current).length?'next':raycaster.intersectObject(exitTarget.current).length?'exit':null;if(action){if(gazeAction.current!==action){gazeAction.current=action;gazeTime.current=0}gazeTime.current+=delta;if(gazeTime.current>gazeDwell){fired.current=true;onGaze(action)}}else{gazeTime.current=0;gazeAction.current=null}});
  return <>
    <CinematicCamera stage={stage} enabled={!vr} reducedMotion={reducedMotion}/>
    <LensingField strength={lensing*(narrating?1.25:1)}/>
    <ambientLight intensity={0.23}/><pointLight position={[0,1,0]} intensity={2.2} color="#76d9f4"/>
    <StarField quality={quality}/>
    <group scale={scale}>
      <mesh ref={horizon}><sphereGeometry args={[1,48,48]}/><meshBasicMaterial color="#010205"/></mesh>
      <mesh><sphereGeometry args={[1.035,48,36]}/><meshBasicMaterial color="#247ca0" transparent opacity={.12} blending={THREE.AdditiveBlending} side={THREE.BackSide} depthWrite={false}/></mesh>
      <mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[1.045,.012,8,quality==='mobile'?64:128]}/><meshBasicMaterial color="#a1f2ff" transparent opacity={.8}/></mesh>
      <mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[1.12,.026,8,quality==='mobile'?64:128]}/><meshBasicMaterial color="#287fa5" transparent opacity={.21} blending={THREE.AdditiveBlending} depthWrite={false}/></mesh>
      <VolumetricDisk/><Disk quality={quality} mass={mass}/>
      <Html position={[1.2,1.12,0]} center><span className="scene-label">EVENT HORIZON · ARTIST’S MODEL</span></Html>
    </group>
    {vr&&<><mesh ref={exitTarget} position={[2.35,2.2,0.8]} rotation={[0,0.35,0]}><planeGeometry args={[0.72,0.38]}/><meshBasicMaterial color="#78d9e8" transparent opacity={0.1} side={THREE.DoubleSide}/></mesh><Html position={[2.35,2.2,0.8]} center><span className="scene-exit-label">GAZE · EXIT</span></Html></>}
    <OrbitControls enabled={!vr} enablePan={false} enableDamping dampingFactor={0.08} minDistance={3.2} maxDistance={13} autoRotate={!vr&&!reducedMotion} autoRotateSpeed={narrating ? 0.12 : 0.16}/>
  </>;
}
export default function BlackHole({compact=false,vr=false,eye=0,onGaze,quality='balanced',mass=10,lensing=0.7,narrating=false,eyeSeparation=0.065,fov=44,gazeDwell=1.4,gazeStep=0,recenterKey=0,reducedMotion=false,stage=0}:{compact?:boolean;vr?:boolean;eye?:number;onGaze?:(action:'next'|'exit')=>void;quality?:VisualQuality;mass?:number;lensing?:number;narrating?:boolean;eyeSeparation?:number;fov?:number;gazeDwell?:number;gazeStep?:number;recenterKey?:number;reducedMotion?:boolean;stage?:number}){
  const dpr:[number,number]=quality==='mobile'?[0.75,1]:quality==='high'?[1.35,1.8]:[1,1.35];
  return <div className={compact?'bh-canvas compact':'bh-canvas'}><Canvas camera={{position:[5+eye*eyeSeparation,3.1,6],fov}} dpr={dpr}><Scene vr={vr} onGaze={onGaze} quality={quality} mass={mass} lensing={lensing} narrating={narrating} gazeDwell={gazeDwell} gazeStep={gazeStep} recenterKey={recenterKey} reducedMotion={reducedMotion} stage={stage}/></Canvas>{!compact&&<div className="canvas-caption"><span className="live-dot"/> INTERACTIVE FIELD MODEL <span className="caption-hint">Drag to orbit · Scroll to zoom</span></div>}</div>;
}
