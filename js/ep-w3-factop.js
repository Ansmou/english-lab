/* World 3 "The Hill Post", chapter 3: Fact or Opinion? (w3-factop). Sort toy: the old Hill Bakery flyer, which lines can be checked? Say Time. Letter 3 goes home to house 9. */
(function(){
PL.word({id:'fact',w:'fact',say:'FAKT',room:'3.3',mean:'Something that can be checked, and is true.',ex:'The sign says the bakery opens at 8 o\'clock. That is a fact, because anyone can check it and find it is true.',root:'from Latin "factum", a thing done',ur:'حقیقت'});
PL.word({id:'opinion',w:'opinion',say:'uh-PIN-yun',room:'3.3',mean:'What someone thinks or feels. Others may disagree.',ex:'In Rayyan\'s opinion, cricket is the best game. Another child may like a different game best.',ur:'رائے'});

NEXT.concept({id:'fo-check',name:'A fact can be checked',world:'w3',room:'3.3',sum:'A fact can be checked and is true. A false claim is a mistake. An opinion is what someone thinks or feels.',home:'Say Time: say one fact and one opinion about your favourite food, the opinion with "I think ... because ...". Check: 1) a fact someone could check 2) an opinion with "I think" 3) a reason with "because" 4) slow and clear.',dinner:'Listen for: a fact someone could check, an opinion with "I think", a reason with "because", a slow, clear voice. Say one thing you liked using those words. Then swap: you say one of each, they check you with the same list.'});
NEXT.concept({id:'fo-signal',name:'Opinion words and reasons',world:'w3',room:'3.3',sum:'Words like best, lovely and "I think" signal an opinion; "because" backs it up.',dinner:'Read a food packet together: find one fact and one opinion.',home:'Find one fact and one opinion on a poster or sign.'});

NEXT.misc({id:'fo-trueonly',c:'fo-check',kid:'A wrong statement is not an opinion. We can check it, so it is a mistake.',parent:'Children often think that if a statement is not a fact, it must be an opinion.',talk:'Ask: "A flyer says a cake costs 200 rupees, but today it is 300." Can we check it? Is it true? Is it an opinion?'});
NEXT.misc({id:'fo-agree',c:'fo-check',kid:'Agreeing does not make it a fact; others may disagree.',parent:'Children often treat what they agree with as a fact, especially about their favourite things.',talk:'Ask: "Mangoes are the best fruit." Could another child disagree? Then can it be a fact?'});
NEXT.misc({id:'fo-number',c:'fo-check',kid:'A number cannot make "best" something you can check.',parent:'A number in a sentence can make it sound like a fact, even when it is an opinion.',talk:'Ask: "My 3 cakes are the best." How could we check "best"? What could we check instead?'});
NEXT.misc({id:'fo-written',c:'fo-check',kid:'Being printed on a flyer does not make it a fact.',parent:'Children often trust anything printed on a poster, a packet or a page.',talk:'Look at an advert together. Find one printed line that is an opinion.'});
NEXT.misc({id:'fo-badopinion',c:'fo-check',kid:'Opinions are fine; just know they are what someone thinks.',parent:'Children may think that opinions are rude, or less good than facts.',talk:'Ask: what is your opinion of your favourite game? Is it wrong to have one?'});
NEXT.misc({id:'fo-noreason',c:'fo-signal',kid:'An opinion is stronger with "because".',parent:'Children often say what they think and stop, without saying why.',talk:'Ask them to finish: "I think ... is the best because ..." about a food or a game.'});

NEXT.episode({
  id:'w3-factop',title:'Fact or Opinion?',world:'w3',room:'3.3',age:'8+',scene:'sorting',guest:'daud',
  concepts:['fo-check','fo-signal'],words:['fact','opinion'],
  hook:[
    {who:'narrator',say:'Wednesday afternoon. Daud Sahib shakes the rain off his cap and hangs it by the stove. The yellow flyer lies under the lamp.'},
    {who:'kaghaz',face:'think',say:'Hill Bakery? I smell flower. Is it a flower shop?'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Flour, Kaghaz: f-l-o-u-r, the powder bread is made from. A flower grows in a garden.'},
    {who:'daud',face:'think',holds:{daud:'mailBag'},say:'The corner says RETURN TO SENDER. It must go home to the bakery.'},
    {who:'mehru',face:'think',holds:{mehru:'stamp'},say:'I will read it out. "We open at 8 o\'clock. Our cake is the best."'},
    {who:'rayyan',face:'cheer',holds:{rayyan:'wordjar'},say:'It is printed in big letters, so it is true!'},
    {who:'mehru',face:'smug',scene:'hillRoad',say:'Some lines we can check on the Hill Road. Some we cannot.'},
    {who:'inaya',face:'think',say:'Which lines can we check, and which are just what someone thinks?'}
  ],
  predict:{q:'"Our cake is the best." Can we check that on the Hill Road?',c:'fo-check',truth:'no',opts:[
    {k:'no',label:'No, it is what someone thinks',icon:'<svg viewBox="0 0 100 100"><circle cx="34" cy="40" r="17" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><circle cx="56" cy="32" r="20" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><circle cx="72" cy="48" r="15" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><rect x="30" y="40" width="46" height="22" fill="#fff6dc"/><path d="M52 62 L38 49 A8.5 8.5 0 0 1 52 42 A8.5 8.5 0 0 1 66 49 Z" fill="#e63946"/><circle cx="26" cy="76" r="6" fill="#fff6dc" stroke="#8a5530" stroke-width="3"/><circle cx="16" cy="90" r="4" fill="#fff6dc" stroke="#8a5530" stroke-width="3"/></svg>'},
    {k:'yes',label:'Yes, it is printed, so it is true',icon:'<svg viewBox="0 0 100 100"><rect x="22" y="10" width="56" height="80" rx="4" fill="#ffd23f" stroke="#8a5530" stroke-width="4"/><path d="M32 28 H68 M32 42 H68 M32 56 H58" stroke="#8a5530" stroke-width="5" stroke-linecap="round"/><path d="M34 76 l8 8 l16 -16" fill="none" stroke="#1f7a3a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'fo-written'},
    {k:'vote',label:'Yes, if we all agree',icon:'<svg viewBox="0 0 100 100"><circle cx="22" cy="40" r="9" fill="#f2c9a0" stroke="#8a5530" stroke-width="3"/><circle cx="50" cy="34" r="9" fill="#f2c9a0" stroke="#8a5530" stroke-width="3"/><circle cx="78" cy="40" r="9" fill="#f2c9a0" stroke="#8a5530" stroke-width="3"/><path d="M8 80 Q22 52 36 80 Z M36 74 Q50 46 64 74 Z M64 80 Q78 52 92 80 Z" fill="#a8c8ff" stroke="#8a5530" stroke-width="3" stroke-linejoin="round"/><path d="M16 16 l6 6 l10 -10 M44 10 l6 6 l10 -10 M72 16 l6 6 l10 -10" fill="none" stroke="#1f7a3a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'fo-agree'}]},
  toyTip:'Ask: could we check this at the bakery?',
  toy:{type:'sort',prompt:'The old flyer. Which lines can be checked?',
    bins:[{id:'fact',label:'Can be checked'},{id:'op',label:'Opinion (what I think)'}],
    items:[
      {t:'We open at 8 o\'clock.',bin:'fact',hint:'Walk past at 8 o\'clock and see.'},
      {t:'We are at number 9.',bin:'fact',hint:'Look at the number on the gate.'},
      {t:'A cake costs 200 rupees.',bin:'fact',hint:'Ask the price. You can check it, so it is not an opinion.',m:'fo-trueonly'},
      {t:'We bake naan and rusks.',bin:'fact',hint:'Look on the shelves.'},
      {t:'Our cake is the best.',bin:'op',hint:'Others may like another cake. Nobody can check "best".',m:'fo-agree'},
      {t:'Rusks are a lovely snack.',bin:'op',hint:'Printed, but still what someone thinks.',m:'fo-written'},
      {t:'You will love our naan.',bin:'op',hint:'Will you? Only you can say.'},
      {t:'Our shop smells wonderful.',bin:'op',hint:'"Wonderful" is a feeling about the smell.'}
    ],need:8},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='no'?'You said no. Right! "Best" is what someone thinks, and nobody can check it.':(E.pred==='yes'?'You said yes, because it is printed. A fair guess, but being printed does not make a line a fact. Nobody can check "best".':'You said yes, if we all agree. A fair guess, but agreeing is not checking. Another person may like a different cake best.');}},
    {who:'mehru',face:'think',holds:{mehru:'stamp'},say:'A {{fact}} can be checked, and it is true. If we check a line and it is false, it is a mistake. An {{opinion}} is what someone thinks or feels, and others may disagree.'},
    {who:'mehru',face:'happy',say:'Words like best, lovely and wonderful signal an opinion. So does "I think". Add "because" to back it up.'},
    {who:'narrator',scene:'hillRoad',say:'At house 9 the gate says 9. The sign says 8 o\'clock. The shelves hold naan and rusks. The price board says cake 300 rupees.'},
    {who:'rayyan',face:'happy',say:'I checked the gate number twice. It is still 9.'},
    {who:'daud',face:'happy',holds:{daud:'mailBag'},say:'The flyer says 200. We checked: it is 300 today. So that line is a false claim now.'},
    {who:'inaya',face:'smug',holds:{inaya:'notebook'},say:'This naan is the best on the hill. That\'s a fact!'},
    {who:'inaya',face:'worry',say:'Let me check that. It\'s my opinion. Even checkers need checking.'},
    {who:'kaghaz',face:'smug',say:'The best rusk is the one I am given.'},
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'That is a clear opinion, Kaghaz. Here is your carrot. And CHECKED! The flyer goes home.'},
    {who:'rayyan',face:'cheer',say:'A fact can be checked and is true. An opinion is what someone thinks or feels.'}
  ],
  why:[
    {q:'But WHY is "200 rupees" not a fact now?',a:'We checked it, and it is not true today. So it is a false claim, a mistake. It is not an opinion, because we could check it.'},
    {q:'But WHY can\'t we check "the best"?',a:'Best is what someone thinks. Another person may like a different cake best.'}
  ],
  turn:[
    {type:'teach',c:'fo-check',q:'Kaghaz asks: "I checked the price on a flyer, and it is wrong. Is it an opinion now?" What do you say?',opts:['No: we can check it, so it is a mistake',{t:'Yes: a wrong line is always an opinion',m:'fo-trueonly'},{t:'Yes, and opinions are bad to print',m:'fo-badopinion'}],a:0,why:'If we check a line and it is false, it is a false claim: a mistake. It is not a fact, and not an opinion. Opinions are not bad: they are what someone thinks.',hint:'Can we check a price and find it wrong? Is that what someone feels?'},
    {type:'fill',c:'fo-signal',q:'To back up an opinion, add a reason with the word ___.',bank:['because',{t:'nothing: no reason needed',m:'fo-noreason'},'fact'],a:'because',why:'"Because" gives the reason, so the opinion is stronger.',hint:'Which little word starts a reason?'},
    {c:'fo-check',q:'A new flyer has three lines. Which one can we check?',opts:['The bakery has 2 ovens.',{t:'Our naan is the softest.',m:'fo-written'},{t:'Our 2 cakes are the best.',m:'fo-number'}],a:0,why:'We can count the ovens. If there are 2, it is a fact. "Softest" and "best" are what someone thinks, even in print.',hint:'Which one could you find out by looking inside the bakery?'},
    {c:'fo-signal',q:'The flyer says a cake costs 200 rupees. Today it is 300. What is "200 rupees" now?',opts:['A false claim: we checked the price',{t:'An opinion, because it is wrong',m:'fo-trueonly'},{t:'Still a fact, as it was printed',m:'fo-written'}],a:0,why:'We can check the price, and it is not true today. So it is a false claim, a mistake. It is not a fact, and not an opinion.',hint:'Can we check the price? Does being wrong make it what someone thinks?'},
    {think:'Say Time! Say it aloud to a grown-up at home, or to a toy. Give one fact and one opinion about your favourite food. Start the opinion with "I think". Then tap Peek.',peek:'One way: "Mangoes grow on trees. I think mangoes are the best fruit because they are sweet." Check yours: 1) a fact someone could check? 2) an opinion with "I think"? 3) a reason with "because"? 4) slow and clear?',c:'fo-check'},
    {c:'fo-check',transfer:true,q:'A poster says: "The match starts at 3 o\'clock. It will be the best match ever!" It did start at 3. Which part is a fact?',opts:['The start time of 3 o\'clock',{t:'The best match ever: I agree',m:'fo-agree'},{t:'Both, as both are printed',m:'fo-written'}],a:0,why:'We can check the start time on a clock, and it was true. "The best match ever" is what someone thinks.',hint:'Which part could you check by looking at a clock?'}
  ],
  more:[
    {c:'fo-check',q:'Amir says, "Our school has 9 classrooms." You count them and find 8. What was his line?',opts:['A mistake: we checked and it is false',{t:'An opinion, because it was not true',m:'fo-trueonly'},{t:'A fact, because it has a number',m:'fo-number'}],a:0,why:'We can check it by counting. It is false, so it is a mistake, not an opinion.',hint:'Could you check his line?'},
    {c:'fo-check',q:'Sana says, "Mango is the tastiest fruit." All her friends agree. What is her line now?',opts:[{t:'Now a fact, since all her friends agree',m:'fo-agree'},'Still an opinion: agreeing is not proof',{t:'A mistake, because opinions are bad',m:'fo-badopinion'}],a:1,why:'"Tastiest" is what someone thinks. Other people may like a different fruit, even if her friends agree.',hint:'Could another person think differently?'},
    {c:'fo-signal',q:'Which line gives an opinion AND a reason for it?',opts:[{t:'I think kites are the most fun of all toys.',m:'fo-noreason'},'My kite has a long tail, and it is blue.','I think kites are fun, because they dance.'],a:2,why:'"I think" shows an opinion, and "because they dance" gives the reason.',hint:'Look for the word that brings in a reason.'},
    {c:'fo-signal',q:'"Cricket is a wonderful game." What can you say about this line?',opts:[{t:'Adding a reason would not help it',m:'fo-noreason'},'It is an opinion: "wonderful" shows it','It is a fact, as cricket is a game'],a:1,why:'"Wonderful" tells what someone thinks. A reason with "because" would make the opinion stronger.',hint:'Which word tells what someone thinks?'}
  ],
  recall:[
    {type:'fill',c:'join-meaning',q:'I like this bakery ___ the rusks are crunchy.',bank:['because',{t:'so',m:'join-becauseso'},{t:'but',m:'join-butnocontrast'}],a:'because',why:'The crunchy rusks are the reason, so "because" fits.',hint:'Which part gives the reason?'},
    {c:'infer-show',q:'A boy stamps his foot and folds his arms. How does he feel?',opts:['Cross: both clues show it',{t:'We cannot tell: he did not say',m:'infer-mustsay'},{t:'Happy: he is dancing',m:'infer-guess'}],a:0,why:'Stamping and folded arms are clues that agree. They show he is cross, without the word.',hint:'What do his actions show?'},
    {c:'infer-evidence',q:'Which clue shows a girl is excited?',opts:['She jumps up and down',{t:'The day is warm and sunny',m:'infer-weather'},{t:'She has a new kite',m:'infer-literal'}],a:0,why:'Jumping up is something she does, and it shows her feeling. The weather and the kite do not.',hint:'Look for something the girl does.'}
  ],
  gadget:{id:'fact-or-opinion-scales',name:'Fact-or-Opinion Scales',line:'Checkable lines go on one side, what someone thinks on the other.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Say Time for tonight: one fact and one opinion about your favourite food. Say the opinion with \'I think\' and \'because\'.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) a fact someone could check, 2) \'I think\', 3) a reason with \'because\', 4) slow and clear. Then try it on someone!'},
    {who:'narrator',scene:'sorting',say:'Thursday. Letter 4 is written in big, cross letters.'},
    {who:'rayyan',face:'think',say:'Listen: "Your goat did not nibble Dadi\'s mint. He devoured it!"'},
    {who:'kaghaz',face:'worry',say:'It wasn\'t Kaghaz. I was not even born.'}
  ],teaser:'Strong words, soft words'}
});
})();
