import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
(async()=>{ 
const $=s=>document.querySelector(s),pi=Math.PI,H=pi/2,V=T.Vector3
let renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),canvas=renderer.domElement
document.body.prepend(canvas)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
let scene=new T.Scene,camera=new T.PerspectiveCamera(35,1,.015,40),ctrl=new OrbitControls(camera,canvas)
ctrl.enableDamping=true;ctrl.maxPolarAngle=pi*.51;ctrl.minDistance=.24;ctrl.maxDistance=8;ctrl.autoRotateSpeed=.85
let world=new T.Group,rig=new T.Group
scene.add(world);world.scale.setScalar(.001);world.add(rig)
function put(g,o,x,y,z){g.add(o);o.position.set(x,y,z);return o}
function group(g,...p){return put(g,new T.Group,...p)}
function mat(color,m=.16,r=.48){return new T.MeshStandardMaterial({color,metalness:m,roughness:r})}
let black=mat(0x10131e),rubber=mat(0x080a10,0,.8),grey=mat(0x343b51),steel=mat(0x8492ac,.68,.28),white=mat(0xd0d8ee),cloth=mat(0x242a40,0,.85),purple=mat(0x6746c5)
function led(){return new T.MeshStandardMaterial({color:0,emissive:0xffffff})}
let a=led(),b=led(),c=led(),glows=[],lights=[],fans=[]
let mesh=(g,geo,m,...p)=>put(g,new T.Mesh(geo,m),...p)
let box=(g,m,x,y,z,w,h,d,r=0)=>mesh(g,r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z)
function cyl(g,m,x,y,z,r,h,axis='y',r2=r){let o=mesh(g,new T.CylinderGeometry(r,r2,h,40),m,x,y,z);if(axis=='z')o.rotation.x=H;if(axis=='x')o.rotation.z=H;return o}
function ring(g,m,x,y,z,r,t,axis='z',arc=2*pi){let o=mesh(g,new T.TorusGeometry(r,t,8,64,arc),m,x,y,z);if(axis=='x')o.rotation.y=H;if(axis=='y')o.rotation.x=H;return o}
function tube(g,m,r,...pts){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V(...p))),32,r,8),m,0,0,0)}
function tex(w,h,fn){let el=document.createElement('canvas');el.width=w;el.height=h;fn(el.getContext('2d'));let t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;return t}
let halo=tex(128,128,k=>{let grad=k.createRadialGradient(64,64,0,64,64,64);['#fff','#ffffff55','#ffffff12','#ffffff00'].forEach((s,i)=>grad.addColorStop([0,.26,.6,1][i],s));k.fillStyle=grad;k.fillRect(0,0,128,128)})
function glow(g,m,x,y,z,w,h,opacity=.3){let o=put(g,new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending})),x,y,z);o.scale.set(w,h,1);glows.push([o,m])}
function lamp(m,x,y,z,p,d){let l=put(world,new T.PointLight(0xffffff,p,d),x,y,z);lights.push([l,m])}
const data=Uint8Array.from(atob('BASE64MODEL'),s=>s.charCodeAt(0))
let base=(await new GLTFLoader().parseAsync(data.buffer,'')).scene
base.scale.setScalar(1000);rig.add(base)
base.traverse(o=>{if(o.isMesh){o.material.color.set('#'+o.material.name.slice(1));o.material.roughness=.52}})
box(rig,a,0,724,410,1848,5,2)
for(let i of [-1,1]){
box(rig,b,i*805,310,6,6,438,2)
box(rig,a,i*805,37,355,64,5,2)
box(rig,b,i*940,724,0,2,5,790)
let x=-135+i*516
for(let [y,r] of [[822,43],[916,24]]){
cyl(rig,rubber,x,y,-67,r,13,'z');ring(rig,steel,x,y,-60,r-3,2)
cyl(rig,black,x,y,-59,r*.8,10,'z',r*.65);ring(rig,a,x,y,-53,r*.63,1.5);cyl(rig,grey,x,y,-52,r*.39,9,'z')}
}
box(rig,b,-105,756,346,1022,4,2)
box(rig,a,-173,772,253,440,4,2)
let key=box(rig,black,0,0,0,24,13,21,3).geometry;rig.remove(rig.children.at(-1))
for(let row=0;row<5;row++){
let widths=[[1,1,1,1,1,1,1,1,1,1,1,1,1,2],[1.5,...Array(12).fill(1),1.5],[1.8,...Array(11).fill(1),2.2],[2.2,...Array(10).fill(1),2.8],[1,1,1,7,1,1,1,1,1]][row],x=-383
widths.forEach((w,j)=>{let u=x+14*w,z=119+row*28,m=j===0||j===widths.length-1?purple:row==1&&j==2||row==2&&j>0&&j<4?white:black
mesh(rig,key,m,u,795,z).scale.x=(28*w-4)/24;box(rig,[a,b,c][Math.floor((x+383)/145)],u,802,z,7,1,2);x+=28*w})
}
let mouse=group(rig,225,759,179);mouse.rotation.y=-.18
box(mouse,black,0,17,0,76,38,127,18);box(mouse,a,0,10,0,77,5,128,2);box(mouse,grey,0,28,0,74,32,125,15);box(mouse,rubber,0,44,-31,3,2,50);cyl(mouse,a,0,44,-26,11,8,'x')
for(let i of [-1,1])tube(rig,black,4,[i*120-130,930,-235],[i*98-135,790,-318],[i*105-135,769,-414],[i*140-135,620,-430],[0,600,-360])
// headset
let hp=group(rig,-794,753,62);hp.rotation.y=.55
cyl(hp,black,0,9,0,87,18);cyl(hp,steel,0,150,-26,8,283);box(hp,grey,0,284,0,82,22,72,10)
ring(hp,black,0,190,0,112,15,'z',pi);ring(hp,steel,0,190,0,125,4,'z',pi)
for(let i of [-1,1]){
box(hp,grey,112*i,166,0,24,64,32,6);cyl(hp,rubber,83*i,114,0,60,33,'x');cyl(hp,grey,115*i,114,0,56,33,'x');cyl(hp,black,133*i,114,0,46,8,'x');ring(hp,b,138*i,114,0,40,3,'x')}
tube(hp,black,5,[-116,90,22],[-122,59,98],[-82,50,154],[-15,57,171]);box(hp,grey,-15,57,171,39,18,20,8)
// tower
function fan(x,y,z,side,m,r){
let g=group(rig,x,y,z);if(side)g.rotation.y=-H
cyl(g,rubber,0,0,0,r+4,8,'z');ring(g,m,0,0,7,r,4);ring(g,m,0,0,7,r-7,1.6)
let rotor=group(g,0,0,0);fans.push(rotor)
for(let i=0;i<9;i++){let axis=group(rotor,0,0,0);axis.rotation.z=2*pi*i/9;box(axis,grey,0,r*.52,7,r*.31,r*.67,5,2).rotation.z=.43}
cyl(g,black,0,0,11,r*.27,12,'z');ring(g,m,0,0,18,r*.21,2);glow(g,m,0,0,23,r*3.6,r*3.6,.48)}
;[a,b,c].forEach((m,i)=>fan(675,894+i*148,184,false,m,65))
fan(518,1207,-222,true,b,53);fan(514,1140,-70,true,a,49)
for(let i=0;i<3;i++)box(rig,[c,b,a][i],516,1140,16+18*i,19,148,10,3)
box(rig,grey,506,970,-74,44,77,334,6);box(rig,c,482,984,-74,5,7,310)
for(let i=0;i<24;i++)box(rig,rubber,482,951,-203+i*11,6,28,5)
for(let i of [0,1])tube(rig,grey,9,[481,1140+i*16,-84],[463,1182,-122-i*20],[477,1255,-60-i*32],[514,1282,54-i*48])
for(let i of [-1,1])box(rig,a,675+i*121,1041,182,4,464,3)
for(let j=0;j<22;j++)box(rig,rubber,675,1303,-115+j*10,196,2,5)
cyl(rig,a,675,1304,125,11,3);box(rig,b,514,840,-70,4,6,392)
lamp(b,370,1050,50,.12,.7);lamp(a,-320,590,150,.23,1.2);lamp(c,-110,960,20,.075,.58)

for(let z of [-295,155])box(rig,black,490,1080,z,90,436,12)
for(let y of [874,1292])box(rig,black,490,y,-70,90,12,462)
let glass=mat(0x728bd4,.32,.15);glass.transparent=true;glass.opacity=.105;glass.depthWrite=false
box(rig,glass,443,1080,-70,3,418,452)
for(let z of [-284,144])for(let y of [881,1287])cyl(rig,steel,439,y,z,5,7,'x')
let seat=group(rig,595,0,1055);seat.rotation.y=-2.04
for(let j=0;j<5;j++){
let leg=group(seat,0,0,0);leg.rotation.y=j*2*pi/5
box(leg,grey,0,121,162,59,44,346,15).rotation.x=.19
box(leg,steel,0,83,310,34,66,40,8)
for(let i of [-1,1]){cyl(leg,rubber,21*i,44,310,43,32,'x');cyl(leg,grey,38*i,44,310,28,3,'x');ring(leg,steel,40*i,44,310,18,3,'x')}
}
cyl(seat,black,0,206,0,52,161);cyl(seat,steel,0,340,0,34,139);cyl(seat,b,0,273,0,54,8)
box(seat,black,0,410,0,399,73,368,32)
box(seat,cloth,0,483,0,521,113,519,50)
box(seat,black,0,489,0,418,109,531,45)
let back=group(seat,0,490,-215);back.rotation.x=-.16
box(back,black,0,334,0,436,713,117,57);box(back,cloth,0,339,39,327,644,103,50)
box(back,grey,0,674,6,372,237,119,56);box(back,black,0,667,60,324,165,90,40)
box(back,grey,0,142,105,322,145,105,51)
for(let i of [-1,1]){
box(seat,grey,i*224,518,-10,83,134,470,40)
box(seat,black,i*289,541,4,41,255,100,18)
box(seat,grey,i*289,682,4,94,53,284,24)
box(seat,steel,i*263,443,4,90,43,98,10)
box(back,grey,i*193,324,58,114,577,151,54).rotation.z=-i*.055
box(back,grey,i*193,505,33,132,232,134,53).rotation.z=i*.28
tube(back,b,4,[i*177,57,126],[i*186,354,132],[i*193,529,113],[i*155,667,61])
tube(back,grey,27,[i*73,21,-60],[i*127,237,-81],[i*172,484,-61],[i*99,651,-54])
tube(back,a,4,[i*73,21,-88],[i*127,237,-109],[i*172,484,-89],[i*99,651,-82])
box(back,a,i*19,674,106,13,54,5).rotation.z=-.45
}
for(let j=0;j<7;j++)box(back,grey,0,265+j*36,91,229,3,4)
// original monitor graphic
let art=tex(1536,640,k=>{
let g=k.createLinearGradient(0,0,0,640);['#100e34','#5338b9','#fc62ae','#181553','#090d28'].forEach((v,i)=>g.addColorStop(i/4,v));k.fillStyle=g;k.fillRect(0,0,1536,640)
let seed=89,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
k.fillStyle='#fff';for(let i=0;i<370;i++)k.fillRect(rnd()*1536,rnd()*284,rnd()*3,2)
g=k.createLinearGradient(0,76,0,385);g.addColorStop(0,'#ffefa3');g.addColorStop(1,'#ff377d');k.fillStyle=g
for(let y=-146;y<146;y+=9){let w=Math.sqrt(146**2-y*y);k.fillRect(770-w,y+226,w*2,9-Math.max(0,y+10)*.045)}
for(let j=0;j<4;j++){
k.beginPath();k.moveTo(0,640);for(let x=0;x<1600;x+=24)k.lineTo(x,331+j*61-Math.abs(x-768)*.21+rnd()*65+38*Math.sin(x*.014+j));k.lineTo(1600,640);k.fillStyle=['#6530a6','#392387','#19144e','#0c1031'][j];k.fill()}
k.strokeStyle='#7052df';k.lineWidth=2;for(let i=-20;i<=20;i++){k.beginPath();k.moveTo(768+23*i,493);k.lineTo(768+120*i,640);k.stroke()}
for(let y=495;y<640;y+=(y-482)*.34)k.fillRect(0,y,1536,3),k.strokeRect(0,y,1536,1)
})
let screen=mesh(rig,new T.PlaneGeometry(844,354),new T.MeshBasicMaterial({map:art}),-135,1114,-170)
box(rig,a,-135,931,-170,45,4,2)
let floor=cyl(world,mat(0x191f32,.24,.68),0,-40,360,1610,80)
ring(world,grey,0,1,360,1550,2,'y');ring(world,b,0,-34,360,1610,3,'y')
for(let i=0;i<120;i++){let n=group(world,0,1,360);n.rotation.y=i*pi/60;box(n,i%10?grey:steel,0,0,1510,2,1,i%10?13:33)}
let soft=tex(128,128,k=>{let g=k.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#000e');g.addColorStop(1,'#0000');k.fillStyle=g;k.fillRect(0,0,128,128)})
function shade(x,y,z,w,h){let o=mesh(world,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:soft,transparent:true,depthWrite:false}),x,y,z);o.rotation.x=-H}
shade(595,2,1055,1100,980);shade(0,2,0,2600,1550)
for(let i of [-1,1])shade(805*i,2,0,320,1320)
shade(675,754,-58,640,960);shade(-173,760,175,850,322)
scene.add(new T.HemisphereLight(0xe4ecff,0x9fa7e1,1.65))
let sun=put(scene,new T.DirectionalLight(0xfff2e6,2.25),-2,4,2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:.1,far:10});sun.shadow.bias=-.00025;sun.shadow.normalBias=.002
put(scene,new T.DirectionalLight(0x9395ff,3.4),1,2,-3)
rig.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}})
let pal=[[0x40edff,0x9670ff,0xff44ab],[0xff5245,0xffaa43,0xffe59f],[0x58ffbf,0x1ecdd7,0xcaff94],[0xe4f5ff,0xe4f5ff,0xffffff],[0x141828,0x141828,0x141828]]
function color(i){[a,b,c].forEach((m,j)=>m.emissive.set(pal[i][j]));glows.forEach(([o,m])=>o.material.color.copy(m.emissive));lights.forEach(([o,m])=>o.color.copy(m.emissive));active('.color',i)}
function active(s,i){document.querySelectorAll(s).forEach((o,j)=>o.classList.toggle('on',i===j))}
let views=[[[.055,.616,.35],[-2,1.42,3.45]],[[.626,1.033,.015],[-.75,.36,1.12]],[[-.14,.96,0],[-.22,.49,1.63]],[[.595,.6,1.055],[-2.48,.75,.58]],[[0,.48,.37],[0,4.27,.01]]],goal,index=0
function view(i,snap=false){index=i;active('.view',i);let [p,d]=views[i],t=new V(...p),e=new V(...d).multiplyScalar(Math.max(1,1.16/camera.aspect)).add(t)
goal={t,e};if(snap){camera.position.copy(e);ctrl.target.copy(t);goal=null}ctrl.autoRotate=false;$('#spin').classList.remove('on')}
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight)}
resize();color(0);view(0,true);window.onresize=()=>{resize();view(index)}
ctrl.addEventListener('start',()=>{goal=null;active('.view',-1);ctrl.autoRotate=false;$('#spin').classList.remove('on')})
document.querySelectorAll('.view').forEach((o,i)=>o.onclick=()=>view(i));document.querySelectorAll('.color').forEach((o,i)=>o.onclick=()=>color(i))
$('#spin').onclick=()=>{ctrl.autoRotate=!ctrl.autoRotate;$('#spin').classList.toggle('on',ctrl.autoRotate)}
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
$('#home').onclick=()=>view(0)
let clock=new T.Clock
renderer.setAnimationLoop(()=>{let dt=Math.min(.06,clock.getDelta());if(goal){let k=1-Math.exp(-dt*7);camera.position.lerp(goal.e,k);ctrl.target.lerp(goal.t,k);if(camera.position.distanceTo(goal.e)<.001)goal=null}
ctrl.update();fans.forEach(o=>o.rotation.z-=dt*2.4);renderer.render(scene,camera)})
window.saveGLB=async()=>{let clone=rig.clone();clone.scale.setScalar(.001);let sprites=[];clone.traverse(o=>{if(o.isSprite)sprites.push(o)});sprites.forEach(o=>o.removeFromParent());let file=await new GLTFExporter().parseAsync(clone,{binary:true});let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([file]));link.download='Nova.glb';link.click()}
$('#save').onclick=window.saveGLB;window.ready=true


})()
