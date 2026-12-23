/* World 3 "The Hill Post", chapter 2: Reading Between the Lines (w3-clues). Highlight toy: tap the three clues that show Bilal was nervous. Pen Time. Letter 2 goes to house 4. */
(function(){
PL.word({id:'infer',w:'infer',say:'in-FUR',room:'3.2',mean:'To work something out from clues.',ex:'From his shaking hands, Inaya could infer that Bilal felt nervous.',root:'from Latin "inferre", to bring in',ur:'نتیجہ اخذ کرنا'});
PL.word({id:'clue',w:'clue',say:'KLOO',room:'3.2',mean:'A small sign that helps you work something out.',ex:'Bilal\'s untouched breakfast was a clue to his feeling.',ur:'سراغ'});

NEXT.concept({id:'infer-show',name:'Writers show feelings with clues',world:'w3',room:'3.2',sum:'Writers often show a feeling with clues instead of saying it, and I can infer it.',home:'Pen Time: write two sentences that show someone is happy, without the word "happy". Check: 1) no word "happy" 2) an action that shows the feeling 3) a capital letter and a full stop in each.',dinner:'Ask them to read it aloud. Look for: no word "happy", an action that shows the feeling, capital letters and full stops. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'infer-evidence',name:'Point to the words that tell you',world:'w3',room:'3.2',sum:'I point to the words that tell me, and I look for clues that agree.',dinner:'Act a feeling without words; they name it and say which clue told them.',home:'In a picture book, find one feeling the words never name.'});

NEXT.misc({id:'infer-mustsay',c:'infer-show',kid:'Writers often show a feeling without naming it.',parent:'Children often believe a feeling only counts when the exact word is written down.',talk:'Read a short story part and ask: how does she feel? Which words tell you, when the feeling is never named?'});
NEXT.misc({id:'infer-guess',c:'infer-evidence',kid:'Your answer must fit the clues in the words.',parent:'Children may name any feeling without checking it against the words on the page.',talk:'After their answer, ask: which clue in the words agrees with that feeling?'});
NEXT.misc({id:'infer-weather',c:'infer-evidence',kid:'The weather is about the sky, not how someone feels.',parent:'Children often link sunny weather with happy feelings, even when a character feels something else.',talk:'Ask: could someone feel worried on a sunny day? Think of a day when that happened to you.'});
NEXT.misc({id:'infer-literal',c:'infer-evidence',kid:'A new bat tells us about the bat, not the feeling.',parent:'Children may treat a plain object, such as a new bat, as a clue to a feeling when it only describes the object.',talk:'Name an object in a story. Does it show a feeling, or does it only tell you about the object?'});
NEXT.misc({id:'infer-onefeel',c:'infer-show',kid:'Feelings can change: nervous before, happy after.',parent:'Children may think a character keeps one feeling from the start of a story to the end.',talk:'Ask: how did she feel before, and how did she feel after? Which words show the change?'});
NEXT.misc({id:'infer-oneclue',c:'infer-evidence',kid:'Look for clues that agree, then decide.',parent:'Children often decide from a single clue, such as shaking hands, and stop looking.',talk:'Before they name a feeling, ask for two clues that agree.'});

NEXT.episode({
  id:'w3-clues',title:'Reading Between the Lines',world:'w3',room:'3.2',age:'8+',scene:'sorting',
  concepts:['infer-show','infer-evidence'],words:['infer','clue'],
  hook:[
    {who:'narrator',scene:'sorting',say:'Rain on the window. Inaya has pinned Daud Sahib\'s map above the sorting table.'},
    {who:'mehru',face:'think',holds:{mehru:'stamp'},say:'Letter 2 is from a boy called Bilal. He writes: "Before we started, my hands were shaking."'},
    {who:'kaghaz',face:'think',say:'Who nose how Bilal felt? I have a nose.'},
    {who:'rayyan',face:'happy',say:'Knows, Kaghaz: k-n-o-w-s, to be sure of something. Your nose is for sniffing.'},
    {who:'rayyan',face:'smug',say:'Shaking hands? Maybe it was cold. Maybe he was dancing!'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'One clue can fool us. We need clues that agree.'},
    {who:'mehru',face:'happy',say:'He also asks about an apricot tree. Keep that for later.'},
    {who:'inaya',face:'think',say:'How did Bilal feel before the match, and which words tell us?'}
  ],
  predict:{q:'Bilal never writes how he felt before the match. Can we still tell?',c:'infer-show',truth:'yes',opts:[
    {k:'yes',label:'Yes, from clues in his words',icon:'<svg viewBox="0 0 100 100"><rect x="10" y="14" width="64" height="72" rx="6" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M22 34 H62 M22 50 H62 M22 66 H46" stroke="#c9b98a" stroke-width="5" stroke-linecap="round"/><path d="M22 50 H50" stroke="#1f7a3a" stroke-width="6" stroke-linecap="round"/><circle cx="66" cy="56" r="17" fill="#e4f3fb" fill-opacity=".7" stroke="#8a5530" stroke-width="5"/><path d="M78 69 L91 84" stroke="#8a5530" stroke-width="7" stroke-linecap="round"/></svg>'},
    {k:'no',label:'No, he must say the word',icon:'<svg viewBox="0 0 100 100"><path d="M14 22 H86 Q92 22 92 28 V60 Q92 66 86 66 H50 L32 84 L34 66 H14 Q8 66 8 60 V28 Q8 22 14 22Z" fill="#fff6dc" stroke="#8a5530" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="44" r="5" fill="#8a5530"/><circle cx="50" cy="44" r="5" fill="#8a5530"/><circle cx="68" cy="44" r="5" fill="#8a5530"/></svg>',m:'infer-mustsay'},
    {k:'sky',label:'Yes, from the weather',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="20" fill="#ffd23f" stroke="#e0a800" stroke-width="4"/><path d="M50 14 V24 M50 76 V86 M14 50 H24 M76 50 H86 M24 24 L31 31 M69 69 L76 76 M76 24 L69 31 M24 76 L31 69" stroke="#e0a800" stroke-width="5" stroke-linecap="round"/></svg>',m:'infer-weather'}]},
  toyTip:'Look for what Bilal DID before the match.',
  toy:{type:'highlight',prompt:'Bilal never says how he felt BEFORE the match. Tap 3 clues that show it.',
    text:'Dear Dada, Today was our big match against the Hill Road team. The sky was sunny and the grass was dry. Before we started, [[my hands were shaking]]. I [[could not eat my breakfast]], not even one paratha. I [[checked my bat three times]], and it was still the same new bat. Then I hit my first ball for four! After that I smiled all the way home. Is your apricot tree full of fruit yet? Please save me the biggest one. Love from Bilal',
    need:3,
    notes:['Shaking hands can show worry.','Too worried to eat: a clue.','Checking again and again shows he is nervous.'],
    decoys:[
      {t:'sunny',hint:'The weather does not tell us how Bilal feels.',m:'infer-weather'},
      {t:'new bat',hint:'That tells us about the bat, not his feeling.',m:'infer-literal'},
      {t:'smiled',hint:'A clue, but for AFTER the match. We want before.',m:'infer-onefeel'}
    ],
    miss:'Not a clue to his feeling. What did Bilal do?',
    done:'Three clues, one feeling: nervous!'},
  reveal:[
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:function(E){return E.pred==='yes'?'You said yes, from clues in his words. Right! Bilal never writes the feeling, but his words show it.':(E.pred==='no'?'You said he must say the word. Not quite: writers often show a feeling and never name it.':'You said the weather. A fair guess, but weather tells us about the sky, not about Bilal.');}},
    {who:'mehru',face:'think',holds:{mehru:'stamp'},say:'To {{infer}} is to work out what the writer does not say. You use each {{clue}}: a small sign that helps you work something out.'},
    {who:'inaya',face:'think',say:'Shaking hands alone could mean cold. Three clues that agree say nervous.'},
    {who:'rayyan',face:'cheer',say:'Then a FOUR! Nervous before, happy after.'},
    {who:'inaya',face:'happy',say:'Bilal asks about an apricot tree. On Daud Sahib\'s map, only house 4 has one.'},
    {who:'narrator',fx:'ding',say:'Mehru Apa seals the letter again and stamps it CHECKED. Then she stamps the corner of the map.'},
    {who:'kaghaz',face:'smug',say:'I checked my bell three times. I am not nervous. I am checking.'},
    {who:'inaya',face:'smug',say:'Writers often show feelings with clues, and I can work out the feeling from them.'}
  ],
  why:[
    {q:'But WHY not just write "I was nervous"?',a:'Showing lets us feel it with Bilal. We see his hands shake and we know.'},
    {q:'But WHY is "sunny" not a clue?',a:'The weather tells us about the sky. It says nothing about how Bilal feels inside.'}
  ],
  turn:[
    {type:'teach',c:'infer-show',q:'Kaghaz says: "Bilal never wrote nervous, so we cannot know." What do you tell him?',opts:['We can: the clues show it without the word',{t:'Right: a feeling must be written down',m:'infer-mustsay'},{t:'Right, so pick any feeling you like',m:'infer-guess'}],a:0,why:'Writers often show a feeling with clues instead of naming it. We can work it out from Bilal\'s words.',hint:'Can his actions tell you something, even without the word?'},
    {type:'fill',c:'infer-evidence',q:'Working out a feeling from clues in the words is called ___.',bank:['inferring',{t:'guessing',m:'infer-guess'},'imagining'],a:'inferring',why:'To infer is to work something out from clues. Guessing ignores the clues.',hint:'Which word means working it out from clues?'},
    {c:'infer-evidence',q:'Which clue shows Bilal was nervous?',opts:['He could not eat',{t:'The sky was sunny',m:'infer-weather'},{t:'He had a brand new bat',m:'infer-literal'}],a:0,why:'Being too worried to eat is something Bilal did, and it shows his feeling. The sky and the bat do not.',hint:'What did Bilal DO that shows worry?'},
    {c:'infer-show',q:'How did Bilal feel AFTER the match?',opts:['Happy: he smiled all the way home',{t:'Still nervous: feelings stay the same',m:'infer-onefeel'},{t:'Cold: his hands were shaking',m:'infer-oneclue'}],a:0,why:'He smiled all the way home, so he was happy. Feelings can change, and the shaking hands were before the match.',hint:'Which words tell you about the feeling after the match?'},
    {think:'Pen Time! On paper, write TWO sentences that show someone is happy, without the word "happy". Then tap Peek.',peek:'One way: "Zoya skipped down the lane. She hummed her favourite song." Check yours: 1) no word "happy"? 2) an action that shows the feeling? 3) a capital letter and a full stop in each?',c:'infer-show'},
    {c:'infer-evidence',transfer:true,q:'At a bus stop, a man taps his foot and checks his watch again and again. How does he feel?',opts:['Worried: both clues say he may be late',{t:'Happy: he likes tapping',m:'infer-guess'},{t:'We cannot tell: he did not say',m:'infer-mustsay'}],a:0,why:'Tapping and checking again and again are clues that agree: he is worried about being late.',hint:'Two actions that agree: which feeling fits both?'}
  ],
  more:[
    {c:'infer-show',q:'"Sana yawned, rubbed her eyes and laid her head on the desk." How does she feel?',opts:[{t:'No one knows: she never said',m:'infer-mustsay'},'Sleepy: her actions show it','Excited: she cannot keep still'],a:1,why:'Yawning, rubbing her eyes and resting her head are clues that she is sleepy.',hint:'What do her actions tell you?'},
    {c:'infer-show',q:'"Omar frowned at his broken tower. Aisha helped him fix it, and he grinned." What changed?',opts:[{t:'Nothing: he stayed upset all along',m:'infer-onefeel'},{t:'We cannot say: no feeling is named',m:'infer-mustsay'},'He went from upset to happy'],a:2,why:'The frown shows he was upset. The grin shows he was happy later. Feelings can change.',hint:'Compare his face before and after.'},
    {c:'infer-evidence',q:'"It was a wet day. Hina has a yellow coat. She could not stop smiling." Which words show how Hina feels?',opts:['She could not stop smiling',{t:'It was a wet day',m:'infer-weather'},{t:'Hina has a yellow coat',m:'infer-literal'}],a:0,why:'Her smile is something she does, and it shows she is happy. Rain and a coat do not.',hint:'Which words are about Hina’s feeling?'},
    {c:'infer-evidence',q:'"Ali’s voice shook." You think he may be sad. What should you do next?',opts:[{t:'Decide now: one clue is enough',m:'infer-oneclue'},'Look for more clues that agree',{t:'Pick the feeling you like best',m:'infer-guess'}],a:1,why:'A shaking voice could mean sad, scared or cold. More clues help you decide.',hint:'Could a shaking voice mean something else?'}
  ],
  recall:[
    {c:'adj-describe',q:'Which word is an adjective (a describing word)?',opts:['sunny',{t:'match',m:'adj-isnoun'},{t:'hit',m:'adj-isverb'}],a:0,why:'Sunny describes the day, so it is an adjective. Match is a thing and hit is a doing word.',hint:'Which word tells what something is like?'},
    {type:'fill',c:'find-detail',q:'The name after "Love from" tells you who the letter is ___.',bank:['from',{t:'for',m:'find-sender'},'about'],a:'from',why:'The name at the end is the writer, so the letter is from that person.',hint:'Is the name at the end the reader or the writer?'},
    {c:'find-scan',q:'You need the time a match starts. What do you do?',opts:['Scan for the time only',{t:'Read every word slowly',m:'find-readall'},{t:'Copy down every detail',m:'find-everything'}],a:0,why:'Scan for the time and skip the rest. Reading every word or copying everything is slow.',hint:'You need only one detail. Which way finds it fastest?'}
  ],
  gadget:{id:'between-the-lines-ruler',name:'Between-the-Lines Ruler',line:'Lay it under a line and look for what the writer shows but never says.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: write two sentences that show someone is happy, without the word "happy".'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) no word "happy", 2) an action that shows it, 3) a capital letter and a full stop in each. Then read it aloud!'},
    {who:'narrator',scene:'hillRoad',say:'At house 4 an old man sits under an apricot tree. He reads Bilal\'s letter and chuckles. "He still checks his bat three times," he says. Then he thanks them. Apricots for all, and a carrot for Kaghaz.'},
    {who:'narrator',scene:'sorting',say:'Wednesday. Letter 3 is not a letter at all. It is a bright yellow flyer.'},
    {who:'rayyan',face:'cheer',say:'HILL BAKERY! The best cake on the hill! So it must be true!'}
  ],teaser:'Fact or opinion?'}
});
})();
