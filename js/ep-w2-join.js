/* World 2 "Radio Lafzabad", chapter 3: Joining Words (w2-join). Canvas toy: a sentence belt with a joining hook. Pen Time. */
(function(){
PL.word({id:'conjunction',w:'conjunction',say:'kun-JUNK-shun',room:'2.3',mean:'A joining word, like and, but, so or because, that joins two ideas.',ex:'Inaya used the conjunction "because" to give the reason the kite stayed inside.',root:'from Latin "conjungere", to join together',ur:'حرفِ عطف'});

NEXT.concept({id:'join-meaning',name:'Each joining word means something',world:'w2',room:'2.3',sum:'And adds. But shows a surprise or a change. So shows a result. Because gives a reason.',home:'Pen Time: write two sentences joined with "because" and two joined with "but". Check: 1) two ideas in each 2) the joining word fits the meaning 3) a capital letter at the start and one full stop at the end.',dinner:'Ask them to read it aloud. Look for: two ideas joined in each sentence, "because" giving a reason, "but" showing a surprise, capital letters and full stops. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'join-two',name:'Two ideas, one sentence',world:'w2',room:'2.3',sum:'A joining word makes two ideas into one sentence, with one full stop at the end. Long is fine if it makes sense.',dinner:'Say two short sentences; they join them with the best joining word.',home:'Find three joining words in a story book and say what each one does.'});

NEXT.misc({id:'join-becauseso',c:'join-meaning',kid:'Because gives the reason; so gives the result.',parent:'Children often swap because and so, because both link a cause with an effect.',talk:'Ask: "The road was wet ___ it had rained." Which word gives the reason?'});
NEXT.misc({id:'join-butnocontrast',c:'join-meaning',kid:'Use but only when the second idea is a surprise or a change.',parent:'Children often use but as a general joiner, even when nothing is surprising.',talk:'Ask: "I was hungry but I ate lunch." Is that a surprise? What word fits better?'});
NEXT.misc({id:'join-anyword',c:'join-meaning',kid:'Each joining word changes the meaning, so choose the one that fits.',parent:'Children may think any joining word will do, as long as it joins.',talk:'Ask them to say one sentence with because, then with so. Does the meaning change?'});
NEXT.misc({id:'join-andonly',c:'join-meaning',kid:'And only adds; because, so and but tell HOW the ideas link.',parent:'And is the first joining word children learn, and they may use it for everything.',talk:'Ask: "We lost the toss ___ we still won." Does and tell the listener about the surprise?'});
NEXT.misc({id:'join-twofullstops',c:'join-two',kid:'When you join two ideas, the first full stop goes; the end has one.',parent:'Children sometimes keep the full stop in the middle, so the joining word starts a new sentence by mistake.',talk:'Ask them to point to the full stop in a joined sentence. How many are there?'});
NEXT.misc({id:'join-longwrong',c:'join-two',kid:'Long is fine if it makes complete sense.',parent:'Children may have been told to keep sentences short, and think a long one is always wrong.',talk:'Ask: is a long sentence wrong, or only a long sentence that does not make sense?'});

NEXT.episode({
  id:'w2-join',title:'Joining Words',world:'w2',room:'2.3',age:'8+',scene:'chaiStall',sky:'dusk',guest:'sabeen',
  concepts:['join-meaning','join-two'],words:['conjunction'],
  hook:[
    {who:'narrator',say:'The lamps are lit and steam curls from the chai pot. A crowd of empty stools waits for the listeners.'},
    {who:'sabeen',face:'happy',holds:{sabeen:'headphones'},say:'Testing, testing. If this old radio hears us, all Lafzabad can. Nobody touch the big dial.'},
    {who:'mehru',face:'think',say:'Page 3, with gaps. "The kite was torn ... the painter mended it. The kite stayed inside ... it was raining."'},
    {who:'kaghaz',face:'happy',say:'I would like a peace of carrot while we wait.'},
    {who:'rayyan',face:'happy',holds:{rayyan:'wordjar'},say:'A piece, Kaghaz: p-i-e-c-e, a bit of it. Peace is when nobody argues about carrots. Here is your piece.'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'Look at the cover. The H in WHO has the same little curl as the H on the HOT CHAI sign.'},
    {who:'mehru',face:'smug',say:'Many people can paint a curly H. A good detective waits for more clues.'},
    {who:'sabeen',face:'worry',say:'Four little words are gone. Pick the wrong one and the story says something silly on air.'},
    {who:'rayyan',face:'think',say:'And, but, so or because: which one fits each gap?'}
  ],
  predict:{q:'"The kite stayed inside ___ it was raining." Which word fits?',c:'join-meaning',truth:'because',opts:[
    {k:'because',label:'because',icon:'<svg viewBox="0 0 100 100"><circle cx="38" cy="38" r="16" fill="#9fb3c8"/><circle cx="58" cy="34" r="19" fill="#9fb3c8"/><circle cx="74" cy="42" r="13" fill="#9fb3c8"/><path d="M34 64 l-5 14 M52 64 l-5 14 M70 64 l-5 14" stroke="#3a86ff" stroke-width="5" stroke-linecap="round"/></svg>'},
    {k:'so',label:'so',icon:'<svg viewBox="0 0 100 100"><path d="M14 50 H78" stroke="#8a5530" stroke-width="8" stroke-linecap="round"/><path d="M62 30 L86 50 L62 70" fill="none" stroke="#8a5530" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'join-becauseso'},
    {k:'but',label:'but',icon:'<svg viewBox="0 0 100 100"><path d="M14 30 H46 L54 70 H86" fill="none" stroke="#8a5530" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'join-butnocontrast'}]},
  toyTip:'Pick a joining word and see if the sentence makes sense.',
  toy:function(api){
    var S=api.state,W=['and','but','so','because'],INK='#3b2a1a',GREEN='#1f7a3a',AMBER='#b86e00',RED='#b3261e',BELT=84;
    var P=[
      {a:'The kite was torn.',b:'the painter mended it.',c:[
        {v:2,t:'It adds the next thing.'},
        {v:2,t:'A change: torn, then mended.'},
        {v:2,t:'The result of being torn.'},
        {v:0,t:'Did mending it tear it?',pic:'needle'}]},
      {a:'The kite stayed inside.',b:'it was raining.',c:[
        {v:1,t:'It works, but which word gives the reason?'},
        {v:0,t:'Where is the surprise?'},
        {v:0,t:'Did the kite make it rain?',pic:'cloud'},
        {v:2,t:'The reason: rain kept it inside.'}]},
      {a:'Kaghaz was full.',b:'he wanted a carrot.',c:[
        {v:1,t:'It works, but is it a surprise?'},
        {v:2,t:'A surprise: full, yet hungry.'},
        {v:0,t:'Being full made him hungry? Odd!'},
        {v:0,t:'Full because he wanted a carrot? Odd!'}]}];
    var VERD=['Hmm, that sounds odd.','It works, but another word fits better.','Makes sense!'];
    S.p=0;S.w=-1;S.good={};S.nGood=0;S.nextN=0;S.ranDone=false;S.t=0;
    function cell(){return S.w<0?null:P[S.p].c[S.w];}
    function joined(){var q=P[S.p];return q.a.slice(0,-1)+' '+W[S.w]+' '+q.b;}
    function check(){
      if(!S.ranDone&&(S.nGood>=3||S.nextN>=2)){S.ranDone=true;api.ran({good:S.nGood});}
    }
    function pick(i){
      var c;S.w=i;c=cell();api.say(c.t);
      if(c.v===2&&!S.good[S.p+'-'+i]){S.good[S.p+'-'+i]=1;S.nGood++;}
      check();
    }
    W.forEach(function(w,i){api.button(w,function(){pick(i);});});
    api.button('Next pair ▶',function(){S.p=(S.p+1)%3;S.w=-1;S.nextN++;api.say('Pair '+(S.p+1)+' of 3. Pick a joining word.');check();});
    api.button('↺ Start again',function(){S.p=0;S.w=-1;S.good={};S.nGood=0;S.nextN=0;api.say('Pick a joining word.');});
    api.onTick(function(dt){S.t+=dt;});
    function lines(text,w){
      var words=String(text).split(' '),out=[],line='';
      words.forEach(function(x){
        if(line&&ctx.measureText(line+' '+x).width>w){out.push(line);line=x;}else line=line?line+' '+x:x;
      });
      out.push(line);return out;
    }
    function drawText(text,x,y,w,lh,col,align){
      var ls;ctx.font='700 22px Quicksand, sans-serif';ctx.fillStyle=col;ctx.textAlign=align||'left';
      ls=lines(text,w);ls.forEach(function(l,i){ctx.fillText(l,x,y+i*lh);});ctx.textAlign='left';
      return ls.length;
    }
    function card(x,text,fill){
      rr2(x,8,246,76,12);ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle='#8a5530';ctx.lineWidth=3;ctx.stroke();
      drawText(text,x+123,38,226,26,INK,'center');
    }
    function drawBelt(){
      var i,off=(S.t*18)%24;
      ctx.fillStyle='#5b5560';ctx.fillRect(0,BELT,520,20);
      ctx.fillStyle='#8c8594';
      for(i=-1;i<23;i++)ctx.fillRect(i*24+off,BELT+4,10,12);
      txt('Pair '+(S.p+1)+' of 3',8,BELT+17,17,'#ffffff','left','800');
    }
    function drawPic(c,x,y){
      var col=c.v===2?GREEN:(c.v===1?AMBER:RED);
      if(c.pic==='needle'){
        ctx.fillStyle='#e63946';ctx.beginPath();ctx.moveTo(x,y-28);ctx.lineTo(x+24,y);ctx.lineTo(x,y+30);ctx.lineTo(x-24,y);ctx.closePath();ctx.fill();
        line2(x-10,y-6,x-2,y+2,'#fff6dc',4);line2(x-2,y+2,x-8,y+10,'#fff6dc',4);line2(x-8,y+10,x+2,y+16,'#fff6dc',4);
        line2(x+10,y-24,x+34,y+22,'#6b6b6b',3);dot(x+11,y-21,3,'#fff6dc');
      }else if(c.pic==='cloud'){
        cloud(x-24,y-14,1.2);ctx.fillStyle='#c9a77a';ctx.fillRect(x-20,y+8,40,22);
        ctx.fillStyle='#9c4a2a';ctx.beginPath();ctx.moveTo(x-26,y+8);ctx.lineTo(x,y-10);ctx.lineTo(x+26,y+8);ctx.closePath();ctx.fill();
        ctx.fillStyle='rgba(120,140,170,.9)';ctx.beginPath();ctx.arc(x-12,y-20,10,0,7);ctx.arc(x+2,y-24,13,0,7);ctx.arc(x+16,y-18,9,0,7);ctx.fill();
      }else{
        dot(x,y,26,col);
        if(c.v===2){line2(x-12,y,x-3,y+10,'#fff',6);line2(x-3,y+10,x+14,y-10,'#fff',6);}
        else if(c.v===1)txt('~',x,y+14,40,'#fff','center','800');
        else{line2(x-11,y-11,x+11,y+11,'#fff',6);line2(x+11,y-11,x-11,y+11,'#fff',6);}
      }
    }
    api.onDraw(function(){
      var q=P[S.p],c=cell(),col,wob=Math.sin(S.t*3)*2,y0=146,wd,tx,n;
      ctx.fillStyle='#fff1d6';ctx.fillRect(0,0,520,340);
      card(8,q.a,'#fffaf0');card(266,q.b,'#eef5ff');
      drawBelt();
      line2(260,BELT+20,260,112+wob,'#6b4a2b',4);
      ctx.font='800 22px Quicksand, sans-serif';
      wd=S.w<0?'?':W[S.w];tx=Math.max(60,ctx.measureText(wd).width+30);
      rr2(260-tx/2,112+wob,tx,30,10);ctx.fillStyle=S.w<0?'#ffe9a8':'#ffd166';ctx.fill();ctx.strokeStyle='#8a5530';ctx.lineWidth=3;ctx.stroke();
      txt(wd,260,135+wob,22,INK,'center','800');
      col=c?(c.v===2?GREEN:(c.v===1?AMBER:RED)):INK;
      panel(8,y0+6,504,72,'#ffffff','#e1c9a0');
      drawText(c?joined():'Pick a joining word below.',260,y0+36,480,26,col,'center');
      if(c){
        n=drawText(VERD[c.v],12,252,420,25,col,'left');
        drawText(c.t,12,252+n*25,420,25,INK,'left');
        drawPic(c,480,282);
      }else{
        drawText('Each joining word links the two ideas in its own way.',12,252,480,25,INK,'left');
      }
    });
  },
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='because'?'You said because. Right! The rain is the reason the kite stayed inside.':(E.pred==='so'?'You said so. A fair guess, but the rain is the reason, not the result. We need because.':'You said but. A fair guess, but there is no surprise here: rain is a good reason to stay in.');}},
    {who:'mehru',face:'think',say:'A {{conjunction|joining word}} joins two ideas into one {{sentence}}.'},
    {who:'mehru',face:'think',say:'And adds. But shows a surprise or a change. So shows a result. Because gives a reason.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'One capital letter at the start, one full stop at the end. The first full stop goes.'},
    {who:'rayyan',face:'smug',holds:{rayyan:'wordjar'},say:'Twelve joins: five perfect, two fine and five silly. The kite made it rain! Out!'},
    {who:'sabeen',face:'cheer',holds:{sabeen:'headphones'},say:'Here is the mended page 3, live on the old radio. "The kite was torn so the painter mended it with paper and glue."'},
    {who:'narrator',say:'The chai seller claps so hard that the chai pot rattles. Nobody touches the big dial.'},
    {who:'kaghaz',face:'smug',say:'I like because. I am hungry because it is time for carrots.'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},say:'Page 3 is mended. CHECKED! And the chai seller\'s order pad too.'},
    {who:'rayyan',face:'happy',say:'Joining words like and, but, so and because join two ideas, and each one changes the meaning.'}
  ],
  why:[
    {q:'But WHY not use "and" every time?',a:'"And" only adds. Because, so and but tell the listener HOW the two ideas link.'},
    {q:'But WHY is "The kite stayed inside so it was raining" silly?',a:'"So" points to a result. The rain is the reason, not the result, so the sentence needs "because".'}
  ],
  turn:[
    {type:'teach',c:'join-meaning',q:'Kaghaz says: "Because and so mean the same. Pick either!" What do you tell him?',opts:['No: because and so do different jobs',{t:'Yes, they always mean the same',m:'join-becauseso'},{t:'Yes, and "and" means the same too',m:'join-anyword'}],a:0,why:'Because gives the reason and so gives the result, so they are different.',hint:'Think of the rain and the kite. Which word gave the reason?'},
    {type:'fill',c:'join-meaning',q:'Rayyan was thirsty ___ he bought a cup of chai.',bank:['so',{t:'because',m:'join-becauseso'},{t:'but',m:'join-butnocontrast'}],a:'so',why:'Being thirsty is the reason; buying chai is the result, so "so" fits.',hint:'Which comes first: being thirsty, or buying chai?'},
    {c:'join-meaning',q:'Which sentence makes sense?',opts:['The chai was hot so I blew on it.',{t:'The chai was hot but I blew on it.',m:'join-butnocontrast'},{t:'The chai was hot because I blew on it.',m:'join-becauseso'}],a:0,why:'Hot chai is the reason to blow on it, so "so" shows the result.',hint:'Is there a surprise here, or a result?'},
    {c:'join-two',q:'Inaya joins "It was late." and "we went home." Which is right?',opts:['It was late so we went home.',{t:'It was late. so we went home.',m:'join-twofullstops'},{t:'Neither: both are too long',m:'join-longwrong'}],a:0,why:'Joining two ideas makes one sentence: the first full stop goes, and there is one at the end.',hint:'How many full stops should a joined sentence have?'},
    {think:'Pen Time! On paper, write ONE sentence about the weather that uses "because". Then tap Peek.',peek:'One way: "We stayed inside because it was raining." Check yours: 1) two ideas joined by "because"? 2) the part after "because" is the reason? 3) a capital letter at the start and one full stop at the end?',c:'join-meaning'},
    {c:'join-meaning',transfer:true,q:'At a cricket match: "We lost the toss ___ we still won." Which word shows the surprise?',opts:['but',{t:'and',m:'join-andonly'},{t:'because',m:'join-becauseso'}],a:0,why:'Losing the toss and still winning is a surprise, so "but" fits.',hint:'Is winning after losing the toss expected?'}
  ],
  more:[
    {type:'fill',c:'join-meaning',q:'Aisha wore her boots ___ the path was muddy.',bank:['because',{t:'so',m:'join-becauseso'},{t:'but',m:'join-butnocontrast'}],a:'because',why:'The muddy path is the reason for the boots, so "because" fits.',hint:'Is the second part a reason, a result or a surprise?'},
    {type:'fill',c:'join-meaning',q:'The box was tiny ___ it held all my marbles.',bank:[{t:'because',m:'join-anyword'},'but',{t:'so',m:'join-anyword'}],a:'but',why:'We do not expect a tiny box to hold them all. "But" shows the surprise.',hint:'Is that what you would expect from a tiny box?'},
    {c:'join-two',q:'"The sun set. The lamps came on." You join them with "and". What happens?',opts:[{t:'Both full stops stay put',m:'join-twofullstops'},'The first full stop goes',{t:'It cannot be done: too long',m:'join-longwrong'}],a:1,why:'Two ideas become one sentence, so there is just one full stop, at the end.',hint:'How many sentences will there be?'},
    {c:'join-two',q:'Is this all right? "I took my umbrella because the sky was grey and it looked like rain."',opts:[{t:'No: long sentences are always wrong',m:'join-longwrong'},{t:'No: put a full stop before because',m:'join-twofullstops'},'Yes: long is fine as it makes sense'],a:2,why:'The joining words link the ideas clearly. A long sentence is fine if it makes sense.',hint:'Read it aloud. Can you follow it?'}
  ],
  recall:[
    {c:'sent-sense',q:'Which one makes complete sense?',opts:['The radio on the shelf crackled.',{t:'crackled on the shelf',m:'sent-nowho'},{t:'The old radio on the shelf',m:'sent-anywords'}],a:0,why:'A sentence needs someone or something and what it did. "The radio on the shelf crackled." has both.',hint:'Look for who or what, and what happened.'},
    {type:'fill',c:'past-change',q:'Yesterday the kite ___ over the bazaar.',bank:['flew',{t:'flyed',m:'past-goed'},{t:'flies',m:'past-yesterdaygo'}],a:'flew',why:'Fly changes to flew in the past. Flyed is not a word, and flies is for now.',hint:'Yesterday has already happened.'},
    {c:'past-ed',q:'Which tells what already happened?',opts:['The painter mended it.',{t:'The painter will mend it.',m:'past-future'},{t:'The painter is mending it.',m:'past-ingpast'}],a:0,why:'Mended is the past tense: the job is finished.',hint:'Which one is already done?'}
  ],
  gadget:{id:'joining-hook',name:'Joining Hook',line:'Hooks two ideas together. Choose the hook that fits: and, but, so or because.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: write two sentences joined with "because" and two joined with "but".'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) two ideas in each, 2) the joining word fits, 3) a capital letter and one full stop. Then read it aloud!'},
    {who:'narrator',scene:'postOffice',say:'Thursday evening, after closing. Page 4 lies on the counter under the brass letter scale.'},
    {who:'rayyan',face:'think',say:'Page 4 is full of talking. But who is talking? The marks have all run away!'}
  ],teaser:'Who said that?'}
});
})();
