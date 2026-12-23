/* World 4 "The Fair Paper", chapter 4: Dear Sir, or Hi There? (w4-formal). Sort toy: which of Rayyan's lines are formal (for the council) and which informal (for a friend)? Pen Time. 10+. Note 4 (Thursday) is read in the hook. */
(function(){
PL.word({id:'formal',w:'formal',say:'FOR-mul',room:'4.4',mean:'Polite and careful, for people you do not know well.',ex:'Rayyan wrote a formal letter to the town council.',ur:'رسمی'});
PL.word({id:'informal',w:'informal',say:'in-FOR-mul',room:'4.4',mean:'Friendly and relaxed, for friends and family.',ex:'Inaya sent Rayyan an informal note: "See you at the fair!"',ur:'غیر رسمی'});

NEXT.concept({id:'reg-choose',name:'Formal or informal?',world:'w4',room:'4.4',sum:'I write formally to people I do not know well, and informally to friends: the reader decides.',home:'Pen Time: write the first two lines of a polite letter to the town council asking to keep the fair open until 8 o\'clock. Check: 1) "Dear Sir or Madam," 2) full words, no short forms 3) polite, no "Guess what?" 4) a capital letter and a full stop.',dinner:'Ask them to read it aloud. Look for: "Dear Sir or Madam,", full words, polite and calm words, a capital letter and a full stop. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'reg-parts',name:'Formal starts and endings',world:'w4',room:'4.4',sum:'Formal letters start "Dear Sir or Madam," and end "Yours faithfully,"; notes to friends can say "Hi!" and "See you soon!".',dinner:'Say thank you three ways: to a friend, to a shopkeeper you have never met, to the town council. What changes?',home:'Look at a letter or notice at home: is it formal or informal? Which words tell you?'});

NEXT.misc({id:'reg-long',c:'reg-choose',kid:'Formal means polite and clear, not long.',parent:'Children often think that formal writing means long, fancy words.',talk:'Ask: which is more polite, "Please may I have some water?" or a very long sentence with big words? Why?'});
NEXT.misc({id:'reg-informalbad',c:'reg-choose',kid:'Informal is right for friends; it is not a mistake.',parent:'Children may think that friendly, chatty writing is simply wrong.',talk:'Ask: is it a mistake to text a best friend "See you soon!"? Who would it be wrong for?'});
NEXT.misc({id:'reg-sameall',c:'reg-choose',kid:'Choose your words to suit your reader.',parent:'Children may write to a stranger, an official and a friend in exactly the same way.',talk:'Ask how they would ask for a glass of water: from a friend, from a shopkeeper and from a stranger. What changes?'});
NEXT.misc({id:'reg-shortforms',c:'reg-parts',kid:'In a formal letter, write the full words: it will.',parent:'Children often use short forms like it\'ll and can\'t everywhere, as they do in speech.',talk:'Ask them to say "it will" and "it\'ll". Which one would they use for a letter to the council?'});
NEXT.misc({id:'reg-endmix',c:'reg-parts',kid:'Dear Sir or Madam goes with Yours faithfully.',parent:'Children may mix a formal start with a friendly end, or the other way round.',talk:'Ask them to match: "Dear Sir or Madam," goes with which ending? Where would "See you soon!" go?'});
NEXT.misc({id:'reg-exclaim',c:'reg-parts',kid:'A formal letter stays calm: no "Guess what?" and no shouting.',parent:'Children may think that chatty questions and exclamation marks make a formal letter friendlier.',talk:'Ask them to turn "Guess what? We want more time!" into a calm line for the council.'});

NEXT.episode({
  id:'w4-formal',title:'Dear Sir, or Hi There?',world:'w4',room:'4.4',age:'10+',scene:'postOffice',
  concepts:['reg-choose','reg-parts'],words:['formal','informal'],
  hook:[
    {who:'narrator',say:'Rayyan is already writing, very fast. Ink flies across the page.'},
    {who:'rayyan',face:'cheer',holds:{rayyan:'wordjar'},say:'My draft: "Hi Council! Guess what? Keep the fair open, it\'ll be super fun!"'},
    {who:'kaghaz',face:'think',say:'And tell them hi is how tall the Ferris wheel is.'},
    {who:'rayyan',face:'think',say:'High, Kaghaz: h-i-g-h, tall. Hi, h-i, is hello. Hmm. Is "Hi" right for the council?'},
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Note 4 came this morning. "Respectfully, we wish to thank someone who has served this town for 25 years."'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'Respectfully. That is the opposite of "Hi Council".'},
    {who:'rayyan',face:'wow',say:'Who has been here 25 years? The clock tower?'},
    {who:'kaghaz',face:'smug',say:'I have been here three winters. It wasn\'t Kaghaz.'},
    {who:'mehru',face:'think',say:'The words we choose depend on who will read them. Which lines fit the council?'}
  ],
  predict:{q:'Should a letter to the council sound like a note to a friend?',c:'reg-choose',truth:'reader',opts:[
    {k:'reader',label:'No: it depends on the reader',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="40" width="30" height="8" rx="2" fill="#3a3a48" stroke="#222" stroke-width="2"/><rect x="20" y="14" width="18" height="28" rx="3" fill="#3a3a48" stroke="#222" stroke-width="2"/><rect x="20" y="34" width="18" height="5" fill="#e2574c"/><path d="M56 70 A20 20 0 0 1 96 70Z" fill="#4a7bd0" stroke="#222" stroke-width="2"/><path d="M52 70 H72 V76 H52Z" fill="#2b5aa8" stroke="#222" stroke-width="2"/><path d="M14 90 H46 M56 90 H92" stroke="#1f7a3a" stroke-width="4" stroke-linecap="round"/></svg>'},
    {k:'same',label:'Yes: write the same way to all',icon:'<svg viewBox="0 0 100 100"><rect x="8" y="30" width="34" height="40" rx="4" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M8 34 L25 52 L42 34" fill="none" stroke="#8a5530" stroke-width="3"/><rect x="58" y="30" width="34" height="40" rx="4" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M58 34 L75 52 L92 34" fill="none" stroke="#8a5530" stroke-width="3"/><path d="M45 44 H55 M45 56 H55" stroke="#8a5530" stroke-width="4" stroke-linecap="round"/></svg>',m:'reg-sameall'},
    {k:'long',label:'No: use the longest words you know',icon:'<svg viewBox="0 0 100 100"><rect x="6" y="38" width="88" height="24" rx="5" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M14 50 H30 M34 50 H52 M56 50 H70 M74 50 H86" stroke="#8a5530" stroke-width="5" stroke-linecap="round"/><path d="M20 22 L28 30 M50 18 L50 30 M80 22 L72 30" stroke="#f2b134" stroke-width="4" stroke-linecap="round"/></svg>',m:'reg-long'}]},
  toyTip:'Ask: would I say this to someone I have never met, or to a friend?',
  toy:{type:'sort',prompt:'Rayyan\'s lines are all mixed up. Who is each one for?',
    bins:[{id:'formal',label:'Formal (to the council)'},{id:'informal',label:'Informal (to a friend)'}],
    items:[
      {t:'Dear Sir or Madam,',bin:'formal',hint:'A polite start when you do not know the name.',m:'reg-sameall'},
      {t:'I am writing to ask...',bin:'formal',hint:'Full, careful words: formal.'},
      {t:'Yours faithfully,',bin:'formal',hint:'The formal ending that goes with "Dear Sir or Madam".',m:'reg-endmix'},
      {t:'Thank you for your time.',bin:'formal',hint:'Polite and short. Formal does not mean long words.',m:'reg-long'},
      {t:'Hi Rayyan!',bin:'informal',hint:'Hi is for friends.'},
      {t:'Guess what?',bin:'informal',hint:'A chatty question for a friend.',m:'reg-exclaim'},
      {t:'See you soon!',bin:'informal',hint:'You would say this to a friend.'},
      {t:'It\'ll be super fun!',bin:'informal',hint:'"It\'ll" and "super" are friendly words.',m:'reg-shortforms'}
    ],need:8},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='reader'?'You said no, it depends on the reader. Right! A note to a friend and a letter to the council need different words.':(E.pred==='same'?'You said yes, the same way to all. A fair guess, but the council does not know us, so we choose more careful words.':'You said the longest words you know. A fair guess, but formal means polite and clear. It does not mean long.');}},
    {who:'mehru',face:'think',holds:{mehru:'stamp'},say:'{{formal}} writing is polite and careful, for people we do not know well. {{informal}} writing is friendly, for friends and family.'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'The line "Thank you for your time" is formal, and it is short. Formal does not mean long words.'},
    {who:'rayyan',face:'happy',say:'The lines "Hi Rayyan!" and "See you soon!" are for my friends. And for Kaghaz.'},
    {who:'kaghaz',face:'smug',say:'Dear Sir or Madam, I would like a carrot. Yours faithfully, Kaghaz.'},
    {who:'mehru',face:'happy',say:'Very formal. Very hungry.'},
    {who:'narrator',say:'Together they write the letter. "Dear Sir or Madam, I am writing to ask if the Spring Fair may stay open until 8 o\'clock. Thank you for your time. Yours faithfully, The Lafzabad Post Office"'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},say:'CHECKED! And now the other kind of stamp, a postage stamp. There. Into the red letterbox it goes.'},
    {who:'rayyan',face:'smug',say:'I write formally to people I don\'t know well, and informally to friends.'}
  ],
  why:[
    {q:'But WHY not write "Hi" to the council?',a:'The council does not know us. Polite, careful words show we respect their time.'},
    {q:'But WHY is informal not wrong?',a:'Informal is right for friends. The only mistake is choosing the wrong one for the reader.'}
  ],
  turn:[
    {type:'teach',c:'reg-choose',q:'Kaghaz says: "Write to everyone the same way. Words are words." What do you tell him?',opts:['No: choose words to suit each reader',{t:'Right: a council is just a big friend',m:'reg-sameall'},{t:'Right, and informal is always wrong',m:'reg-informalbad'}],a:0,why:'The reader decides. Friends get friendly words, and the council gets polite, careful ones. Informal is not wrong.',hint:'Would you speak to the council as you speak to Rayyan?'},
    {type:'fill',c:'reg-parts',q:'A letter to the council starts: "___ Sir or Madam,"',bank:['Dear',{t:'Hi',m:'reg-sameall'},{t:'Yours',m:'reg-endmix'}],a:'Dear',why:'A formal letter starts "Dear Sir or Madam,". "Hi" is for friends, and "Yours" comes at the end.',hint:'Which word is a polite start?'},
    {c:'reg-parts',q:'Which is the best ending for the letter to the council?',opts:['Yours faithfully,',{t:'See you at the fair!',m:'reg-sameall'},{t:'Yours most faithfully and truly,',m:'reg-long'}],a:0,why:'"Dear Sir or Madam" goes with "Yours faithfully,". A friendly goodbye is for friends, and longer is not more formal.',hint:'Which ending is short, polite and correct?'},
    {c:'reg-choose',q:'Which line is formal?',opts:['Please may the fair stay open?',{t:'It\'ll be fun, so say yes!',m:'reg-shortforms'},{t:'Guess what? We want loads more time!',m:'reg-exclaim'}],a:0,why:'"Please may the fair stay open?" is polite, calm and uses full words. The others use "it\'ll", "Guess what?" and shouting.',hint:'Which line is polite and calm, with full words?'},
    {think:'Pen Time! On paper, write the first two lines of a polite letter to the town council. Ask to keep the fair open until 8 o\'clock. Then tap Peek.',peek:'One way: "Dear Sir or Madam, I am writing to ask if the Spring Fair may stay open until 8 o\'clock." Check yours: 1) "Dear Sir or Madam,"? 2) full words, no "it\'ll"? 3) polite, with no "Guess what?"? 4) a capital letter and a full stop?',c:'reg-choose'},
    {c:'reg-parts',hard:true,q:'Why write "it will", not "it\'ll", in a letter to the council?',opts:['Full words sound polite and formal',{t:'"It\'ll" is a spelling mistake',m:'reg-informalbad'},{t:'Long words are always more formal',m:'reg-long'}],a:0,why:'"It\'ll" is not a mistake: it is friendly, so it suits friends. A formal letter uses the full words. Formal does not mean long.',hint:'Is "it\'ll" wrong, or just too friendly for the council?'},
    {c:'reg-choose',transfer:true,q:'You write a note to your best friend about the fair. Which start fits?',opts:['Hi! Guess what?',{t:'Dear Sir or Madam,',m:'reg-sameall'},{t:'Yours faithfully,',m:'reg-endmix'}],a:0,why:'A best friend gets a friendly start. "Dear Sir or Madam" is for people we do not know, and "Yours faithfully" is an ending.',hint:'Who will read it? Pick the start that suits them.'}
  ],
  more:[
    {c:'reg-choose',q:'You write to a head teacher you have never met. How should you write?',opts:['Politely and clearly, in full words',{t:'Just as you chat with your best friend',m:'reg-sameall'},{t:'With the longest words you can find',m:'reg-long'}],a:0,why:'You do not know this reader well, so write formally. Formal means polite and clear, not long.',hint:'Who will read it? Do you know them well?'},
    {c:'reg-choose',q:'"See you Sunday! Bring your bat!" Who is this note best for?',opts:['A manager you have never met','A friend who plays cricket with you',{t:'Nobody, as friendly words are wrong',m:'reg-informalbad'}],a:1,why:'The words are friendly, so they suit a friend. Informal writing is not a mistake.',hint:'Who would you talk to like this?'},
    {c:'reg-parts',q:'Which line suits a letter to a library manager you do not know?',opts:[{t:'I can’t make it, sorry!!',m:'reg-exclaim'},{t:'Can’t come Monday, OK?',m:'reg-shortforms'},'I cannot come on Monday.'],a:2,why:'It is calm and uses the full word "cannot". The others sound like notes to a friend.',hint:'Look for full words and a calm voice.'},
    {c:'reg-parts',q:'A letter to the council says: "Guess what?! The park bench is broken!!" Which change is best?',opts:['Make it calm: "The bench is broken."',{t:'Make it loud: "THE BENCH IS BROKEN!!"',m:'reg-exclaim'},{t:'Make it short: "Bench’s bust, mate."',m:'reg-shortforms'}],a:0,why:'A formal letter stays calm and polite. Shouting and chatty words do not suit the council.',hint:'How should a formal letter sound?'}
  ],
  recall:[
    {c:'speak-listener',q:'Rayyan reads the letter aloud to check it. What helps a listener most?',opts:['Speak slowly, with a clear voice',{t:'Talk super fast to save time',m:'speak-fast'},{t:'Shout so they cannot ignore it',m:'speak-loud'}],a:0,why:'A slow, clear voice lets the listener follow every word. Fast talk is hard to follow, and loud is not clear.',hint:'What helps a listener follow each word?'},
    {c:'speak-turns',q:'Someone disagrees with Rayyan. What is a polite reply?',opts:['"I see what you mean, but..."',{t:'"No! You are wrong."',m:'speak-rude'},{t:'Start talking before they finish',m:'speak-interrupt'}],a:0,why:'"I see what you mean, but..." stays kind and lets them finish. Saying "you are wrong" is rude, and cutting in is not taking turns.',hint:'Which reply is kind and lets the other person finish?'},
    {type:'fill',c:'end-marks',q:'May the fair stay open until 8 o\'clock___',bank:['?',{t:'.',m:'end-fullonly'},{t:'!',m:'end-bangall'}],a:'?',why:'The line asks something, so it needs a question mark. A full stop is for telling sentences.',hint:'Is the line asking something, or telling?'}
  ],
  gadget:{id:'two-hat-stand',name:'Two-Hat Stand',line:'A top hat for the council, a cap for friends. Kaghaz wears one on each horn.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: write the first two lines of a polite letter to the town council. Ask to keep the fair open until 8 o\'clock.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) "Dear Sir or Madam,", 2) full words, no short forms, 3) polite, no "Guess what?", 4) a capital letter and a full stop. Then read it aloud!'},
    {who:'narrator',scene:'postOffice',say:'Friday morning. Two things in the letterbox: note 5, and the council\'s reply.'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},say:'The reply says: "Dear Post Office, Yes. The fair may stay open until 8 o\'clock. Yours faithfully, The Town Council"'},
    {who:'rayyan',face:'think',holds:{rayyan:'wordjar'},say:'Until 8! Now we need everyone to come. But Rani\'s poster says only: COME. FAIR. SATURDAY.'},
    {who:'narrator',scene:'fair',say:'At the fair ground by the stream, Rani waves a very plain poster.'}
  ],teaser:'Make them want to come'}
});
})();
