/* World 3 "The Hill Post", chapter 4: Strong Words, Soft Words (w3-shades). Canvas toy: the Shade Card, a 4-step strength bar for eating words and saying words. Pen Time. Letter 4 goes home to house 16. */
(function(){
PL.word({id:'synonym',w:'synonym',say:'SIN-uh-nim',room:'3.4',mean:'A word that means nearly the same as another word.',ex:'Mehru Apa said that "large" is a synonym of "big".',root:'from Greek: syn = together, onyma = name',ur:'مترادف'});
PL.word({id:'shadeofmeaning',w:'shade of meaning',say:'SHAYD of MEE-ning',room:'3.4',mean:'How soft or strong a word is, next to a word like it.',ex:'Nibble and gobble both mean eat, but their shade of meaning is very different.',ur:'معنی کا فرق'});
PL.word({id:'devour',w:'devour',say:'dih-VOW-er',room:'3.4',mean:'To eat something up fast and hungrily.',ex:'After the match, Rayyan devoured three samosas in a flash.',ur:'ہڑپ کرنا'});

NEXT.concept({id:'shade-strength',name:'Soft words and strong words',world:'w3',room:'3.4',sum:'Words that mean nearly the same can be soft or strong, so I choose the one that fits.',home:'Pen Time: rewrite "Kaghaz ate the hay." twice, once softer and once stronger. Check: 1) a softer eating word 2) a stronger eating word 3) a capital letter and a full stop 4) each word fits.',dinner:'Ask them to read it aloud. Look for: a softer word, a stronger word, capital letters and full stops. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'shade-synonym',name:'A synonym means nearly the same',world:'w3',room:'3.4',sum:'A synonym means nearly the same as another word, never the opposite.',dinner:'Line up four walking words from slow to fast (stroll, walk, jog, sprint).',home:'Find two words that mean "big" and say which is stronger.'});

NEXT.misc({id:'shade-same',c:'shade-strength',kid:'Nearly the same: nibble and devour are both eating, but very different.',parent:'Children often think that words with a similar meaning are exactly the same.',talk:'Ask: "Nibble" and "gobble" both mean eat. Would you use them for the same carrot? Why not?'});
NEXT.misc({id:'shade-biggest',c:'shade-strength',kid:'Choose the word that fits: a sleeping baby needs a whisper.',parent:'Children often think that the strongest word is always the best one.',talk:'Ask: which word would you use to talk to a sleeping baby: whisper or roar? Why?'});
NEXT.misc({id:'shade-caps',c:'shade-strength',kid:'The word itself does the work: roar is strong in small letters.',parent:'Children may use capital letters or lots of exclamation marks to make a word strong.',talk:'Write "roar" in small letters. Is it still strong? What does the word do by itself?'});
NEXT.misc({id:'shade-opposite',c:'shade-synonym',kid:'Opposites mean different things; synonyms mean nearly the same.',parent:'Children often mix up synonym and opposite, because both are "partner" words.',talk:'Ask for a synonym of "big", then an opposite of "big". Which one means nearly the same?'});
NEXT.misc({id:'shade-order',c:'shade-strength',kid:'Nibble is tiny bites; gobble is big fast bites.',parent:'Children may put the words in the wrong order of strength, or not feel which is softer.',talk:'Line up stroll, walk, jog and sprint. Which is the softest? Which is the strongest?'});
NEXT.misc({id:'shade-longer',c:'shade-strength',kid:'Length does not decide: roar is short but strong.',parent:'Children may think that a longer word must be a stronger one.',talk:'Ask: which is stronger, "roar" or "whisper"? Which word is longer?'});

NEXT.episode({
  id:'w3-shades',title:'Strong Words, Soft Words',world:'w3',room:'3.4',age:'8+',scene:'sorting',
  concepts:['shade-strength','shade-synonym'],words:['synonym','shadeofmeaning','devour'],
  hook:[
    {who:'narrator',say:'Rain drums on the window. Inaya holds letter 4 under the lamp.'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'It starts: "Dear Saleem, your goat Badal visited our garden again."'},
    {who:'rayyan',face:'happy',say:'It goes on: "I did not whisper \'Shoo!\' I roared it."'},
    {who:'kaghaz',face:'happy',say:'I eight a carrot while I listened.'},
    {who:'inaya',face:'happy',say:'Ate, Kaghaz: a-t-e, what you did to that carrot stub. Eight is the number 8.'},
    {who:'rayyan',face:'smug',holds:{rayyan:'wordjar'},say:'Nibble, devour: both mean eat. Same thing!'},
    {who:'mehru',face:'think',say:'Do they? How much mint was left?'},
    {who:'inaya',face:'think',say:'Eating words, saying words: how strong is each one?'}
  ],
  predict:{q:'The goat "devoured" the mint. How much mint is left?',c:'shade-strength',truth:'none',opts:[
    {k:'none',label:'Hardly any',icon:'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="62" rx="40" ry="16" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><circle cx="38" cy="60" r="3" fill="#2a9d6f"/><circle cx="56" cy="65" r="2.5" fill="#2a9d6f"/><circle cx="64" cy="58" r="2" fill="#2a9d6f"/></svg>'},
    {k:'most',label:'Most of it: devour is gentle',icon:'<svg viewBox="0 0 100 100"><ellipse cx="50" cy="66" rx="40" ry="16" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><ellipse cx="36" cy="52" rx="13" ry="8" fill="#2a9d6f"/><ellipse cx="54" cy="46" rx="14" ry="9" fill="#3dbb83"/><ellipse cx="66" cy="56" rx="12" ry="8" fill="#2a9d6f"/><ellipse cx="48" cy="58" rx="13" ry="8" fill="#3dbb83"/></svg>',m:'shade-order'},
    {k:'same',label:'Same as nibble: they mean the same',icon:'<svg viewBox="0 0 100 100"><ellipse cx="26" cy="50" rx="16" ry="10" fill="#2a9d6f"/><ellipse cx="74" cy="50" rx="16" ry="10" fill="#2a9d6f"/><path d="M42 44 H58 M42 56 H58" stroke="#8a5530" stroke-width="6" stroke-linecap="round"/></svg>',m:'shade-same'}]},
  toyTip:'Slide from soft to strong. Watch Kaghaz and the carrot.',
  toy:function(api){
    var S=api.state,INK='#3b2a1a',MUTE='#6b5a48',COL=['#3a86ff','#2a9d6f','#ff9f43','#e63946'],NUM=['#ffffff','#ffffff',INK,'#ffffff'];
    var FR=[0.94,0.62,0.22,0],SPD=[2.2,4.5,10,16],AMP=[1.5,3,5,6],MOUTH=[3,5,8,9];
    var SETS=[
      {id:'eat',title:'Eating words',w:['nibble','eat','gobble','devour'],
       cap:['One tiny bite, very slowly.','Steady bites, one by one.','Big bites, very fast.','Gone in a flash, with crumbs.'],
       say:['Nibble: tiny, slow bites. Strength 1 of 4.','Eat: steady bites. Strength 2 of 4.','Gobble: big, fast bites. Strength 3 of 4.','Devour: gone in a flash, with crumbs. Strength 4 of 4.']},
      {id:'say',title:'Saying words',w:['whisper','say','shout','roar'],
       cap:['A tiny, quiet voice.','A normal, clear voice.','A big, loud voice.','The loudest voice of all.'],
       say:['Whisper: a tiny, quiet voice. Strength 1 of 4.','Say: a normal, clear voice. Strength 2 of 4.','Shout: a big, loud voice. Strength 3 of 4.','Roar: the loudest voice of all. Strength 4 of 4.']}];
    S.set=0;S.step=1;S.seen={1:1};S.presses=0;S.ranDone=false;S.t=0;S.fr=FR[0];
    function cur(){return SETS[S.set];}
    function speak(){api.say(cur().say[S.step-1]);}
    function mark(){S.seen[S.step]=1;}
    function allSeen(){return !!(S.seen[1]&&S.seen[2]&&S.seen[3]&&S.seen[4]);}
    /* ran() once: all 4 steps of one set shown since the last Switch or Start again, or 8 presses in total (backstop) */
    function check(){
      if(S.ranDone)return;
      if(allSeen()||S.presses>=8){S.ranDone=true;api.ran({set:cur().id,step:S.step});}
    }
    api.button('◀ Softer',function(){
      S.presses++;
      if(S.step>1){S.step--;mark();speak();}else api.say('That is the softest word in this set. Strength 1 of 4.');
      check();
    });
    api.button('Stronger ▶',function(){
      S.presses++;
      if(S.step<4){S.step++;mark();speak();}else api.say('That is the strongest word in this set. Strength 4 of 4.');
      check();
    });
    api.button('Switch: eat / say',function(){
      S.presses++;S.set=1-S.set;S.seen={};mark();speak();check();
    });
    api.button('↺ Start again',function(){
      S.presses++;S.set=0;S.step=1;S.seen={};mark();api.say('Back to nibble. Press Stronger to climb the card.');check();
    });
    api.onTick(function(dt){S.t+=dt;S.fr+=(FR[S.step-1]-S.fr)*Math.min(1,dt*5);});

    function drawGoat(hx,spd,amp,open){
      var hy=276+Math.sin(S.t*spd)*amp,o=open>0?Math.abs(Math.sin(S.t*spd*1.5))*open:0,k;
      ctx.fillStyle='rgba(60,40,20,.15)';ctx.beginPath();ctx.ellipse(hx-42,320,54,7,0,0,7);ctx.fill();
      ctx.fillStyle='#d9cfb8';
      [-76,-62,-26,-12].forEach(function(dx){ctx.fillRect(hx+dx,298,8,22);});
      ctx.fillStyle='#f8f3ea';ctx.strokeStyle='#8a7a6a';ctx.lineWidth=2;
      ctx.beginPath();ctx.ellipse(hx-42,292,40,22,0,0,7);ctx.fill();ctx.stroke();
      ctx.beginPath();ctx.moveTo(hx-80,284);ctx.lineTo(hx-92,274);ctx.lineTo(hx-84,292);ctx.closePath();ctx.fill();ctx.stroke();
      ctx.lineCap='round';line2(hx-24,286,hx-4,hy+4,'#f8f3ea',18);
      circ(hx,hy,16,'#f8f3ea','#8a7a6a',2);
      ctx.fillStyle='#f1e6d0';ctx.beginPath();ctx.ellipse(hx+12,hy+6,10,7,0,0,7);ctx.fill();
      ctx.fillStyle='#a0683c';ctx.beginPath();ctx.moveTo(hx-3,hy-14);ctx.lineTo(hx+3,hy-26);ctx.lineTo(hx+7,hy-13);ctx.closePath();ctx.fill();
      ctx.fillStyle='#e9dfc9';ctx.beginPath();ctx.ellipse(hx-10,hy-10,5,9,-0.6,0,7);ctx.fill();
      dot(hx+3,hy-3,2.6,'#2b1d16');
      if(o>1){ctx.fillStyle='#8a2f2f';ctx.beginPath();ctx.ellipse(hx+20,hy+8,4,o,0,0,7);ctx.fill();}
      ctx.fillStyle='#8a7a6a';ctx.beginPath();ctx.moveTo(hx+8,hy+14);ctx.lineTo(hx+14,hy+14);ctx.lineTo(hx+10,hy+22);ctx.closePath();ctx.fill();
      if(S.step>=3){
        for(k=0;k<3;k++)line2(hx-96-k*4,266+k*14,hx-96-k*4-(14+S.step*6),266+k*14,'#c9b38a',3);
      }
    }
    function drawCrumbs(hx){
      var n=S.step===4?8:(S.step===3?3:0),k,ph;
      for(k=0;k<n;k++){
        ph=(S.t*(S.step===4?2.6:1.6)+k*0.37)%1;
        ctx.globalAlpha=1-ph;
        dot(hx+24+ph*(S.step===4?60:34)+k*2,284+Math.sin(k*2.1)*8+ph*ph*30,2.5+(k%2),'#ff8c1a');
      }
      ctx.globalAlpha=1;
    }
    function drawEat(){
      var R=484,L=300,y=290,tip=R-L*S.fr,hx=tip-26,x;
      if(S.fr>0.03){
        ctx.fillStyle='#ff8c1a';ctx.strokeStyle='#c25e00';ctx.lineWidth=2;
        ctx.beginPath();ctx.moveTo(tip,y-4);ctx.lineTo(R,y-11);ctx.lineTo(R,y+11);ctx.lineTo(tip,y+4);ctx.closePath();ctx.fill();ctx.stroke();
        for(x=R-34;x>tip+8;x-=40)line2(x,y-6,x,y+6,'#c25e00',2);
        ctx.fillStyle='#2a9d6f';ctx.beginPath();ctx.moveTo(R,y);ctx.lineTo(R+22,y-12);ctx.lineTo(R+14,y);ctx.lineTo(R+22,y+12);ctx.closePath();ctx.fill();
      }
      drawGoat(hx,SPD[S.step-1],AMP[S.step-1],MOUTH[S.step-1]);
      drawCrumbs(hx);
    }
    function drawSay(){
      var s=S.step,mw=[6,9,13,17][s-1],mh=[2,6,11,15][s-1],pulse=0.75+0.25*Math.sin(S.t*(6+s*3)),k,i,h;
      circ(80,286,34,'#f2c9a0','#8a5530',3);
      dot(68,274,3.2,INK);dot(92,274,3.2,INK);
      ctx.fillStyle='#8a2f2f';ctx.beginPath();ctx.ellipse(80,300,mw,mh*pulse+1,0,0,7);ctx.fill();
      ctx.lineCap='round';
      for(k=1;k<=s;k++){
        ctx.globalAlpha=clamp(0.55+0.45*Math.sin(S.t*6-k*1.2),0.3,1);
        ctx.strokeStyle=COL[k-1];ctx.lineWidth=5;ctx.beginPath();ctx.arc(116,288,14+k*16,-0.55,0.55);ctx.stroke();
      }
      ctx.globalAlpha=1;
      txt('volume',270,254,17,MUTE,'left','700');
      for(i=0;i<4;i++){
        h=[22,42,62,82][i];
        rr2(270+i*52,326-h,36,h,6);
        if(i<s){ctx.fillStyle=COL[i];ctx.fill();}else{ctx.fillStyle='#efe3cc';ctx.fill();ctx.strokeStyle='#c9b38a';ctx.lineWidth=2;ctx.stroke();}
      }
    }
    api.onDraw(function(){
      var set=cur(),s=S.step,i,x,size,sh;
      ctx.fillStyle='#fff1d6';ctx.fillRect(0,0,520,340);
      txt(set.title,12,30,22,'#8a5530','left','800');
      txt('Shade Card',508,30,17,MUTE,'right','700');
      /* the word, huge in the middle: a say word grows with its strength (all small letters) */
      size=S.set===0?56:[38,50,62,74][s-1];
      sh=[0,0,1.5,3][s-1];x=260+Math.sin(S.t*50)*sh;
      txt(set.w[s-1],x+2,96+3,size,'#e3d3b0','center','800');
      txt(set.w[s-1],x,96,size,COL[s-1],'center','800');
      /* the 4-notch strength bar: every notch up to the step is lit */
      for(i=0;i<4;i++){
        x=24+i*120;
        rr2(x,i===s-1?108:112,112,30,8);
        if(i<s){ctx.fillStyle=COL[i];ctx.fill();}else{ctx.fillStyle='#efe3cc';ctx.fill();}
        ctx.strokeStyle=i===s-1?INK:'#c9b38a';ctx.lineWidth=i===s-1?4:2;ctx.stroke();
        txt(String(i+1),x+56,i===s-1?131:135,22,i<s?NUM[i]:'#a8946f','center','800');
        txt(set.w[i],x+56,166,17,i===s-1?INK:MUTE,'center',i===s-1?'800':'700');
      }
      txt('Strength '+s+' of 4',260,194,22,INK,'center','800');
      panel(8,202,504,130,'#ffffff','#e1c9a0');
      txt(set.cap[s-1],260,228,22,INK,'center','800');
      if(S.set===0)drawEat();else drawSay();
    });
  },
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='none'?'You said hardly any. Right! Devour means eaten up fast, so the mint is gone.':(E.pred==='most'?'You said most of it. A fair guess, but devour is strong, not gentle. Hardly any mint is left.':'You said the same as nibble. A fair guess, but they are different strengths. Devour leaves hardly any.');}},
    {who:'mehru',face:'think',say:'To {{devour}} is to eat something up fast and hungrily. Nibble, eat, gobble and devour are {{synonym|synonyms}}: words that mean nearly the same.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Each one has its own {{shadeofmeaning|shade of meaning}}: how soft or how strong it is.'},
    {who:'mehru',face:'happy',say:'Choose the one that fits. Whisper in the post office. Roar for a lion.'},
    {who:'rayyan',face:'cheer',holds:{rayyan:'wordjar'},say:'Nibble is a gentle forward defence. Devour is a six!'},
    {who:'inaya',face:'think',say:'On Daud Sahib\'s map, only house 16 has a goat shed. So letter 4 goes to Saleem at house 16.'},
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'CHECKED! Letter 4 is ready for the Hill Road.'},
    {who:'kaghaz',face:'worry',say:'Nobody look at my carrot. I am nibbling it. Very slowly.'},
    {who:'rayyan',face:'happy',say:'Words that mean nearly the same can be soft or strong, so I choose the one that fits.'}
  ],
  why:[
    {q:'But WHY not use the strongest word every time?',a:'Then nothing sounds special. A whisper fits a sleeping baby. A roar fits a lion.'},
    {q:'But WHY say devoured, not ate?',a:'Devoured shows the mint vanished fast. Ate does not tell us how much or how fast.'}
  ],
  turn:[
    {type:'teach',c:'shade-strength',q:'Kaghaz cannot decide. Do "nibble" and "devour" mean exactly the same, or not quite? Help him.',opts:['Not quite: devour is far stronger than nibble',{t:'Exactly the same: both words mean eat',m:'shade-same'},{t:'Not quite: nibble is the stronger one',m:'shade-order'}],a:0,why:'Both are eating, but nibble is tiny bites and devour is gone in a flash. Nearly the same, not exactly.',hint:'Think of the carrot: one tiny bite, or gone in a flash?'},
    {type:'fill',c:'shade-strength',q:'The baby is asleep, so please ___.',bank:['whisper',{t:'roar',m:'shade-biggest'},{t:'SHOUT',m:'shade-caps'}],a:'whisper',why:'A sleeping baby needs the softest voice. Roar is far too strong. Shout is loud too, and capital letters only make it look louder.',hint:'Which word is the softest, quietest one?'},
    {c:'shade-synonym',q:'Which word is a synonym of "big"?',opts:['large',{t:'small',m:'shade-opposite'},{t:'BIG!',m:'shade-caps'}],a:0,why:'"Large" means nearly the same as "big". "Small" is the opposite, and "BIG" in capitals is the same word, not a synonym.',hint:'A synonym means nearly the same, not the opposite.'},
    {c:'shade-strength',q:'Which word is the strongest: whisper, say, shout or roar?',opts:['roar, it is louder than shout',{t:'whisper, it is the longest',m:'shade-longer'},{t:'shout, louder than roar',m:'shade-order'}],a:0,why:'Roar is the strongest, so it is strength 4. Shout is softer, and length does not decide.',hint:'Think of the Shade Card: whisper is 1 and the strongest is 4.'},
    {think:'Pen Time! On paper, rewrite "Kaghaz ate the hay." twice: once softer and once stronger. Then tap Peek.',peek:'One way: "Kaghaz nibbled the hay." "Kaghaz gobbled the hay." Check yours: 1) a softer eating word? 2) a stronger eating word? 3) a capital letter and a full stop? 4) does each word fit?',c:'shade-strength'},
    {c:'shade-strength',transfer:true,q:'At the zoo: "The lion ___." Which word fits best?',opts:['roared, a lion is very loud',{t:'said: all say-words are the same',m:'shade-same'},{t:'whispered, it is a longer word',m:'shade-longer'}],a:0,why:'A lion is loud and strong, so "roared" fits. Say-words are not all the same.',hint:'Which word sounds like a lion?'}
  ],
  more:[
    {c:'shade-strength',q:'Mina is very hungry. She eats her roti in big, fast bites. Which line fits best?',opts:[{t:'She nibbled it, as that is eating',m:'shade-same'},'She gobbled it up in a moment',{t:'She nibbled it, the fastest word',m:'shade-order'}],a:1,why:'Gobble means big, fast bites. Nibble means tiny bites, so it does not fit.',hint:'Which word goes with big, fast bites?'},
    {c:'shade-strength',q:'Which list goes from the softest voice to the strongest?',opts:['whisper, say, shout',{t:'shout, say, whisper',m:'shade-order'},{t:'say, shout, whisper',m:'shade-longer'}],a:0,why:'A whisper is very soft, say is in the middle and a shout is strong. A long word need not be strong.',hint:'Say each word in the voice it means.'},
    {c:'shade-synonym',q:'"The shop was shut." Which word can take the place of "shut" and keep the meaning?',opts:[{t:'opened',m:'shade-opposite'},'closed','painted'],a:1,why:'Closed means nearly the same as shut, so it is a synonym. Opened is the opposite.',hint:'Look for a word that means nearly the same.'},
    {c:'shade-synonym',q:'Which pair of words are synonyms?',opts:[{t:'early and late',m:'shade-opposite'},'bread and bed','small and little'],a:2,why:'Small and little mean nearly the same. Early and late are opposites.',hint:'Which two words could swap places?'}
  ],
  recall:[
    {c:'adj-picture',q:'Which sentence paints the clearest picture?',opts:['The muddy goat sat down.',{t:'The muddy, tiny, red, old goat sat.',m:'adj-more'},{t:'The goat sat down.',m:'adj-nochange'}],a:0,why:'One good describing word paints a clear picture. Too many make it a muddle, and none paints nothing.',hint:'Which one is clear, not crowded and not empty?'},
    {c:'nv-verb',q:'In "Kaghaz devoured the carrot." which word is the verb (doing word)?',opts:['devoured, an action',{t:'carrot, it comes last',m:'nv-verbend'},{t:'Kaghaz, he does it',m:'nv-swap'}],a:0,why:'Devoured is what Kaghaz did, so it is the verb. A verb is not always last.',hint:'Which word tells what Kaghaz did?'},
    {type:'fill',c:'nv-noun',q:'The goat gobbled the ___.',bank:['hay',{t:'nibbled',m:'nv-swap'},'slowly'],a:'hay',why:'Hay is a thing, so it is a noun. "Nibbled" is a verb and "slowly" tells how.',hint:'Which word names a thing?'}
  ],
  gadget:{id:'shade-card',name:'Shade Card',line:'Four boxes from soft to strong. Kaghaz says carrots only come in devour.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: rewrite \'Kaghaz ate the hay.\' twice, once softer and once stronger.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) a softer eating word, 2) a stronger eating word, 3) a capital letter and a full stop. Then read it aloud!'},
    {who:'narrator',scene:'hillRoad',say:'At house 16 a man laughs at the letter. In the goat shed behind him, a goat nibbles, very softly.'},
    {who:'narrator',scene:'sorting',say:'Friday. Letter 5 is about our own bazaar. Kaghaz sniffs it: "Samosas."'},
    {who:'inaya',face:'think',say:'Listen to it. You can almost hear the bazaar.'}
  ],teaser:'How writers make you feel'}
});
})();
