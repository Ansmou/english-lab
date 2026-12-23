/* World 4 "The Fair Paper", chapter 2: Beginning, Middle and End (w4-story). Sort toy: put Bano's jumbled story on its three arches. Plus an order question. Pen Time. 8+. Note 2 arrives (Tuesday). */
(function(){
PL.word({id:'plot',w:'plot',say:'PLOT',room:'4.2',mean:'What happens in a story, from start to end.',ex:'The plot of Bano\'s story is a lost kite that gets found.',ur:'کہانی کا پلاٹ'});
PL.word({id:'sequence',w:'sequence',say:'SEE-kwuns',room:'4.2',mean:'The order in which things happen.',ex:'First the dough, then the oven: Rani bakes in the same sequence every day.',root:'from Latin "sequi", to follow',ur:'ترتیب'});

NEXT.concept({id:'story-shape',name:'Beginning, middle and end',world:'w4',room:'4.2',sum:'A story has a beginning (who and where), a middle with a problem and an end where it is solved.',home:'Pen Time: plan a story in 3 sentences starting "First...", "Then..." and "In the end...". Check: 1) who and where at the start 2) a problem in the middle 3) solved at the end 4) First, Then, In the end.',dinner:'Ask them to read it aloud. Look for: who and where, a problem, how it is solved, First, Then and In the end. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'story-order',name:'Order words',world:'w4',room:'4.2',sum:'Order words like First, Then and In the end show the sequence; swap the order and the story breaks.',dinner:'Tell the story of your morning backwards. Does it still make sense?',home:'Find First, Then or In the end in a story book or a recipe.'});

NEXT.misc({id:'story-anyorder',c:'story-order',kid:'Swap the order and the story stops making sense.',parent:'Children may think the sentences of a story can go in any order, as long as they are all there.',talk:'Tell the story of your morning backwards. Does it still make sense? What goes wrong?'});
NEXT.misc({id:'story-problemstart',c:'story-shape',kid:'First meet who and where; the problem comes in the middle.',parent:'Children may think the most exciting part should open the story.',talk:'Ask: if a story began with the problem, would you know who it was about? What would be missing?'});
NEXT.misc({id:'story-noproblem',c:'story-shape',kid:'A middle needs a problem, or nothing really happens.',parent:'Children may fill the middle with more nice things instead of a problem to solve.',talk:'Ask: what happens in a story where nothing ever goes wrong? Would you keep reading?'});
NEXT.misc({id:'story-noend',c:'story-shape',kid:'Readers want to know how it is solved: give it an end.',parent:'Children may stop a story at the exciting problem, without saying how it is solved.',talk:'Tell a story and stop at the problem. Ask them how they feel. What do they want to hear next?'});
NEXT.misc({id:'story-timewords',c:'story-order',kid:'First starts, Then carries on, In the end finishes.',parent:'Children may use order words without noticing which ones start a story and which ones finish it.',talk:'Ask them to start a story with First and finish it with In the end. Which word could go in the middle?'});
NEXT.misc({id:'story-plotland',c:'story-shape',kid:'Here plot means what happens in a story, not a field.',parent:'Children who know plot as a piece of land may be puzzled when it means a story.',talk:'Ask: plot can mean a piece of land or what happens in a story. How can you tell which one is meant?'});

NEXT.episode({
  id:'w4-story',title:'Beginning, Middle and End',world:'w4',room:'4.2',age:'8+',scene:'printRoom',
  concepts:['story-shape','story-order'],words:['plot','sequence'],
  hook:[
    {who:'narrator',scene:'printRoom',say:'The hand press smells of ink. On top of it lies a folded note, the second one.'},
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Listen to this one: "Every morning at 9 o\'clock, someone kind opens a door in the bazaar."'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'Who, where and when, in one sentence. It sounds like the start of a story.'},
    {who:'rayyan',face:'think',say:'Whose door? Kaghaz?'},
    {who:'kaghaz',face:'worry',say:'It wasn\'t Kaghaz. I cannot reach door handles.'},
    {who:'rayyan',face:'wow',holds:{rayyan:'newspaper'},say:'Bano\'s kite tale is all jumbled! "In the end, Bano smiled. The string snapped! Bano had a new red kite." It\'s backwards!'},
    {who:'kaghaz',face:'think',say:'A kite tail? I have a tail. I can help.'},
    {who:'inaya',face:'happy',say:'Tale, Kaghaz: t-a-l-e, a story. A tail, t-a-i-l, is what you wag.'},
    {who:'mehru',face:'think',say:'Every story has three parts. Which sentence goes where?'}
  ],
  predict:{q:'Where does "The string snapped!" belong?',c:'story-shape',truth:'mid',opts:[
    {k:'mid',label:'In the middle: it is the problem',icon:'<svg viewBox="0 0 100 100"><path d="M6 82 V58 A14 14 0 0 1 34 58 V82 Z" fill="#fff6dc" stroke="#8a5530" stroke-width="3" stroke-linejoin="round"/><path d="M36 82 V58 A14 14 0 0 1 64 58 V82 Z" fill="#e2574c" stroke="#8a5530" stroke-width="3" stroke-linejoin="round"/><path d="M66 82 V58 A14 14 0 0 1 94 58 V82 Z" fill="#fff6dc" stroke="#8a5530" stroke-width="3" stroke-linejoin="round"/><text x="50" y="76" font-size="26" text-anchor="middle" fill="#fff6dc" font-weight="bold">!</text></svg>'},
    {k:'start',label:'At the start: it is exciting',icon:'<svg viewBox="0 0 100 100"><path d="M6 82 V58 A14 14 0 0 1 34 58 V82 Z" fill="#e2574c" stroke="#8a5530" stroke-width="3" stroke-linejoin="round"/><path d="M36 82 V58 A14 14 0 0 1 64 58 V82 Z" fill="#fff6dc" stroke="#8a5530" stroke-width="3" stroke-linejoin="round"/><path d="M66 82 V58 A14 14 0 0 1 94 58 V82 Z" fill="#fff6dc" stroke="#8a5530" stroke-width="3" stroke-linejoin="round"/><text x="20" y="76" font-size="26" text-anchor="middle" fill="#fff6dc" font-weight="bold">!</text></svg>',m:'story-problemstart'},
    {k:'any',label:'Anywhere: the order does not matter',icon:'<svg viewBox="0 0 100 100"><path d="M6 82 V58 A14 14 0 0 1 34 58 V82 Z" fill="#fff6dc" stroke="#8a5530" stroke-width="3" stroke-linejoin="round"/><path d="M36 82 V58 A14 14 0 0 1 64 58 V82 Z" fill="#fff6dc" stroke="#8a5530" stroke-width="3" stroke-linejoin="round"/><path d="M66 82 V58 A14 14 0 0 1 94 58 V82 Z" fill="#fff6dc" stroke="#8a5530" stroke-width="3" stroke-linejoin="round"/><text x="20" y="76" font-size="24" text-anchor="middle" fill="#8a5530">?</text><text x="50" y="76" font-size="24" text-anchor="middle" fill="#8a5530">?</text><text x="80" y="76" font-size="24" text-anchor="middle" fill="#8a5530">?</text></svg>',m:'story-anyorder'}]},
  toyTip:'Ask: is it who and where, a problem, or how it is solved?',
  toy:{type:'sort',prompt:'Bano\'s story is jumbled. Put each sentence on its arch.',
    bins:[{id:'beg',label:'Beginning (who, where)'},{id:'mid',label:'Middle (a problem)'},{id:'end',label:'End (solved)'}],
    items:[
      {t:'The string snapped!',bin:'mid',hint:'Trouble! A problem belongs in the middle.',m:'story-problemstart'},
      {t:'A baker lent her a pole.',bin:'end',hint:'This solves the problem, so it comes near the end.'},
      {t:'Bano had a new red kite.',bin:'beg',hint:'Who the story is about: a start.'},
      {t:'In the end, Bano smiled.',bin:'end',hint:'"In the end" finishes the story.',m:'story-timewords'},
      {t:'She could not reach it.',bin:'mid',hint:'Still stuck: the problem is not solved yet.'},
      {t:'The sky was blue and windy.',bin:'beg',hint:'This sets the scene at the start.'},
      {t:'Her kite flew into a tree.',bin:'mid',hint:'The problem gets worse: middle.'},
      {t:'She went to the fair ground.',bin:'beg',hint:'Where it happens: a start.'},
      {t:'The kite came down safely.',bin:'end',hint:'Solved! That is the end.'}
    ],need:9},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='mid'?'You said in the middle. Right! "The string snapped!" is the problem. The problem lives in the middle.':(E.pred==='start'?'You said at the start. A fair guess, but a story first tells us who and where. The problem comes in the middle.':'You said anywhere. A fair guess, but the order matters. Swap it and the story stops making sense.');}},
    {who:'mehru',face:'think',say:'The {{plot}} is what happens in a story. It has a beginning (who and where), a middle (a problem) and an end (how it is solved).'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'Words like First, Then and In the end show the {{sequence}}, the order things happen. Swap the order and the story breaks.'},
    {who:'rayyan',face:'cheer',say:'Beginning: walks out to bat. Middle: the ball is in the air! End: CAUGHT! What a story!'},
    {who:'kaghaz',face:'smug',say:'My story. First, I find a carrot. Then I eat it. In the end, no carrot.'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},say:'Thump! CHECKED, but upside down. Thump! Now the right way up. In the end, it was solved.'},
    {who:'inaya',face:'smug',say:'A story has a beginning, a middle with a problem and an end where it is solved.'}
  ],
  why:[
    {q:'But WHY must the middle have a problem?',a:'A problem makes us want to read on. If nothing goes wrong, nothing needs solving.'},
    {q:'But WHY add First, Then and In the end?',a:'They show the order, so the reader never gets lost.'}
  ],
  turn:[
    {type:'teach',c:'story-shape',q:'Kaghaz says: "A story is just things happening, in any order." What do you tell him?',opts:['No: it needs a start, a problem and an end',{t:'Right: the order does not matter at all',m:'story-anyorder'},{t:'Right, and it can stop at the problem',m:'story-noend'}],a:0,why:'A story has a start, a problem and an end. Swap the order and it stops making sense. Stop at the problem and readers keep waiting.',hint:'What came first in Bano\'s story? What came last?'},
    {type:'order',c:'story-order',q:'Put Bano\'s story in order.',items:['First, Bano flew her new kite.','Then the string snapped.','Next, a baker lent her a pole.','In the end, the kite was safe.'],why:'First starts the story. Then and Next carry on. In the end finishes it. Swap them and the story breaks.',hint:'Look for First, Then, Next and In the end.'},
    {type:'fill',c:'story-order',q:'The very first sentence of a story: "___, Bano went to the fair."',bank:['First',{t:'In the end',m:'story-timewords'},'Then'],a:'First',why:'First starts a story. Then carries on. In the end finishes it.',hint:'Which order word starts things off?'},
    {c:'story-shape',q:'What does the BEGINNING of a story tell us?',opts:['Who it is about and where',{t:'The problem, straight away',m:'story-problemstart'},{t:'How it all ends, first of all',m:'story-anyorder'}],a:0,why:'The beginning tells us who and where. The problem comes in the middle. The end comes last.',hint:'What do we need to know before anything goes wrong?'},
    {c:'story-shape',q:'What does the MIDDLE of a story need?',opts:['A problem that someone has to solve',{t:'Just more nice things happening',m:'story-noproblem'},{t:'A plot: a field where it happens',m:'story-plotland'}],a:0,why:'A middle needs a problem, or nothing really happens. Here plot means what happens in a story, not a field.',hint:'What made Bano\'s story worth reading?'},
    {think:'Pen Time! On paper, plan a story in 3 sentences: start with "First...", then "Then...", then "In the end...". Then tap Peek.',peek:'One way: "First, a goat found a hat at the fair. Then the wind blew it into the stream. In the end, a duck brought it back." Check yours: 1) who and where at the start? 2) a problem in the middle? 3) solved at the end? 4) First, Then, In the end?',c:'story-shape'},
    {c:'story-shape',transfer:true,q:'A bedtime story: a boy gets a puppy. The puppy runs away. What should come next?',opts:['The boy searches and finds it',{t:'Nothing: stop at "runs away"',m:'story-noend'},{t:'Back to the start: he gets a puppy',m:'story-anyorder'}],a:0,why:'The puppy running away is the problem, so the story needs an end where it is solved.',hint:'Has the problem been solved yet?'}
  ],
  more:[
    {c:'story-shape',q:'"Zara lived by a farm. One day her hen got lost. She found it under a cart." Which line gives the problem?',opts:[{t:'The line about the farm',m:'story-problemstart'},'The line about the lost hen','The line about the cart'],a:1,why:'The lost hen is the problem in the middle. The farm line is the beginning, and finding the hen is the end.',hint:'What goes wrong?'},
    {c:'story-shape',q:'"Omar went to the river. His toy boat drifted away. He could not reach it." What does this story still need?',opts:[{t:'Nothing: stopping here is fine',m:'story-noend'},{t:'A problem for the middle part',m:'story-noproblem'},'An end that solves the problem'],a:2,why:'It has a beginning and a problem. Readers want to know how it is solved.',hint:'Do we find out what happens to the boat?'},
    {c:'story-order',q:'A tiny story uses First, Then and In the end. Which order makes sense?',opts:[{t:'eat an egg, cook it, crack it',m:'story-anyorder'},'crack an egg, cook it, eat it',{t:'cook an egg, eat it, crack it',m:'story-anyorder'}],a:1,why:'You cannot cook or crack an egg after you have eaten it. Swap the order and it makes no sense.',hint:'What has to happen first?'},
    {type:'fill',c:'story-order',q:'"Rex ran off. We looked all day. ___, we found him in the shed."',bank:['In the end',{t:'First',m:'story-timewords'},'To begin with'],a:'In the end',why:'"In the end" finishes a story. "First" and "To begin with" are for the start.',hint:'Is this the start or the finish?'}
  ],
  recall:[
    {type:'fill',c:'past-change',q:'Yesterday Rayyan ___ to the bakery.',bank:['went',{t:'goed',m:'past-goed'},{t:'go',m:'past-yesterdaygo'}],a:'went',why:'Go changes shape in the past: went. "Goed" is not a word. "Go" is for now.',hint:'Yesterday has already happened.'},
    {c:'past-ed',q:'Which one already happened?',opts:['The bus stopped.',{t:'The bus is stopping.',m:'past-ingpast'},{t:'The bus will stop.',m:'past-future'}],a:0,why:'Stopped is the past tense: it already happened. The other two are happening now, or still to come.',hint:'Which one has finished?'},
    {type:'fill',c:'join-meaning',q:'Rayyan was happy ___ his team won the match.',bank:['because',{t:'so',m:'join-becauseso'},{t:'but',m:'join-butnocontrast'}],a:'because',why:'The win is the reason Rayyan was happy, so "because" fits.',hint:'Which part gives the reason?'}
  ],
  gadget:{id:'three-arch-bridge',name:'Three-Arch Bridge',line:'Cross it in order: beginning, middle, end. Kaghaz started on the middle arch and had to go back.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: plan a story in three sentences starting \'First...\', \'Then...\' and \'In the end...\'.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) who and where at the start, 2) a problem in the middle, 3) solved at the end, 4) First, Then, In the end. Then read it aloud!'},
    {who:'narrator',scene:'postOffice',say:'Wednesday morning: note 3 in the letterbox.'},
    {who:'narrator',scene:'bakery',say:'At Rani\'s Bakery the ovens glow. Rani wants a piece about her stall for the page.'},
    {who:'rayyan',face:'cheer',say:'Easy! \'The bread is brown.\' The end.'},
    {who:'inaya',face:'think',say:'That only tells us what we see. What about the rest?'}
  ],teaser:'Write with your five senses'}
});
})();
