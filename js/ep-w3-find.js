/* World 3 "The Hill Post", chapter 1: Find It Fast (w3-find). Highlight toy: tap the three details a postman needs (who, which house, which day). Pen Time. Letter 1 goes to house 12. */
(function(){
PL.word({id:'scan',w:'scan',say:'SKAN',room:'3.1',mean:'To let your eyes run quickly over words to find one thing.',ex:'Daud Sahib could scan a faded letter and spot the house number at once.',ur:'کسی خاص چیز کو تیزی سے ڈھونڈنا'});
PL.word({id:'detail',w:'detail',say:'DEE-tayl',room:'3.1',mean:'One small fact or part of something.',ex:'The detail Daud Sahib needed was the colour of the gate.',ur:'تفصیل'});

NEXT.concept({id:'find-scan',name:'Scan for the details you need',world:'w3',room:'3.1',sum:'To find facts fast, scan for the exact details your job needs and skip the rest.',home:'Pen Time: write a delivery note with 3 details: who, which house, which day. Check: 1) a name with a capital letter 2) a house 3) a day with a capital letter 4) nothing extra.',dinner:'Ask them to read it aloud. Look for: a name, a house, a day, capital letters, nothing extra. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'find-detail',name:'A detail is one small fact',world:'w3',room:'3.1',sum:'A detail is one small fact. "Dear..." tells who a letter is for; the name at the end tells who wrote it.',dinner:'Read out a packet label: which detail tells you the price?',home:'Find a timetable or menu and scan for one detail in under ten seconds.'});

NEXT.misc({id:'find-everything',c:'find-detail',kid:'True is not the same as useful: take only what your job needs.',parent:'Children often copy every detail because each one is true, even when the job needs only a few.',talk:'Ask: what is in the letter, and what does the postman need? Which details can you skip?'});
NEXT.misc({id:'find-sender',c:'find-detail',kid:'"Dear..." tells who it is for; the name at the end wrote it.',parent:'Children often mix up the writer and the reader of a letter, because both names are on it.',talk:'Look at a card at home: who is it for, and who wrote it? Which words tell you?'});
NEXT.misc({id:'find-readall',c:'find-scan',kid:'To find one fact fast, let your eyes run until you spot it.',parent:'Children often believe that careful reading means reading every word, even when they need only one fact.',talk:'Find the 3 o\'clock bus on a timetable twice: reading every word, then scanning. Which was faster?'});
NEXT.misc({id:'find-firstword',c:'find-scan',kid:'Facts can hide anywhere, so scan the whole page.',parent:'Children may expect the answer in the first line, because that is where they start looking.',talk:'Hide one fact in the middle of a short text. Ask them to find it and say where they looked first.'});
NEXT.misc({id:'find-guess',c:'find-scan',kid:'Find it in the words, not in your head.',parent:'Children sometimes answer from a hunch or from memory without checking the page.',talk:'Ask a question about a poster, then ask: which words on the poster tell you?'});
NEXT.misc({id:'find-anyname',c:'find-detail',kid:'Capital letters start days and places too: Saturday is a day.',parent:'Children may think that every word with a capital letter is the name of a person.',talk:'Find capital-letter words in a book. Which are people, which are days and which are places?'});

NEXT.episode({
  id:'w3-find',title:'Find It Fast',world:'w3',room:'3.1',age:'8+',scene:'sorting',guest:'daud',
  concepts:['find-scan','find-detail'],words:['scan','detail'],
  hook:[
    {who:'narrator',scene:'sorting',say:'Monday afternoon. The painters scrape the peeling walls of the sorting room. One floor board by the pigeonholes wobbles.'},
    {who:'kaghaz',face:'think',say:'This board is so boring. I am board.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Bored, Kaghaz: b-o-r-e-d, fed up. A board is a plank of wood.'},
    {who:'narrator',fx:'ding',say:'A painter lifts the loose board. Underneath lie six dusty envelopes. The damp has faded every address except the words "Hill Road".'},
    {who:'rayyan',face:'wow',say:'Six letters that never got home!'},
    {who:'kaghaz',face:'worry',say:'It wasn\'t Kaghaz.'},
    {who:'daud',face:'happy',holds:{daud:'mailBag'},say:'Salaam, Apa. I came for chai. I walked the Hill Road for 30 years. Twenty houses, twenty gates.'},
    {who:'mehru',face:'think',holds:{mehru:'stamp'},say:'When an address is lost, the post office may open a letter, only to find its home. Then we seal it again.'},
    {who:'daud',face:'think',holds:{daud:'mailBag'},say:'A postman reads for three things: who, which house, which day. Can you find them fast?'}
  ],
  predict:{q:'A postman has only seconds at each gate. How should he read a faded letter?',c:'find-scan',truth:'scan',opts:[
    {k:'scan',label:'Look just for who, where and when',icon:'<svg viewBox="0 0 100 100"><rect x="12" y="10" width="62" height="80" rx="6" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M24 28 H62 M24 44 H62 M24 60 H62 M24 76 H48" stroke="#c9b98a" stroke-width="5" stroke-linecap="round"/><path d="M24 28 H42 M24 60 H50" stroke="#1f7a3a" stroke-width="6" stroke-linecap="round"/><circle cx="66" cy="50" r="15" fill="#e4f3fb" fill-opacity=".7" stroke="#8a5530" stroke-width="5"/><path d="M77 62 L90 78" stroke="#8a5530" stroke-width="7" stroke-linecap="round"/></svg>'},
    {k:'all',label:'Read every word slowly',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="10" width="72" height="80" rx="6" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M26 24 H74 M26 38 H74 M26 52 H74 M26 66 H74 M26 80 H60" stroke="#8a5530" stroke-width="5" stroke-linecap="round"/></svg>',m:'find-readall'},
    {k:'first',label:'Read only the first line',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="10" width="72" height="80" rx="6" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M26 26 H74" stroke="#8a5530" stroke-width="7" stroke-linecap="round"/><path d="M26 44 H74 M26 58 H74 M26 72 H60" stroke="#e0d2b0" stroke-width="5" stroke-linecap="round"/></svg>',m:'find-firstword'}]},
  toyTip:'Hunt only for who, which house and which day.',
  toy:{type:'highlight',prompt:'Daud Sahib needs 3 details: who it is for, which house, which day. Tap them.',
    text:'Dear [[Gulnaz]], Happy birthday, my little star! I hope this reaches you before your party on [[Saturday]]. I am sending it to your new home, [[the house with the blue gate]]. It is raining again here in the bazaar. My roof drips into a bucket, plink, plonk. I have baked you a lemon cake, but a cake cannot fit in an envelope! I will bring it on the bus next week. Wear your red raincoat and feed the hens for me. With love from Nani',
    need:3,
    notes:['Gulnaz: the person it is for.','Saturday: it must arrive before this day.','The blue gate: that is the house.'],
    decoys:[
      {t:'Nani',hint:'Nani WROTE the letter. Who is it FOR?',m:'find-sender'},
      {t:'raining again',hint:'True, but does it help the postman?',m:'find-everything'},
      {t:'lemon cake',hint:'A lovely detail, but the postman does not need it.',m:'find-everything'},
      {t:'red raincoat',hint:'True, but it will not find the house.',m:'find-everything'}
    ],
    miss:'Not needed. Look for a name, a house or a day.',
    done:'Who, where and when: found!'},
  reveal:[
    {who:'daud',face:'happy',holds:{daud:'mailBag'},say:function(E){return E.pred==='scan'?'You said look for who, where and when. Right! That is how a postman reads.':(E.pred==='all'?'You said read every word slowly. Careful reading is good, but a postman at a wet gate needs speed.':'You said only the first line. It gave the name, but the day and the house hid further down.');}},
    {who:'mehru',face:'think',holds:{mehru:'stamp'},say:'You {{scan}}: let your eyes run over the words, hunting for each {{detail}} your job needs. A detail is one small fact.'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'The name after "Dear" is who it is for. The name at the end wrote it. The rain and the cake are true, but we skip them.'},
    {who:'daud',face:'happy',holds:{daud:'mailBag'},say:'Blue gate. Number 12. I knocked on it many times.'},
    {who:'rayyan',face:'cheer',say:'Three details, three balls, three wickets!'},
    {who:'narrator',fx:'ding',say:'Mehru Apa seals the envelope again and stamps it CHECKED. Then she nearly stamps Daud Sahib\'s cap.'},
    {who:'rayyan',face:'smug',say:'When I need facts, I scan for the exact details my job needs.'}
  ],
  why:[
    {q:'But WHY skip the lemon cake? It is true!',a:'True, but it does not help the postman. Scanning means looking for the details your job needs.'},
    {q:'But WHY is Nani not the person it is for?',a:'"Dear Gulnaz" tells who it is for. "With love from Nani" tells who wrote it.'}
  ],
  turn:[
    {type:'teach',c:'find-scan',q:'Kaghaz was told: "To find who a letter is for, copy out every word." Is that a good tip?',opts:['No: scan for just the detail you need',{t:'Yes: copy it all, as every detail helps',m:'find-everything'},{t:'No: read it all slowly, word by word',m:'find-readall'}],a:0,why:'Scan for the one detail you need, here a name. Copying everything or reading slowly wastes the postman\'s time.',hint:'What does the postman need at the gate: every word, or one name?'},
    {type:'fill',c:'find-detail',q:'The name after "Dear" tells you who the letter is ___.',bank:['for',{t:'from',m:'find-sender'},'about'],a:'for',why:'The name after "Dear" is the person the letter is for. The name at the end is the writer.',hint:'Look at the start of Gulnaz\'s letter. Who gets it?'},
    {c:'find-detail',q:'Inaya scans for a person\'s name. Why is "Saturday" not it?',opts:['It is a day, not a person',{t:'Every capital word is a person',m:'find-anyname'},{t:'Names are only in the first line',m:'find-firstword'}],a:0,why:'Saturday is a day. Capital letters start days and places too, and a name can hide anywhere in a letter.',hint:'Is Saturday a person, a day or a place?'},
    {c:'find-scan',q:'Daud Sahib asks: "Which house?" Which detail answers him?',opts:['the new home with the blue gate',{t:'It is raining again here',m:'find-everything'},{t:'I guess number 1, the first',m:'find-guess'}],a:0,why:'The blue gate points to the house. The rain is true but does not help, and a guess does not use the words.',hint:'Which words point to a house?'},
    {think:'Pen Time! On paper, write a delivery note with 3 details: who it is for, which house and which day. Then tap Peek.',peek:'One way: "For Gulnaz, the house with the blue gate, before Saturday." Check yours: 1) a name with a capital letter? 2) a house? 3) a day with a capital letter? 4) nothing extra?',c:'find-scan'},
    {c:'find-scan',transfer:true,q:'A bus timetable lists many buses. You need the one to the hills. What do you do?',opts:['Scan for the word hills only',{t:'Read every line slowly from the top',m:'find-readall'},{t:'Look at the first line only',m:'find-firstword'}],a:0,why:'Let your eyes run until you spot "hills", and skip the other buses.',hint:'Which one word do you need from the page?'}
  ],
  more:[
    {c:'find-scan',q:'You need the price of a kite. The shop list has 30 lines. What should your eyes do?',opts:['Run down the list, hunting for "kite"',{t:'Read all 30 lines, one word at a time',m:'find-readall'},{t:'Stop at line 1 and take that price',m:'find-firstword'}],a:0,why:'To scan, let your eyes run until you spot the word you need. Then read its price.',hint:'You need only one line.'},
    {c:'find-scan',q:'"Art club is fun. We paint and glue. Bring an old shirt. We meet on Tuesday." Which day is the club?',opts:[{t:'Monday: clubs often start then',m:'find-guess'},'Tuesday: the last line says so',{t:'No day: the first line has none',m:'find-firstword'}],a:1,why:'The day is in the last line. Facts can be anywhere, so scan the whole note and do not guess.',hint:'Hunt for a day in every line.'},
    {c:'find-detail',q:'"Dear Omar, the match is on Friday. From Sara." Who wrote this note?',opts:[{t:'Omar: his name is at the top',m:'find-sender'},{t:'Friday: it has a capital letter',m:'find-anyname'},'Sara: her name is at the end'],a:2,why:'The name after "Dear" is who it is for. The name at the end is the writer.',hint:'Which name comes after "From"?'},
    {c:'find-detail',q:'"Dear Ben, we saw a rainbow. The party is at 5 o’clock. Love, Aunt Mina." You only need the party time. What do you note down?',opts:['Just this: at 5 o’clock',{t:'The rainbow and the time',m:'find-everything'},{t:'The whole note, word for word',m:'find-everything'}],a:0,why:'The time is the one detail you need. The rainbow may be true, but it does not help.',hint:'What does your job need?'}
  ],
  recall:[
    {c:'cap-names',q:'Which word always starts with a capital letter?',opts:['Saturday, it is a day',{t:'gate, it is important',m:'cap-important'},{t:'letter, it is a thing',m:'cap-allnouns'}],a:0,why:'Saturday is the name of a day, and days always start with a capital letter.',hint:'Which one is a special name?'},
    {c:'cap-common',q:'Which word stays small in the middle of a sentence?',opts:['postman',{t:'Lafzabad',m:'cap-onlypeople'},{t:'Monday',m:'cap-dayssmall'}],a:0,why:'Postman is a common word, so it stays small. Lafzabad and Monday are special names.',hint:'Which one is not a special name?'},
    {c:'sent-sense',q:'Which one makes complete sense?',opts:['The envelope was damp.',{t:'six old envelopes behind a board',m:'sent-anywords'},{t:'faded in the damp',m:'sent-nowho'}],a:0,why:'It says who or what, and tells us something about it. The others are missing a piece.',hint:'Which one has a who and a doing part?'}
  ],
  gadget:{id:'address-lens',name:'Address Lens',line:'It shows only who, where and when. Kaghaz looked through it for carrots.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: write a delivery note with three details: who, which house and which day.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) a name with a capital letter, 2) a house, 3) a day with a capital letter, 4) nothing extra. Then read it aloud!'},
    {who:'narrator',scene:'hillRoad',say:'Umbrellas go up on the Hill Road. At house 12 a young woman opens the blue gate. "Gulnaz? That\'s me! I was little then." She laughs and thanks them.'},
    {who:'daud',face:'happy',holds:{daud:'mailBag'},say:'Here, Inaya: my hand-drawn map. Houses 1 to 20, with tiny pictures. My knees prefer chai to hills. Take this.'},
    {who:'narrator',scene:'sorting',say:'Tuesday. Letter 2 is from a boy, and he wrote it on the day of a cricket match.'},
    {who:'rayyan',face:'think',say:'Cricket! But he never says how he felt.'}
  ],teaser:'Reading between the lines'}
});
})();
