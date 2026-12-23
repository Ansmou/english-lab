/* World 4 "The Fair Paper", chapter 1: One Paragraph, One Topic (w4-para). Highlight toy (unit sentence): tap the sentence in each paragraph that wanders off. Pen Time. 8+. Note 1 arrives (Monday). */
(function(){
PL.word({id:'paragraph',w:'paragraph',say:'PA-ruh-graf',room:'4.1',mean:'A group of sentences about one topic.',ex:'Rani wrote one paragraph about naan and a new paragraph about kites.',root:'from Greek: para = beside, graphein = to write',ur:'پیراگراف'});

NEXT.concept({id:'para-topic',name:'One topic per paragraph',world:'w4',room:'4.1',sum:'A paragraph is a group of sentences about one topic; the first sentence often says the topic.',home:'Pen Time: write a 3-sentence paragraph about ONE thing at a fair, with the first sentence saying the topic. Check: 1) one topic 2) sentence 1 says the topic 3) a capital letter and a full stop in each.',dinner:'Ask them to read it aloud. Look for: one topic, a first sentence that says the topic, capital letters and full stops. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'para-new',name:'New topic, new paragraph',world:'w4',room:'4.1',sum:'A new topic gets a new paragraph; a sentence that wanders off comes out.',dinner:'Take turns saying sentences about breakfast; call "New paragraph!" when someone changes the topic.',home:'In a book or newsletter, find where a new paragraph starts and say what its new topic is.'});

NEXT.misc({id:'para-anything',c:'para-topic',kid:'Same town is not same topic: keep to one thing.',parent:'Children often think that anything which happens in the same place belongs in the same paragraph.',talk:'Ask: a paragraph is about the bakery. Does "my cousin has a bike in town" belong in it? Why not?'});
NEXT.misc({id:'para-long',c:'para-topic',kid:'One topic, told well, beats many topics squeezed in.',parent:'Children may think a longer paragraph with more topics in it must be a better one.',talk:'Ask them to tell you about one thing for a minute, then about five things in a minute. Which was clearer?'});
NEXT.misc({id:'para-firstoff',c:'para-topic',kid:'The first sentence often tells the topic, so it belongs.',parent:'Children may think a general first sentence is off topic because it gives no detail.',talk:'Read a short paragraph aloud. Ask: which sentence tells you what the whole paragraph is about?'});
NEXT.misc({id:'para-samepara',c:'para-new',kid:'A new topic gets a new paragraph.',parent:'Children may keep writing on and on, with no break when the topic changes.',talk:'Ask: when you tell about school and then about the weekend, where would you stop and take a breath?'});
NEXT.misc({id:'para-everyline',c:'para-new',kid:'A new paragraph is for a new topic, not for every sentence.',parent:'Children may start a new line for every sentence, thinking each one is its own paragraph.',talk:'Open a story book. How many sentences share one paragraph? What changes when a new one begins?'});
NEXT.misc({id:'para-wordmatch',c:'para-topic',kid:'Sharing a word is not sharing a topic.',parent:'Children may match a sentence to a paragraph because of one shared word, not because of its meaning.',talk:'Ask: "The stream is cold in winter" shares the word stream with a kite sentence. Is it about kites?'});

NEXT.episode({
  id:'w4-para',title:'One Paragraph, One Topic',world:'w4',room:'4.1',age:'8+',scene:'postOffice',guest:'rani',
  concepts:['para-topic','para-new'],words:['paragraph'],
  hook:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Monday morning. The Leaf\'s front page is still empty. But look: "Many people in Lafzabad begin their day at the post office." No name.'},
    {who:'rayyan',face:'think',say:'Who sent it? Kaghaz, you were by the letterbox!'},
    {who:'kaghaz',face:'worry',say:'It wasn\'t Kaghaz. I was only sniffing it.'},
    {who:'rani',face:'happy',holds:{rani:'rollingpin'},say:'I wrote two paragraphs about the fair. I am not a writer.'},
    {who:'kaghaz',face:'think',say:'A fare? I have no money for the bus.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Fair, Kaghaz: f-a-i-r, stalls and rides. A fare, f-a-r-e, is what you pay on the bus.'},
    {who:'narrator',scene:'printRoom',say:'The little print room behind the post office. Rani\'s draft hangs on the drying line.'},
    {who:'rayyan',face:'think',holds:{rayyan:'wordjar'},say:'Listen: "Last winter it snowed on the hills for three days." In the food paragraph? Why?'},
    {who:'mehru',face:'think',say:'A paragraph keeps to one thing. Which sentences have wandered off?'}
  ],
  predict:{q:'Rani\'s first paragraph is about the food stalls. What should every sentence in it be about?',c:'para-topic',truth:'one',opts:[
    {k:'one',label:'The food stalls',icon:'<svg viewBox="0 0 100 100"><path d="M14 40 L24 20 H76 L86 40 Z" fill="#e2574c" stroke="#8f1d1d" stroke-width="3" stroke-linejoin="round"/><path d="M34 20 L30 40 M50 20 V40 M66 20 L70 40" stroke="#fff6dc" stroke-width="4"/><rect x="18" y="40" width="64" height="12" fill="#fff6dc" stroke="#8a5530" stroke-width="3"/><rect x="22" y="52" width="56" height="30" fill="#c98a4a" stroke="#8a5530" stroke-width="3"/><circle cx="40" cy="46" r="5" fill="#f2b84b"/><circle cx="60" cy="46" r="5" fill="#f2b84b"/></svg>'},
    {k:'any',label:'Anything in Lafzabad',icon:'<svg viewBox="0 0 100 100"><path d="M10 86 V54 L30 36 L50 54 V86 Z" fill="#fff6dc" stroke="#8a5530" stroke-width="4" stroke-linejoin="round"/><path d="M50 86 V46 L72 28 L92 46 V86 Z" fill="#a8c8ff" stroke="#8a5530" stroke-width="4" stroke-linejoin="round"/><rect x="24" y="64" width="12" height="22" fill="#8a5530"/><rect x="66" y="60" width="12" height="26" fill="#8a5530"/></svg>',m:'para-anything'},
    {k:'long',label:'Lots of topics, to make it long',icon:'<svg viewBox="0 0 100 100"><rect x="16" y="16" width="68" height="70" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M26 30 H48" stroke="#e2574c" stroke-width="6" stroke-linecap="round"/><path d="M52 44 H74" stroke="#3a6fa8" stroke-width="6" stroke-linecap="round"/><path d="M26 58 H46" stroke="#1f7a3a" stroke-width="6" stroke-linecap="round"/><path d="M50 72 H74" stroke="#f2b84b" stroke-width="6" stroke-linecap="round"/></svg>',m:'para-long'}]},
  toyTip:'Ask of each sentence: is it about the topic?',
  toy:{type:'highlight',unit:'sentence',prompt:'Sentences 1 to 5 are about food, 6 to 10 about kites. Tap the sentence in each that wanders off.',
    text:'The food stalls at the fair will be the busiest place on Saturday. Rani\'s Bakery will sell hot naan and crunchy rusks. [[Last winter it snowed on the hills for three days.]] The chai stall will pour sweet tea all afternoon. A samosa will cost 50 rupees. The kite contest starts at 4 o\'clock by the stream. Every child can bring a kite of any colour. [[Kaghaz eats hay for breakfast every morning.]] The judges will look for the highest kite. The winner gets a golden ribbon.',
    need:2,
    notes:['Snow last winter is weather, not food. It has wandered off.','Hay is Kaghaz\'s breakfast, not part of the kite contest.'],
    decoys:[
      {t:'The food stalls at the fair will be the busiest place on Saturday.',hint:'That is the topic sentence: it tells us the paragraph is about food.',m:'para-firstoff'},
      {t:'The kite contest starts at 4 o\'clock by the stream.',hint:'This one starts paragraph 2. It tells us the topic is kites.',m:'para-firstoff'}
    ],
    miss:'That one is on topic. Which sentence is about something else?',
    done:'Both wanderers found!'},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='one'?'You said the food stalls. Right! Every sentence in a paragraph is about its one topic.':(E.pred==='any'?'You said anything in Lafzabad. A fair guess, but Lafzabad is the town. The topic is the food stalls.':'You said lots of topics. A fair guess, but more topics make a paragraph muddled, not better.');}},
    {who:'mehru',face:'think',say:'A {{paragraph}} is a group of sentences about one topic. The first one, the {{topicsentence|topic sentence}}, often says what the topic is.'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'Snow last winter and Kaghaz\'s breakfast are true, but not about food stalls or kites. Out they go.'},
    {who:'rani',face:'think',holds:{rani:'rollingpin'},say:'So if I want to write about the weather, I start a new paragraph?'},
    {who:'mehru',face:'happy',say:'Yes. A new topic gets a new paragraph.'},
    {who:'rayyan',face:'cheer',say:'Ten sentences, two wanderers, both caught! What a catch!'},
    {who:'kaghaz',face:'smug',say:'My hay is out of the paper. I am not sad. I am in a new paragraph.'},
    {who:'narrator',holds:{mehru:'stamp',rani:'rollingpin'},say:'Thump! Mehru Apa stamps the draft CHECKED. Thump! She stamps Rani\'s rolling pin by mistake.'},
    {who:'rayyan',face:'happy',holds:{rayyan:'wordjar'},say:'A paragraph keeps to one topic, and a new topic gets a new paragraph.'}
  ],
  why:[
    {q:'But WHY take out a true sentence?',a:'It is true, but it is about something else. Each paragraph stays on its one topic.'},
    {q:'But WHY start a new paragraph for a new topic?',a:'A new paragraph tells the reader: something new is coming. It is like turning to a fresh page.'}
  ],
  turn:[
    {type:'teach',c:'para-topic',q:'Kaghaz shows his food paragraph: "The dal is hot. The naan is soft. Snow is on the hills." What do you tell him?',opts:['Take out the snow: it is a different topic',{t:'Keep it: the hills are near the same town',m:'para-anything'},{t:'Keep it: more topics make it better',m:'para-long'}],a:0,why:'A paragraph keeps to one topic. Snow is not about food, even if the hills are near. More topics only make it muddled.',hint:'Which sentence is not about food?'},
    {type:'fill',c:'para-new',q:'When the topic changes, start a new ___.',bank:['paragraph',{t:'sentence in the same paragraph',m:'para-samepara'},'comma'],a:'paragraph',why:'A new topic gets a new paragraph. It tells the reader that something new is coming.',hint:'What did Rani start when she moved from food to kites?'},
    {c:'para-topic',q:'Paragraph 2 is about the kite contest. Which sentence belongs in it?',opts:['Every kite must have a string.',{t:'The stream is very cold.',m:'para-wordmatch'},{t:'My Nani lives in a house in Lafzabad.',m:'para-anything'}],a:0,why:'The string sentence is about kites. The stream sentence only shares a word. Nani\'s house is about something else.',hint:'Which one is about kites, not just a word or a place?'},
    {c:'para-topic',q:'Why does "The kite contest starts at 4 o\'clock by the stream." belong in paragraph 2?',opts:['It tells us the topic: the kite contest',{t:'It does not: first ones are off topic',m:'para-firstoff'},{t:'It mentions the stream, so it fits',m:'para-wordmatch'}],a:0,why:'The first sentence of a paragraph often tells the topic, so it belongs. Sharing a word is not the reason.',hint:'What does that sentence tell us paragraph 2 is about?'},
    {think:'Pen Time! On paper, write a 3-sentence paragraph about ONE thing at a fair. Make the first sentence say the topic. Then tap Peek.',peek:'One way: "The Ferris wheel is the best ride at the fair. It has eight bright seats. From the top you can see the whole stream." Check yours: 1) one topic? 2) does sentence 1 say the topic? 3) a capital letter and a full stop in each?',c:'para-topic'},
    {c:'para-new',transfer:true,q:'A girl writes to her cousin about her new puppy, then about a trip to the hills. How should she set it out?',opts:['Two paragraphs: one per topic',{t:'One paragraph, puppy and hills mixed',m:'para-samepara'},{t:'A new paragraph for every sentence',m:'para-everyline'}],a:0,why:'The puppy and the hills are two topics, so two paragraphs. Not every sentence needs its own paragraph.',hint:'How many topics are there?'}
  ],
  more:[
    {c:'para-topic',q:'A paragraph is about the school garden. Which sentence belongs in it?',opts:['We water the bean plants daily.',{t:'My school bag has a torn strap.',m:'para-wordmatch'},{t:'A new shop opened near school.',m:'para-anything'}],a:0,why:'Bean plants are part of the garden. The other lines say "school", but they are about other things.',hint:'Which line is about the garden?'},
    {c:'para-topic',q:'"My cat is a good climber. She runs up tall walls. She can even reach the roof." Which sentence tells the topic?',opts:['The last one, about the roof',{t:'None, as the first is off topic',m:'para-firstoff'},'The first one, about climbing'],a:2,why:'The first sentence says the cat is a good climber. The others tell us more about that.',hint:'Which sentence covers the other two?'},
    {c:'para-new',q:'Ali writes four sentences, all about one football match. How should he set them out?',opts:[{t:'Each line as a new paragraph',m:'para-everyline'},'All together in one paragraph','In two halves, with two lines each'],a:1,why:'They share one topic, so they stay together. A new paragraph is for a new topic.',hint:'How many topics are there?'},
    {c:'para-new',q:'A report tells about the school library. Next it tells about a new playground. What should happen at the change?',opts:['Start a new paragraph there',{t:'Carry on in the same paragraph',m:'para-samepara'},'Put in a comma and carry on'],a:0,why:'The playground is a new topic, so it gets a new paragraph.',hint:'Is the topic still the same?'}
  ],
  recall:[
    {c:'main-topic',q:'A paragraph tells of a stall\'s naan, rusks and buns. What is its main idea?',opts:['The stall sells bread',{t:'The buns, they come last',m:'main-ending'},{t:'Naan, rusks, buns and all the rest',m:'main-everything'}],a:0,why:'The main idea is short and covers all the details. The last sentence is not always the main one. A list is not a main idea.',hint:'Which one sums up all three foods in a few words?'},
    {c:'main-where',q:'Is the longest sentence always the topic sentence?',opts:['No: it is often just a detail',{t:'Yes: the longest one is always the main one',m:'main-longest'},{t:'Yes, or the funniest one',m:'main-funny'}],a:0,why:'A long sentence often holds one big detail. The topic sentence is the one the others are about.',hint:'Which sentence do the others lead to?'},
    {c:'fo-check',q:'Which line from the fair page is a fact?',opts:['The kite contest is at 4 o\'clock.',{t:'Our fair is the best one in the hills.',m:'fo-written'},{t:'The 12 stalls are all lovely.',m:'fo-number'}],a:0,why:'We can check the time on a clock, and it is true, so it is a fact. "Best" and "lovely" are what someone thinks, even in print or with a number.',hint:'Which line could you check?'}
  ],
  gadget:{id:'paragraph-paperweight',name:'Paragraph Paperweight',line:'It holds each paragraph to one topic. Kaghaz says hay is always on topic.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: write a 3-sentence paragraph about ONE thing at a fair. Make the first sentence say the topic.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) one topic, 2) the first sentence says the topic, 3) a capital letter and a full stop in each. Then read it aloud!'},
    {who:'narrator',scene:'postOffice',say:'Tuesday morning. Rayyan opens the letterbox: a second folded note.'},
    {who:'rayyan',face:'wow',say:'Same paper, same neat writing and no name!'},
    {who:'mehru',face:'think',say:'The Story Corner has a problem too. Someone sent a story about a lost kite, but the pages were dropped.'},
    {who:'inaya',face:'think',say:'The sentences are all jumbled. Which part comes first?'}
  ],teaser:'Beginning, middle and end'}
});
})();
