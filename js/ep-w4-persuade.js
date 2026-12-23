/* World 4 "The Fair Paper", chapter 5: Make Them Want to Come (w4-persuade). Canvas toy: the Persuade-o-Meter (reason, fact, question, call to act, rude remark). Say Time. Friday: note 5 and Rani's poster. */
(function(){
PL.word({id:'persuade',w:'persuade',say:'per-SWAYD',room:'4.5',mean:'To make someone want to do or believe something.',ex:'Rani\'s poster will persuade the whole bazaar to come.',root:'from Latin "persuadere"',ur:'قائل کرنا'});
PL.word({id:'reason',w:'reason',say:'REE-zun',room:'4.5',mean:'Why something is true, or why someone should do it.',ex:'Rayyan gave a reason: "Come, because there are kites."',ur:'وجہ'});

NEXT.concept({id:'pers-parts',name:'Reasons, facts and a call to act',world:'w4',room:'4.5',sum:'To persuade, I give good reasons with "because", a true fact and a call to act.',home:'Say Time: say a 3-sentence pitch to bring someone to the fair, with "because" and a call to act. Check: 1) a reason with "because" 2) a call to act 3) polite, no rude remarks 4) slow and clear.',dinner:'Listen for: a reason with "because", a call to act, polite words, a slow, clear voice. Say one thing you liked using those words. Then swap: you give a pitch, they check you with the same list.'});
NEXT.concept({id:'pers-polite',name:'Polite and true',world:'w4',room:'4.5',sum:'Persuading stays polite and true: rude remarks and made-up facts push readers away.',dinner:'Which would make you go: "Come, the bread is fresh!" or "Other shops are dirty!"? Why?',home:'Find a poster or sign that asks you to do something. What reason does it give?'});

NEXT.misc({id:'pers-loud',c:'pers-parts',kid:'Shouting does not change minds; reasons do.',parent:'Children often think that a bigger, louder message must be more persuasive, so they reach for capitals and shouting.',talk:'Ask: which would you follow, a shout of "COME" or "Come, because there is a kite contest"? Why?'});
NEXT.misc({id:'pers-rude',c:'pers-polite',kid:'Rude remarks push readers away; stay polite.',parent:'Children may think that putting other things down makes their own look better.',talk:'Ask: if a shop said "Other shops are dirty", would you want to go there? Why not?'});
NEXT.misc({id:'pers-noreason',c:'pers-parts',kid:'Tell them WHY, with "because".',parent:'Children often write a bare order such as "Come!" and expect it to work on its own.',talk:'Ask: why should a friend come to your party? Say it with "because".'});
NEXT.misc({id:'pers-lie',c:'pers-polite',kid:'Persuade with true reasons and facts, not made-up ones.',parent:'Children may think that a bigger claim, even a made-up one, is more exciting and so more persuasive.',talk:'Ask: what happens if someone comes for an elephant and finds none? Would they trust the next poster?'});
NEXT.misc({id:'pers-more',c:'pers-polite',kid:'Not every part helps: the rude remark takes 3 away.',parent:'Children may think that every extra part makes a message stronger, even a rude one.',talk:'Ask: does a rude remark make a poster better or worse? How did the meter show it?'});
NEXT.misc({id:'pers-noask',c:'pers-parts',kid:'End by telling them what to do: Come on Saturday!',parent:'Children may think that readers will act by themselves once they know the facts.',talk:'Ask: what is the difference between "There is a kite contest" and "Come to the kite contest on Saturday"?'});

NEXT.episode({
  id:'w4-persuade',title:'Make Them Want to Come',world:'w4',room:'4.5',age:'10+',scene:'fair',guest:'rani',
  concepts:['pers-parts','pers-polite'],words:['persuade','reason'],
  hook:[
    {who:'narrator',say:'Friday afternoon at the fair ground. The stalls are half built. The Ferris wheel turns slowly in a test.'},
    {who:'rani',face:'worry',holds:{rani:'newspaper'},say:'COME. FAIR. SATURDAY. I am not a writer. Is it enough?'},
    {who:'rayyan',face:'cheer',say:'Make it BIGGER! Capitals! Shout it from the top of the Ferris wheel!'},
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},faces:{rani:'smug'},say:'Note 5 came this morning: "Use your loudest cheer on Saturday, because someone special has earned it."'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'That note does not shout. It gives a reason with "because" and it asks us to do something.'},
    {who:'rani',face:'happy',say:'I also want to say: come and meet the bakers!'},
    {who:'kaghaz',face:'happy',say:'Meat? I only eat hay.'},
    {who:'inaya',face:'happy',say:'Meet, Kaghaz: m-e-e-t, to see someone. Meat, m-e-a-t, is food. It is not for goats.'},
    {who:'mehru',face:'think',say:'Which parts make a reader WANT to come?'}
  ],
  predict:{q:'How can Rani\'s poster make more people want to come?',c:'pers-parts',truth:'reasons',opts:[
    {k:'reasons',label:'Give reasons and ask them',icon:'<svg viewBox="0 0 100 100"><rect x="12" y="16" width="76" height="46" rx="10" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M30 62 L26 84 L52 62Z" fill="#fff6dc" stroke="#8a5530" stroke-width="4" stroke-linejoin="round"/><path d="M26 32 H74 M26 46 H62" stroke="#2a9d6f" stroke-width="6" stroke-linecap="round"/></svg>'},
    {k:'loud',label:'Write it bigger and louder',icon:'<svg viewBox="0 0 100 100"><text x="50" y="60" font-size="32" font-weight="900" text-anchor="middle" fill="#e63946">COME</text><path d="M14 28 L26 38 M86 28 L74 38 M10 66 L24 62 M90 66 L76 62" stroke="#8a5530" stroke-width="5" stroke-linecap="round"/></svg>',m:'pers-loud'},
    {k:'rude',label:'Say other fairs are rubbish',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34" fill="#ffe3e0" stroke="#b3261e" stroke-width="5"/><path d="M34 64 Q50 46 66 64" fill="none" stroke="#b3261e" stroke-width="6" stroke-linecap="round"/><circle cx="38" cy="42" r="4.5" fill="#b3261e"/><circle cx="62" cy="42" r="4.5" fill="#b3261e"/></svg>',m:'pers-rude'}]},
  toyTip:'Add one part at a time and watch the meter.',
  toy:function(api){
    var S=api.state,INK='#3b2a1a',MUTE='#6b5a48',RED='#e63946',YEL='#f2b134',GRN='#2a9d6f',DK=['#b3261e','#a85f00','#1f7a3a'];
    var CX=413,CY=150,R=72,PEOPLE=['#e2574c','#3a86ff','#f2b134','#2a9d6f','#9b5de5','#ff8c1a','#e63946','#3a86ff','#2a9d6f','#f2b134'];
    var P=[
      {id:'reason',lab:'Reason',val:3,line:'Come, because there are kites and music.',say:'A reason with "because"'},
      {id:'fact',lab:'Fact',val:2,line:'There are 12 stalls and a Ferris wheel.',say:'A true fact with a number'},
      {id:'question',lab:'Question',val:2,line:'Have you ever flown a kite by the stream?',say:'A question to the reader'},
      {id:'act',lab:'Call to act',val:3,line:'Come on Saturday!',say:'A call to act'},
      {id:'rude',lab:'Rude remark',val:-3,line:'Other fairs are rubbish.',say:'A rude remark'}];
    var CAPS=['Few will come.','Some will come.','Many will come.'];
    var i;
    S.on=[false,false,false,false,false];S.btn=[];S.presses=0;S.ranDone=false;S.t=0;S.nv=0;S.pa=[];
    for(i=0;i<10;i++)S.pa.push(0);
    function raw(){var n=0;P.forEach(function(p,k){if(S.on[k])n+=p.val;});return n;}
    function meter(){return clamp(raw(),0,10);}
    function zone(m){return m<=3?0:(m<=6?1:2);}
    function onList(){var o=[];P.forEach(function(p,k){if(S.on[k])o.push(p.id);});return o;}
    function label(k){
      var b=S.btn[k];if(!b)return;
      b.innerHTML=(S.on[k]?'\u2713 ':'+ ')+P[k].lab;
      if(b.setAttribute)b.setAttribute('aria-pressed',S.on[k]?'true':'false');
    }
    function tail(){return raw()<0?'The meter cannot go below 0, so it shows 0 out of 10.':'The meter shows '+meter()+' out of 10.';}
    /* ran() once: the meter reaches 10, or 4 part presses in total (backstop) */
    function check(){
      if(S.ranDone)return;
      if(meter()>=10||S.presses>=4){S.ranDone=true;api.ran({meter:meter(),on:onList()});}
    }
    function press(k){
      var p=P[k],before=raw(),msg;
      S.on[k]=!S.on[k];S.presses++;label(k);
      if(S.on[k]){
        if(p.val>0)msg=p.say+': plus '+p.val+'. '+(before<0?'The rude remark still pulls it down. ':'')+tail();
        else msg=p.say+': minus 3. People turn away. '+tail();
      }else{
        if(p.val>0)msg=p.lab+' taken away: minus '+p.val+'. '+tail();
        else if(before<0)msg='The rude remark is taken away. '+tail();
        else msg='The rude remark is taken away: plus 3 back. '+tail();
      }
      api.say(msg);check();
    }
    P.forEach(function(p,k){S.btn[k]=api.button('+ '+p.lab,function(){press(k);});});
    api.button('\u21BA Start again',function(){
      for(i=0;i<5;i++){S.on[i]=false;label(i);}
      api.say('Back to the plain poster. The meter shows 0 out of 10.');
    });
    api.onTick(function(dt){
      var m=meter(),k;
      S.t+=dt;S.nv+=(m-S.nv)*Math.min(1,dt*6);
      for(k=0;k<10;k++)S.pa[k]+=((k<m?1:0)-S.pa[k])*Math.min(1,dt*5);
    });
    function lines(text,w){
      var words=String(text).split(' '),out=[],line='';
      words.forEach(function(x){
        if(line&&ctx.measureText(line+' '+x).width>w){out.push(line);line=x;}else line=line?line+' '+x:x;
      });
      out.push(line);return out;
    }
    /* wrapped text, 17px; returns the y after the last line */
    function para(text,x,y,w,lh,col,align){
      var ls;ctx.font='700 17px Quicksand, sans-serif';ctx.fillStyle=col;ctx.textAlign=align||'left';
      ls=lines(text,w);ls.forEach(function(l,k){ctx.fillText(l,x,y+k*lh);});ctx.textAlign='left';
      return y+ls.length*lh;
    }
    function ang(v){return Math.PI+v/10*Math.PI;}
    function drawPoster(){
      var y,k;
      rr2(6,6,300,262,10);ctx.fillStyle='#fffaf0';ctx.fill();ctx.strokeStyle='#8a5530';ctx.lineWidth=3;ctx.stroke();
      dot(20,18,4,'#c25e00');dot(292,18,4,'#c25e00');
      txt('SPRING FAIR',156,40,26,'#c25e00','center','800');
      y=para('Saturday, 3 o\'clock to 8 o\'clock',156,64,276,19,INK,'center');
      y+=10;
      if(!S.on.some(function(v){return v;}))para('Press a button to add a line to the poster.',18,y+6,276,19,MUTE,'left');
      P.forEach(function(p,j){
        if(!S.on[j])return;
        y=para(p.line,18,y,276,19,j===4?DK[0]:INK,'left')+4;
      });
    }
    function drawDial(){
      var m=meter(),z=zone(Math.round(S.nv)),a=ang(clamp(S.nv,0,10)),v;
      rr2(312,6,202,262,10);ctx.fillStyle='#ffffff';ctx.fill();ctx.strokeStyle='#e1c9a0';ctx.lineWidth=3;ctx.stroke();
      txt('Persuade-o-Meter',CX,32,17,MUTE,'center','800');
      ctx.lineWidth=18;ctx.lineCap='butt';
      ctx.strokeStyle=RED;ctx.beginPath();ctx.arc(CX,CY,R,ang(0),ang(3.5));ctx.stroke();
      ctx.strokeStyle=YEL;ctx.beginPath();ctx.arc(CX,CY,R,ang(3.5),ang(6.5));ctx.stroke();
      ctx.strokeStyle=GRN;ctx.beginPath();ctx.arc(CX,CY,R,ang(6.5),ang(10));ctx.stroke();
      for(v=0;v<=10;v++)line2(CX+Math.cos(ang(v))*(R+11),CY+Math.sin(ang(v))*(R+11),CX+Math.cos(ang(v))*(R+17),CY+Math.sin(ang(v))*(R+17),'#8a7a6a',v%5===0?3:2);
      txt('0',CX-R,CY+26,17,MUTE,'center','700');txt('5',CX,CY-R-26,17,MUTE,'center','700');txt('10',CX+R,CY+26,17,MUTE,'center','700');
      line2(CX,CY,CX+Math.cos(a)*(R-8),CY+Math.sin(a)*(R-8),INK,5);
      circ(CX,CY,8,'#6b7480','#3b2a1a',2);
      txt(m+' out of 10',CX,CY+62,26,DK[zone(m)],'center','800');
      txt(CAPS[zone(m)],CX,CY+94,17,MUTE,'center','700');
    }
    function drawWheel(){
      var wx=474,wy=300,r=25,k,a;
      line2(wx,wy,wx-16,332,'#8a5530',3);line2(wx,wy,wx+16,332,'#8a5530',3);
      circ(wx,wy,r,null,'#8a5530',3);circ(wx,wy,r-9,null,'#c9a77a',2);
      for(k=0;k<8;k++){
        a=S.t*0.5+k*Math.PI/4;
        line2(wx,wy,wx+Math.cos(a)*r,wy+Math.sin(a)*r,'#c9a77a',2);
        dot(wx+Math.cos(a)*r,wy+Math.sin(a)*r,4.5,['#e63946','#ffd166','#3a86ff','#2a9d6f'][k%4]);
      }
      circ(wx,wy,4,'#8a5530');
    }
    api.onDraw(function(){
      var k,x,al,bob;
      ctx.fillStyle='#fff1d6';ctx.fillRect(0,0,520,340);
      drawPoster();drawDial();
      ctx.fillStyle='#d9ecc0';ctx.fillRect(0,332,520,8);
      txt('People on their way to the fair',10,292,17,MUTE,'left','700');
      drawWheel();
      for(k=0;k<10;k++){
        if(S.pa[k]<0.03)continue;
        x=16+(k*39+S.t*22)%392;
        al=S.pa[k]*clamp((x-10)/24,0,1)*clamp((408-x)/30,0,1);
        if(al<0.03)continue;
        bob=Math.abs(Math.sin(S.t*7+k))*2;
        ctx.globalAlpha=al;person(x,332-bob,PEOPLE[k],0.5);ctx.globalAlpha=1;
      }
    });
  },
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='reasons'?'You said give reasons and ask them. Right! Reasons and a clear ask make people want to come.':(E.pred==='loud'?'You said bigger and louder. A fair guess, but shouting tells people what to do, not why. Reasons work better.':'You said other fairs are rubbish. A fair guess, but rude remarks push readers away. The meter shows it.');}},
    {who:'mehru',face:'think',say:'To {{persuade}} is to make someone want to do something. Each {{reason}} with "because" tells them why.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Reason 3, fact 2, question 2, call to act 3: ten out of ten. The rude remark takes 3 away.'},
    {who:'rani',face:'happy',say:'No rude remarks. I like the other fairs. I just like ours a little more.'},
    {who:'rayyan',face:'cheer',holds:{rayyan:'wordjar'},say:'And the crowd goes wild! Not because we shouted. Because we gave reasons!'},
    {who:'kaghaz',face:'happy',say:'I would come for the carrots.'},
    {who:'rani',face:'happy',say:'There are no carrots.'},
    {who:'kaghaz',face:'think',say:'Then I need a reason.'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},say:'This poster gives reasons and stays polite. CHECKED! Rani, pin it on the fair gate.'},
    {who:'rayyan',face:'smug',say:'To persuade, I give good reasons and facts, ask the reader to act and stay polite.'}
  ],
  why:[
    {q:'But WHY not just shout "COME"?',a:'Shouting tells people what to do, but not why. A reason helps them choose to come.'},
    {q:'But WHY does the rude remark make the meter drop?',a:'Rude words make readers cross. People who feel cross do not want to come.'}
  ],
  turn:[
    {type:'teach',c:'pers-parts',q:'Kaghaz says: "Good reasons will bring people to the fair." Rayyan says shouting COME works better. Who is right?',opts:['Kaghaz: reasons help people choose to come',{t:'Rayyan: the louder, the more they come',m:'pers-loud'},{t:'Neither: say other fairs are rubbish',m:'pers-rude'}],a:0,why:'Shouting says what to do, not why. A good reason helps people choose. Rude words push them away.',hint:'Think of the meter. Which parts made it climb?'},
    {type:'fill',c:'pers-parts',q:'Tell readers WHY with the word ___.',bank:['because',{t:'COME',m:'pers-loud'},{t:'rubbish',m:'pers-rude'}],a:'because',why:'Because starts a reason. COME is only an order. Rubbish is a rude word.',hint:'Which word starts a reason?'},
    {c:'pers-polite',q:'Which line should Rani add to persuade readers?',opts:['There are 12 stalls to visit.',{t:'A real elephant will give rides!',m:'pers-lie'},{t:'FAIR. SATURDAY. COME. NOW.',m:'pers-loud'}],a:0,why:'There are 12 stalls, so it is true and gives a reason to come. There is no elephant. Persuading uses true facts.',hint:'Which line is true and gives a reason?'},
    {c:'pers-polite',q:'Why does the rude remark make the meter go DOWN?',opts:['Rude words push readers away',{t:'It does not: every part adds more',m:'pers-more'},{t:'Rude is fine if it is in capitals',m:'pers-loud'}],a:0,why:'Rude words make readers cross. Cross people do not come. That is why the rude remark takes 3 away.',hint:'Think of the little people walking to the fair. What made them turn away?'},
    {think:'Say Time! Say it aloud to a grown-up at home, or to a toy. Give a 3-sentence pitch to bring someone to the fair, with "because" and a call to act. Then tap Peek.',peek:'One way: "Come to the Spring Fair! You will love it because there are kites and music. Come on Saturday at 3 o\'clock!" Check yours: 1) a reason with "because"? 2) a call to act? 3) polite, no rude remarks? 4) slow and clear?',c:'pers-parts'},
    {type:'num',c:'pers-polite',hard:true,q:'All four good parts make the meter show 10. Then Rani adds the rude remark (minus 3). What does the meter show now?',a:7,unit:'out of 10',min:0,max:10,step:1,wrong:{'10':'pers-rude'},why:'The four good parts make 10. The rude remark takes 3 away. Then 10 minus 3 leaves 7.',hint:'Start at 10 and take 3 away.'},
    {c:'pers-parts',transfer:true,q:'A poster for a tree-planting day says only: "Trees are nice." What would persuade best?',opts:['Add a reason and "Come on Sunday!"',{t:'Nothing more: "Trees are nice." is enough',m:'pers-noreason'},{t:'Add a reason, but never ask them',m:'pers-noask'}],a:0,why:'A reason tells readers why trees matter. "Come on Sunday!" tells them what to do. Both parts help.',hint:'Which poster gives a reason AND asks people to act?'}
  ],
  more:[
    {c:'pers-parts',q:'Which line gives a reason to join the reading club?',opts:['Join, because you can borrow comics.',{t:'JOIN THE READING CLUB RIGHT NOW!',m:'pers-loud'},{t:'Join the reading club on Monday.',m:'pers-noreason'}],a:0,why:'"Because you can borrow comics" tells readers why. Shouting or giving a day does not.',hint:'Which line tells you WHY?'},
    {c:'pers-parts',q:'"Our park needs a bin because litter blows into the pond." Which last line is a call to act?',opts:[{t:'The pond is inside our park.',m:'pers-noask'},'Litter is not a nice thing.','Please sign our list today!'],a:2,why:'A call to act tells readers what to do: sign the list. The other lines do not ask for anything.',hint:'Which line asks the reader to do something?'},
    {c:'pers-polite',q:'The school play has 6 songs. Which poster line is polite and true?',opts:[{t:'Hear 100 songs and see a tiger!',m:'pers-lie'},'Come along and hear all 6 songs!',{t:'Only silly people will stay away!',m:'pers-rude'}],a:1,why:'There are 6 songs, so the line is true and kind. The others make things up or insult people.',hint:'Check what is true. Check what is kind.'},
    {c:'pers-polite',q:'Sara writes: "Come to our cake sale. Their sale is rubbish!" How can she make it better?',opts:[{t:'Keep it, as each extra line helps',m:'pers-more'},{t:'Say that their cakes made people ill',m:'pers-lie'},'Cut the rude part and give a true reason'],a:2,why:'Rude words push readers away. A true reason helps them choose to come.',hint:'Which part might make a reader cross?'}
  ],
  recall:[
    {type:'fill',c:'join-meaning',q:'The fair stays open late ___ the council said yes.',bank:['because',{t:'so',m:'join-becauseso'},{t:'but',m:'join-butnocontrast'}],a:'because',why:'The council saying yes is the reason the fair stays open late. Because gives the reason.',hint:'Which came first: the yes or the late opening?'},
    {c:'fo-signal',q:'On a poster, which word signals an opinion?',opts:['wonderful, it tells a feeling',{t:'12, because it is a number',m:'fo-number'},{t:'stalls, it is printed',m:'fo-written'}],a:0,why:'Wonderful tells how someone feels, so it signals an opinion. A number or a printed word does not.',hint:'Which word shows a feeling, not something we can count?'},
    {c:'fo-check',q:'"The fair has 12 stalls." Fact or opinion?',opts:['A fact: we can count them all',{t:'An opinion: I do not agree',m:'fo-agree'},{t:'Opinion, if it turns out wrong',m:'fo-trueonly'}],a:0,why:'We can count the stalls to check it. The fair does have 12, so it is a fact. Agreeing or not has nothing to do with it.',hint:'Can we check it by counting?'}
  ],
  gadget:{id:'persuade-o-meter',name:'Persuade-o-Meter',line:'It climbs for reasons, facts and polite asks. It drops when anyone is rude.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Say Time for tonight: a 3-sentence pitch to bring someone to the fair, with "because" and a call to act.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) a reason with "because", 2) a call to act, 3) polite, no rude remarks, 4) slow and clear. Then try it on someone!'},
    {who:'narrator',scene:'postOffice',say:'Saturday morning. The letterbox is empty: no sixth note.'},
    {who:'rayyan',face:'think',say:'Five notes, five perfect sentences and not one name.'},
    {who:'narrator',scene:'printRoom',say:'Rayyan\'s front-page draft hangs on the drying line, next to a stack of 200 blank pages.'},
    {who:'inaya',face:'think',say:'Before the press prints 200 copies, one last check.'}
  ],teaser:'The Green Pen check'}
});
})();
