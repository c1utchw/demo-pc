let code=''
function b(n,x,y,z,w,h,d,c='121725',r=4){
code+=n+' = box('+[w,d,h]+')'+(r?' | bevel(all,'+r+',segs=2)':'')+' | move('+[x,-z,y]+') | mat("m'+c+'",color=('+c.match(/../g).map(i=>Math.pow(parseInt(i,16)/255,2.2).toFixed(5))+'))\n'
}
const dark='10131c',steel='343947',ice='c2c9db',mid='242938'
code='units("mm")\n'
b('desktop',0,730,0,1880,46,820,mid,14)
b('pad',-105,756,155,1030,6,382,dark,2)
b('tray',0,640,-308,1450,95,120,dark)
for(let i of [-1,1]){
let x=i*805,n=i>0?'r':'l'
b(n+'foot',x,36,0,94,48,710,steel,15)
b(n+'post',x,310,-60,85,524,130,mid,10)
b(n+'lift',x,625,-60,68,162,108,steel)
b(n+'rail',x,690,0,104,34,610)
b(n+'speaker',-135+i*516,856,-147,119,206,135,steel,15)
b(n+'baffle',-135+i*516,857,-77,109,196,10,dark)
}
b('stand',-135,763,-212,365,20,210,steel,8)
b('arm',-135,976,-246,67,412,48,steel,9)
b('monitor',-135,1114,-193,872,383,43,dark,10)
b('back',-135,1114,-222,580,265,45,mid,15)
b('keyboard',-173,774,175,456,29,156,steel,9)
b('shell',675,1040,-70,283,524,489,mid,10)
b('bay',675,1042,176,260,486,10,dark)
b('window',531,1083,-70,10,405,452,dark)
b('powersupply',528,842,-70,18,87,456,steel)
for(let i of [-1,1])for(let j of [-1,1]) b('shoe'+(i+2)+(j+2),675+i*105,766,-70+j*190,52,26,63,dark)
require('fs').writeFileSync('base.sculta',code)
