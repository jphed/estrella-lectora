import * as THREE from 'three';

export function createScene(container,index){
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.setClearColor(0x000000,0);container.prepend(renderer.domElement);renderer.domElement.setAttribute('aria-label','Modelo 3D interactivo. Arrastra para rotar.');renderer.domElement.setAttribute('role','img');
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(0,3.4,7.5);camera.lookAt(0,.7,0);
 scene.add(new THREE.HemisphereLight(0xfffdf0,0x9ba998,3));const light=new THREE.DirectionalLight(0xfff3d4,4);light.position.set(-3,7,4);light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.camera.left=-5;light.shadow.camera.right=5;light.shadow.camera.top=5;light.shadow.camera.bottom=-5;light.shadow.bias=-.002;scene.add(light);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:.16}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 const model=new THREE.Group();model.visible=false;model.rotation.y=-.32;scene.add(model);
 const mats={};function material(color){return mats[color]??=(new THREE.MeshStandardMaterial({color,roughness:.75,metalness:0}));}
 function mesh(g,c,parent=model,x=0,y=0,z=0,sx=1,sy=1,sz=1){const m=new THREE.Mesh(g,material(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
 function ball(c,x,y,z,sx=1,sy=sx,sz=sx,parent=model){return mesh(new THREE.SphereGeometry(1,40,24),c,parent,x,y,z,sx,sy,sz);}
 function box(c,x,y,z,sx,sy,sz,parent=model){return mesh(new THREE.BoxGeometry(sx,sy,sz),c,parent,x,y,z);}
 function star(c,x,y,z,size=.2,parent=model){const shape=new THREE.Shape();for(let i=0;i<10;i++){const angle=i*Math.PI/5+Math.PI/2;const r=i%2?size*.46:size;const px=Math.cos(angle)*r,py=Math.sin(angle)*r;i===0?shape.moveTo(px,py):shape.lineTo(px,py);}shape.closePath();return mesh(new THREE.ExtrudeGeometry(shape,{depth:.08,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.025,bevelThickness:.025}),c,parent,x,y,z);}
 let shell,elephant;const animated=[];
 if(index===0){ball('#c8eadd',0,.87,0,1.15,.85,1.15);const ring=mesh(new THREE.TorusGeometry(1.5,.085,16,90),'#ffe5ac',model,0,.9,0);ring.rotation.x=1.25;ring.rotation.y=.2;box('#d8bff4',-.38,1.87,0,.76,.14,.8).rotation.z=.14;box('#d8bff4',.38,1.87,0,.76,.14,.8).rotation.z=-.14;box('#fff1d5',-.35,1.98,0,.66,.13,.72).rotation.z=.14;box('#fff1d5',.35,1.98,0,.66,.13,.72).rotation.z=-.14;star('#ffe6ac',0,2.7,0,.28);const moon=ball('#ffe6ba',1.7,2.2,-.4,.25);animated.push(moon);ball('#e0c4f4',-1.65,1.55,-.2,.18);}
 if(index===1){
  shell=new THREE.Group();model.add(shell);ball('#c4ecda',0,.43,0,1.6,.42,.75,shell);ball('#c4ecda',-.2,.76,0,1.05,.78,.67,shell);ball('#b9e5d2',1.35,.28,.07,.45,.23,.39,shell);ball('#4d6248',1.55,.35,.34,.045,.06,.035,shell);
  const points=[new THREE.Vector3(1.67,.26,.05),new THREE.Vector3(2,.2,.15),new THREE.Vector3(2.2,.22,.05)];mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),20,.08,10,false),'#bee9d5',shell);
  for(let i=0;i<5;i++){const spot=ball('#e1f6ec',-.7+i*.38,.8+Math.sin(i*.8)*.2,.57,.09,.14,.035,shell);spot.rotation.z=.5;}
  elephant=new THREE.Group();elephant.visible=false;model.add(elephant);ball('#e0c6f1',-.15,.75,0,.8,.65,.49,elephant);ball('#e7d1f6',.55,.92,.05,.48,.5,.44,elephant);ball('#d2b4e8',.29,1,.42,.32,.42,.09,elephant);ball('#ead8fa',.32,1,.46,.24,.32,.04,elephant);
  for(const x of [-.65,.3])for(const z of [-.3,.3]){mesh(new THREE.CylinderGeometry(.17,.19,.58,20),'#d8bce9',elephant,x,.3,z);ball('#e7dfeb',x,.065,z,.19,.075,.2,elephant);}
  ball('#4d4b58',.76,1.04,.39,.045,.055,.035,elephant);const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(.83,.86,.12),new THREE.Vector3(1.15,.55,.2),new THREE.Vector3(1.33,.48,.2),new THREE.Vector3(1.43,.7,.2)]);mesh(new THREE.TubeGeometry(curve,32,.13,14,false),'#e0c6f1',elephant);star('#ffe5ae',-.65,1.9,0,.2);star('#ffe5ae',.65,2.25,-.3,.13);
 }
 if(index===2){
  const base=mesh(new THREE.CylinderGeometry(1.45,1.6,.12,64),'#e5cdf6',model,0,.06,0);const positions=[[-1.15,1.35,0],[-.65,2.2,-.2],[0,2.45,0],[.7,2.12,-.1],[1.2,1.3,0]];
  const lineMat=new THREE.LineBasicMaterial({color:0x9c8cb6});scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(positions.map(p=>new THREE.Vector3(...p))),lineMat));
  // The constellation belongs to the model so it rotates with the paper bird.
  const stray=scene.children[scene.children.length-1];scene.remove(stray);model.add(stray);
  positions.forEach(p=>{animated.push(star('#ffe5ae',...p,.16));});
  const bird=new THREE.Group();bird.position.set(0,1.25,0);model.add(bird);const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute([-1.35,.25,0,0,0,.2,-.15,.75,-.15,0,0,.2,1.35,.25,0,.15,.75,-.15,-.15,.75,-.15,0,0,.2,.15,.75,-.15,-.2,.2,0,.2,.2,0,0,-.4,.5],3));geo.computeVertexNormals();const birdMat=new THREE.MeshStandardMaterial({color:0xfff6de,roughness:.8,side:THREE.DoubleSide,flatShading:true});const wing=new THREE.Mesh(geo,birdMat);wing.castShadow=true;bird.add(wing);animated.push(bird);
 }
 let placed=false,playing=true,scale=1,revealed=false,dead=false,raf,lastX,lastY,dragging=false,angle=0,lastTime=performance.now();
 const resize=()=>{const w=container.clientWidth,h=container.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.position.z=w/h<.85?10:7.5;camera.updateProjectionMatrix();};const observer=new ResizeObserver(resize);observer.observe(container);resize();
 const down=e=>{if(!placed)return;dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);};
 const move=e=>{if(!dragging)return;model.rotation.y+=(e.clientX-lastX)*.012;model.rotation.x=Math.max(-.35,Math.min(.35,model.rotation.x+(e.clientY-lastY)*.004));lastX=e.clientX;lastY=e.clientY;};
 const up=()=>dragging=false;renderer.domElement.addEventListener('pointerdown',down);renderer.domElement.addEventListener('pointermove',move);renderer.domElement.addEventListener('pointerup',up);renderer.domElement.addEventListener('pointercancel',up);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function frame(t){if(dead)return;const delta=Math.min((t-lastTime)/1000,.05);lastTime=t;if(playing&&!reduced&&placed){angle+=delta;animated.forEach((o,i)=>{o.position.y+=Math.sin(angle*1.6+i)*.0015;o.rotation.y=Math.sin(angle*.5)*.15;});if(!dragging)model.rotation.y+=delta*.045;}renderer.render(scene,camera);raf=requestAnimationFrame(frame);}raf=requestAnimationFrame(frame);
 return {place(){placed=true;model.visible=true;},scale(d){scale=Math.max(.6,Math.min(1.5,scale+d));model.scale.setScalar(scale);},toggleAnimation(){playing=!playing;return playing;},toggleReveal(){revealed=!revealed;if(shell){shell.visible=!revealed;elephant.visible=revealed;}return revealed;},reset(){scale=1;model.scale.setScalar(1);model.rotation.set(0,-.32,0);},dispose(){dead=true;cancelAnimationFrame(raf);observer.disconnect();renderer.domElement.removeEventListener('pointerdown',down);renderer.domElement.removeEventListener('pointermove',move);renderer.domElement.removeEventListener('pointerup',up);renderer.domElement.removeEventListener('pointercancel',up);scene.traverse(o=>{o.geometry?.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());}});renderer.dispose();renderer.domElement.remove();}};
}
