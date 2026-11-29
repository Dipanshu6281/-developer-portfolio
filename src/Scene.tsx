import {useEffect,useRef} from 'react';
import * as THREE from 'three';
export default function Scene(){
 const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=host.current;if(!el)return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})}catch{return}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));el.appendChild(renderer.domElement);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,0,6.5);
  const geometry=new THREE.IcosahedronGeometry(1.5,2),material=new THREE.MeshBasicMaterial({color:0x9d91ff,wireframe:true,transparent:true,opacity:.36});
  const orb=new THREE.Mesh(geometry,material);scene.add(orb);
  const innerGeo=new THREE.IcosahedronGeometry(1.12,0),innerMat=new THREE.MeshBasicMaterial({color:0x6d59f5,transparent:true,opacity:.13});
  const inner=new THREE.Mesh(innerGeo,innerMat);scene.add(inner);
  const ringGeo=new THREE.TorusGeometry(1.95,.007,6,120),ringMat=new THREE.MeshBasicMaterial({color:0x9d91ff,transparent:true,opacity:.5});
  const ring=new THREE.Mesh(ringGeo,ringMat);ring.rotation.set(1,.3,0);scene.add(ring);
  const ring2=new THREE.Mesh(ringGeo,ringMat);ring2.rotation.set(.3,1.1,.7);scene.add(ring2);
  const coords=new Float32Array(180*3);for(let i=0;i<coords.length;i++)coords[i]=(Math.random()-.5)*7;
  const pointGeo=new THREE.BufferGeometry();pointGeo.setAttribute('position',new THREE.BufferAttribute(coords,3));
  const pointMat=new THREE.PointsMaterial({color:0xbbb1ff,size:.018,transparent:true,opacity:.55});const points=new THREE.Points(pointGeo,pointMat);scene.add(points);
  let x=0,y=0,frame=0,visible=true,last=0;
  function resize(){if(!el)return;const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()}
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(el);resize();
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting});observer.observe(el);
  const move=(e:PointerEvent)=>{const b=el.getBoundingClientRect();x=((e.clientX-b.left)/b.width-.5)*.5;y=((e.clientY-b.top)/b.height-.5)*.5};
  const reset=()=>{x=0;y=0};el.addEventListener('pointermove',move);el.addEventListener('pointerleave',reset);
  const animate=(t:number)=>{frame=requestAnimationFrame(animate);const dt=Math.min((t-last)/1000,.05);last=t;if(!visible||document.hidden)return;orb.rotation.y+=dt*.15;orb.rotation.x+=(y-orb.rotation.x)*.025;inner.rotation.y-=dt*.1;ring.rotation.z+=dt*.06;ring2.rotation.z-=dt*.04;scene.rotation.y+=(x-scene.rotation.y)*.035;points.rotation.y+=dt*.018;renderer.render(scene,camera)};
  frame=requestAnimationFrame(animate);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();resizeObserver.disconnect();el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset);[geometry,innerGeo,ringGeo,pointGeo].forEach(g=>g.dispose());[material,innerMat,ringMat,pointMat].forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove()};
 },[]);
 return <div className="scene" ref={host} aria-hidden="true"><div className="scene-glow"/><div className="scene-fallback"/></div>;
}
