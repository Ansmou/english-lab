/* Story Lab: subject art for English (cast, scenes and props). Loaded after art.js.
   Cast: Mehru Apa, Rayyan, Inaya, Kaghaz the kid goat, and the guests Shafiq, Sabeen, Daud Sahib and Rani.
   Outfits per world (ART.ctx.world): w1 bright morning, w2 cool evenings, w3 rain and mist, w4 spring.
   Scenes: postOffice (home), bazaar, workshop, clockTower, studio, chaiStall, sorting, hillRoad, bakery, printRoom, fair. Every scene ends with o.inner.
   Props: 4 world crates, 5 things the cast hold, and one gadget picture per chapter (kebab-case of the gadget name). */
(function(){
'use strict';

var FONT='Quicksand,Segoe UI,sans-serif';
function rc(x,y,w,h,f,rx,op){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(rx?' rx="'+rx+'"':'')+(op?' opacity="'+op+'"':'')+'/>';}
function ci(x,y,r,f,op){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(op?' opacity="'+op+'"':'')+'/>';}
function pa(d,f,s,sw,op){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(s?' stroke="'+s+'" stroke-width="'+(sw||2)+'" stroke-linecap="round" stroke-linejoin="round"':'')+(op?' opacity="'+op+'"':'')+'/>';}
function tx(x,y,s,t,f,anchor){return '<text x="'+x+'" y="'+y+'" font-size="'+s+'" font-weight="700" text-anchor="'+(anchor||'middle')+'" fill="'+f+'" font-family="'+FONT+'">'+t+'</text>';}
function cloud(x,y,s,op){return '<g fill="#fff" opacity="'+(op||.9)+'"><ellipse cx="'+x+'" cy="'+y+'" rx="'+40*s+'" ry="'+12*s+'"/><ellipse cx="'+(x+26*s)+'" cy="'+(y-9*s)+'" rx="'+26*s+'" ry="'+11*s+'"/></g>';}
function grad(id,a,b,c){return '<linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+a+'"/>'+(c?'<stop offset=".6" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/>':'<stop offset="1" stop-color="'+b+'"/>')+'</linearGradient>';}
function planks(y,h,c1,c2){var s=rc(0,y,800,h,c1)+'<g stroke="'+c2+'" stroke-width="2">',i;s+='<path d="M0 '+(y+h*.34)+' H800 M0 '+(y+h*.68)+' H800"/>';for(i=0;i<9;i++)s+='<path d="M'+(60+i*90)+' '+y+' v'+h*.34+' M'+(10+i*90)+' '+(y+h*.34)+' v'+h*.34+' M'+(75+i*90)+' '+(y+h*.68)+' v'+h*.32+'"/>';return s+'</g>';}
function bunting(x1,y1,x2,y2,sag,n,cols){
  var mx=(x1+x2)/2,my=(y1+y2)/2+sag*2,s='<path d="M'+x1+' '+y1+' Q'+mx+' '+my+' '+x2+' '+y2+'" fill="none" stroke="#6b4a2a" stroke-width="1.6"/>',i,t,x,y;
  for(i=1;i<=n;i++){t=i/(n+1);x=(1-t)*(1-t)*x1+2*(1-t)*t*mx+t*t*x2;y=(1-t)*(1-t)*y1+2*(1-t)*t*my+t*t*y2;
    s+='<path d="M'+(x-7)+' '+y+' L'+(x+7)+' '+y+' L'+x+' '+(y+16)+'Z" fill="'+cols[i%cols.length]+'"/>';}
  return s;
}
function pine(x,base,s,c){c=c||'#3f6b4a';return rc(x-3*s,base-8*s,6*s,10*s,'#5a3a22')+pa('M'+x+' '+(base-70*s)+' L'+(x+20*s)+' '+(base-26*s)+' L'+(x+10*s)+' '+(base-26*s)+' L'+(x+26*s)+' '+(base-4*s)+' L'+(x-26*s)+' '+(base-4*s)+' L'+(x-10*s)+' '+(base-26*s)+' L'+(x-20*s)+' '+(base-26*s)+'Z',c);}
function tree(x,base,s,c1,c2){c1=c1||'#4f8f45';c2=c2||'#64a954';return rc(x-4*s,base-46*s,8*s,46*s,'#6b4426')+ci(x,base-62*s,26*s,c1)+ci(x-18*s,base-48*s,19*s,c2)+ci(x+19*s,base-50*s,19*s,c1);}
function hang(x,y,glow){return pa('M'+x+' 0 V'+y,null,'#6b4a2a',1.6)+ci(x,y+16,(glow||26),'#ffd27a',.22)+pa('M'+(x-9)+' '+y+' L'+(x+9)+' '+y+' L'+(x+6)+' '+(y+7)+' L'+(x-6)+' '+(y+7)+'Z','#b8841f')+rc(x-7,y+7,14,18,'#ffe08a',4)+pa('M'+(x-6)+' '+(y+25)+' L'+(x+6)+' '+(y+25)+' L'+(x+4)+' '+(y+29)+' L'+(x-4)+' '+(y+29)+'Z','#b8841f');}
function rain(op){var s='<g stroke="#e8f2fa" stroke-width="1.6" stroke-linecap="round" opacity="'+(op||.5)+'">',i;for(i=0;i<46;i++){var x=(i*53)%820,y=(i*97)%330;s+='<path d="M'+x+' '+y+' l-5 14"/>';}return s+'</g>';}

/* ================= the people ================= */
var W=function(){return (ART.ctx&&ART.ctx.world)||null;};
var SC=function(){return (ART.ctx&&ART.ctx.scene)||null;};
/* pick a drawing for the current world; map.base always exists; map.ws = the workshop (world 1) */
function outfitted(map){
  return function(f,h){
    var w=W(),k=(w==='w1'&&SC()==='workshop'&&map.ws)?'ws':((w&&map[w])?w:'base');
    return map[k](f,h);
  };
}
var P=ART.person;
var dupatta=function(c,c2){return '<path d="M34 98 Q60 112 88 96 L94 108 Q62 126 30 112Z" fill="'+c+'"/><path d="M30 112 Q36 130 32 150 L42 148 Q42 128 40 112Z" fill="'+(c2||c)+'"/>';};
var plait=function(c,tie){return '<path d="M86 56 Q100 76 94 98 Q92 112 90 124" fill="none" stroke="'+c+'" stroke-width="9" stroke-linecap="round"/><path d="M92 76 l-6 3 M95 88 l-6 3 M94 100 l-6 3 M91 112 l-6 3" stroke="#3a2c24" stroke-width="2.2" stroke-linecap="round"/><circle cx="90" cy="127" r="4.4" fill="'+tie+'"/>';};
var phones='<path d="M34 94 Q60 134 86 94" fill="none" stroke="#2b2b34" stroke-width="5" stroke-linecap="round"/><rect x="26" y="90" width="15" height="22" rx="7" fill="#2b2b34"/><rect x="79" y="90" width="15" height="22" rx="7" fill="#2b2b34"/><rect x="30" y="95" width="7" height="12" rx="3.5" fill="#e63946"/><rect x="83" y="95" width="7" height="12" rx="3.5" fill="#e63946"/>';
var cardi=function(shirt,col){return '<path d="M52 100 L68 100 L70 156 L50 156Z" fill="'+shirt+'"/><path d="M52 100 L50 156 M68 100 L70 156" stroke="'+col+'" stroke-width="2.4"/><g fill="#fff6dc"><circle cx="60" cy="116" r="2"/><circle cx="60" cy="130" r="2"/><circle cx="60" cy="144" r="2"/></g>';};
var coat=function(edge){return '<path d="M60 100 V156" stroke="'+edge+'" stroke-width="2.4"/><path d="M36 98 Q60 124 84 98 Q60 108 36 98Z" fill="'+edge+'"/><g fill="'+edge+'"><circle cx="55" cy="118" r="2.4"/><circle cx="55" cy="134" r="2.4"/><circle cx="65" cy="118" r="2.4"/><circle cx="65" cy="134" r="2.4"/></g><rect x="36" y="136" width="16" height="12" rx="3" fill="none" stroke="'+edge+'" stroke-width="2"/><rect x="68" y="136" width="16" height="12" rx="3" fill="none" stroke="'+edge+'" stroke-width="2"/>';};
var apron=function(c,spots){return '<path d="M44 100 L76 100 L88 156 L32 156Z" fill="'+c+'" opacity=".95"/><path d="M44 100 L38 92 M76 100 L82 92" stroke="'+c+'" stroke-width="3"/>'+(spots||'');};
var paintSpots='<circle cx="46" cy="128" r="4" fill="#e63946"/><circle cx="70" cy="120" r="3.4" fill="#3a86ff"/><circle cx="60" cy="142" r="4.4" fill="#ffd23f"/><circle cx="78" cy="140" r="3" fill="#2a9d6f"/><circle cx="50" cy="112" r="2.6" fill="#8338ec"/>';
var umbrella='<path d="M96 14 V150" stroke="#222" stroke-width="3" stroke-linecap="round"/><path d="M40 22 Q80 -26 126 22 Q112 14 104 22 Q96 14 84 22 Q74 14 62 22 Q50 14 40 22Z" fill="#26262c" stroke="#111" stroke-width="2"/><path d="M83 -6 V20 M62 4 L64 20 M106 4 L104 20" stroke="#4a4a54" stroke-width="2"/>';
var shawl='<path d="M26 100 Q60 90 94 100 L100 138 Q60 128 20 138Z" fill="#9a9da6" stroke="#80838c" stroke-width="1.6"/><path d="M30 108 Q60 118 90 108" fill="none" stroke="#8a8d96" stroke-width="1.4"/>';

/* Mehru Apa: postmistress, about 58. Maroon kameez, mustard dupatta, bun, glasses, a rubber stamp. */
(function(){
  var o={skin:'#a8714e',hair:'bun',hairCol:'#8a8580',glasses:true,top:'#8e3b46',topDark:'#6b2b34',bottom:'#efe8dc',shoes:'#5a3a2a'};
  function mk(extra,sh){var q={};for(var k in o)q[k]=o[k];q.extra=extra;if(sh)q.shoes=sh;return P(q);}
  ART.cast.mehru={fn:outfitted({
    base:mk(dupatta('#f4d58d')),
    w2:mk(dupatta('#f4d58d')+shawl),
    w3:mk(dupatta('#f4d58d')+umbrella,'#2f2f2f')
  })};
})();

/* Rayyan: 8, bouncy. Blue T-shirt with a big yellow A, curly hair, yellow trainers; holds his Word Jar. */
(function(){
  var o={skin:'#c48a5c',hair:'curly',hairCol:'#1b1714',top:'#3a86ff',topDark:'#2a66cc',bottom:'#4a4e69',shoes:'#ffbe0b'};
  function mk(extra,ov){var q={},k;for(k in o)q[k]=o[k];for(k in (ov||{}))q[k]=ov[k];q.extra=extra;return P(q);}
  var letterA=tx(60,142,30,'A','#ffd23f');
  ART.cast.rayyan={fn:outfitted({
    base:mk(letterA),
    ws:mk(apron('#e9c46a',paintSpots+'<circle cx="52" cy="104" r="3" fill="#e63946"/>')+'<path d="M40 30 Q60 24 80 30" stroke="#e63946" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>'),
    w2:mk(cardi('#3a86ff','#b87a10')+phones,{top:'#f2a541',topDark:'#d98a1f'}),
    w3:mk(coat('#c99a00'),{top:'#ffd23f',topDark:'#e0a800',shoes:'#2f8f5b'}),
    w4:mk('<path d="M46 99 Q60 112 74 99" fill="none" stroke="#f4d58d" stroke-width="3"/><path d="M60 108 V150" stroke="#1d7a53" stroke-width="2.4"/><g fill="#f4d58d"><circle cx="60" cy="120" r="2"/><circle cx="60" cy="134" r="2"/></g>',{top:'#2a9d6f',topDark:'#1d7a53',bottom:'#f5f0e6'})
  })};
})();

/* Inaya: 10, neat. Purple kurta, pink dupatta round the neck, one plait, a pocket notebook. */
(function(){
  var o={skin:'#b37a50',hair:'short',hairCol:'#241a15',top:'#8338ec',topDark:'#6427b8',bottom:'#f5f0e6',shoes:'#3d2b1f'};
  function mk(extra,ov){var q={},k;for(k in o)q[k]=o[k];for(k in (ov||{}))q[k]=ov[k];q.extra=extra;return P(q);}
  var pl=plait('#241a15','#ffd6e0');
  ART.cast.inaya={fn:outfitted({
    base:mk(dupatta('#ffd6e0')+pl),
    ws:mk(dupatta('#ffd6e0')+apron('#2a9d8f','<path d="M52 126 H68" stroke="#1d7a6f" stroke-width="2.4"/><circle cx="64" cy="140" r="2.6" fill="#ffd23f"/>')+pl),
    w2:mk(dupatta('#ffd6e0')+cardi('#8338ec','#7a2f66')+phones+pl,{top:'#b56576',topDark:'#8f4458'}),
    w3:mk(coat('#8f1d2a')+pl,{top:'#d62839',topDark:'#a81d2c',shoes:'#2b2b2b'}),
    w4:mk(dupatta('#ffd6e0')+pl+'<g transform="translate(40 36)"><circle r="3" fill="#ffd23f"/><g fill="#ff8fab"><circle cx="0" cy="-6" r="3.6"/><circle cx="6" cy="-1" r="3.6"/><circle cx="3" cy="5" r="3.6"/><circle cx="-3" cy="5" r="3.6"/><circle cx="-6" cy="-1" r="3.6"/></g><circle r="2.6" fill="#ffd23f"/></g>')
  })};
})();

/* guests: Shafiq (w1), Sabeen (w2), Daud Sahib (w3), Rani (w4). One look each. */
ART.cast.shafiq={fn:P({skin:'#a66b43',hair:'short',hairCol:'#2a2320',beard:true,top:'#f1faee',topDark:'#e76f51',bottom:'#d9d9d9',shoes:'#5a3a2a',
  extra:apron('#e76f51','<circle cx="48" cy="130" r="3.6" fill="#ffd23f"/><circle cx="70" cy="124" r="3" fill="#3a86ff"/><circle cx="62" cy="144" r="3.6" fill="#2a9d6f"/><circle cx="54" cy="112" r="2.6" fill="#f1faee"/>')})};
ART.cast.sabeen={fn:P({skin:'#b98458',hair:'hijab',scarf:'#264653',top:'#e9c46a',topDark:'#c9a24a',bottom:'#1d3557',shoes:'#222222',extra:phones})};
ART.cast.daud={fn:P({skin:'#9e6b47',hair:'cap',capCol:'#2f4858',hairCol:'#e8e4dc',beard:true,glasses:true,top:'#6c757d',topDark:'#495057',bottom:'#495057',shoes:'#2b2b2b',
  extra:'<path d="M38 100 L84 152" stroke="#5a4a3a" stroke-width="4.5" stroke-linecap="round"/><rect x="70" y="128" width="26" height="24" rx="4" fill="#c9b27a" stroke="#8a7440" stroke-width="2"/><path d="M70 136 H96" stroke="#8a7440" stroke-width="2"/><rect x="78" y="141" width="10" height="7" rx="1.5" fill="#f6efe0"/><circle cx="83" cy="134" r="2" fill="#8a7440"/>'})};
ART.cast.rani={fn:P({skin:'#b07a55',hair:'bun',hairCol:'#2a1a12',top:'#ffffff',topDark:'#f4a261',bottom:'#ffe5b4',shoes:'#7a4a2a',
  extra:dupatta('#ff8fab')+apron('#f4a261','<circle cx="46" cy="132" r="2.6" fill="#fffaf0"/><circle cx="68" cy="126" r="3" fill="#fffaf0"/><circle cx="58" cy="146" r="2.2" fill="#fffaf0"/><circle cx="76" cy="144" r="2.6" fill="#fffaf0"/><circle cx="50" cy="40" r="2" fill="#fffaf0"/><circle cx="70" cy="34" r="2.4" fill="#fffaf0"/>')})};

/* ---------- Kaghaz: a kid goat (100 x 100, small). faces: happy cheer wow think smug worry ---------- */
function kaghaz(f){
  f=f||'happy';
  var K='#2b1d16',W1='#f8f3ea',B='#a0683c',eyes,brows='',mouth='',drop='';
  var eye=function(x,y,r,dx,dy){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+(r+1.4)+'" ry="'+(r+1.8)+'" fill="#fff"/><circle cx="'+(x+(dx||0))+'" cy="'+(y+(dy||0)+.4)+'" r="'+r+'" fill="'+K+'"/><circle cx="'+(x+(dx||0)+1.2)+'" cy="'+(y+(dy||0)-1)+'" r="'+(r*.34)+'" fill="#fff"/>';};
  if(f==='cheer'){
    eyes=pa('M36 41 Q41 35 46 41 M54 41 Q59 35 64 41',null,K,2.6);
    mouth='<path d="M42 54 Q50 66 58 54Z" fill="#8a2f2f"/><path d="M46 60 Q50 63 54 60" fill="#ee7a7a"/>';
  }else if(f==='wow'){
    eyes=eye(41,41,4.6)+eye(59,41,4.6);brows=pa('M34 32 L45 30 M55 30 L66 32',null,K,2.2);
    mouth='<ellipse cx="50" cy="57" rx="3.6" ry="4.8" fill="#8a2f2f"/>';
  }else if(f==='think'){
    eyes=eye(41,41,3.8,-1.8,-1.8)+eye(59,41,3.8,-1.8,-1.8);brows=pa('M34 34 L45 30 M55 34 L66 35',null,K,2.2);
    mouth=pa('M44 57 Q49 55 55 53',null,K,2);
  }else if(f==='smug'){
    eyes='<path d="M35 41 A6 6 0 0 0 47 41Z" fill="'+K+'"/><path d="M53 41 A6 6 0 0 0 65 41Z" fill="'+K+'"/>'+pa('M34 41 H48 M52 41 H66',null,K,2.2);
    mouth=pa('M43 56 Q51 62 59 53',null,K,2.2);
  }else if(f==='worry'){
    eyes=eye(41,42,3.8)+eye(59,42,3.8);brows=pa('M34 36 L45 32 M66 36 L55 32',null,K,2.2);
    mouth=pa('M43 59 Q46 55 50 58 Q54 61 57 57',null,K,2);drop='<path d="M72 28 Q76 36 72 40 Q68 36 72 28Z" fill="#8fd0f5"/>';
  }else{
    eyes=eye(41,41,3.8)+eye(59,41,3.8);
    mouth=pa('M43 55 Q50 62 57 55',null,K,2.2);
  }
  var cape='',rosette='';
  if(W()==='w3')cape='<path d="M26 62 Q50 55 76 62 L82 88 Q52 96 20 88Z" fill="#ffd23f" stroke="#c99a00" stroke-width="2"/><path d="M50 60 V92" stroke="#c99a00" stroke-width="2"/><circle cx="46" cy="74" r="2" fill="#c99a00"/><circle cx="54" cy="74" r="2" fill="#c99a00"/>';
  if(W()==='w4'&&SC()==='fair')rosette='<g transform="translate(66 70)"><path d="M-4 6 L-8 20 L-1 16 L2 22 L3 6Z" fill="#8fd0f5"/><circle r="9" fill="#ffd23f" stroke="#e0a82a" stroke-width="1.6"/><circle r="5.4" fill="#ff8fab"/><circle r="2" fill="#fff"/></g>';
  return '<g class="ch kaghaz"><ellipse cx="50" cy="97" rx="28" ry="3.8" fill="rgba(60,40,20,.2)"/>'
    +'<path d="M76 70 Q88 66 84 56 Q80 62 74 62Z" fill="'+W1+'" stroke="#d9cfbe" stroke-width="1.4"/>'
    +'<g fill="#5a3a22"><rect x="31" y="84" width="8" height="12" rx="3"/><rect x="42" y="84" width="8" height="12" rx="3"/><rect x="58" y="84" width="8" height="12" rx="3"/><rect x="69" y="84" width="8" height="12" rx="3"/></g>'
    +'<g fill="'+W1+'" stroke="#d9cfbe" stroke-width="1.4"><rect x="31" y="76" width="8" height="14" rx="3"/><rect x="42" y="76" width="8" height="14" rx="3"/><rect x="58" y="76" width="8" height="14" rx="3"/><rect x="69" y="76" width="8" height="14" rx="3"/></g>'
    +'<ellipse cx="52" cy="72" rx="28" ry="17" fill="'+W1+'" stroke="#d9cfbe" stroke-width="1.6"/><ellipse cx="66" cy="68" rx="11" ry="9" fill="'+B+'"/><ellipse cx="38" cy="78" rx="7" ry="5" fill="'+B+'"/>'
    +cape
    +'<path d="M18 40 Q4 44 6 62 Q8 68 16 62 Q22 54 26 46Z" fill="'+B+'" stroke="#7a4a28" stroke-width="1.4"/>'
    +'<path d="M72 40 Q90 34 94 42 Q88 50 74 48Z" fill="'+W1+'" stroke="#d9cfbe" stroke-width="1.4"/><path d="M76 42 Q86 40 90 43" fill="none" stroke="#f0b8a8" stroke-width="2" stroke-linecap="round"/>'
    +'<path d="M38 26 Q36 14 40 10 Q44 16 44 26Z M62 26 Q64 14 60 10 Q56 16 56 26Z" fill="#efe1c0" stroke="#c9b98a" stroke-width="1.2"/>'
    +'<ellipse cx="50" cy="44" rx="22" ry="21" fill="'+W1+'" stroke="#d9cfbe" stroke-width="1.6"/><ellipse cx="36" cy="36" rx="9" ry="8" fill="'+B+'" opacity=".9"/>'
    +'<ellipse cx="50" cy="55" rx="12" ry="9" fill="#f3dcc0"/><path d="M47 51 L53 51 L50 54Z" fill="#e88a8a"/>'
    +'<g class="eye" style="transform-box:fill-box;transform-origin:center">'+eyes+'</g>'+brows+mouth+drop
    +'<path d="M46 64 Q50 72 54 64Z" fill="#f3e9d6" stroke="#d9cfbe" stroke-width="1.2"/>'
    +'<path d="M30 63 Q50 73 70 63 L70 68 Q50 78 30 68Z" fill="#d62828"/><circle cx="50" cy="75" r="5" fill="#f2c94c" stroke="#b78a1a" stroke-width="1.6"/><path d="M50 78 v2" stroke="#b78a1a" stroke-width="1.6"/>'
    +rosette+'</g>';
}
ART.cast.kaghaz={fn:function(f){return kaghaz(f);},small:true};

/* ================= the places ================= */
/* ---------- postOffice (home): the front room of the Lafzabad Post Office ---------- */
ART.scenes.postOffice=function(o){
  var w=o.world,i,r,c,s='';
  var sk=w==='w2'?['#0b1030','#2a3a7a']:w==='w3'?['#9aa8b4','#cdd7de']:w==='w4'?['#a8e0f0','#f3f9e4']:['#8fd0f5','#e8f6fb'];
  var h='<defs>'+grad('engPoS',sk[0],sk[1])+'</defs>'
    +rc(0,0,800,266,'#f1e3c6')+rc(0,176,800,90,'#e3cfa6')+rc(0,172,800,6,'#8a5a34')
    /* the doorway on the right with daylight, the dictionary doorstop and the red letterbox */
    +rc(650,54,130,212,w==='w2'?'#1d2a5e':w==='w3'?'#c3ccd2':'#f6fbff')+rc(642,46,8,220,'#8a5a34')+rc(780,46,8,220,'#8a5a34')+rc(642,46,146,10,'#8a5a34')
    +(w==='w3'?rain(.5).replace('<g ','<g transform="translate(650 54) scale(.16 .64)" '):'')
    +'<g><rect x="660" y="242" width="86" height="24" rx="3" fill="#7a2f2a" stroke="#4a1a16" stroke-width="2.4"/><rect x="664" y="246" width="78" height="16" fill="#f6efe0"/><path d="M666 254 H740" stroke="#c9b98a" stroke-width="2"/>'+tx(703,259,9,'DICTIONARY','#7a2f2a')+'</g>'
    +'<g><rect x="598" y="196" width="38" height="52" rx="8" fill="#d62828" stroke="#8f1d1d" stroke-width="2.4"/><rect x="606" y="206" width="22" height="5" rx="2.5" fill="#3a0f0f"/><rect x="610" y="228" width="14" height="10" rx="2" fill="#f6efe0"/><rect x="602" y="248" width="6" height="18" fill="#6b4a2a"/><rect x="626" y="248" width="6" height="18" fill="#6b4a2a"/></g>';
  /* the stairs up to Radio Lafzabad and the ON AIR lamp */
  h+=rc(20,60,158,206,'#4a3022')+pa('M20 266 V248 H44 V228 H68 V208 H92 V188 H116 V168 H140 V148 H164 V266Z','#9a6a3c','#6b4426',2)
    +'<g stroke="#6b4426" stroke-width="2"><path d="M44 248 V266 M68 228 V266 M92 208 V266 M116 188 V266 M140 168 V266"/></g>'
    +pa('M26 246 L170 142',null,'#c98a4f',4)
    +'<g>'+ci(98,42,34,'#ff5a4a',.18)+rc(64,28,68,30,'#d62828',8)+rc(68,32,60,22,'#8f1d1d',6)+tx(98,49,15,'ON AIR','#fff6dc')+'</g>';
  /* pigeonholes */
  h+=rc(236,46,158,124,'#7a4a28',4);
  for(r=0;r<3;r++)for(c=0;c<4;c++){
    h+=rc(242+c*38,52+r*38,34,34,'#5a3a22',2);
    if((r*4+c)%3!==1)h+='<rect x="'+(246+c*38)+'" y="'+(70+r*38)+'" width="'+(18+(c%2)*6)+'" height="12" fill="#fffdf6" transform="rotate('+((c+r)%2?-6:5)+' '+(255+c*38)+' '+(76+r*38)+')"/>';
  }
  /* window, clock, notice board */
  h+=rc(408,44,64,102,'#7a4a28',6)+'<path d="M414 142 V70 Q414 52 440 52 Q466 52 466 70 V142Z" fill="url(#engPoS)"/>'
    +(w==='w2'?'<g fill="#fff8d6"><circle cx="430" cy="80" r="1.6"/><circle cx="452" cy="70" r="1.4"/><circle cx="446" cy="104" r="1.6"/><circle cx="426" cy="120" r="1.4"/></g><path d="M450 60 a8 8 0 1 0 5 14 a6 6 0 1 1 -5 -14z" fill="#fff3b0"/>'
      :w==='w3'?'<g stroke="#e8f2fa" stroke-width="1.6" opacity=".7"><path d="M424 64 l-3 9 M444 74 l-3 9 M454 96 l-3 9 M430 110 l-3 9"/></g>'
      :w==='w4'?'<path d="M414 120 Q440 100 466 116" fill="none" stroke="#6b4426" stroke-width="3"/><g fill="#ffb3c6"><circle cx="428" cy="108" r="5"/><circle cx="446" cy="104" r="5"/><circle cx="458" cy="114" r="5"/><circle cx="436" cy="118" r="4"/></g>'
      :'<g fill="#fff" opacity=".9"><ellipse cx="438" cy="88" rx="16" ry="6"/><ellipse cx="450" cy="82" rx="10" ry="5"/></g>')
    +pa('M440 52 V142 M414 98 H466',null,'#7a4a28',3)
    +ci(530,60,24,'#fff6dc')+ci(530,60,24,'none')+'<circle cx="530" cy="60" r="24" fill="none" stroke="#6b4426" stroke-width="5"/><g stroke="#8a6a4a" stroke-width="2" stroke-linecap="round"><path d="M530 40 v4 M550 60 h-4 M530 80 v-4 M510 60 h4"/></g><path d="M530 60 V46 M530 60 L540 66" stroke="#2b1d16" stroke-width="3" stroke-linecap="round"/>'
    +rc(488,96,84,70,'#b97c43',4)+rc(493,101,74,60,'#d9a86a')+rc(500,106,22,26,'#fffdf6')+rc(528,108,26,18,'#ffe27a')+rc(504,138,30,16,'#bfe6ff')+rc(540,134,20,20,'#ffb3c6')+ci(511,108,2.4,'#d62828')+ci(541,110,2.4,'#3a86ff');
  /* the counter with the brass scale, a parcel and the stamp rack */
  h+=rc(206,208,368,10,'#a8683a',3)+rc(206,216,368,52,'#8a5530')+rc(214,224,168,36,'#7a4a28',3)+rc(398,224,168,36,'#7a4a28',3)
    +'<g><rect x="306" y="196" width="44" height="12" rx="3" fill="#c98a22"/><path d="M328 196 V160 M308 166 H348" stroke="#c98a22" stroke-width="4" stroke-linecap="round"/><path d="M302 170 Q310 182 318 170Z M338 170 Q346 182 354 170Z" fill="#e0b82a" stroke="#b78a1a" stroke-width="2"/><circle cx="328" cy="158" r="4" fill="#e0b82a"/></g>'
    +'<g><rect x="240" y="176" width="46" height="32" rx="2" fill="#c9a06a" stroke="#8a6a3c" stroke-width="2"/><path d="M263 176 V208 M240 192 H286" stroke="#b08850" stroke-width="3"/><circle cx="263" cy="192" r="3.6" fill="#d62828"/></g>'
    +'<g><rect x="506" y="198" width="60" height="10" rx="2" fill="#6b4426"/><rect x="514" y="172" width="12" height="28" rx="3" fill="#b8402c"/><rect x="512" y="166" width="16" height="8" rx="3" fill="#5a3a22"/><rect x="534" y="176" width="12" height="24" rx="3" fill="#2a6f9d"/><rect x="532" y="170" width="16" height="8" rx="3" fill="#5a3a22"/><rect x="554" y="180" width="10" height="20" rx="3" fill="#2a9d6f"/><rect x="552" y="175" width="14" height="7" rx="3" fill="#5a3a22"/></g>';
  /* the floor, Kaghaz's straw mat with its label */
  h+=planks(266,74,'#a8693f','#8a5530')
    +'<ellipse cx="544" cy="333" rx="40" ry="8" fill="#d9b86a" stroke="#b78a1a" stroke-width="1.6"/><g stroke="#f0d890" stroke-width="1.6" stroke-linecap="round"><path d="M510 331 L578 331 M514 335 L574 335 M520 329 L566 329"/></g>'
    +'<rect x="604" y="326" width="4" height="14" fill="#6b4426"/><rect x="580" y="304" width="58" height="26" rx="3" fill="#fff6dc" stroke="#8a5530" stroke-width="2"/>'+tx(609,315,8,'NOT FOR','#b8402c')+tx(609,325,8,'EATING','#b8402c');
  if(w==='w2')h+=rc(0,0,800,340,'#1b2350',0,.24)+ci(98,42,70,'#ff5a4a',.12);
  if(w==='w3')h+=rc(0,0,800,340,'#8aa0b0',0,.14);
  return h+(o.inner||'');
};

/* ---------- bazaar (w1): a lane of shops under hand-painted signboards ---------- */
ART.scenes.bazaar=function(o){
  var wall=['#f0c987','#b7d9a8','#a9c6e8','#f2b6a0','#f6e29a'],awn=[['#d62828','#fff6dc'],['#2a9d6f','#fff6dc'],['#3a86ff','#fff6dc'],['#e76f51','#fff6dc'],['#e9a820','#fff6dc']],i,j,x,h='<defs>'+grad('engBzS','#8fd0f5','#eaf7f8')+'</defs>'
    +rc(0,0,800,270,'url(#engBzS)')+ci(668,54,46,'#fff3b0',.5)+ci(668,54,26,'#fff3b0')
    +'<path d="M0 128 Q120 70 240 112 Q340 56 460 104 Q600 60 800 112 V220 H0Z" fill="#b9cfe0"/>'+cloud(150,48,1)+cloud(470,34,.8)
    +bunting(0,46,400,40,7,9,['#e63946','#ffd23f','#3a86ff','#2a9d6f'])+bunting(400,40,800,46,7,9,['#e63946','#ffd23f','#3a86ff','#2a9d6f']);
  for(i=0;i<5;i++){
    x=i*160;
    h+=rc(x,84,160,184,wall[i])+rc(x,84,160,6,'#8a5a34',0,.5)
      +rc(x+22,96,116,34,'#fff6dc',4)+'<rect x="'+(x+22)+'" y="96" width="116" height="34" rx="4" fill="none" stroke="#8a5a34" stroke-width="3"/>';
    /* the painted picture on each signboard */
    if(i===0)h+=rc(x+56,102,30,22,'#d62828',2)+rc(x+60,106,22,3,'#fff6dc')+rc(x+60,112,22,3,'#fff6dc')+rc(x+90,104,24,20,'#efdcae')+pa('M x'.replace('x','')+(x+94)+' 118 q6 -8 12 0 t8 -6',null,'#3a86ff',2);
    if(i===1)h+=ci(x+60,114,10,'#e63946')+ci(x+82,114,10,'#ffb703')+ci(x+104,114,10,'#2a9d6f')+pa('M'+(x+60)+' 104 q2 -6 6 -6',null,'#4a7a2a',2);
    if(i===2)h+=pa('M'+(x+52)+' 104 L'+(x+68)+' 100 L'+(x+80)+' 108 L'+(x+92)+' 100 L'+(x+108)+' 104 L'+(x+100)+' 116 L'+(x+96)+' 112 V124 H'+(x+64)+' V112 L'+(x+60)+' 116Z','#3a86ff','#1d4fa0',2);
    if(i===3)h+=pa('M'+(x+58)+' 122 V106 H'+(x+72)+' V114 L'+(x+100)+' 118 V122Z','#8a5530','#5a3a22',2)+rc(x+58,120,44,4,'#2b1d16');
    if(i===4)h+=rc(x+62,106,24,18,'#fff6dc',3)+'<rect x="'+(x+62)+'" y="106" width="24" height="18" rx="3" fill="none" stroke="#c98a22" stroke-width="2.4"/>'+pa('M'+(x+86)+' 110 q8 0 0 8',null,'#c98a22',2.4)+pa('M'+(x+68)+' 100 q-3 -5 0 -9 M'+(x+76)+' 100 q-3 -5 0 -9',null,'#cfd8dc',2.4);
    /* the awning */
    for(j=0;j<8;j++)h+='<path d="M'+(x+j*20)+' 136 H'+(x+j*20+20)+' L'+(x+j*20+17)+' 162 H'+(x+j*20+3)+'Z" fill="'+awn[i][j%2]+'"/>';
    h+=rc(x+14,162,132,96,'#3a2418',3,.85)+rc(x+14,210,132,10,'#8a5530')+rc(x+14,220,132,40,'#a8683a');
  }
  /* a few goods on the counters */
  h+=rc(32,196,22,14,'#d62828')+rc(58,192,16,18,'#3a86ff')+ci(206,204,6,'#e63946')+ci(220,204,6,'#ffb703')+ci(234,204,6,'#2a9d6f')+rc(352,184,26,26,'#fff6dc',2)+rc(512,198,24,12,'#8a5530',3)+rc(560,190,16,20,'#e8d9b0',3)+rc(690,196,16,14,'#c9a06a',2)+rc(716,188,12,22,'#f2b134',3)
    +'<path d="M0 262 Q200 256 400 262 T800 260 V340 H0Z" fill="#d9b98a"/><g stroke="#c9a572" stroke-width="2"><path d="M0 292 H800 M0 318 H800"/><path d="M90 262 v30 M250 262 v30 M410 262 v30 M570 262 v30 M730 262 v30 M170 292 v26 M330 292 v26 M490 292 v26 M650 292 v26"/></g>'
    +'<g transform="translate(494 186) scale(.9)">'+ART.props.rickshaw.replace(/#e2574c/g,'#2a9d8f')+pa('M18 40 q4 -6 8 0 q-4 6 -8 0Z M72 40 q4 -6 8 0 q-4 6 -8 0Z','#ffd23f')+'</g>'
    +(o.inner||'');
  return h;
};

/* ---------- workshop (w1): Shafiq's sign workshop ---------- */
ART.scenes.workshop=function(o){
  var i,h='<defs>'+grad('engWkS','#8fd0f5','#eaf7f8')+'</defs>'
    +rc(0,0,800,266,'#d9b27c')+'<g stroke="#c49a62" stroke-width="2"><path d="M0 40 H800 M0 80 H800 M0 120 H800 M0 160 H800 M0 200 H800 M0 240 H800"/></g>'
    +rc(40,50,120,110,'#7a4a28',6)+rc(48,58,104,94,'url(#engWkS)')+pa('M100 58 V152 M48 105 H152',null,'#7a4a28',4)+'<g fill="#fff" opacity=".9"><ellipse cx="76" cy="82" rx="16" ry="6"/><ellipse cx="128" cy="124" rx="12" ry="5"/></g>'
    +rc(216,96,360,8,'#8a5530')+rc(216,162,360,8,'#8a5530');
  var cols=['#e63946','#ffd23f','#3a86ff','#2a9d6f','#8338ec','#ff8fab','#f4a261','#06d6a0'];
  for(i=0;i<8;i++)h+=rc(226+i*43,80,24,16,cols[i],3)+rc(228+i*43,76,20,5,'#efe7d4',1)+rc(226+i*43,146,24,16,cols[(i+3)%8],3)+rc(228+i*43,142,20,5,'#efe7d4',1);
  /* half-painted board on trestles */
  h+=rc(300,186,200,42,'#fff6dc',3)+'<rect x="300" y="186" width="200" height="42" rx="3" fill="none" stroke="#8a5530" stroke-width="3"/>'
    +'<path d="M314 208 H350 M360 198 V218 M372 198 H392 V218 H372Z" fill="none" stroke="#3a86ff" stroke-width="5" stroke-linecap="round"/><path d="M416 198 V218 M416 198 H440 M416 208 H436" fill="none" stroke="#c9c3c7" stroke-width="3" stroke-dasharray="4 4"/>'
    +rc(310,228,8,38,'#6b4426')+rc(482,228,8,38,'#6b4426')+rc(214,232,50,34,'#a8683a',3)+ci(228,226,6,'#e63946')+ci(246,224,6,'#3a86ff')+rc(214,260,50,6,'#8a5530')
    /* a ladder and a jar of brushes */
    +'<g stroke="#8a5530" stroke-width="5" stroke-linecap="round"><path d="M600 60 L584 266 M650 60 L666 266"/></g><g stroke="#a8683a" stroke-width="4"><path d="M596 100 H654 M592 140 H658 M588 180 H662 M586 220 H664"/></g>'
    +rc(540,236,26,30,'#cfe9f6',5,.8)+'<g stroke-linecap="round" stroke-width="4"><path d="M546 236 L542 208" stroke="#e63946"/><path d="M553 236 L553 204" stroke="#3a86ff"/><path d="M560 236 L564 210" stroke="#2a9d6f"/></g>'
    +planks(266,74,'#b88a5a','#9a6f42')+ci(430,300,14,'#e63946',.8)+ci(450,314,9,'#3a86ff',.8)+ci(380,322,11,'#ffd23f',.8)
    +'<g><rect x="690" y="236" width="30" height="30" rx="4" fill="#e63946"/><rect x="690" y="236" width="30" height="8" rx="3" fill="#f6a4a4"/><rect x="726" y="244" width="26" height="22" rx="4" fill="#3a86ff"/><rect x="726" y="244" width="26" height="7" rx="3" fill="#a8c6f4"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- clockTower (w1 ch6): the tower top, with the sparrows' nest on a ledge ---------- */
ART.scenes.clockTower=function(o){
  var h='<defs>'+grad('engCtS','#8fd0f5','#eaf7f8')+'</defs>'
    +rc(0,0,800,340,'url(#engCtS)')+cloud(120,60,1)+cloud(660,90,.8)
    /* the town below */
    +'<path d="M0 236 Q100 210 200 230 Q300 206 420 228 Q560 208 800 232 V270 H0Z" fill="#b9cfe0"/><g fill="#e4b7a6"><rect x="20" y="226" width="40" height="40"/><rect x="74" y="216" width="30" height="50"/><rect x="620" y="222" width="44" height="44"/><rect x="680" y="212" width="34" height="54"/><rect x="730" y="228" width="40" height="38"/></g>'
    +'<g fill="#9fbdd0"><rect x="130" y="238" width="36" height="28"/><rect x="560" y="236" width="40" height="30"/></g>'
    /* the tower wall */
    +rc(214,0,372,266,'#c9b08a')+'<g stroke="#b79a70" stroke-width="2"><path d="M214 40 H586 M214 90 H586 M214 140 H586 M214 190 H586 M214 240 H586"/></g>'
    +rc(206,0,10,266,'#a88a60')+rc(584,0,10,266,'#a88a60')
    +ci(400,92,62,'#fff6dc')+'<circle cx="400" cy="92" r="62" fill="none" stroke="#6b4426" stroke-width="8"/><circle cx="400" cy="92" r="52" fill="none" stroke="#c9b98a" stroke-width="2"/>'
    +'<g stroke="#6b4426" stroke-width="3" stroke-linecap="round"><path d="M400 46 v8 M446 92 h-8 M400 138 v-8 M354 92 h8"/></g><path d="M400 92 V56 M400 92 L426 106" stroke="#2b1d16" stroke-width="5" stroke-linecap="round"/><circle cx="400" cy="92" r="5" fill="#6b4426"/>'
    +rc(364,162,72,22,'#7a4a28',3)+rc(368,166,64,14,'#efdcae',2)+pa('M376 173 h48',null,'#8a5530',2)
    /* a ledge with the nest */
    +rc(480,214,100,10,'#a88a60',3)+'<g><path d="M492 214 Q500 192 530 192 Q562 192 570 214Z" fill="#8a6a3c"/><g stroke="#5a3a22" stroke-width="2.4" stroke-linecap="round"><path d="M492 208 l14 -6 M504 200 l16 8 M520 192 l12 10 M540 192 l-10 12 M556 196 l-14 10 M566 206 l-16 -4"/></g><ellipse cx="531" cy="204" rx="26" ry="8" fill="#6b4a2a"/>'
    +rc(512,196,8,6,'#e63946',1)+rc(524,194,8,6,'#ffd23f',1)+rc(536,196,8,6,'#3a86ff',1)+rc(548,198,8,6,'#2a9d6f',1)+'</g>'
    +'<g><ellipse cx="508" cy="186" rx="9" ry="6" fill="#a8764a"/><circle cx="500" cy="182" r="5" fill="#a8764a"/><path d="M495 182 l-6 2 l6 2Z" fill="#f2b134"/><circle cx="499" cy="181" r="1.2" fill="#2b1d16"/><ellipse cx="552" cy="186" rx="9" ry="6" fill="#8a5c36"/><circle cx="560" cy="182" r="5" fill="#8a5c36"/><path d="M565 182 l6 2 l-6 2Z" fill="#f2b134"/><circle cx="561" cy="181" r="1.2" fill="#2b1d16"/></g>'
    +'<path d="M230 266 V170 Q230 130 262 130 Q294 130 294 170 V266Z" fill="#8fd0f5"/><path d="M230 266 V170 Q230 130 262 130 Q294 130 294 170 V266Z" fill="none" stroke="#a88a60" stroke-width="8"/>'
    +planks(266,74,'#b8a07a','#9a8460')+'<g stroke="#9a8460" stroke-width="2"><path d="M210 266 L180 340 M590 266 L620 340"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- studio (w2): Radio Lafzabad, upstairs ---------- */
ART.scenes.studio=function(o){
  var i,j,h='<defs>'+grad('engStS','#0b1030','#2a3a7a')+'</defs>'
    +rc(0,0,800,266,'#4a3b5e')+'<g fill="#5b4a72" stroke="#3a2d4c" stroke-width="2">';
  for(i=0;i<20;i++)for(j=0;j<6;j++)h+='<path d="M'+(i*40)+' '+(j*40+4)+' q20 -10 40 0 v36 q-20 -8 -40 0Z"/>';
  h+='</g>'
    +rc(596,44,120,90,'#2b2236',6)+rc(604,52,104,74,'url(#engStS)')+'<g fill="#fff8d6"><circle cx="624" cy="72" r="1.6"/><circle cx="660" cy="64" r="1.4"/><circle cx="690" cy="86" r="1.6"/><circle cx="640" cy="106" r="1.4"/><circle cx="676" cy="112" r="1.4"/></g><path d="M672 62 a9 9 0 1 0 6 16 a7 7 0 1 1 -6 -16z" fill="#fff3b0"/>'
    +'<g><circle cx="150" cy="104" r="46" fill="#1d1a24" stroke="#8e9aa6" stroke-width="5"/><circle cx="150" cy="104" r="36" fill="#f1e3c6"/><g stroke="#6b4426" stroke-width="2.4" stroke-linecap="round"><path d="M150 74 v6 M180 104 h-6 M150 134 v-6 M120 104 h6 M129 83 l4 4 M171 83 l-4 4 M129 125 l4 -4 M171 125 l-4 -4"/></g><path d="M150 104 L170 88" stroke="#d62828" stroke-width="4" stroke-linecap="round"/><circle cx="150" cy="104" r="5" fill="#6b4426"/></g>'
    +'<g>'+ci(400,52,44,'#ff5a4a',.2)+rc(356,34,88,36,'#d62828',10)+rc(361,39,78,26,'#8f1d1d',7)+tx(400,59,18,'ON AIR','#fff6dc')+'</g>'
    +planks(266,74,'#5a2f3a','#47232d').replace(/#5a2f3a/,'#6a3a46')
    /* the desk with a mixing board and two microphones */
    +rc(206,214,368,10,'#c98a4f',3)+rc(206,222,368,46,'#8a5530')+rc(216,228,160,34,'#7a4a28',3)+rc(396,228,168,34,'#7a4a28',3)
    +rc(262,186,170,28,'#2b2b34',5)+'<g fill="#c9c3c7">';
  for(i=0;i<8;i++)h+='<rect x="'+(272+i*20)+'" y="'+(194+(i*7)%9)+'" width="8" height="12" rx="2"/>';
  h+='</g><g fill="#e63946"><circle cx="446" cy="200" r="5"/></g><g fill="#2a9d6f"><circle cx="460" cy="200" r="5"/></g>'
    +'<g><path d="M286 214 V150" stroke="#8e9aa6" stroke-width="4"/><ellipse cx="286" cy="140" rx="10" ry="14" fill="#2b2b34" stroke="#8e9aa6" stroke-width="2.4"/><path d="M280 136 h12 M280 142 h12" stroke="#6b7480" stroke-width="2"/></g>'
    +'<g><path d="M512 214 V154" stroke="#8e9aa6" stroke-width="4"/><ellipse cx="512" cy="144" rx="10" ry="14" fill="#2b2b34" stroke="#8e9aa6" stroke-width="2.4"/><path d="M506 140 h12 M506 146 h12" stroke="#6b7480" stroke-width="2"/></g>'
    +hang(250,70,22)+hang(560,60,22)
    +(o.inner||'');
  return h;
};

/* ---------- chaiStall (w2): a roadside chai stall at night, an old radio on a shelf ---------- */
ART.scenes.chaiStall=function(o){
  var i,h='<defs>'+grad('engCsS','#0b1030','#2a3a7a','#4a4a8a')+'</defs>'
    +rc(0,0,800,300,'url(#engCsS)')+'<g fill="#fff8d6">';
  var st=[[40,24],[96,70],[150,30],[210,92],[262,40],[318,78],[372,20],[430,64],[488,102],[540,34],[596,86],[700,26],[752,70],[780,104],[60,108],[330,44]];
  for(i=0;i<st.length;i++)h+='<circle cx="'+st[i][0]+'" cy="'+st[i][1]+'" r="'+(i%4===0?2.2:1.5)+'"/>';
  h+='</g><circle cx="690" cy="62" r="22" fill="#fff3b0"/><circle cx="700" cy="56" r="19" fill="#2a3a7a"/>'
    +'<path d="M0 214 Q80 170 180 206 Q280 176 380 210 Q520 170 640 208 Q730 186 800 206 V270 H0Z" fill="#1a2250"/>'
    +'<g fill="#0f1640"><path d="M60 250 L74 196 L88 250Z M92 252 L108 184 L124 252Z M700 252 L716 192 L732 252Z M736 250 L748 204 L760 250Z"/></g>'
    +rc(0,262,800,78,'#3a3446')+'<path d="M0 266 Q400 250 800 266" fill="none" stroke="#4a4458" stroke-width="3"/><g stroke="#2e2a3a" stroke-width="2"><path d="M0 296 H800 M0 320 H800"/></g>'
    /* the stall */
    +rc(246,78,320,12,'#7a4a28',3)+'<path d="M236 90 H576 L566 126 H246Z" fill="#d62828"/><g fill="#fff6dc"><path d="M250 90 h20 l-4 36 h-14Z M290 90 h20 l-3 36 h-14Z M330 90 h20 l-2 36 h-14Z M370 90 h20 l-1 36 h-14Z M410 90 h20 l0 36 h-14Z M450 90 h20 l1 36 h-14Z M490 90 h20 l2 36 h-14Z M530 90 h20 l3 36 h-14Z"/></g>'
    +rc(254,126,8,140,'#6b4426')+rc(550,126,8,140,'#6b4426')+rc(262,126,288,140,'#2b2030',0,.85)
    +'<g><rect x="272" y="140" width="110" height="8" rx="2" fill="#8a5530"/><g transform="translate(284 96) scale(.5)">'+ART.props.radio+'</g></g>'
    +rc(400,148,138,8,'#8a5530',2)+'<g fill="#fff6dc" stroke="#c9b98a" stroke-width="1.6"><rect x="408" y="128" width="14" height="20" rx="3"/><rect x="428" y="128" width="14" height="20" rx="3"/><rect x="448" y="128" width="14" height="20" rx="3"/><rect x="468" y="128" width="14" height="20" rx="3"/></g>'
    +rc(256,214,300,10,'#a8683a',3)+rc(262,224,288,42,'#7a4a28')
    +'<g><path d="M330 214 V176 Q330 156 360 156 Q390 156 390 176 V214Z" fill="#c9962a" stroke="#8a6a1a" stroke-width="3"/><rect x="348" y="146" width="24" height="12" rx="5" fill="#8a6a1a"/><path d="M390 184 Q412 178 408 160" fill="none" stroke="#8a6a1a" stroke-width="6" stroke-linecap="round"/><path d="M350 140 q-6 -8 0 -14 M362 142 q-6 -8 0 -14" fill="none" stroke="#e8eef4" stroke-width="3" stroke-linecap="round" opacity=".7" class="steam"/></g>'
    +hang(330,40,28)+hang(480,50,28)
    +'<g><rect x="168" y="232" width="62" height="10" rx="3" fill="#a8683a"/><path d="M172 242 V266 M226 242 V266" stroke="#6b4426" stroke-width="6" stroke-linecap="round"/></g>'
    +'<g><rect x="580" y="232" width="62" height="10" rx="3" fill="#a8683a"/><path d="M584 242 V266 M638 242 V266" stroke="#6b4426" stroke-width="6" stroke-linecap="round"/></g>'
    +'<path d="M0 32 Q100 70 200 36 T400 30 T600 34 T800 30" fill="none" stroke="#2b1d16" stroke-width="2"/><g><circle cx="60" cy="54" r="5" fill="#ff8a7a"/><circle cx="160" cy="48" r="5" fill="#ffe27a"/><circle cx="280" cy="40" r="5" fill="#8fd0f5"/><circle cx="440" cy="32" r="5" fill="#a8e08a"/><circle cx="600" cy="40" r="5" fill="#ff8a7a"/><circle cx="720" cy="36" r="5" fill="#ffe27a"/></g>'
    +(o.inner||'');
  return h;
};

/* ---------- sorting (w3): the back room, pigeonholes, the loose board ---------- */
ART.scenes.sorting=function(o){
  var i,j,h='<defs>'+grad('engSoS','#9aa8b4','#cdd7de')+'</defs>'
    +rc(0,0,800,266,'#cfe0d6')+rc(0,0,800,110,'#b9d0c4')+'<g stroke="#a9c0b4" stroke-width="2"><path d="M0 110 H800"/></g>'
    /* the loose board with the gap behind it */
    +rc(70,60,90,150,'#7a4a28')+rc(78,68,74,134,'#2b1d16')+'<path d="M82 74 L150 66 L152 196 L82 200Z" fill="#a8683a" stroke="#6b4426" stroke-width="2.4" transform="rotate(-6 116 134)"/><g transform="rotate(-6 116 134)"><circle cx="90" cy="86" r="2.4" fill="#4a3220"/><circle cx="144" cy="84" r="2.4" fill="#4a3220"/></g>'
    +'<g fill="#f3e5c4" stroke="#c9b98a" stroke-width="1.6"><rect x="92" y="170" width="34" height="22" transform="rotate(-8 109 181)"/><rect x="104" y="176" width="34" height="22" transform="rotate(6 121 187)"/></g>'
    /* the big pigeonhole wall */
    +rc(230,36,340,128,'#7a4a28',4);
  for(i=0;i<8;i++)for(j=0;j<3;j++){
    h+=rc(236+i*42,42+j*40,38,36,'#5a3a22',2);
    if((i+j)%3!==0)h+='<rect x="'+(240+i*42)+'" y="'+(62+j*40)+'" width="'+(20+(i%2)*6)+'" height="12" fill="#f7efdc" transform="rotate('+((i+j)%2?-5:6)+' '+(250+i*42)+' '+(68+j*40)+')"/>';
  }
  h+=rc(610,52,110,92,'#7a4a28',6)+rc(618,60,94,76,'url(#engSoS)')+pa('M665 60 V136 M618 98 H712',null,'#7a4a28',4)+rain(.6).replace('<g ','<g transform="translate(618 60) scale(.12 .22)" ')
    /* the sorting table with six old letters */
    +rc(236,196,330,10,'#c98a4f',3)+rc(236,204,330,62,'#8a5530')+rc(246,212,150,46,'#7a4a28',3)+rc(406,212,150,46,'#7a4a28',3);
  var ex=[[262,180],[304,184],[346,178],[392,184],[438,180],[480,184]];
  for(i=0;i<6;i++)h+='<g transform="rotate('+((i%2)?5:-6)+' '+(ex[i][0]+16)+' '+(ex[i][1]+10)+')"><rect x="'+ex[i][0]+'" y="'+ex[i][1]+'" width="34" height="22" fill="#e9dcb8" stroke="#b9a478" stroke-width="1.6"/><path d="M'+ex[i][0]+' '+ex[i][1]+' L'+(ex[i][0]+17)+' '+(ex[i][1]+12)+' L'+(ex[i][0]+34)+' '+ex[i][1]+'" fill="none" stroke="#b9a478" stroke-width="1.6"/><path d="M'+(ex[i][0]+6)+' '+(ex[i][1]+17)+' h20" stroke="#b8aa86" stroke-width="2" stroke-dasharray="3 2"/></g>';
  h+=planks(266,74,'#a8693f','#8a5530')
    +'<g><rect x="570" y="286" width="28" height="30" rx="3" fill="#2a9d8f"/><rect x="570" y="286" width="28" height="7" rx="3" fill="#5fc4b6"/><rect x="604" y="296" width="24" height="24" rx="3" fill="#f2b134"/><rect x="604" y="296" width="24" height="6" rx="3" fill="#ffd36e"/><path d="M630 318 Q650 322 660 312" fill="none" stroke="#2a9d8f" stroke-width="6" stroke-linecap="round"/></g>'
    +'<g stroke="#8a5530" stroke-width="5" stroke-linecap="round"><path d="M730 70 L716 266 M770 70 L784 266"/></g><g stroke="#a8683a" stroke-width="4"><path d="M726 110 H774 M722 150 H778 M719 190 H781 M717 230 H783"/></g>'
    +rc(0,0,800,340,'#7f95a6',0,.1)
    +(o.inner||'');
  return h;
};

/* ---------- hillRoad (w3): a winding road, coloured gates, pines, mist ---------- */
ART.scenes.hillRoad=function(o){
  var gates=[['#3a86ff',250,206,1],['#d62828',330,176,.8],['#f2b134',560,200,1],['#2a9d6f',476,170,.78]],i,g,x,y,s,h='<defs>'+grad('engHrS','#aab8c4','#e9eff2')+'<linearGradient id="engHrM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".7"/></linearGradient></defs>'
    +rc(0,0,800,270,'url(#engHrS)')
    +'<path d="M-10 190 Q100 96 220 150 Q330 70 450 140 Q580 84 700 140 Q780 120 810 150 V270 H-10Z" fill="#a9b9c4"/>'
    +'<g>'+pine(80,176,.9,'#7e9a8a')+pine(120,184,.7,'#7e9a8a')+pine(690,170,.9,'#7e9a8a')+pine(740,178,.8,'#7e9a8a')+'</g>'
    +'<path d="M-10 232 Q120 150 260 196 Q380 130 520 190 Q660 140 810 200 V270 H-10Z" fill="#8aa496"/>'
    +'<g>'+pine(40,236,1.1,'#4f7660')+pine(150,226,.9,'#4f7660')+pine(640,226,1.05,'#4f7660')+pine(760,238,1.1,'#4f7660')+'</g>'
    +'<rect y="150" width="800" height="120" fill="url(#engHrM)"/>';
  for(i=0;i<gates.length;i++){
    g=gates[i];x=g[1];y=g[2];s=g[3];
    h+='<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-40" y="-34" width="80" height="50" fill="#e9d8b8" stroke="#c9b48a" stroke-width="2"/><path d="M-48 -32 L0 -62 L48 -32Z" fill="#a8483a"/><rect x="-10" y="-14" width="20" height="30" rx="2" fill="'+g[0]+'"/><rect x="-32" y="-22" width="14" height="14" fill="#8fb4d0"/><rect x="18" y="-22" width="14" height="14" fill="#8fb4d0"/>'
      +'<rect x="-56" y="-2" width="112" height="18" fill="none"/><path d="M-56 -8 V16 M56 -8 V16" stroke="#6b4426" stroke-width="4"/><rect x="-6" y="-30" width="12" height="9" fill="#fffdf6" stroke="#8a6a4a" stroke-width="1.4"/></g>';
  }
  h+=rc(0,254,800,86,'#7c8a6a')+'<path d="M330 270 Q390 252 440 232 Q420 214 470 204 L486 210 Q444 220 470 238 Q430 262 520 270 Q640 300 800 330 V340 H100 Q300 320 330 270Z" fill="#b8a98a"/>'
    +'<path d="M330 270 Q390 252 440 232" fill="none" stroke="#a39478" stroke-width="3"/>'
    +'<g fill="#b4c6d4" opacity=".85"><ellipse cx="170" cy="306" rx="40" ry="8"/><ellipse cx="640" cy="322" rx="46" ry="8"/><ellipse cx="400" cy="330" rx="30" ry="6"/></g>'
    +rain(.45)+rc(0,0,800,340,'#e9eff2',0,.2)
    +(o.inner||'');
  return h;
};

/* ---------- bakery (w4): Rani's Bakery ---------- */
ART.scenes.bakery=function(o){
  var i,j,h='<defs>'+grad('engBkS','#a8e0f0','#f3f9e4')+'</defs>'
    +rc(0,0,800,266,'#f7e3c0')+'<g stroke="#e8cf9e" stroke-width="2">';
  for(i=0;i<20;i++)h+='<path d="M'+(i*40)+' 0 V266"/>';
  h+='</g>'+rc(0,160,800,10,'#a8683a')
    +rc(34,46,124,108,'#8a5530',6)+rc(42,54,108,92,'url(#engBkS)')+pa('M96 54 V146 M42 100 H150',null,'#8a5530',4)+'<path d="M42 126 Q70 104 100 120 Q130 104 150 122 V146 H42Z" fill="#9ed07a"/><g fill="#ffb3c6"><circle cx="64" cy="112" r="5"/><circle cx="104" cy="114" r="5"/><circle cx="128" cy="118" r="5"/></g>'
    /* the brick oven */
    +rc(226,70,150,196,'#b9603f',6)+'<g stroke="#8f4a30" stroke-width="2"><path d="M226 110 H376 M226 150 H376 M226 190 H376 M226 230 H376 M266 70 V110 M326 70 V110 M246 110 V150 M306 110 V150 M356 110 V150 M286 150 V190 M346 150 V190 M266 190 V230 M326 190 V230"/></g>'
    +'<path d="M252 238 V178 Q252 142 301 142 Q350 142 350 178 V238Z" fill="#2b1810"/><path d="M262 238 V184 Q262 154 301 154 Q340 154 340 184 V238Z" fill="#ff8a2a"/><path d="M274 238 V190 Q274 166 301 166 Q328 166 328 190 V238Z" fill="#ffd166"/><path d="M290 238 q-8 -22 6 -34 q-2 14 12 16 q8 8 -2 18Z" fill="#fff3b0"/>'
    +rc(296,40,24,32,'#7a3a28')+rc(292,34,32,8,'#5a2a1c',2)
    /* racks of bread and a counter with a cake */
    +rc(420,86,150,8,'#8a5530',2)+rc(420,126,150,8,'#8a5530',2)+rc(420,166,150,8,'#8a5530',2);
  for(i=0;i<4;i++){h+='<ellipse cx="'+(440+i*34)+'" cy="82" rx="14" ry="7" fill="#e9b86a" stroke="#c98a22" stroke-width="1.6"/><ellipse cx="'+(442+i*34)+'" cy="122" rx="15" ry="5" fill="#f3d9a0" stroke="#c9a14f" stroke-width="1.6"/>';}
  for(i=0;i<5;i++)h+=rc(432+i*26,148,18,18,'#d9a05a',3)+rc(432+i*26,152,18,3,'#f3d9a0');
  for(i=0;i<5;i++)h+=rc(430+i*28,150,22,16,'#c98a4f',4);
  h+=rc(206,208,368,10,'#e9c98a',3)+rc(206,216,368,52,'#c98a4f')+rc(216,224,160,36,'#b87a40',3)+rc(396,224,168,36,'#b87a40',3)
    +'<g><rect x="494" y="196" width="50" height="12" rx="2" fill="#e8d6b8"/><rect x="518" y="208" width="4" height="0" fill="#e8d6b8"/><rect x="498" y="170" width="42" height="26" rx="4" fill="#ffd6e0" stroke="#e8a0b8" stroke-width="2"/><rect x="498" y="168" width="42" height="8" rx="4" fill="#fffaf0"/><circle cx="519" cy="162" r="5" fill="#d62828"/></g>'
    +'<g><rect x="240" y="196" width="40" height="12" rx="2" fill="#e8d6b8"/><rect x="244" y="178" width="32" height="18" rx="9" fill="#c98a4f" stroke="#8a5530" stroke-width="2"/></g>'
    +'<g><path d="M600 266 L610 200 L690 200 L700 266Z" fill="#e8d6b8" stroke="#c9b48a" stroke-width="2.4"/><path d="M610 200 Q650 180 690 200Z" fill="#f4f0e6"/>'+tx(650,246,13,'FLOUR','#8a5530')+'</g>'
    +'<g fill="#e8d6b8" stroke="#c9b48a" stroke-width="2"><rect x="716" y="214" width="46" height="52" rx="3"/></g><path d="M716 214 L762 214" stroke="#c98a4f" stroke-width="5"/>'
    +rc(0,266,800,74,'#e3c9a0')+'<g fill="#d8b98a">';
  for(j=0;j<3;j++)for(i=0;i<20;i++)if((i+j)%2===0)h+='<rect x="'+(i*40)+'" y="'+(266+j*25)+'" width="40" height="25"/>';
  h+='</g>'+(o.inner||'');
  return h;
};

/* ---------- printRoom (w4): the little printing room behind the post office ---------- */
ART.scenes.printRoom=function(o){
  var i,h='<defs>'+grad('engPrS','#a8e0f0','#f3f9e4')+'</defs>'
    +rc(0,0,800,266,'#d8cdb6')+'<g stroke="#c9bda2" stroke-width="2"><path d="M0 50 H800 M0 110 H800 M0 170 H800 M0 230 H800"/></g>'
    +rc(44,60,116,100,'#6b4426',6)+rc(52,68,100,84,'url(#engPrS)')+pa('M102 68 V152 M52 110 H152',null,'#6b4426',4)+'<g fill="#fff" opacity=".9"><ellipse cx="80" cy="90" rx="16" ry="6"/></g>'
    /* drying pages on a line */
    +'<path d="M180 54 Q400 84 780 50" fill="none" stroke="#6b4a2a" stroke-width="2"/>';
  for(i=0;i<6;i++){var x=220+i*90,y=62+Math.sin(i*1.1)*4+(i>2?-6:0);h+='<g><rect x="'+x+'" y="'+y+'" width="44" height="60" fill="#fffdf6" stroke="#cfc6b0" stroke-width="1.6" transform="rotate('+((i%2)?2:-2)+' '+(x+22)+' '+y+')"/><g stroke="#8a7a60" stroke-width="2.4" stroke-linecap="round" transform="rotate('+((i%2)?2:-2)+' '+(x+22)+' '+y+')"><path d="M'+(x+6)+' '+(y+14)+' h32 M'+(x+6)+' '+(y+24)+' h28 M'+(x+6)+' '+(y+34)+' h32 M'+(x+6)+' '+(y+44)+' h20"/></g><rect x="'+(x+18)+'" y="'+(y-6)+'" width="8" height="12" rx="2" fill="#c98a4f"/></g>';}
  /* the old hand press */
  h+='<g><rect x="286" y="200" width="150" height="66" rx="4" fill="#2b2b34"/><rect x="276" y="192" width="170" height="14" rx="3" fill="#3a3a46"/><path d="M308 192 V132 Q308 112 340 112 H388 Q420 112 420 132 V192" fill="none" stroke="#2b2b34" stroke-width="14" stroke-linejoin="round"/><rect x="326" y="150" width="72" height="14" rx="3" fill="#6b7480"/><path d="M362 112 V86" stroke="#6b7480" stroke-width="8" stroke-linecap="round"/><path d="M416 64 L362 88" stroke="#a8683a" stroke-width="9" stroke-linecap="round"/><circle cx="420" cy="62" r="9" fill="#d62828"/><rect x="330" y="176" width="64" height="16" fill="#fffdf6" stroke="#cfc6b0" stroke-width="1.6"/><path d="M338 184 h48" stroke="#8a7a60" stroke-width="2.4" stroke-dasharray="6 3"/><circle cx="296" cy="236" r="9" fill="#d62828"/></g>'
    /* type cases, ink cans */
    +rc(470,168,110,98,'#8a5530',4);
  for(i=0;i<4;i++)h+=rc(476,174+i*23,98,19,'#6b4426',2)+rc(512,180+i*23,26,7,'#c9a06a',2);
  h+=rc(590,230,34,36,'#3a3a46',3)+rc(590,226,34,8,'#6b7480',3)+rc(634,240,28,26,'#2a6f9d',3)+rc(634,236,28,7,'#6b7480',3)
    +planks(266,74,'#9a8460','#7f6c4c')+'<ellipse cx="520" cy="310" rx="26" ry="6" fill="#2b2b34" opacity=".5"/>'
    +(o.inner||'');
  return h;
};

/* ---------- fair (w4): the Spring Fair ground by the stream. o.sky 'dusk' = sunset with fairy lights (ch6) ---------- */
ART.scenes.fair=function(o){
  var dusk=o.sky==='dusk',i,a,h='<defs>'+(dusk?grad('engFrS','#5b4b8a','#f29a6a','#ffd09a'):grad('engFrS','#8fd0f5','#eaf7f8'))+'</defs>'
    +rc(0,0,800,272,'url(#engFrS)');
  h+=dusk?ci(120,210,46,'#ffd27a',.5)+ci(120,210,26,'#ffe9a8')+cloud(300,60,1,.5)+cloud(640,90,.8,.5):ci(660,56,44,'#fff3b0',.5)+ci(660,56,24,'#fff3b0')+cloud(170,56,1)+cloud(500,40,.8);
  h+='<path d="M0 186 Q120 150 240 176 Q380 136 520 174 Q660 146 800 180 V272 H0Z" fill="'+(dusk?'#8a6a8a':'#a9cfa0')+'"/>'
    +rc(0,230,800,110,dusk?'#6f8a4f':'#8fc46a')+'<path d="M380 340 Q400 290 420 240 H460 Q470 290 560 340Z" fill="'+(dusk?'#c9a77a':'#e3c18f')+'"/>'
    +'<g stroke="'+(dusk?'#5a7640':'#78ad58')+'" stroke-width="3" stroke-linecap="round"><path d="M40 290 l6 -8 M120 314 l6 -8 M700 300 l6 -8 M760 326 l6 -8 M610 262 l6 -8"/></g>'
    /* the Ferris wheel */
    +'<path d="M400 142 L350 266 M400 142 L450 266" stroke="#6b7480" stroke-width="8" stroke-linecap="round"/><path d="M366 226 H434" stroke="#6b7480" stroke-width="4"/>'
    +'<circle cx="400" cy="142" r="92" fill="none" stroke="#e76f51" stroke-width="6"/><circle cx="400" cy="142" r="62" fill="none" stroke="#f2b134" stroke-width="3"/>'
    +'<g stroke="#e8a090" stroke-width="2.4">';
  for(i=0;i<8;i++){a=i*Math.PI/4;h+='<path d="M400 142 L'+(400+92*Math.cos(a)).toFixed(1)+' '+(142+92*Math.sin(a)).toFixed(1)+'"/>';}
  h+='</g>';
  var gc=['#d62828','#ffd23f','#3a86ff','#2a9d6f','#8338ec','#ff8fab','#f4a261','#06d6a0'];
  for(i=0;i<8;i++){a=i*Math.PI/4;var gx=400+92*Math.cos(a),gy=142+92*Math.sin(a);h+='<g transform="translate('+gx.toFixed(1)+' '+gy.toFixed(1)+')"><path d="M-8 0 H8 L7 6 H-7Z" fill="'+gc[i]+'" stroke="#fff6dc" stroke-width="1.4"/><path d="M-9 -2 Q0 -12 9 -2Z" fill="'+gc[(i+3)%8]+'"/></g>';}
  h+=ci(400,142,8,'#6b7480')
    /* stalls and the stage */
    +'<g><rect x="40" y="170" width="150" height="96" fill="#f0c987"/><path d="M30 170 H200 L190 200 H40Z" fill="#d62828"/><g fill="#fff6dc"><path d="M40 170 h24 l-3 30 h-18Z M90 170 h24 l-2 30 h-18Z M140 170 h24 l-1 30 h-18Z"/></g><rect x="50" y="230" width="130" height="36" fill="#a8683a"/><circle cx="76" cy="222" r="8" fill="#e63946"/><circle cx="100" cy="222" r="8" fill="#ffb703"/><circle cx="124" cy="222" r="8" fill="#2a9d6f"/><circle cx="148" cy="222" r="8" fill="#e63946"/></g>'
    +'<g><rect x="600" y="196" width="180" height="70" fill="#a8683a"/><rect x="590" y="186" width="200" height="14" fill="#8a5530"/><path d="M606 196 V120 M774 196 V120" stroke="#6b4426" stroke-width="6"/><path d="M596 124 H784 L774 154 H606Z" fill="#3a86ff"/><g fill="#fff6dc"><path d="M606 124 h30 l-3 30 h-24Z M668 124 h30 l-3 30 h-24Z M730 124 h30 l-3 30 h-24Z"/></g></g>'
    +bunting(0,30,400,28,6,10,['#e63946','#ffd23f','#3a86ff','#2a9d6f','#ff8fab'])+bunting(400,28,800,34,6,10,['#e63946','#ffd23f','#3a86ff','#2a9d6f','#ff8fab'])
    /* kites and the stream-side trees */
    +'<g><path d="M250 84 L266 104 L250 126 L234 104Z" fill="#e2574c"/><path d="M250 126 Q240 138 252 146" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M548 60 L562 78 L548 98 L534 78Z" fill="#3f87c9"/><path d="M548 98 Q540 110 550 116" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M690 82 L702 98 L690 116 L678 98Z" fill="#ffd166"/><path d="M690 116 Q684 126 692 132" fill="none" stroke="#fff" stroke-width="1.6"/></g>'
    +tree(14,262,.9,'#4f8f45','#64a954')+tree(786,272,.8,'#4f8f45','#64a954');
  if(dusk){
    h+='<path d="M0 62 Q200 96 400 64 T800 62" fill="none" stroke="#2b1d16" stroke-width="2"/>';
    var lc=['#ff8a7a','#ffe27a','#8fd0f5','#a8e08a'];
    for(i=0;i<16;i++){var lx=25+i*50,ly=62+Math.sin(i*.8)*12;h+=ci(lx,ly+6,16,lc[i%4],.28)+ci(lx,ly+6,5,lc[i%4]);}
    h+=rc(0,0,800,340,'#4a2a5a',0,.1);
  }
  return h+(o.inner||'');
};

/* ================= props (100 x 100 boxes) ================= */
var PR=ART.props;
/* ---- what the cast hold ---- */
PR.stamp='<rect x="38" y="58" width="24" height="28" rx="4" fill="#a8683a" stroke="#6b4426" stroke-width="3"/><rect x="42" y="30" width="16" height="30" rx="6" fill="#c98a4f" stroke="#6b4426" stroke-width="3"/><circle cx="50" cy="26" r="10" fill="#d62828" stroke="#8f1d1d" stroke-width="3"/><rect x="26" y="84" width="48" height="10" rx="3" fill="#2b2b34"/><path d="M34 90 h32" stroke="#e63946" stroke-width="2.4"/>';
PR.wordjar='<rect x="22" y="14" width="56" height="12" rx="4" fill="#d62828" stroke="#8f1d1d" stroke-width="2.4"/><path d="M26 26 Q18 36 20 50 L20 82 Q20 94 32 94 L68 94 Q80 94 80 82 L80 50 Q82 36 74 26Z" fill="#e4f3fb" stroke="#8fb8d0" stroke-width="3"/><g stroke-width="1" stroke="#c9b98a"><rect x="30" y="60" width="16" height="10" fill="#fffdf6" transform="rotate(-14 38 65)"/><rect x="48" y="56" width="16" height="10" fill="#ffe27a" transform="rotate(10 56 61)"/><rect x="34" y="74" width="16" height="10" fill="#ffb3c6" transform="rotate(8 42 79)"/><rect x="54" y="72" width="16" height="10" fill="#bfe6ff" transform="rotate(-10 62 77)"/><rect x="42" y="44" width="16" height="10" fill="#d9f4c8" transform="rotate(16 50 49)"/></g><path d="M28 34 Q26 52 28 70" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".75"/>';
PR.notebook='<rect x="22" y="10" width="56" height="80" rx="5" fill="#8338ec" stroke="#5a2aa8" stroke-width="3"/><rect x="26" y="14" width="46" height="72" rx="3" fill="#fff6dc"/><path d="M34 30 h30 M34 42 h30 M34 54 h24 M34 66 h28" stroke="#c9b98a" stroke-width="3" stroke-linecap="round"/><g fill="#5a2aa8"><circle cx="22" cy="24" r="3"/><circle cx="22" cy="40" r="3"/><circle cx="22" cy="56" r="3"/><circle cx="22" cy="72" r="3"/></g><g transform="rotate(34 74 60)"><rect x="70" y="30" width="9" height="52" rx="2" fill="#ffd23f" stroke="#c99a00" stroke-width="2"/><path d="M70 82 L74.5 94 L79 82Z" fill="#e8c27a"/><path d="M73 90 L74.5 94 L76 90Z" fill="#2b1d16"/></g>';
PR.brush='<g transform="rotate(35 50 50)"><rect x="44" y="6" width="12" height="52" rx="6" fill="#a8683a" stroke="#6b4426" stroke-width="2.4"/><rect x="42" y="56" width="16" height="10" fill="#c9c3c7" stroke="#8e9aa6" stroke-width="2"/><path d="M42 66 H58 L62 90 Q50 98 38 90Z" fill="#e63946" stroke="#a8202c" stroke-width="2"/><path d="M44 70 V88 M50 70 V92 M56 70 V88" stroke="#a8202c" stroke-width="1.6"/></g><g fill="#e63946" opacity=".7"><circle cx="20" cy="82" r="3"/><circle cx="12" cy="70" r="2"/><circle cx="28" cy="90" r="2"/></g>';
PR.rollingpin='<rect x="26" y="38" width="48" height="24" rx="10" fill="#e9c98a" stroke="#a8803a" stroke-width="3"/><path d="M34 44 v12 M44 42 v16 M54 42 v16 M64 44 v12" stroke="#d9b370" stroke-width="2"/><rect x="6" y="44" width="24" height="12" rx="6" fill="#c98a4f" stroke="#8a5530" stroke-width="2.4"/><rect x="70" y="44" width="24" height="12" rx="6" fill="#c98a4f" stroke="#8a5530" stroke-width="2.4"/><g fill="#fffaf0"><circle cx="40" cy="30" r="3"/><circle cx="56" cy="26" r="2.4"/><circle cx="66" cy="32" r="2.8"/><circle cx="30" cy="74" r="2.4"/><circle cx="58" cy="76" r="3"/></g>';

/* ---- the four world crates ---- */
PR.paintbrush='<rect x="12" y="44" width="76" height="46" rx="4" fill="#c9a06a" stroke="#8a6a3c" stroke-width="3"/><path d="M12 60 H88 M50 44 V90" stroke="#b08850" stroke-width="3"/><path d="M12 44 L88 90 M88 44 L12 90" stroke="#e8d9b0" stroke-width="1.4" opacity=".6"/><rect x="44" y="52" width="12" height="8" rx="2" fill="#fff6dc" stroke="#8a6a3c" stroke-width="1.6"/><g transform="rotate(-24 60 30)"><rect x="56" y="2" width="8" height="38" rx="4" fill="#a8683a" stroke="#6b4426" stroke-width="2"/><rect x="55" y="38" width="10" height="8" fill="#c9c3c7" stroke="#8e9aa6" stroke-width="1.6"/><path d="M55 46 H65 L67 60 Q60 66 53 60Z" fill="#e63946" stroke="#a8202c" stroke-width="1.6"/></g><g fill="#ffd23f"><circle cx="20" cy="76" r="3"/><circle cx="76" cy="80" r="3" fill="#3a86ff"/></g>';
PR.microphone='<rect x="12" y="50" width="76" height="42" rx="4" fill="#c9a06a" stroke="#8a6a3c" stroke-width="3"/><path d="M12 64 H88 M50 50 V92" stroke="#b08850" stroke-width="3"/><rect x="44" y="58" width="12" height="8" rx="2" fill="#fff6dc" stroke="#8a6a3c" stroke-width="1.6"/><rect x="40" y="6" width="20" height="30" rx="10" fill="#2b2b34" stroke="#8e9aa6" stroke-width="3"/><path d="M44 14 h12 M44 20 h12 M44 26 h12" stroke="#6b7480" stroke-width="2"/><path d="M34 26 Q34 44 50 44 Q66 44 66 26" fill="none" stroke="#8e9aa6" stroke-width="3" stroke-linecap="round"/><path d="M50 44 V50" stroke="#8e9aa6" stroke-width="3"/><path d="M78 14 q8 8 0 16 M86 8 q14 14 0 28" fill="none" stroke="#ffd166" stroke-width="3" stroke-linecap="round" class="wave"/>';
PR.mailSack='<path d="M24 30 Q16 60 20 86 Q50 96 80 86 Q84 60 76 30Z" fill="#c9b27a" stroke="#8a7440" stroke-width="3"/><path d="M24 30 Q50 22 76 30 L72 22 Q50 14 28 22Z" fill="#b39a62" stroke="#8a7440" stroke-width="2.4"/><path d="M26 28 Q50 36 74 28" fill="none" stroke="#6b4a2a" stroke-width="3.5" stroke-linecap="round"/><rect x="36" y="48" width="28" height="20" rx="3" fill="#d62828" stroke="#8f1d1d" stroke-width="2"/>'+tx(50,62,10,'POST','#fff6dc')+'<g fill="#fff6dc" stroke="#c9b98a" stroke-width="1.6"><rect x="58" y="2" width="30" height="20" transform="rotate(14 73 12)"/></g><path d="M60 8 L73 16 L86 8" fill="none" stroke="#c9b98a" stroke-width="1.6" transform="rotate(14 73 12)"/>';
PR.newspaper='<g transform="rotate(-12 50 50)"><rect x="20" y="30" width="62" height="40" rx="4" fill="#f4efe0" stroke="#c9bfa4" stroke-width="3"/><rect x="14" y="26" width="12" height="48" rx="6" fill="#e8dfc6" stroke="#c9bfa4" stroke-width="2.4"/><rect x="30" y="36" width="44" height="8" fill="#2b2b34"/><path d="M30 52 h18 M30 60 h18 M54 52 h20 M54 60 h20" stroke="#8a7a60" stroke-width="2.6" stroke-linecap="round"/><rect x="62" y="48" width="12" height="14" fill="#bfe6ff" opacity=".0"/></g><path d="M22 76 Q50 90 82 70" fill="none" stroke="#6b4a2a" stroke-width="3" stroke-linecap="round"/><g fill="#2a9d6f"><path d="M70 84 Q84 76 90 86 Q80 92 70 84Z"/></g><path d="M80 12 l3 8 l8 1 l-6 5 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -5 l8 -1z" fill="#ffd166" stroke="#e29b2c" stroke-width="1.6"/>';

/* ---- gadgets: one picture per chapter ---- */
/* World 1: The Market of Signs */
PR['two-tray-sorter']='<rect x="6" y="46" width="40" height="40" rx="5" fill="#3a86ff" stroke="#1d4fa0" stroke-width="3"/><rect x="54" y="46" width="40" height="40" rx="5" fill="#f2b134" stroke="#c98a22" stroke-width="3"/><rect x="12" y="52" width="28" height="28" rx="3" fill="#a8c6f4"/><rect x="60" y="52" width="28" height="28" rx="3" fill="#ffe0a0"/>'+tx(26,72,18,'N','#1d4fa0')+tx(74,72,18,'V','#8a5a10')+'<g stroke-width="1.4" stroke="#8a6a3c"><rect x="10" y="20" width="22" height="12" rx="2" fill="#fffdf6" transform="rotate(-8 21 26)"/><rect x="66" y="16" width="22" height="12" rx="2" fill="#fffdf6" transform="rotate(8 77 22)"/></g><path d="M32 36 L26 44 M66 30 L72 40" stroke="#6b4a2a" stroke-width="2.4" stroke-linecap="round"/>';
PR['picture-brush']='<rect x="10" y="40" width="52" height="46" rx="4" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M14 80 L30 58 L40 70 L48 60 L58 80Z" fill="#2a9d6f"/><circle cx="46" cy="52" r="6" fill="#ffd23f"/><g transform="rotate(38 74 40)"><rect x="70" y="2" width="9" height="46" rx="4.5" fill="#a8683a" stroke="#6b4426" stroke-width="2"/><rect x="69" y="46" width="11" height="8" fill="#c9c3c7" stroke="#8e9aa6" stroke-width="1.6"/><path d="M69 54 H80 L82 70 Q74.5 76 67 70Z" fill="#e63946" stroke="#a8202c" stroke-width="1.6"/></g><path d="M62 90 Q74 78 92 86" fill="none" stroke="#e63946" stroke-width="5" stroke-linecap="round"/>';
PR['full-stop-stamp']='<rect x="36" y="10" width="28" height="34" rx="12" fill="#c98a4f" stroke="#6b4426" stroke-width="3"/><rect x="28" y="42" width="44" height="22" rx="4" fill="#8a5530" stroke="#5a3a22" stroke-width="3"/><rect x="22" y="62" width="56" height="8" rx="2" fill="#2b2b34"/><rect x="14" y="74" width="72" height="18" rx="3" fill="#fffdf6" stroke="#cfc6b0" stroke-width="2"/><circle cx="50" cy="83" r="6" fill="#d62828"/><path d="M20 82 h14 M66 82 h14" stroke="#c9bfa4" stroke-width="2.4" stroke-linecap="round"/>';
PR['capital-stencil']='<rect x="8" y="12" width="84" height="76" rx="6" fill="#f2b134" stroke="#c98a22" stroke-width="3.5"/><path d="M26 74 L40 28 H48 L62 74 H53 L50 64 H38 L35 74Z M40 56 H48 L44 42Z" fill="#fffdf6" fill-rule="evenodd" stroke="#8a5a10" stroke-width="2"/><path d="M68 62 q0 -10 10 -10 q10 0 10 10 v12 h-6 v-3 q-3 4 -8 4 q-6 0 -6 -6 q0 -6 8 -7 l6 -1 q0 -5 -4 -5 q-4 0 -4 4Z" fill="#fffdf6" stroke="#8a5a10" stroke-width="1.6" transform="translate(-8 0) scale(.9)"/><circle cx="16" cy="20" r="2.6" fill="#c98a22"/><circle cx="84" cy="80" r="2.6" fill="#c98a22"/>';
PR['sound-alike-spectacles']='<circle cx="30" cy="46" r="20" fill="#cfe9f6" opacity=".85" stroke="#6b4a2a" stroke-width="5"/><circle cx="70" cy="46" r="20" fill="#cfe9f6" opacity=".85" stroke="#6b4a2a" stroke-width="5"/><path d="M50 44 Q50 38 50 44" stroke="#6b4a2a" stroke-width="5"/><path d="M46 42 Q50 36 54 42" fill="none" stroke="#6b4a2a" stroke-width="5"/><path d="M10 44 L2 40 M90 44 L98 40" stroke="#6b4a2a" stroke-width="4" stroke-linecap="round"/>'+tx(30,51,15,'sea','#2e6ea8')+tx(70,51,15,'see','#2e6ea8')+'<path d="M20 36 q6 -8 14 -8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/><path d="M26 84 q4 8 8 0 t8 0 M58 84 q4 8 8 0 t8 0" fill="none" stroke="#8fb8d0" stroke-width="3" stroke-linecap="round"/>';
PR['yesterday-key']='<circle cx="30" cy="34" r="24" fill="#e0b82a" stroke="#b78a1a" stroke-width="4"/><circle cx="30" cy="34" r="17" fill="#fff6dc" stroke="#b78a1a" stroke-width="2.4"/><path d="M30 22 V34 L22 40" stroke="#2b1d16" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M14 18 Q8 26 12 34 M12 34 L8 28 M12 34 L18 31" fill="none" stroke="#e63946" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="48" y="30" width="46" height="9" rx="3" fill="#e0b82a" stroke="#b78a1a" stroke-width="3"/><rect x="74" y="38" width="8" height="14" fill="#e0b82a" stroke="#b78a1a" stroke-width="2.4"/><rect x="86" y="38" width="8" height="10" fill="#e0b82a" stroke="#b78a1a" stroke-width="2.4"/>';
/* World 2: Radio Lafzabad */
PR['end-mark-dial']='<circle cx="50" cy="52" r="42" fill="#2b2b34" stroke="#8e9aa6" stroke-width="4"/><circle cx="50" cy="52" r="33" fill="#f6efe0"/><g font-family="'+FONT+'" font-weight="700" text-anchor="middle" fill="#2b1d16"><text x="50" y="30" font-size="20">!</text><text x="24" y="68" font-size="22">.</text><text x="76" y="68" font-size="20">?</text></g><path d="M50 52 L64 36" stroke="#d62828" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="52" r="5" fill="#6b7480"/><circle cx="50" cy="92" r="0" fill="none"/>';
PR['comma-clip']='<path d="M30 10 H84 V86 H30Z" fill="#fffdf6" stroke="#cfc6b0" stroke-width="3"/><path d="M40 28 h34 M40 40 h28 M40 52 h34 M40 64 h22" stroke="#c9b98a" stroke-width="3" stroke-linecap="round"/><path d="M12 20 H44 V40 Q44 52 28 52 H12Z" fill="#2b2b34" stroke="#111" stroke-width="2"/><path d="M16 22 V50 M40 22 V40" stroke="#6b7480" stroke-width="2"/><path d="M14 12 V2 M42 12 V2" stroke="#8e9aa6" stroke-width="4" stroke-linecap="round"/><path d="M62 70 q10 0 8 12 q-2 8 -10 10 q4 -6 -2 -8 q-4 -8 4 -14Z" fill="#d62828" stroke="#8f1d1d" stroke-width="1.6"/>';
PR['joining-hook']='<path d="M50 6 V44 Q50 62 34 62 Q18 62 18 48" fill="none" stroke="#8e9aa6" stroke-width="8" stroke-linecap="round"/><path d="M50 6 V44 Q50 62 34 62 Q18 62 18 48" fill="none" stroke="#c9d2da" stroke-width="3" stroke-linecap="round"/><ellipse cx="62" cy="74" rx="14" ry="9" fill="none" stroke="#e63946" stroke-width="5"/><ellipse cx="82" cy="74" rx="14" ry="9" fill="none" stroke="#3a86ff" stroke-width="5"/><ellipse cx="22" cy="74" rx="14" ry="9" fill="none" stroke="#2a9d6f" stroke-width="5"/><circle cx="50" cy="6" r="4" fill="#8e9aa6"/>';
PR['speech-mark-pegs']='<path d="M4 30 Q50 48 96 30" fill="none" stroke="#6b4a2a" stroke-width="3"/><rect x="22" y="38" width="56" height="42" fill="#fffdf6" stroke="#cfc6b0" stroke-width="2.4" transform="rotate(-3 50 59)"/><path d="M32 50 q4 0 4 5 q0 5 -5 8 M46 50 q4 0 4 5 q0 5 -5 8" fill="none" stroke="#3a86ff" stroke-width="4" stroke-linecap="round" transform="rotate(-3 50 59)"/><path d="M58 66 h14 M58 72 h12" stroke="#c9b98a" stroke-width="3" stroke-linecap="round"/><g><rect x="18" y="26" width="9" height="20" rx="3" fill="#e63946" stroke="#a8202c" stroke-width="2"/><rect x="72" y="28" width="9" height="20" rx="3" fill="#ffd23f" stroke="#c99a00" stroke-width="2"/></g>';
PR['golden-microphone']='<rect x="34" y="6" width="32" height="46" rx="16" fill="#ffd166" stroke="#c98a22" stroke-width="4"/><path d="M40 16 h20 M40 25 h20 M40 34 h20" stroke="#c98a22" stroke-width="2.6" stroke-linecap="round"/><path d="M26 36 Q26 66 50 66 Q74 66 74 36" fill="none" stroke="#c98a22" stroke-width="5" stroke-linecap="round"/><path d="M50 66 V82 M34 90 H66" stroke="#c98a22" stroke-width="5" stroke-linecap="round"/><path d="M40 12 Q38 24 42 36" stroke="#fff6dc" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/><g stroke="#ffd166" stroke-width="3" stroke-linecap="round"><path d="M14 14 l7 5 M86 14 l-7 5 M10 40 h8 M90 40 h-8"/></g>';
/* World 3: The Hill Post */
PR['address-lens']='<rect x="8" y="46" width="64" height="44" rx="3" fill="#f6efe0" stroke="#c9b98a" stroke-width="3"/><path d="M8 46 L40 70 L72 46" fill="none" stroke="#c9b98a" stroke-width="2.4"/><path d="M40 78 h26 M44 84 h22" stroke="#8a6a4a" stroke-width="2.6" stroke-linecap="round"/><rect x="54" y="50" width="14" height="12" fill="#d62828" opacity=".85"/><circle cx="58" cy="34" r="26" fill="#e4f3fb" opacity=".6" stroke="#aa6b3a" stroke-width="6"/><path d="M76 52 L94 74" stroke="#6b4a2a" stroke-width="9" stroke-linecap="round"/><path d="M44 24 q6 -8 16 -8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>';
PR['between-the-lines-ruler']='<path d="M8 26 H92 M8 34 H80" stroke="#8a6a4a" stroke-width="3.4" stroke-linecap="round"/><path d="M8 76 H88 M8 84 H72" stroke="#8a6a4a" stroke-width="3.4" stroke-linecap="round"/><rect x="4" y="42" width="92" height="26" rx="4" fill="#f2d27a" stroke="#b78a1a" stroke-width="3"/><g stroke="#6b4a2a" stroke-width="2.4" stroke-linecap="round"><path d="M16 42 v9 M28 42 v6 M40 42 v9 M52 42 v6 M64 42 v9 M76 42 v6 M88 42 v9"/></g>'+tx(50,64,15,'?','#d62828')+'<ellipse cx="78" cy="14" rx="9" ry="6" fill="#fff" stroke="#6b4a2a" stroke-width="2"/><circle cx="78" cy="14" r="3.4" fill="#2b1d16"/>';
PR['fact-or-opinion-scales']='<rect x="30" y="88" width="40" height="7" rx="3" fill="#6b7480"/><rect x="47" y="30" width="6" height="60" fill="#8e9aa6"/><rect x="12" y="27" width="76" height="6" rx="3" fill="#c98a22" transform="rotate(-6 50 30)"/><path d="M14 38 L6 62 M14 38 L24 62 M86 28 L78 52 M86 28 L96 52" fill="none" stroke="#8a6a4a" stroke-width="2"/><path d="M4 62 Q15 74 26 62Z" fill="#aab4bd" stroke="#6b7480" stroke-width="2.4"/><path d="M76 52 Q87 64 98 52Z" fill="#aab4bd" stroke="#6b7480" stroke-width="2.4"/><path d="M9 56 l4 4 l8 -9" fill="none" stroke="#2a9d6f" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M87 44 q-6 -5 -3 -9 q3 -3 6 1 q3 -4 6 -1 q3 4 -3 9Z" fill="#e63946"/><circle cx="50" cy="30" r="5" fill="#e63946"/>';
PR['shade-card']='<rect x="14" y="8" width="72" height="84" rx="6" fill="#fffdf6" stroke="#cfc6b0" stroke-width="3"/><rect x="22" y="16" width="56" height="14" fill="#cfe5fb"/><rect x="22" y="30" width="56" height="14" fill="#8fc0f0"/><rect x="22" y="44" width="56" height="14" fill="#4a90e0"/><rect x="22" y="58" width="56" height="14" fill="#1f5fb0"/><circle cx="50" cy="82" r="4" fill="none" stroke="#cfc6b0" stroke-width="2"/><path d="M82 20 l8 6 M82 36 l10 2 M82 52 l10 -2 M82 66 l8 -6" stroke="#8a6a4a" stroke-width="2.4" stroke-linecap="round"/>';
PR['story-spice-tin']='<ellipse cx="50" cy="26" rx="30" ry="9" fill="#c9c3c7" stroke="#8e9aa6" stroke-width="3"/><path d="M20 26 V80 Q20 92 50 92 Q80 92 80 80 V26 Q80 36 50 36 Q20 36 20 26Z" fill="#e63946" stroke="#a8202c" stroke-width="3"/><rect x="26" y="48" width="48" height="26" rx="4" fill="#fff6dc"/><path d="M50 52 l4 9 l10 1 l-8 6 l3 9 l-9 -5 l-9 5 l3 -9 l-8 -6 l10 -1z" fill="#ffd166" stroke="#e29b2c" stroke-width="1.6" transform="translate(0 -3) scale(.9) translate(5 4)"/><g fill="#f4a261"><circle cx="38" cy="10" r="2.4"/><circle cx="50" cy="4" r="2"/><circle cx="62" cy="10" r="2.4"/><circle cx="56" cy="14" r="1.6"/></g>';
PR['topic-sentence-pin']='<rect x="14" y="20" width="62" height="70" fill="#fffdf6" stroke="#cfc6b0" stroke-width="3" transform="rotate(-4 45 55)"/><path d="M24 40 h42" stroke="#d62828" stroke-width="4" stroke-linecap="round" transform="rotate(-4 45 55)"/><path d="M24 54 h40 M24 64 h34 M24 74 h38" stroke="#c9b98a" stroke-width="3" stroke-linecap="round" transform="rotate(-4 45 55)"/><circle cx="62" cy="18" r="11" fill="#3a86ff" stroke="#1d4fa0" stroke-width="3"/><circle cx="59" cy="15" r="3.4" fill="#a8c6f4"/><path d="M66 28 L80 56" stroke="#8e9aa6" stroke-width="4" stroke-linecap="round"/>';
/* World 4: The Fair Paper */
PR['paragraph-paperweight']='<rect x="8" y="64" width="84" height="26" rx="3" fill="#fffdf6" stroke="#cfc6b0" stroke-width="2.4"/><path d="M16 74 h68 M16 82 h50" stroke="#c9b98a" stroke-width="2.4" stroke-linecap="round"/><path d="M18 72 Q18 18 50 18 Q82 18 82 72Z" fill="#bfe6ff" opacity=".8" stroke="#6fa8c9" stroke-width="3.5"/><path d="M52 32 V62 M52 32 H44 Q36 32 36 40 Q36 48 44 48 H52 M60 32 V62" fill="none" stroke="#3a6fa8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 34 Q32 24 42 22" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>';
PR['three-arch-bridge']='<path d="M0 78 Q50 90 100 78 V100 H0Z" fill="#8fd0f5" opacity=".7"/><rect x="4" y="26" width="92" height="14" rx="3" fill="#c9b08a" stroke="#8a7440" stroke-width="3"/><path d="M8 40 V76 H32 V52 Q20 38 8 40Z" fill="#c9b08a" stroke="#8a7440" stroke-width="3" stroke-linejoin="round" opacity="0"/><path d="M6 40 V76 M94 40 V76" stroke="#8a7440" stroke-width="3"/><g fill="#8fd0f5" stroke="#8a7440" stroke-width="3"><path d="M10 76 V62 Q10 48 22 48 Q34 48 34 62 V76Z"/><path d="M38 76 V62 Q38 48 50 48 Q62 48 62 62 V76Z"/><path d="M66 76 V62 Q66 48 78 48 Q90 48 90 62 V76Z"/></g><path d="M4 26 V16 M96 26 V16 M4 20 H96" stroke="#8a7440" stroke-width="3" stroke-linecap="round"/>';
PR['five-sense-fan']='<g transform="translate(50 84)"><g stroke="#fff6dc" stroke-width="2"><path d="M0 0 L-40 -32 A52 52 0 0 1 -24 -48Z" fill="#e63946"/><path d="M0 0 L-24 -48 A52 52 0 0 1 0 -52Z" fill="#f2b134"/><path d="M0 0 L0 -52 A52 52 0 0 1 24 -48Z" fill="#2a9d6f"/><path d="M0 0 L24 -48 A52 52 0 0 1 40 -32Z" fill="#3a86ff"/><path d="M0 0 L40 -32 A52 52 0 0 1 50 -14Z" fill="#8338ec"/></g><circle cx="0" cy="0" r="6" fill="#8a5530"/></g><g fill="#fff6dc"><ellipse cx="22" cy="42" rx="5" ry="3"/><circle cx="35" cy="30" r="2.4"/><path d="M50 22 l2 6 l-4 0Z"/><circle cx="64" cy="28" r="3.4"/><path d="M76 40 h6 v4 h-6Z"/></g>';
PR['two-hat-stand']='<path d="M50 28 V88" stroke="#6b4426" stroke-width="6" stroke-linecap="round"/><path d="M30 92 H70" stroke="#6b4426" stroke-width="7" stroke-linecap="round"/><path d="M50 40 Q34 38 26 30 M50 40 Q66 38 74 30" fill="none" stroke="#6b4426" stroke-width="4" stroke-linecap="round"/><rect x="34" y="4" width="22" height="20" rx="2" fill="#2b2b34"/><rect x="28" y="22" width="34" height="6" rx="3" fill="#2b2b34"/><rect x="34" y="16" width="22" height="4" fill="#d62828"/><path d="M62 28 Q62 12 80 12 Q96 12 96 28Z" fill="#3a86ff" stroke="#1d4fa0" stroke-width="2.4"/><path d="M62 28 H100 L92 32 H62Z" fill="#1d4fa0"/>';
PR['persuade-o-meter']='<path d="M8 70 A42 42 0 0 1 92 70Z" fill="#fffdf6" stroke="#8a6a4a" stroke-width="4"/><path d="M14 68 A36 36 0 0 1 32 36" fill="none" stroke="#e63946" stroke-width="9"/><path d="M32 36 A36 36 0 0 1 68 36" fill="none" stroke="#f2b134" stroke-width="9"/><path d="M68 36 A36 36 0 0 1 86 68" fill="none" stroke="#2a9d6f" stroke-width="9"/><path d="M50 70 L74 40" stroke="#2b1d16" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="70" r="6" fill="#6b7480"/><rect x="14" y="76" width="72" height="14" rx="4" fill="#3a86ff"/>'+tx(50,87,12,'10','#fff6dc')+'<path d="M82 14 l8 -6 M88 24 l10 -2" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>';
PR['green-pen']='<g transform="rotate(-38 50 52)"><rect x="40" y="6" width="20" height="62" rx="8" fill="#2a9d6f" stroke="#1d7a53" stroke-width="3"/><rect x="40" y="20" width="20" height="6" fill="#1d7a53"/><rect x="62" y="10" width="4" height="30" rx="2" fill="#8e9aa6"/><path d="M42 68 H58 L50 92Z" fill="#c9c3c7" stroke="#8e9aa6" stroke-width="2.4" stroke-linejoin="round"/><path d="M47 84 L50 92 L53 84Z" fill="#2a9d6f"/></g><path d="M62 86 l8 8 l20 -24" fill="none" stroke="#2a9d6f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
})();
