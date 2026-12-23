/* World 4 "The Fair Paper", chapter 3: Write With Your Five Senses (w4-senses). Sort toy: which sense does each phrase from Rani's stall wake up? Pen Time. Note 3 (Wednesday) is read in the hook. */
(function(){
PL.word({id:'senses',w:'senses',say:'SEN-siz',room:'4.3',mean:'The five ways we notice things: seeing, hearing, smelling, tasting and touching.',ex:'Inaya used all her senses in Rani\'s Bakery.',ur:'حواس'});
PL.word({id:'description',w:'description',say:'dih-SKRIP-shun',room:'4.3',mean:'Words that help a reader see, hear and feel something.',ex:'Rani\'s description made Rayyan hungry.',root:'from Latin "describere", to write down',ur:'بیان'});

NEXT.concept({id:'sense-five',name:'Five senses',world:'w4',room:'4.3',sum:'To describe a place I use my senses: what I see, hear, smell, taste and touch.',home:'Pen Time: describe a kitchen or bakery in 3 sentences, each using a different sense. Check: 1) 3 sentences 2) a different sense in each 3) a sense word you can point to 4) a capital letter and a full stop.',dinner:'Ask them to read it aloud. Look for: three sentences, a different sense in each, sense words, capital letters and full stops. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'sense-words',name:'Sense words',world:'w4',room:'4.3',sum:'Each sense word wakes up one sense: hums (hear), golden (see), sticky (touch).',dinner:'Close your eyes in the kitchen: name one thing you hear, one you smell and one you feel.',home:'Find 3 sense words in a story or on a food packet, each for a different sense.'});

NEXT.misc({id:'sense-sightonly',c:'sense-five',kid:'We can hear, smell, taste and touch a place too.',parent:'Children often think that describing a place means only saying what you can see.',talk:'Ask them to close their eyes in the kitchen. What can they hear, smell and feel?'});
NEXT.misc({id:'sense-list',c:'sense-five',kid:'Naming things is not describing them: say how they look, sound or smell.',parent:'Children may think that a list of things is already a description.',talk:'Ask them to describe one thing on the table without saying its name: how does it look, feel or smell?'});
NEXT.misc({id:'sense-allinone',c:'sense-five',kid:'One or two senses in a sentence is plenty.',parent:'Children may try to squeeze all five senses into every sentence, and the sentence gets muddled.',talk:'Ask for one sentence about a mango that uses only smell, then one that uses only touch.'});
NEXT.misc({id:'sense-wrongsense',c:'sense-words',kid:'Glows is something you see. Which word is a sound?',parent:'Children may link a sense word to the wrong sense, for example a sight word for a sound.',talk:'Say the words hums, glows and sticky. Which sense does each one wake up?'});
NEXT.misc({id:'sense-touchfeel',c:'sense-words',kid:'Touch is what your skin feels: soft, hot, sticky.',parent:'Children may think that touch means feelings, like feeling happy or sad.',talk:'Ask: can your skin feel the word soft? Can your skin feel the word happy?'});
NEXT.misc({id:'sense-fact',c:'sense-words',kid:'A price is a plain fact: it does not let you see, hear or smell.',parent:'Children may think that prices and times help to describe a place.',talk:'Ask: does "20 rupees" help you smell a bun? What words would?'});

NEXT.episode({
  id:'w4-senses',title:'Write With Your Five Senses',world:'w4',room:'4.3',age:'8+',scene:'bakery',guest:'rani',
  concepts:['sense-five','sense-words'],words:['senses','description'],
  hook:[
    {who:'narrator',say:'Trays of naan and rusks cool on the shelves. Flour is everywhere, and Rani is kneading a big lump of dough.'},
    {who:'rani',face:'happy',holds:{rani:'rollingpin'},say:'A piece about my stall? I am not a writer. I only know dough.'},
    {who:'kaghaz',face:'think',say:'I knead a carrot. Very badly.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Need, Kaghaz: n-e-e-d, when you must have something. Knead, k-n-e-a-d, is pressing dough, like Rani. Look, flour puffs up!'},
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Note 3 came this morning. "Her stamp goes thump, the kettle hums and the room smells of warm chai."'},
    {who:'rayyan',face:'think',holds:{rayyan:'wordjar'},say:'A stamp that goes thump? Kaghaz, do you have a stamp?'},
    {who:'kaghaz',face:'smug',say:'It wasn\'t Kaghaz. I cannot hold a pen.'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'The note lets us HEAR and SMELL a room. "The bread is brown" only lets us see.'},
    {who:'mehru',face:'think',say:'Close your eyes. What else does the bakery give you?'}
  ],
  predict:{q:'How many senses can a description use?',c:'sense-five',truth:'five',opts:[
    {k:'five',label:'All five senses',icon:'<svg viewBox="0 0 100 100"><path d="M50 86 L18 58 M50 86 L34 38 M50 86 L50 28 M50 86 L66 38 M50 86 L82 58" stroke="#8a5530" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="56" r="11" fill="#e2574c" stroke="#8a5530" stroke-width="3"/><circle cx="34" cy="36" r="11" fill="#f2b134" stroke="#8a5530" stroke-width="3"/><circle cx="50" cy="26" r="11" fill="#7bc47f" stroke="#8a5530" stroke-width="3"/><circle cx="66" cy="36" r="11" fill="#6fb1e8" stroke="#8a5530" stroke-width="3"/><circle cx="82" cy="56" r="11" fill="#b58be0" stroke="#8a5530" stroke-width="3"/></svg>'},
    {k:'one',label:'Only one: what you see',icon:'<svg viewBox="0 0 100 100"><path d="M8 50 Q50 14 92 50 Q50 86 8 50Z" fill="#fff6dc" stroke="#8a5530" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="50" r="15" fill="#4a7bd0" stroke="#8a5530" stroke-width="3"/><circle cx="50" cy="50" r="6" fill="#222"/></svg>',m:'sense-sightonly'},
    {k:'none',label:'None: just list the things',icon:'<svg viewBox="0 0 100 100"><rect x="20" y="14" width="60" height="72" rx="6" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><circle cx="33" cy="34" r="4" fill="#8a5530"/><circle cx="33" cy="52" r="4" fill="#8a5530"/><circle cx="33" cy="70" r="4" fill="#8a5530"/><path d="M44 34 H68 M44 52 H68 M44 70 H68" stroke="#8a5530" stroke-width="5" stroke-linecap="round"/></svg>',m:'sense-list'}]},
  toyTip:'Close your eyes: is it seen, heard, smelt, tasted or felt?',
  toy:{type:'sort',prompt:'Rani\'s stall. Which sense does each phrase wake up?',
    bins:[{id:'see',label:'See'},{id:'hear',label:'Hear'},{id:'smell',label:'Smell'},{id:'tt',label:'Taste or touch'}],
    items:[
      {t:'golden crusts',bin:'see',hint:'Golden is a colour: you see it.'},
      {t:'flour on Rani\'s nose',bin:'see',hint:'You see the white flour.'},
      {t:'the oven hums',bin:'hear',hint:'Hums is a sound: ears!',m:'sense-wrongsense'},
      {t:'trays clatter',bin:'hear',hint:'Clatter is a sound, not a picture.',m:'sense-sightonly'},
      {t:'a smell of warm cardamom',bin:'smell',hint:'Noses: it says smell.'},
      {t:'air that smells of toast',bin:'smell',hint:'Toast you can smell before you see it.'},
      {t:'soft, sticky dough',bin:'tt',hint:'Fingers feel soft and sticky.',m:'sense-sightonly'},
      {t:'salty butter on my tongue',bin:'tt',hint:'Your tongue tastes it.'}
    ],need:8},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='five'?'You said all five. Right! A good description can use seeing, hearing, smelling, tasting and touching.':(E.pred==='one'?'You said only one, what you see. A fair guess, but sight is just one of five. Sounds and smells put a reader inside the bakery.':'You said none, just list the things. A fair guess, but a list does not let a reader see, hear or smell anything.');}},
    {who:'mehru',face:'think',holds:{mehru:'stamp'},say:'Our five {{senses}} are seeing, hearing, smelling, tasting and touching. A good {{description}}, words that help a reader see and feel a place, uses more than sight.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Trays clatter: we hear it. Soft, sticky dough: we feel it.'},
    {who:'rani',face:'cheer',holds:{rani:'rollingpin'},say:'So I AM a writer. I write with my nose!'},
    {who:'rayyan',face:'cheer',say:'And the crowd can smell the rusks from the boundary rope!'},
    {who:'kaghaz',face:'smug',say:'Sniff, sniff. I will describe this rusk with my taste.'},
    {who:'rani',face:'happy',say:'Not the rusk, Kaghaz. Here is a carrot. Describe that.'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},say:'Rani\'s piece is CHECKED! Oh, a puff of flour has covered my stamp.'},
    {who:'inaya',face:'smug',say:'To describe a place I use my senses: what I see, hear, smell, taste and touch.'}
  ],
  why:[
    {q:'But WHY not just say what we see?',a:'Readers have five senses too. A sound or a smell puts them right inside the bakery.'},
    {q:'But WHY is "I feel happy" not touch?',a:'Touch is what your skin feels: soft, hot, sticky. Happy is a feeling inside you.'}
  ],
  turn:[
    {type:'teach',c:'sense-five',q:'Kaghaz read on a sign: "To describe a place, just say what you can see." Is the sign right?',opts:['No: you can use all five senses, not just sight',{t:'Yes: describing is all about seeing',m:'sense-sightonly'},{t:'No: use all five senses in every line',m:'sense-allinone'}],a:0,why:'A description can use all five senses. One or two in a sentence is plenty, so no sentence needs all five.',hint:'Close your eyes in the bakery. Can you still notice things?'},
    {type:'fill',c:'sense-words',q:'Which word lets you HEAR the oven? "The oven ___ softly."',bank:['hums',{t:'glows',m:'sense-wrongsense'},'sits'],a:'hums',why:'Hums is a sound, so it wakes up hearing. Glows is something you see.',hint:'Which word is a sound?'},
    {c:'sense-words',q:'Which phrase lets you SMELL the bakery?',opts:['the smell of hot rusks',{t:'a bright yellow tray of buns',m:'sense-sightonly'},{t:'buns, 20 rupees each',m:'sense-fact'}],a:0,why:'The smell of hot rusks is for your nose. A colour is for your eyes, and a price is a plain fact.',hint:'Which phrase is for your nose?'},
    {c:'sense-five',q:'Which sentence uses TWO senses?',opts:['The warm naan smells of butter.',{t:'The naan, the tray, the oven and the jar.',m:'sense-list'},{t:'I feel happy in the bakery.',m:'sense-touchfeel'}],a:0,why:'Warm is a touch word and smells is a smell word, so it uses two senses. A list only names things, and feeling happy is inside you.',hint:'Look for two sense words in the sentence.'},
    {think:'Pen Time! On paper, describe a kitchen or bakery in 3 sentences, each using a different sense. Then tap Peek.',peek:'One way: "Steam rises from the pot. The pan sizzles. The kitchen smells of onions." Check yours: 1) 3 sentences? 2) a different sense in each? 3) a sense word you can point to? 4) a capital letter and a full stop?',c:'sense-five'},
    {c:'sense-five',transfer:true,q:'You describe a rainy bus stop. Which line adds a sense that is NOT sight?',opts:['Rain drums on the tin roof.',{t:'The bus is red and the sky is grey.',m:'sense-sightonly'},{t:'The number 7 bus comes at 5 o\'clock.',m:'sense-fact'}],a:0,why:'Drums is a sound, so it wakes up hearing. Red and grey are sight, and a time is a plain fact.',hint:'Which line has a sound, a smell or a feel in it?'}
  ],
  more:[
    {c:'sense-five',q:'Which line DESCRIBES a park, and does not just list things?',opts:[{t:'Grass, birds, a bench and a gate.',m:'sense-list'},'Soft grass tickles and birds chirp.','There is a park and it has things.'],a:1,why:'Soft, tickles and chirp let us feel and hear the park. A list only names things.',hint:'Which line can you feel or hear?'},
    {c:'sense-five',q:'Hamza writes, "The market is red, green and blue." Which next line adds a new sense?',opts:['Sellers shout and drums beat.',{t:'The stalls are yellow and pink.',m:'sense-sightonly'},{t:'The stalls, the carts, the bags.',m:'sense-list'}],a:0,why:'Shout and beat are sounds, so they wake up hearing. Colours only use sight.',hint:'Which line uses more than your eyes?'},
    {c:'sense-words',q:'Which phrase lets you FEEL something on your skin?',opts:[{t:'a golden evening sky',m:'sense-wrongsense'},'a loud school bell','a prickly wool scarf'],a:2,why:'Prickly is a touch word. Golden is something you see, and loud is something you hear.',hint:'Touch is what your skin feels.'},
    {c:'sense-words',q:'"The lake glitters." Which sense does "glitters" wake up?',opts:['Sight: we see it sparkle',{t:'Hearing: we hear a sound',m:'sense-wrongsense'},'Taste: we taste the water'],a:0,why:'Glitters means it shines with tiny sparks of light. We see that with our eyes.',hint:'Would you use your eyes, ears or tongue?'}
  ],
  recall:[
    {c:'adj-describe',q:'In "the soft brown bun", which words are adjectives (describing words)?',opts:['both soft and brown',{t:'bun, it is a thing',m:'adj-isnoun'},{t:'brown only: colours describe',m:'adj-colouronly'}],a:0,why:'Soft and brown both describe the bun. Bun is a noun, and colours are not the only describing words.',hint:'Which words tell us about the bun?'},
    {c:'effect-simile',q:'Which one is a simile?',opts:['The bun is as soft as a cloud',{t:'I like buns that are very light',m:'effect-like'},{t:'The bun costs 20 rupees',m:'effect-fact'}],a:0,why:'"As soft as a cloud" compares two things with "as". "I like buns" says what I enjoy, and a price is a plain fact.',hint:'Which one compares two different things?'},
    {c:'effect-words',q:'Why does a writer say the oven "roared", not "was on"?',opts:['So that readers can hear the oven',{t:'No reason: any word will do',m:'effect-noreason'},{t:'Because long words always win',m:'effect-long'}],a:0,why:'Roared is a sound word. Writers choose words on purpose, so we can hear the oven.',hint:'Which sense does "roared" wake up?'}
  ],
  gadget:{id:'five-sense-fan',name:'Five-Sense Fan',line:'Five colours, five senses. Kaghaz only ever opens the taste one.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: describe a kitchen or bakery in three sentences, each using a different sense.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) three sentences, 2) a different sense in each, 3) a sense word you can point to, 4) capital letters and full stops. Then read it aloud!'},
    {who:'narrator',scene:'postOffice',say:'Thursday morning. In the letterbox: note 4 and a letter from the town council. The fair must close at 6 o\'clock.'},
    {who:'rani',face:'worry',holds:{rani:'rollingpin'},say:'Six o\'clock? The fairy lights only look pretty after sunset!'},
    {who:'rayyan',face:'cheer',holds:{rayyan:'wordjar'},say:'Then we write to the council and ask for more time!'}
  ],teaser:'Dear Sir, or Hi There?'}
});
})();
