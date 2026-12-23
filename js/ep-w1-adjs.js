/* World 1 "The Market of Signs", chapter 2: Paint It With Words (w1-adjs). Canvas toy: pick describing words and watch the picture change. Pen Time. */
(function(){
PL.word({id:'adjective',w:'adjective',say:'AJ-ik-tiv',room:'1.2',mean:'A describing word: it tells us more about a noun.',ex:'The Lafzabad fruit seller wrote "sweet mangoes": sweet is an adjective.',root:'From a Latin word meaning "added on".',ur:'صفت'});

NEXT.concept({id:'adj-describe',name:'Adjectives: describing words',world:'w1',room:'1.2',sum:'An adjective (describing word) tells us more about a noun, so the reader can see it. Tiny, muddy and sleepy describe, not just colours.',
  home:'Pen Time: write one sentence about a fruit with two describing words. Check: 1) a capital letter at the start 2) a full stop at the end 3) two describing words.',
  dinner:'Ask them to read it aloud to you. Look for: a capital letter, a full stop, two describing words. Say one thing you liked using those words ("Your describing word juicy made me see it"), then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'adj-picture',name:'Changing the picture',world:'w1',room:'1.2',sum:'Changing the describing word changes the picture in the reader\'s head. It can sit before the noun or after is or was: the rusk is crunchy.',
  home:'Draw "a tiny muddy goat", then "a tall sleepy goat". What changed?',
  dinner:'Describe one thing on the table with a describing word. Can everyone guess it?'});

NEXT.misc({id:'adj-isnoun',c:'adj-describe',kid:'Goat is the naming word; the describing word tells us what the goat is like.',parent:'Children often pick the noun when asked for the describing word.',talk:'Ask: in "the muddy goat", which word names it and which describes it?'});
NEXT.misc({id:'adj-isverb',c:'adj-describe',kid:'Sat tells what the goat did; a describing word tells what it is like.',parent:'Children often pick the doing word when asked for the describing word.',talk:'Ask: in "the sleepy goat sat", which word is what it does and which is what it is like?'});
NEXT.misc({id:'adj-colouronly',c:'adj-describe',kid:'Colours describe, and so do words like tiny, muddy and sleepy.',parent:'Children often think only colour words describe.',talk:'Ask: how many describing words can you find that are not colours?'});
NEXT.misc({id:'adj-more',c:'adj-picture',kid:'One or two well-chosen describing words paint a clearer picture than lots of them.',parent:'Children often think more describing words are always better.',talk:'Ask: which is clearer, "a big, big, big kite" or "a torn green kite"?'});
NEXT.misc({id:'adj-beforeonly',c:'adj-picture',kid:'A describing word can come after is or was too: the rusk is crunchy.',parent:'Children often only spot describing words that sit right before the noun.',talk:'Ask: in "The mango is ripe", which word describes the mango?'});
NEXT.misc({id:'adj-nochange',c:'adj-picture',kid:'Describing words change the picture in the reader\'s head.',parent:'Children often think describing words add nothing important.',talk:'Ask: how is "the goat" different from "the tiny muddy goat" in your head?'});

NEXT.episode({
  id:'w1-adjs',title:'Paint It With Words',world:'w1',room:'1.2',age:'8+',scene:'bazaar',
  concepts:['adj-describe','adj-picture'],words:['adjective'],
  hook:[
    {who:'narrator',say:'The fruit stall in the bazaar. Its sign says F ESH FRUIT. Rayyan is holding a card R, ready to patch it.'},
    {who:'kaghaz',face:'think',say:'Fesh fruit. Fish fruit?'},
    {who:'inaya',face:'happy',say:'Fresh, Kaghaz, with an R. Fresh means just picked. Rayyan, patch it in.'},
    {who:'narrator',say:'Rayyan glues in the R and Mehru stamps it CHECKED. But the fruit seller\'s notice says only: "The fruit is here." Shoppers walk past.'},
    {who:'inaya',face:'smug',say:'A riddle. I never name and I never do. I tell you which, and what kind too. What am I?'},
    {who:'kaghaz',face:'wow',say:'Look at the chalk picture on the wall: "The goat sat on the wall." Is that me?'},
    {who:'mehru',face:'think',say:'Let us read it again, slowly. Which goat? Which wall?'},
    {who:'rayyan',face:'think',say:'How do words make a reader SEE something?'}
  ],
  predict:{q:'Rayyan reads: "The goat sat on the wall." Can you picture WHICH goat?',c:'adj-picture',truth:'no',opts:[
    {k:'no',label:'No: the words do not tell us',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="10" fill="#e8dcc8"/><text x="50" y="66" font-size="48" text-anchor="middle" fill="#6b4a2b">?</text></svg>'},
    {k:'same',label:'Yes: every goat looks the same',icon:'<svg viewBox="0 0 100 100"><ellipse cx="30" cy="60" rx="18" ry="12" fill="#fff" stroke="#b9b09c" stroke-width="3"/><ellipse cx="70" cy="60" rx="18" ry="12" fill="#fff" stroke="#b9b09c" stroke-width="3"/><circle cx="44" cy="46" r="7" fill="#fff" stroke="#b9b09c" stroke-width="3"/><circle cx="84" cy="46" r="7" fill="#fff" stroke="#b9b09c" stroke-width="3"/></svg>',m:'adj-nochange'},
    {k:'colour',label:'Only if it says a colour',icon:'<svg viewBox="0 0 100 100"><circle cx="30" cy="50" r="16" fill="#e63946"/><circle cx="55" cy="40" r="16" fill="#3a86ff"/><circle cx="68" cy="64" r="16" fill="#ffd23f"/></svg>',m:'adj-colouronly'}]},
  toyTip:'Press the word buttons. Watch the goat and the wall change.',
  toy:function(api){
    var S=api.state,GW=['sleepy','muddy','tiny'],WW=['tall','red','broken'],SKY='#cfeaf7',BASE=246,ROWH=24,WALL_L=110,WALL_R=410,GOATX=190,DARK='#2b1d16',GC='#d6336c',WC='#1c7ed6';
    S.g=-1;S.w=-1;S.picks=0;S.ranDone=false;S.t=0;
    function sentence(){return 'The '+(S.g>=0?GW[S.g]+' ':'')+'goat sat on the '+(S.w>=0?WW[S.w]+' ':'')+'wall.';}
    function press(){
      api.say(sentence());
      if(S.picks>=3&&!S.ranDone){S.ranDone=true;api.ran({picks:S.picks});}
    }
    api.button('Goat word ▶',function(){S.g=(S.g+1)%GW.length;S.picks++;press();});
    api.button('Wall word ▶',function(){S.w=(S.w+1)%WW.length;S.picks++;press();});
    api.button('↺ Start again',function(){S.g=-1;S.w=-1;api.say(sentence());});
    api.onTick(function(dt){S.t+=dt;});
    function drawWall(){
      var rows=S.w===0?6:3,top=BASE-rows*ROWH,red=S.w===1,fill=red?'#c2452d':'#9aa0a6',mort=red?'#8f2f1f':'#6c7278',r,bx,l,rt;
      ctx.fillStyle=mort;ctx.fillRect(WALL_L,top,WALL_R-WALL_L,rows*ROWH);
      for(r=0;r<rows;r++){
        for(bx=WALL_L-(r%2)*25;bx<WALL_R;bx+=50){
          l=Math.max(bx,WALL_L);rt=Math.min(bx+50,WALL_R);
          ctx.fillStyle=fill;ctx.fillRect(l+2,top+r*ROWH+2,rt-l-4,ROWH-4);
        }
      }
      if(S.w===2){
        ctx.fillStyle=SKY;ctx.fillRect(300,top,52,ROWH);
        line2(250,top+ROWH,262,top+ROWH+12,'#3b3b3b',3);line2(262,top+ROWH+12,254,top+ROWH+24,'#3b3b3b',3);
        line2(254,top+ROWH+24,268,top+ROWH+36,'#3b3b3b',3);line2(268,top+ROWH+36,260,top+3*ROWH,'#3b3b3b',3);
        ctx.fillStyle=fill;ctx.fillRect(424,BASE-16,36,16);ctx.fillStyle=mort;ctx.fillRect(424,BASE-6,36,3);
      }
      return top;
    }
    function drawGoat(y){
      var s=S.g===2?.5:1,sleepy=S.g===0,muddy=S.g===1,x=GOATX,hx=x+(sleepy?44:38)*s,hy=y-(sleepy?42:54)*s,i,lg=[-24,-12,12,24];
      ctx.fillStyle='#f4f1ea';ctx.strokeStyle='#b9b09c';ctx.lineWidth=2;
      for(i=0;i<4;i++){ctx.fillRect(x+lg[i]*s-4*s,y-18*s,8*s,18*s);ctx.strokeRect(x+lg[i]*s-4*s,y-18*s,8*s,18*s);}
      ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(x,y-32*s,38*s,21*s,0,0,7);ctx.fill();ctx.stroke();
      line2(x-36*s,y-38*s,x-48*s,y-48*s,'#b9b09c',4*s+1);
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(hx,hy,16*s,0,7);ctx.fill();ctx.stroke();
      ctx.fillStyle='#f3dcc0';ctx.beginPath();ctx.ellipse(hx+10*s,hy+6*s,9*s,7*s,0,0,7);ctx.fill();
      line2(hx-6*s,hy-14*s,hx-10*s,hy-28*s,'#8a6a3c',4*s+1);line2(hx+4*s,hy-15*s,hx+4*s,hy-29*s,'#8a6a3c',4*s+1);
      ctx.fillStyle='#f0b8a8';ctx.beginPath();ctx.ellipse(hx-14*s,hy-2*s,6*s,3*s,0.5,0,7);ctx.fill();
      if(sleepy){line2(hx-2*s,hy-4*s,hx+6*s,hy-4*s,DARK,3);line2(hx+8*s,hy-4*s,hx+14*s,hy-4*s,DARK,3);}
      else{dot(hx+2*s,hy-4*s,2.6*s+.6,DARK);dot(hx+12*s,hy-4*s,2.6*s+.6,DARK);}
      line2(hx+10*s,hy+12*s,hx+8*s,hy+20*s,'#b9b09c',3);
      if(muddy){
        dot(x-14,y-38,7,'#7b4a2a');dot(x+8,y-26,9,'#7b4a2a');dot(x+22,y-42,6,'#8a5a36');dot(x-26,y-24,5,'#8a5a36');
        dot(x-24,y-8,5,'#7b4a2a');dot(x+12,y-10,5,'#7b4a2a');dot(hx-4,hy+6,4,'#8a5a36');
      }
      if(sleepy)txt('Zzz',hx+16,hy-16+Math.sin(S.t*3)*3,24,'#5c7cfa','left','800');
    }
    function drawSentence(){
      var l1=[['The ',DARK]],l2=[['on the ',DARK]];
      if(S.g>=0)l1.push([GW[S.g]+' ',GC]);
      l1.push(['goat sat',DARK]);
      if(S.w>=0)l2.push([WW[S.w]+' ',WC]);
      l2.push(['wall.',DARK]);
      panel(10,256,500,80,'rgba(255,253,246,.96)','#cfe0ee');
      [[l1,288],[l2,322]].forEach(function(L){
        var segs=L[0],tot=0,x;
        ctx.font='800 28px Quicksand, sans-serif';
        segs.forEach(function(sg){tot+=ctx.measureText(sg[0]).width;});
        x=260-tot/2;
        segs.forEach(function(sg){ctx.fillStyle=sg[1];ctx.textAlign='left';ctx.fillText(sg[0],x,L[1]);x+=ctx.measureText(sg[0]).width;});
      });
    }
    api.onDraw(function(){
      var top;
      ctx.fillStyle=SKY;ctx.fillRect(0,0,520,340);
      dot(460,44,24,'#ffe066');cloud(60,40,1.3);cloud(300,64,1);
      ctx.fillStyle='#9ccc65';ctx.fillRect(0,BASE-2,520,100);
      top=drawWall();
      drawGoat(top);
      drawSentence();
    });
  },
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='no'?'You said no: the words do not tell us. Right! Which goat? Which wall? The picture could be anything.':(E.pred==='same'?'You said every goat looks the same. A fair guess, but sleepy, muddy and tiny goats look very different!':'You said only a colour would help. Colours help, but so do words like tiny and sleepy.');}},
    {who:'rayyan',face:'cheer',say:'Each word changed the picture! Three goat words and three wall words make nine different sentences.'},
    {who:'mehru',face:'think',say:'An {{adjective}} is a describing word. It tells us more about a {{noun}}, so the reader can see it. It can come after "is" too: "The wall is red."'},
    {who:'narrator',say:'The fruit seller pins up a new notice: "Sweet mangoes and crunchy guavas are here!" The shoppers stop, and some of them smile.'},
    {who:'inaya',face:'think',say:'Look under the sign: a long straw, bent into a curl. Kaghaz, your mat is straw!'},
    {who:'kaghaz',face:'worry',say:'It wasn\'t Kaghaz.'},
    {who:'mehru',face:'think',say:'Let us compare. Kaghaz\'s straw is short and flat. This one is long and curled. It did not come from his mat.'},
    {who:'rayyan',face:'happy',say:'An adjective describes a noun, so the reader can see it.'}
  ],
  why:[
    {q:'But WHY not use ten describing words?',a:'Too many get in the way. One or two good ones paint the clearest picture.'},
    {q:'But WHY is "red" in "The wall is red" a describing word?',a:'It still tells us more about the wall. Describing words can come before the noun or after is.'}
  ],
  turn:[
    {type:'teach',c:'adj-describe',q:'Kaghaz asks: "Is tiny a describing word? It is not a colour like red." What do you tell him?',opts:['Yes, it tells what something is like',{t:'No, only colours can describe',m:'adj-colouronly'},{t:'No, describing words name things',m:'adj-isnoun'}],a:0,why:'Tiny is not a colour, but it tells us more about the goat. Muddy and sleepy do too. They are all describing words.',hint:'Think of the goat words you pressed. Were they all colours?',uses:['adjective']},
    {c:'adj-picture',q:'"The goat on the wall is muddy." Which word describes the goat?',opts:['muddy',{t:'There is none here',m:'adj-beforeonly'},{t:'The goat',m:'adj-isnoun'},{t:'is',m:'adj-isverb'}],a:0,why:'Muddy tells us what the goat is like. It comes after is, but it is still a describing word.',hint:'Which word tells what the goat is like?'},
    {type:'fill',c:'adj-picture',q:'The goat was so ___ that it fell asleep on the wall.',bank:['tired',{t:'snoring',m:'adj-isverb'},{t:'wall',m:'adj-isnoun'}],a:'tired',why:'Tired tells what the goat was like. Snoring is a doing word, and wall is a naming word.',hint:'The gap needs a word that tells what the goat was like.'},
    {c:'adj-describe',q:'Which sentence has TWO describing words?',opts:['The ripe mango had a soft skin.',{t:'The seller weighs and sells the mango.',m:'adj-isverb'},{t:'Mangoes, guavas and plums are here.',m:'adj-isnoun'}],a:0,why:'Ripe and soft are the two describing words. The other sentences have doing words and naming words.',hint:'Look for words that tell what something is like.'},
    {think:'Pen Time! On paper, write ONE sentence about a fruit with two describing words. Then tap Peek.',peek:'One way: "The ripe mango had a soft skin." Check yours: 1) a capital letter at the start? 2) a full stop at the end? 3) two describing words? 4) can a reader SEE your fruit?',c:'adj-describe'},
    {c:'adj-picture',transfer:true,q:'Your friend writes: "I saw a kite." Which helps you SEE the kite best?',opts:['I saw a torn green kite.',{t:'I saw a big, big, big, big kite.',m:'adj-more'},{t:'I saw the kite.',m:'adj-nochange'}],a:0,why:'Two well-chosen describing words, torn and green, paint a clear picture. Repeating one word does not.',hint:'Which one paints the clearest picture?'}
  ],
  more:[
    {c:'adj-describe',q:'"The baker lifted a heavy tray." Which word is the describing word?',opts:[{t:'lifted',m:'adj-isverb'},'heavy',{t:'tray',m:'adj-isnoun'}],a:1,why:'Heavy tells us more about the tray. Lifted is what the baker did.',hint:'Which word tells what the tray was like?'},
    {c:'adj-describe',q:'Which of these is a describing word?',opts:[{t:'shout',m:'adj-isverb'},{t:'drum',m:'adj-isnoun'},'noisy'],a:2,why:'Noisy tells what something is like. Shout is something you do, and a drum is a thing.',hint:'Which word could tell what a room is like?'},
    {c:'adj-picture',q:'"An old shoe lay by the door." You swap "old" for "shiny". What happens?',opts:['The reader now pictures a different shoe',{t:'Nothing: the picture stays just the same',m:'adj-nochange'},{t:'Shiny paints nothing unless we add more',m:'adj-more'}],a:0,why:'One new describing word changes the picture. An old shoe and a shiny shoe look different.',hint:'Picture an old shoe, then a shiny one.'},
    {c:'adj-picture',q:'"The soup was salty." Is "salty" a describing word?',opts:[{t:'No: it must sit before soup',m:'adj-beforeonly'},'Yes: it can come after was',{t:'No: it changes nothing we picture',m:'adj-nochange'}],a:1,why:'Salty tells us what the soup was like. A describing word can come after is or was.',hint:'Does the word tell us what the soup was like?'}
  ],
  recall:[
    {c:'nv-noun',q:'In "Inaya walks to the bazaar", which word names a place?',opts:['bazaar',{t:'walks to',m:'nv-swap'},{t:'Inaya',m:'nv-first'}],a:0,why:'Bazaar names a place, so it is a naming word. Walks is the doing word.',hint:'Which word names a place?'},
    {type:'fill',c:'nv-verb',q:'Kaghaz ___ the new hay.',bank:['eats',{t:'bazaar',m:'nv-swap'},{t:'hungry',m:'nv-feel'}],a:'eats',why:'Eats is a doing word: it tells what Kaghaz does. Hungry only tells how he feels.',hint:'The gap needs a doing word.'},
    {c:'nv-verb',q:'Which is in English word order?',opts:['The tailor sews shirts.',{t:'The tailor shirts sews.',m:'nv-verbend'},{t:'Sews the tailor all the shirts.',m:'nv-first'}],a:0,why:'In English the doer comes first, then the doing word: The tailor sews shirts.',hint:'Say each one aloud. Which sounds like English?'}
  ],
  gadget:{id:'picture-brush',name:'Picture Brush',line:'Dip it in a describing word and the picture changes. Rayyan painted his own nose.'},
  next:{beats:[
    {who:'mehru',face:'happy',say:'Pen Time for tonight: write one sentence about a fruit with two describing words.'},
    {who:'inaya',face:'think',say:'My checklist: 1) a capital letter at the start, 2) a full stop at the end, 3) two describing words. Then read it aloud!'},
    {who:'narrator',scene:'workshop',say:'Next morning at Shafiq\'s workshop. A note on the door says: "Gone to buy paint. Back soon." The tailor\'s sign lies on the bench: SHIRTS EWN ERE.'},
    {who:'rayyan',face:'wow',say:'Shirts ewn ere! It sounds like a sneeze.'},
    {who:'kaghaz',face:'happy',say:'Bless you.'}
  ],teaser:'Is it a sentence yet?'}
});
})();
