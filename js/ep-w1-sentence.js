/* World 1 "The Market of Signs", chapter 3: Is It a Sentence Yet? (w1-sentence). Sort toy: does it make complete sense? Pen Time. */
(function(){
PL.word({id:'sentence',w:'sentence',say:'SEN-tuns',room:'1.3',mean:'A group of words that makes complete sense.',ex:'"The tailor sews shirts." is a sentence. "The red cloth" is not, not yet.',root:'From a Latin word meaning "a way of thinking" or "a feeling". It later came to mean a complete thought in words.',ur:'جملہ'});
PL.word({id:'fullstop',w:'full stop',say:'full STOP',room:'1.3',mean:'The dot at the end of a telling sentence.',ex:'Kaghaz sleeps. The full stop tells you the sentence has finished.',ur:'ختمہ'});

NEXT.concept({id:'sent-sense',name:'A sentence makes complete sense',world:'w1',room:'1.3',sum:'A sentence makes complete sense: it has someone or something, and what they do or are. Short is fine; long is not enough.',
  dinner:'Ask them to read it aloud to you. Look for: complete sense, a capital letter at the start, a full stop at the end. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.',
  home:'Pen Time: write two full sentences about a sign in your street. Check: 1) each one makes complete sense 2) a capital letter at the start 3) a full stop at the end.'});
NEXT.concept({id:'sent-marks',name:'Capital letter and full stop',world:'w1',room:'1.3',sum:'A sentence starts with a capital letter, and a telling sentence ends with a full stop.',
  dinner:'Say a sentence aloud and clap where the full stop goes. Can they hear it?',
  home:'Find three full stops on a packet or a page. Read each sentence aloud.'});

NEXT.misc({id:'sent-anywords',c:'sent-sense',kid:'A sentence must make complete sense, not just be words in a row.',parent:'Children often think any string of words counts as a sentence.',talk:'Ask: is "the hay under" a sentence? What is missing?'});
NEXT.misc({id:'sent-dotsonly',c:'sent-sense',kid:'A full stop cannot fix words that do not make sense yet.',parent:'Children often think a full stop on its own turns words into a sentence.',talk:'Ask: if I write "Under the bench." is that a sentence now? Why not?'});
NEXT.misc({id:'sent-long',c:'sent-sense',kid:'Short is fine: "Kaghaz sleeps." makes complete sense; length does not.',parent:'Children often judge a sentence by its length, not by its sense.',talk:'Ask them for the shortest sentence they can think of. Does it still make sense?'});
NEXT.misc({id:'sent-nowho',c:'sent-sense',kid:'A sentence needs someone or something, and what they do or are.',parent:'Children often leave out who or what the sentence is about.',talk:'Say "Sews shirts." and ask: who sews shirts? What should we add?'});
NEXT.misc({id:'sent-smallstart',c:'sent-marks',kid:'A sentence starts with a capital letter.',parent:'Children often start a sentence with a small letter when they write fast.',talk:'Ask them to find the first letter of three sentences in a book. What do they notice?'});
NEXT.misc({id:'sent-comma',c:'sent-marks',kid:'A telling sentence ends with a full stop, not a comma.',parent:'Children often use a comma where a full stop belongs.',talk:'Ask: which mark tells the reader "this sentence is finished"?'});

NEXT.episode({
  id:'w1-sentence',title:'Is It a Sentence Yet?',world:'w1',room:'1.3',age:'8+',scene:'workshop',
  concepts:['sent-sense','sent-marks'],words:['sentence','fullstop'],
  hook:[
    {who:'rayyan',face:'happy',say:'Ewn ere! Ewn ere! Now I cannot stop sneezing it. I think I have caught a sign-cold.'},
    {who:'narrator',holds:{mehru:'stamp'},say:'Rayyan and Inaya wear paint aprons. Rayyan\'s is already covered in paint. They glue a card S and a card H onto the tailor\'s sign. Mehru Apa stamps it CHECKED.'},
    {who:'narrator',say:'Then a heap of paper scraps slides off the bench. The tailor\'s notice fell apart into pieces: "sews shirts", "The red cloth" and "Kaghaz sleeps".'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'Let me read them. "Sews shirts." "The red cloth." "Kaghaz sleeps." Some of them leave you waiting for more.'},
    {who:'kaghaz',face:'smug',say:'"Kaghaz sleeps." True. I am very good at it.'},
    {who:'mehru',face:'think',say:'Let\'s read it again, slowly. "The red cloth." What about it?'},
    {who:'rayyan',face:'think',say:'How do we know when words are a whole sentence?'}
  ],
  predict:{q:'"The red cloth". Is it a sentence?',c:'sent-sense',truth:'no',opts:[
    {k:'no',label:'Not yet: what about the cloth?',icon:'<svg viewBox="0 0 100 100"><rect x="16" y="26" width="68" height="48" rx="6" fill="#d9503f"/><path d="M16 42 Q34 34 50 42 T84 42" stroke="#a8362a" stroke-width="4" fill="none"/><text x="50" y="66" font-size="30" text-anchor="middle" fill="#fff6dc">?</text></svg>'},
    {k:'yes',label:'Yes: it has a capital letter',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="20" width="72" height="60" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="66" font-size="44" text-anchor="middle" fill="#8a5530">T</text></svg>',m:'sent-dotsonly'},
    {k:'long',label:'No: sentences must be long',icon:'<svg viewBox="0 0 100 100"><rect x="8" y="40" width="84" height="20" rx="8" fill="#a8c8ff" stroke="#3a6fa8" stroke-width="4"/><path d="M18 50 H82" stroke="#3a6fa8" stroke-width="4" stroke-dasharray="8 6"/></svg>',m:'sent-long'}]},
  toyTip:'Tap a card, then tap the box it belongs in.',
  toy:{type:'sort',prompt:'Does it make complete sense? Tap a card, then a box.',
    bins:[{id:'yes',label:'A full sentence'},{id:'no',label:'Not a sentence yet'}],
    items:[
      {t:'The tailor sews shirts',bin:'yes',hint:'Someone (the tailor) and what he does (sews shirts).'},
      {t:'Kaghaz sleeps',bin:'yes',hint:'Short, but complete: who (Kaghaz) and what he does.',m:'sent-long'},
      {t:'The needle is sharp',bin:'yes',hint:'Something (the needle) and what it is (sharp).'},
      {t:'Inaya threads a needle',bin:'yes',hint:'Someone and what she does.'},
      {t:'Sews shirts',bin:'no',hint:'Who sews? We are not told.',m:'sent-nowho'},
      {t:'The red cloth',bin:'no',hint:'What about the cloth? Nothing happens.'},
      {t:'Under the big table',bin:'no',hint:'Where, but who? And what happens?',m:'sent-anywords'},
      {t:'The tailor with a long tape',bin:'no',hint:'Long, but what does the tailor do?',m:'sent-long'}
    ],need:8},
  reveal:[
    {who:'inaya',face:'happy',say:function(E){return E.pred==='no'?'You said "The red cloth" is not a sentence yet. Right! We are left waiting: what about the cloth?':(E.pred==='yes'?'You said it is a sentence because it starts with a capital letter. A fair guess! But a capital letter is not enough: the words must make sense.':'You said sentences must be long. A fair guess! But "Kaghaz sleeps." is short and complete, and "The tailor with a long tape" is long and not.');}},
    {who:'inaya',face:'think',say:'Four of the cards make complete sense: someone or something, and what they do or are.'},
    {who:'mehru',face:'cheer',say:'A group of words like that is a {{sentence}}. Now let us finish them off properly.'},
    {who:'narrator',holds:{mehru:'stamp'},say:'Thump, thump, thump, thump. Mehru Apa\'s Full-Stop Stamp puts a {{fullstop|full stop}} at the end of each of the four. Each one already starts with a capital letter.'},
    {who:'kaghaz',face:'worry',say:'Please do not stamp me. I am not finished sleeping.'},
    {who:'mehru',face:'smug',say:'A full stop finishes a sentence, Kaghaz, not a goat.'},
    {who:'narrator',say:'The tailor\'s new notice: "The tailor sews shirts. You can bring your cloth on any day." Two full sentences, with their capitals and their full stops.'},
    {who:'narrator',say:'Behind the sign, a twig is stuck in the tile clip where the S and H went missing.'},
    {who:'rayyan',face:'wow',say:'Suspect: a tree?'},
    {who:'kaghaz',face:'smug',say:'It wasn\'t Kaghaz. I do not climb signs.'},
    {who:'inaya',face:'cheer',holds:{inaya:'notebook'},say:'A sentence makes complete sense, starts with a capital letter and ends with a full stop.'}
  ],
  why:[
    {q:'But WHY is SHIRTS SEWN HERE fine on a sign?',a:'Signs are short on purpose, to read fast from far away. In letters and stories we write full sentences.'},
    {q:'But WHY is "Kaghaz sleeps." a sentence when it is so short?',a:'It has someone (Kaghaz) and what he does (sleeps). It makes complete sense.'}
  ],
  turn:[
    {type:'teach',c:'sent-sense',q:'Kaghaz says: "Any words in a row make a sentence, like: the hay under." What do you tell him?',opts:['No, the words must make complete sense',{t:'Yes, any words in a row will do',m:'sent-anywords'},{t:'Yes, if it ends with a full stop',m:'sent-dotsonly'}],a:0,why:'"The hay under" leaves us waiting. A sentence makes complete sense, and a full stop cannot fix that.',hint:'Does "the hay under" tell you who or what, and what happens?',uses:['sentence']},
    {c:'sent-sense',q:'Which one is a full sentence?',opts:['Kaghaz sleeps on his mat.',{t:'The tailor with a long tape.',m:'sent-long'},{t:'Sews shirts for the bazaar.',m:'sent-nowho'}],a:0,why:'"Kaghaz sleeps on his mat." has someone and what he does. The other two leave out what the tailor does, or who sews.',hint:'Ask two questions: who or what? And what do they do?'},
    {type:'order',c:'sent-sense',q:'Put the words in order to make a sentence.',items:['The tailor','sews','blue','shirts.'],why:'"The tailor sews blue shirts." Someone, what he does, then what he sews.',hint:'Start with who, then what he does.'},
    {c:'sent-marks',q:'Which sentence starts and ends the right way?',opts:['The sign on our street is blue.',{t:'the sign on our street is blue.',m:'sent-smallstart'},{t:'The sign on our street is blue,',m:'sent-comma'}],a:0,why:'It starts with a capital letter T and ends with a full stop.',hint:'Check the first letter, then the very last mark.',uses:['fullstop']},
    {think:'Pen Time! On paper, write TWO full sentences about a sign in your street. Then tap Peek.',peek:'One way: "Our baker has a blue sign. It shows a big loaf." Check yours: 1) does each one make complete sense? 2) a capital letter at the start of each? 3) a full stop at the end of each?',c:'sent-sense'},
    {c:'sent-sense',transfer:true,q:'A note on a lunchbox says "Under the bench". What is missing?',opts:['Who or what, and what they do',{t:'Nothing, it is a full sentence',m:'sent-anywords'},{t:'Only a full stop at the end',m:'sent-dotsonly'}],a:0,why:'"Under the bench" says where, but not who or what, or what happens. A full stop alone cannot fix it.',hint:'Is anyone, or anything, doing something?'}
  ],
  more:[
    {c:'sent-sense',q:'"The girl with the big blue bag." What would make this a sentence?',opts:[{t:'Add more words about her big blue bag',m:'sent-long'},'Say what she does, like: runs home',{t:'Just put a full stop after bag',m:'sent-dotsonly'}],a:1,why:'We know who, but not what she does or is. A sentence needs both.',hint:'What do we still want to know?'},
    {c:'sent-sense',q:'Which one does NOT tell us who did it?',opts:[{t:'The frog hid.',m:'sent-long'},'The little cat drank milk.','Jumped over the wall.'],a:2,why:'"Jumped over the wall." does not say who jumped. "The frog hid." is short but complete.',hint:'Look for someone or something in each one.'},
    {c:'sent-marks',q:'"my cat likes fish" Which one fixes it?',opts:['My cat likes fish.',{t:'my cat likes fish.',m:'sent-smallstart'},{t:'My cat likes fish,',m:'sent-comma'}],a:0,why:'A telling sentence starts with a capital letter and ends with a full stop.',hint:'Check the start and the end.'},
    {c:'sent-marks',q:'"the bus is late." What is wrong?',opts:[{t:'Nothing: the full stop is all it needs',m:'sent-smallstart'},'It needs a capital T at the start',{t:'The full stop should be a comma',m:'sent-comma'}],a:1,why:'Every sentence starts with a capital letter, so "the" should be "The".',hint:'Look at the very first letter.'}
  ],
  recall:[
    {c:'adj-describe',q:'"Inaya flew a torn kite." Which word describes the kite?',opts:['torn',{t:'flew',m:'adj-isverb'},{t:'a kite',m:'adj-isnoun'}],a:0,why:'Torn is the describing word: it tells us more about the kite.',hint:'Which word tells us what the kite is like?'},
    {type:'fill',c:'nv-noun',q:'The ___ painted a new sign.',bank:['painter',{t:'paints',m:'nv-swap'},'muddy'],a:'painter',why:'A noun, a naming word, fits here: the painter is a person.',hint:'The gap needs a naming word for a person.'},
    {c:'adj-picture',q:'Which sentence helps you SEE the mango best?',opts:['I ate a sweet yellow mango at the stall.',{t:'I ate a mango at the stall today.',m:'adj-nochange'},{t:'I ate a mango, a mango, a mango.',m:'adj-more'}],a:0,why:'Sweet and yellow change the picture in your head. The other two do not add a picture.',hint:'Which one has describing words?'}
  ],
  gadget:{id:'full-stop-stamp',name:'Full-Stop Stamp',line:'One dot, and the sentence is finished. Mehru Apa stamped the teapot too.'},
  next:{beats:[
    {who:'mehru',face:'happy',say:'Pen Time for tonight: write two full sentences about a sign in your street.'},
    {who:'inaya',face:'happy',say:'My checklist: 1) it makes complete sense, 2) a capital letter at the start, 3) a full stop at the end. Then read it aloud!'},
    {who:'narrator',scene:'bazaar',say:'Next morning, the shoe mender waves from his door. His sign says HOES MENDED.'},
    {who:'rayyan',face:'wow',say:'Hoes? Garden tools? And look at his new notice: every name starts with a small letter!'}
  ],teaser:'Big letters for names'}
});
})();
