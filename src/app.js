import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const S=new T.Scene,C=new T.PerspectiveCamera(37,1,.03,150),R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
document.body.prepend(R.domElement)
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap
let O=new OrbitControls(C,R.domElement),pi=Math.PI,seed=743,rnd=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rnd()*a.length)],V=T.Vector3
O.enableDamping=true;O.minDistance=1.65;O.maxDistance=14;O.maxPolarAngle=1.69;O.minPolarAngle=.45
function put(g,o,x=0,y=0,z=0){g.add(o);o.position.set(x,y,z);return o}
const group=(g,...p)=>put(g,new T.Group,...p),land=group(S),swing=group(S,0,3.42,0),seat=group(swing,0,-2.64,0)
const cache={},ico=[0,1,2].map(i=>new T.IcosahedronGeometry(1,i)),cube=new T.BoxGeometry()
function mesh(g,geo,col,...p){return put(g,new T.Mesh(geo,cache[col]??=new T.MeshStandardMaterial({color:col,flatShading:true,roughness:.94,side:T.DoubleSide})),...p)}
function blob(g,col,x,y,z,w,h=w,d=w,l=1){let o=mesh(g,ico[l],col,x,y,z);o.scale.set(w,h,d);return o}
function box(g,col,x,y,z,w,h,d){let o=mesh(g,cube,col,x,y,z);o.scale.set(w,h,d);return o}
function rod(g,col,a,b,r,t=r,n=8){let u=new V(...a),v=new V(...b),p=u.clone().lerp(v,.5),o=mesh(g,new T.CylinderGeometry(t,r,u.distanceTo(v),n),col,...p.toArray());o.quaternion.setFromUnitVectors(new V(0,1,0),v.sub(u).normalize());return o}
function path(g,col,r,...p){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>new V(...a))),p.length*3,r,5),col)}
function loft(g,col,rows,n=12){let a=[],idx=[];rows.forEach(([y,w,d,z=0,x=0],j)=>{for(let i=0;i<n;i++){let t=i*pi*2/n;a.push(x+w*Math.sin(t),y,z+d*Math.cos(t));let k=j*n+i,l=j*n+(i+1)%n;if(j)idx.push(k-n,l-n,k,k,l-n,l)}});let geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.setIndex(idx);geo.computeVertexNormals();return mesh(g,geo,col)}
let wood=0xa45535,gold=0xf7c673,rope=0xedb974,bark=0x69334a
for(let i=0;i<5;i++)box(seat,i%2?0xc67343:0xe59954,0,0,-.32+.16*i,2.14,.084,.15)
for(let i=0;i<3;i++)box(seat,0xc67a46,0,.17+i*.155,-.31-i*.032,2.06,.136,.06)
for(let s of [-1,1]){
let x=.973*s
box(seat,wood,x,-.075,0,.11,.1,.88);box(seat,wood,x,.28,-.36,.09,.67,.088).rotation.x=-.18
box(seat,wood,x,.264,0,.1,.07,.78);box(seat,wood,x,.13,.286,.08,.28,.08)
rod(seat,rope,[x,.69,0],[x,2.64,0],.022)
for(let d of [-1,1]){rod(seat,rope,[x,.7,0],[x,-.11,d*.385],.02);blob(seat,rope,x,-.13,d*.385,.044)}
for(let j=0;j<5;j++)rod(seat,0xffda8a,[x,.65+j*.019,0],[x,.669+j*.019,0],.039)
for(let j=-2;j<=2;j++)mesh(land,new T.TorusGeometry(.192,.025,6,18),rope,x+.04*j,3.42,0).rotation.y=pi/2
}
const ink=0x201530,black=0x191b30,blue=0x619de0,white=0xfff5e6,silver=0xcbd7ec
function person(girl){
let s=girl?1:-1,G=group(seat,s*.352,.035,.034),skin=girl?0xffc39f:0xf2af89,hair=girl?0xa23f22:0x26172b,pants=girl?0x7399c7:0x26253c,shirt=girl?white:black,sleeve=girl?blue:black
let torso=group(G,0,.086,0);torso.rotation.z=s*.088
loft(torso,shirt,[[0,.24,.17],[.12,.259,.19],[.27,.22,.165],[.47,.278,.186],[.536,.236,.15],[.59,.11,.11]])
rod(torso,skin,[0,.54,0],[0,.73,0],.103)
for(let j of [-1,1]){
let x=j*.143,k=[x*1.17,.08,.443]
rod(G,pants,[x,.112,-.025],k,.138,.115);blob(G,pants,...k,.117)
let ankle=[x*1.32,-.364,.51+(girl?-.045:.055)*j]
rod(G,pants,k,ankle,.113,.088);blob(G,white,ankle[0],-.42,ankle[2]+.046,.109,.092,.18)
box(G,girl?0xe6baa3:0x46435a,ankle[0],-.477,ankle[2]+.052,.201,.037,.313)
for(let i=0;i<3;i++)box(G,girl?blue:0x47445e,ankle[0],-.349-i*.01,ankle[2]+.064+i*.028,.094,.014,.012)
if(girl){blob(torso,blue,j*.217,.32,-.018,.101,.27,.185);path(torso,0x96c4fc,.021,[j*.16,.555,.088],[j*.151,.369,.165],[j*.163,.103,.15])}
let outer=j===s,A=[j*.257,.464,.002],B=outer?[j*.416,.232,.148]:[j*.245,.234,.186],D=outer?[j*.605,.317,.2]:[j*.296,.156,.32]
rod(torso,sleeve,A,B,.117,.106);blob(torso,sleeve,...A,.117);blob(torso,sleeve,...B,.109)
rod(torso,sleeve,B,D,.11,.076);blob(torso,skin,...D,.077,.07,.076)
if(!outer)blob(torso,skin,j*.321,.161,.36,.062,.054,.06)
}
path(torso,silver,.011,[-.119,.567,.063],[-.105,.49,.18],[0,.411,.2],[.105,.49,.18],[.119,.567,.063])
if(girl){blob(torso,ink,0,.4,.203,.032);blob(torso,gold,0,.4,.231,.012)}
else {rod(torso,0x37354a,[.191,.546,.147],[-.223,.072,.196],.044);box(torso,black,-.188,.103,.196,.241,.14,.074).rotation.z=.36;box(torso,silver,-.15,.135,.237,.058,.013,.01)}
let head=group(torso,0,girl?.88:.934,0);head.rotation.order='YXZ';head.rotation.y=-s*.39;head.rotation.z=s*.084;head.rotation.x=girl?-.083:.062
loft(head,skin,[[-.305,.01,.01,.076],[-.273,.143,.128,.063],[-.192,.257,.211,.035],[-.077,.31,.273,.008],[.115,.317,.285],[.23,.25,.235],[.3,.05,.05]],16)
for(let j of [-1,1]){
blob(head,skin,j*.3,-.092,0,.052,.077,.055)
let eye=group(head,j*.123,-.055,.257);eye.rotation.y=j*.38
if(girl){path(eye,ink,.012,[-.057,0,0],[0,.027,.008],[.057,0,0]);rod(eye,ink,[j*.04,.012,0],[j*.068,.024,0],.009,.004)}
else{blob(eye,ink,.012,0,0,.031,.048,.014);blob(eye,white,.021,.018,.015,.009);path(eye,hair,.011,[-.05,.079,0],[0,.09,.005],[.051,.081,0])}
blob(eye,0xf48a82,j*.049,-.066,-.016,.051,.019,.009).rotation.x=.35
}
path(head,0x8a3842,.009,[-.052,-.172,.238],[0,-.192,.244],[.052,-.172,.238])
blob(head,skin,0,-.115,.266,.024,.02,.023,0)
blob(head,hair,0,.127,-.031,.359,.295,.337,2)
if(girl){
blob(head,hair,0,-.167,-.185,.36,.505,.211)
for(let j of [-1,1]){
for(let k=0;k<4;k++)loft(head,[0xb64b27,0x8d351e,0xc65e2c,0x9b3519][k],[[.188,.099,.12,.088-k*.075,j*.235],[0,.065,.103,.163-k*.084,j*.298],[-.336,.06,.102,.16-k*.103,j*.301],[-.581,.053,.09,.187-k*.12,j*(.25+k*.032)],[-.693,.003,.006,.231-k*.126,j*(.215+k*.049)]],7)
}
for(let i=-3;i<=3;i++){let o=blob(head,i%2?0xbf5129:0xa94121,i*.073,.168,.269-i*i*.01,.061,.147,.062);o.rotation.z=.07*i}
let glasses=group(head,0,.346,.166);glasses.rotation.x=-.69
rod(glasses,ink,[-.18,0,0],[.18,0,0],.012)
for(let j of [-1,1]){blob(glasses,ink,j*.125,0,0,.11,.082,.022);blob(glasses,0x4c405a,j*.125,0,.012,.094,.067,.022);rod(glasses,silver,[j*.125-.045,.013,.035],[j*.125+.009,.043,.035],.006)}
}else{
for(let i=0;i<28;i++){let t=i*2.4,h=i/28,rad=.295*Math.sqrt(1-h*h);blob(head,i%5==2?0xae244c:pick([hair,0x352035,0x180f21]),rad*Math.sin(t),.127+h*.236,rad*Math.cos(t),.11,.113,.112)}
for(let j=-3;j<=3;j++){let x=j*.083,z=.306-j*j*.011;path(head,j===-1||j===2?0xb7294d:hair,.039,[x-.046,.232,z],[x+.024,.156,z+.016],[x,.108,z+.024],[x-.033,.064+Math.abs(j)*.014,z])}
for(let j of [-1,1])blob(head,hair,j*.297,.034,.092,.061,.14,.102)
}
}
person(false);person(true)
function branch(...p){for(let i=1;i<p.length;i++)rod(land,bark,p[i-1].slice(0,3),p[i].slice(0,3),p[i-1][3],p[i][3],9)}
branch([-2.3,-.5,0,.64],[-2.14,.85,0,.42],[-2.34,2.1,.04,.35],[-2.03,3.23,0,.314],[-1.41,3.43,0,.215],[1.42,3.42,0,.157],[2.34,3.99,0,.102],[2.94,4.26,0,.024])
for(let i=0;i<8;i++)branch([-2.18,.65,0,.29],[-2.2+Math.sin(i*2.4)*.55,.235,Math.cos(i*2.4)*.55,.173],[-2.2+Math.sin(i*2.4)*1.29,.03,Math.cos(i*2.4)*1.17,.028])
for(let [x,y,z,r] of [[-2.14,.85,0,.43],[-2.34,2.1,.04,.365],[-2.03,3.23,0,.32],[-1.41,3.43,0,.216],[1.42,3.42,0,.16],[2.34,3.99,0,.11]])blob(land,bark,x,y,z,r);let pink=[0xff8699,0xffb5b0,0xf56a89,0xe95679,0xff998e]
for(let [x,y,z] of [[-3.46,3.52,0],[-2.74,4.5,1],[-1.75,5.04,0],[-.52,4.66,-.55],[.55,4.52,.37],[1.73,4.54,-.28],[2.93,4.21,0],[-3,3.7,-1.47],[-.68,4.32,1.27]]){
let from=x>1?[1.37,3.4,0,.14]:[-2.28,2.36,0,.246]
branch(from,[(from[0]+x)*.5,y-.88,z*.68,.139],[x,y,z,.058])
for(let i=0;i<19;i++){let t=i*2.4,k=Math.sqrt(rnd()),a=x+Math.sin(t)*k,b=y+rnd()*.69-.29,c=z+Math.cos(t)*k
blob(land,pick(pink),a,b,c,.53+rnd()*.53,.38+rnd()*.335,.74,i%2).rotation.z=rnd()-.5
if(i%2)for(let j=0;j<4;j++)blob(land,pick(pink),a,b-.34-j*.092,c,.176-j*.03,.16,.129,0)}
}
const height=(x,z)=>-.027-.086*x+.118*z-.105*Math.max(0,-z-1)**2+.046*Math.sin(x*3+z)
let pos=[]
for(let i=-22;i<22;i++)for(let j=-18;j<20;j++){let p=(i,j)=>[i*.48,height(i*.48,j*.48),j*.48];let a=p(i,j),b=p(i+1,j),c=p(i,j+1),d=p(i+1,j+1);pos.push(...a,...c,...b,...c,...d,...b)}
let ground=new T.BufferGeometry;ground.setAttribute('position',new T.Float32BufferAttribute(pos,3));ground.computeVertexNormals();mesh(land,ground,0x85aa61)
for(let i=0;i<650;i++){let x=rnd()*14-7,z=rnd()*8-4,y=height(x,z),h=.08+rnd()*.14
if(i%9==0&&Math.abs(x)>1.7)blob(land,pick([0x696078,0x807484,0x997887]),x,y,z,h*2,h*1.41,h*1.8,0)
else if(i%3)for(let j=0;j<3;j++)rod(land,pick([0x587c49,0x96b649,0xb6bc5b]),[x,y-.04,z],[x+rnd()*.16-.08,y+h*rnd(),z+rnd()*.14-.07],.028,0,4)
else if(Math.abs(x)>1.1||z>1||z<-.65){rod(land,0x526838,[x,y-.035,z],[x,y+h,z],.01);let col=pick([white,0xffcc49,0xff7895]);for(let j=0;j<5;j++)blob(land,col,x+.038*Math.sin(j*1.257),y+h,z+.038*Math.cos(j*1.257),.036,.023,.037,0);blob(land,gold,x,y+h+.018,z,.028, .027,.028,0)}
}
for(let i=0;i<175;i++){let x=rnd()*6-3.9,z=rnd()*4-1.8;blob(land,pick(pink),x,height(x,z)+.019,z,.038,.012,.019,0).rotation.y=i}
for(let i=0;i<62;i++){let x=rnd()*17-8,z=-3-rnd()*4;if(Math.abs(x)<2.65)continue
let y=height(x,z),h=.6+rnd()*2.25
for(let j=0;j<3;j++)rod(land,[0x23565a,0x33746a,0x548772][j],[x,y+h*(j*.205-.15),z],[x,y+h*(j*.205+.57),z],h*(.26-j*.038),0,7)}
let far=group(S)
for(let j=0;j<3;j++)for(let i=0;i<41;i++){
let t=i*2*pi/41+j*.15,d=14+j*10,x=Math.sin(t)*d,z=Math.cos(t)*d,y=(.08+rnd()*.26)*d-1.2
if(x>0&&x<d*.52&&z<0)y*=.26
let w=d*(.16+rnd()*.2)
rod(far,[0x574679,0x865486,0xb97390][j],[x,-5,z],[x,y,z],w,0,6)
if(y>3.2)rod(far,0xffdbdf,[x,y-(y+5)*.24,z],[x,y+.015,z],w*.242,0,6)
}
box(far,0x7996b8,0,-2.54,0,49,.2,49)
for(let i=0;i<135;i++)box(far,i%2?0xffbf95:0xe29abb,3+rnd()*5,-2.43,-6-rnd()*13,rnd()*1.48,.009,.044)
S.fog=new T.FogExp2(0xffbcae,.041)
let sky=new T.Mesh(new T.SphereGeometry(96,48,32),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;void main(){vec3 d=normalize(v);float h=d.y;vec3 col=mix(vec3(1.,.76,.49),vec3(1.,.48,.54),smoothstep(-.07,.2,h));col=mix(col,vec3(.29,.31,.69),smoothstep(.13,.56,h));float r=distance(d,normalize(vec3(.25,.102,-1.)));col+=vec3(.25,.24,.06)*exp(-r*7.);col=mix(col,vec3(1.,.99,.79),1.-smoothstep(.052,.054,r));gl_FragColor=vec4(col,1.);}`}))
S.add(sky)
S.add(new T.HemisphereLight(0xffefef,0xffc5c0,1.66))
let light=put(S,new T.DirectionalLight(0xffdfad,2.06),4,6,3)
light.castShadow=true;light.shadow.mapSize.set(2048,2048);Object.assign(light.shadow.camera,{left:-5,right:5,top:6,bottom:-4});light.shadow.bias=-.00035;light.shadow.normalBias=.009
put(S,new T.DirectionalLight(0xffad7f,2.2),2,3,-5)
function bake(g,shadow=true){g.updateWorldMatrix(true,true);let inv=g.matrixWorld.clone().invert(),all=[]
g.traverse(o=>{if(!o.isMesh)return;let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.deleteAttribute('uv');a.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));let n=a.attributes.position.count,col=new Float32Array(n*3);for(let i=0;i<n;i++)o.material.color.toArray(col,i*3);a.setAttribute('color',new T.BufferAttribute(col,3));all.push(a)})
g.clear();let m=new T.Mesh(mergeGeometries(all),new T.MeshStandardMaterial({vertexColors:true,flatShading:true,side:T.DoubleSide}));g.add(m);m.castShadow=m.receiveShadow=shadow}
bake(land);bake(seat);bake(far,false)
let petals=Array.from({length:63},()=>{let p=blob(S,pick(pink),0,0,0,.045,.009,.025,0);return [p,rnd()*7-3.8,rnd()*4-2,rnd()*8]})
let time=0,paused=false,clock=new T.Clock,goal=null,mode=0
function view(i,instant=false){mode=i;let [x,y,z,tx,ty,tz]=[[.31,2.1,7.17,-.16,1.73,0],[.17,1.88,3.25,0,1.49,.17],[.68,2.84,12.1,-.29,2.39,0]][i],t=new V(tx,ty,tz),e=new V(x,y,z).sub(t).multiplyScalar(Math.max(1,[.92,1.06,1.23][i]/C.aspect)).add(t);goal={t,e};if(instant){C.position.copy(e);O.target.copy(t);goal=null}document.querySelectorAll('.v').forEach((el,j)=>el.classList.toggle('active',i===j))}
function size(){C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix();R.setPixelRatio(Math.min(2,devicePixelRatio));R.setSize(innerWidth,innerHeight);view(mode,true)}
size();window.onresize=size;O.addEventListener('start',()=>goal=null)
document.querySelectorAll('.v').forEach((el,i)=>el.onclick=()=>view(i))
document.querySelector('#pause').onclick=e=>{paused=!paused;e.currentTarget.textContent=paused?'▶':'Ⅱ'}
R.setAnimationLoop(()=>{let dt=Math.min(.08,clock.getDelta());if(!paused)time+=dt
swing.rotation.x=.106*Math.sin(time*1.93)
petals.forEach(([p,x,z,k])=>{p.position.set(x+.46*Math.sin(time*.78+k),4.4-(time*.44+k)%4.64,z+.26*Math.cos(time+k)-(Math.abs(x)<1.23?2.5:0));p.rotation.set(time+k,k,time*1.82+k)})
if(goal){let f=1-Math.exp(-dt*6);C.position.lerp(goal.e,f);O.target.lerp(goal.t,f);if(C.position.distanceTo(goal.e)<.001)goal=null}
O.update();sky.position.copy(C.position);R.render(S,C);window.ready=true})


