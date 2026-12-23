/* World 3 "The Hill Post", chapter 6: What Is It Mostly About? (w3-main). Highlight toy (unit sentence): tap each topic sentence. Pen Time. 10+. Closes the Case of the Faded Letters. */
(function(){
PL.word({id:'mainidea',w:'main idea',say:'MAYN eye-DEE-uh',room:'3.6',mean:'What a paragraph or a text is mostly about.',ex:'Inaya said the main idea of the Hill School letter was "thank you".',ur:'مرکزی خیال'});
PL.word({id:'topicsentence',w:'topic sentence',say:'TOP-ik SEN-tuns',room:'3.6',mean:'The sentence that tells the main idea of a paragraph.',ex:'The topic sentence of the first paragraph said the postman was kind.',ur:'موضوعی جملہ'});

NEXT.concept({id:'main-topic',name:'One main idea',world:'w3',room:'3.6',sum:'A paragraph has one main idea; the topic sentence says it and the others add details.',home:'Pen Time: write the main idea of your day in one sentence. Check: 1) one sentence 2) about the whole day, not one detail 3) a capital letter and a full stop.',dinner:'Ask them to read it aloud. Look for: one sentence, the whole day not one detail, a capital letter and a full stop. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'main-where',name:'Where the topic sentence hides',world:'w3',room:'3.6',sum:'The topic sentence is often first, sometimes last, and not always the longest.',dinner:'Read a short news paragraph aloud; they point to the topic sentence.',home:'In a book, find one paragraph whose topic sentence is NOT first.'});

NEXT.misc({id:'main-longest',c:'main-topic',kid:'Long is not main: the main idea is what the others are about.',parent:'Children often pick the longest sentence because it seems to hold the most.',talk:'Ask: what is a paragraph mostly about? Is that the same as its longest sentence?'});
NEXT.misc({id:'main-first',c:'main-where',kid:'Often first, but sometimes last: read to the end.',parent:'Children may expect the main idea to open every paragraph.',talk:'Read a short paragraph aloud and stop before the end. Can they be sure of the main idea yet?'});
NEXT.misc({id:'main-funny',c:'main-topic',kid:'A fun detail is still a detail.',parent:'Children often remember the funniest or strangest sentence and call it the main point.',talk:'Ask: which part of a story made you laugh? Is that what the whole story is about?'});
NEXT.misc({id:'main-detail',c:'main-topic',kid:'One detail is part of it; the main idea covers them all.',parent:'Children may pick one true detail as the main idea.',talk:'Ask for one fact from a paragraph, then ask: does it cover every sentence?'});
NEXT.misc({id:'main-everything',c:'main-topic',kid:'The main idea is short: what most sentences are about.',parent:'Children may try to list every detail instead of choosing one short idea.',talk:'Ask them to tell a film in one short sentence, not by listing every scene.'});
NEXT.misc({id:'main-ending',c:'main-where',kid:'The end is only sometimes the main idea; check each paragraph.',parent:'Children who learn that the topic sentence can come last may decide it always does.',talk:'Ask them to find a paragraph where the last sentence is only a detail.'});

NEXT.episode({
  id:'w3-main',title:'What Is It Mostly About?',world:'w3',room:'3.6',age:'10+',scene:'sorting',guest:'daud',
  concepts:['main-topic','main-where'],words:['mainidea','topicsentence'],
  hook:[
    {who:'narrator',say:'Mist presses against the window. Daud Sahib shakes the drops from his cap.'},
    {who:'daud',face:'happy',holds:{daud:'mailBag'},say:'Last one. I wanted to be here.'},
    {who:'kaghaz',face:'think',say:'It says Dear. Is it for a deer? I saw one on the hill.'},
    {who:'rayyan',face:'happy',holds:{rayyan:'wordjar'},say:'Dear, Kaghaz: d-e-a-r, how letters start. A deer is an animal with antlers.'},
    {who:'mehru',face:'think',say:'It begins "Dear Friend of the Hill," and ends "From the children of the Hill School."'},
    {who:'rayyan',face:'wow',say:'I read it twice. A sack of books, a cat with a birthday card, twenty gates... which of the 20 houses?'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'Too many details. We need what it is MOSTLY about.'},
    {who:'narrator',say:'Daud Sahib says nothing. He turns his old cap round and round in his hands.'},
    {who:'mehru',face:'think',say:'Each paragraph has one sentence that says its main point. Which one?'}
  ],
  predict:{q:'Letter 6 has 8 sentences. Where is a paragraph\'s main idea?',c:'main-topic',truth:'one',opts:[
    {k:'one',label:'In one sentence that sums it up',icon:'<svg viewBox="0 0 100 100"><rect x="16" y="26" width="68" height="56" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M28 44 H72" stroke="#1f7a3a" stroke-width="6" stroke-linecap="round"/><path d="M28 58 H72 M28 70 H56" stroke="#c9b98a" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="22" r="9" fill="#e2574c" stroke="#8f1d1d" stroke-width="3"/></svg>'},
    {k:'long',label:'In the longest sentence',icon:'<svg viewBox="0 0 100 100"><rect x="16" y="26" width="68" height="56" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M28 40 H44 M28 54 H72 M28 68 H52" stroke="#8a5530" stroke-width="6" stroke-linecap="round"/></svg>',m:'main-longest'},
    {k:'all',label:'In every sentence equally',icon:'<svg viewBox="0 0 100 100"><rect x="16" y="26" width="68" height="56" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M28 40 H72 M28 54 H72 M28 68 H72" stroke="#8a5530" stroke-width="6" stroke-linecap="round"/></svg>',m:'main-everything'}]},
  toyTip:'Find the sentence the others are all about.',
  toy:{type:'highlight',unit:'sentence',prompt:'Paragraph 1 = sentences 1 to 4. Paragraph 2 = sentences 5 to 8. Tap each topic sentence.',
    text:'[[You are the kindest postman on the Hill Road.]] You climb past all twenty gates, even in the rain. Last winter you carried a heavy sack of new books for our school all the way up the hill. You always remember our names. Every week, letters from our grandparents reach us. Our pen friends in the city write back too. Even our teacher\'s cat got a birthday card! [[Thank you for carrying all our letters up the hill.]]',
    need:2,
    notes:['Every sentence in paragraph 1 shows how kind the postman is.','All the letters in paragraph 2 lead to this thank-you.'],
    decoys:[
      {t:'Last winter you carried a heavy sack of new books for our school all the way up the hill.',hint:'The longest, but it is one detail: the books.',m:'main-longest'},
      {t:'Every week, letters from our grandparents reach us.',hint:'Often the first sentence says it, but not here. Read to the end.',m:'main-first'},
      {t:'Even our teacher\'s cat got a birthday card!',hint:'A fun detail is still a detail.',m:'main-funny'}
    ],
    miss:'That is a detail. Which sentence are the others about?',
    done:'Both topic sentences found!'},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='one'?'You said one sentence. Right! Each paragraph has one sentence that sums it up.':(E.pred==='long'?'You said the longest sentence. A fair guess, but a long sentence usually holds just one big detail.':'You said every sentence equally. A fair guess, but the others only add details to one main point.');}},
    {who:'mehru',face:'think',say:'The {{mainidea|main idea}} is what a paragraph is mostly about. The {{topicsentence|topic sentence}} says it: first in paragraph 1, last in paragraph 2.'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'Put the two together: the kindest postman, and thank you for carrying our letters up the hill. It is not for a house. It is for the Hill Postman!'},
    {who:'rayyan',face:'wow',say:'Who walked the Hill Road for 30 years?'},
    {who:'narrator',say:'Everyone turns to look at Daud Sahib. His cap stops turning, and he smiles.'},
    {who:'daud',face:'wow',holds:{daud:'mailBag'},say:'The Hill School children. I carried their books that winter. Twelve years late, and just in time.'},
    {who:'mehru',face:'happy',say:'Now we know why all six were lost. The Hill Road tray sat on the old sorting table, right over the loose board. The letters slipped through the gap. It was nobody\'s fault.'},
    {who:'kaghaz',face:'smug',say:'It wasn\'t Kaghaz.'},
    {who:'rayyan',face:'cheer',say:'It never is!'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},say:'Letter 6 is CHECKED. And now, very gently, one stamp on your cap, Daud Sahib.'},
    {who:'inaya',face:'smug',say:'Most paragraphs have one main idea, and the topic sentence tells me what it is.'}
  ],
  why:[
    {q:'But WHY isn\'t the longest sentence the main idea?',a:'Long sentences often hold one big detail. The main idea is what all the sentences are about.'},
    {q:'But WHY find the main idea at all?',a:'It tells you what really matters, fast. It is also the first step to a summary, a later skill.'}
  ],
  turn:[
    {type:'teach',c:'main-topic',q:'Kaghaz says: "The main idea is the longest sentence. Easy!" What do you tell him?',opts:['No: it is what the other sentences are about',{t:'Right: the longest one is the main idea',m:'main-longest'},{t:'Right, and the funniest one counts too',m:'main-funny'}],a:0,why:'The main idea is what the other sentences are about. Long and funny sentences are usually details.',hint:'Which sentence do all the others lead to?'},
    {type:'fill',c:'main-where',q:'A topic sentence is often first, but it can also come ___.',bank:['last',{t:'nowhere: first only',m:'main-first'},'in the title'],a:'last',why:'In paragraph 2 the topic sentence came last. It is often first, but not always.',hint:'Where was the topic sentence of paragraph 2?'},
    {c:'main-topic',q:'What is the main idea of the whole letter?',opts:['Thank you, postman',{t:'A cat got a birthday card',m:'main-funny'},{t:'A sack of books went up the hill',m:'main-detail'}],a:0,why:'Both topic sentences are about the kind postman and the thank-you. The cat and the books are details.',hint:'What do the two topic sentences add up to?'},
    {c:'main-topic',q:'Say paragraph 1\'s main idea in a few words. Which is best?',opts:['The postman is a very kind man',{t:'He climbs, carries books and remembers names',m:'main-everything'},{t:'Last winter he carried books',m:'main-detail'}],a:0,why:'The main idea is short and covers all four sentences. A list of details, or one detail, does not.',hint:'Which one covers all four sentences in a few words?'},
    {think:'Pen Time! On paper, write the main idea of your day in ONE sentence. Then tap Peek.',peek:'One way: "Today was a busy day of cricket and rain." Check yours: 1) one sentence? 2) about the WHOLE day, not one detail? 3) a capital letter and a full stop?',c:'main-topic'},
    {c:'main-where',hard:true,q:'Is the last sentence of a paragraph always its topic sentence?',opts:['No, it is often first, but can be last',{t:'Yes, the last one always sums it all up',m:'main-ending'},{t:'No, it is always the very first one',m:'main-first'}],a:0,why:'A topic sentence can be first or last. Read the whole paragraph and check each one.',hint:'Remember paragraph 1 and paragraph 2.'},
    {c:'main-topic',transfer:true,q:'A news piece tells of a lost kite, a long search and a happy finish. What is it mostly about?',opts:['A lost kite was found',{t:'The kite was red and blue',m:'main-detail'},{t:'Every single thing that happened',m:'main-everything'}],a:0,why:'The main idea is short and covers the whole piece. The colour is a detail, and a full list is not a main idea.',hint:'Which one sums up the whole story in a few words?'}
  ],
  more:[
    {c:'main-topic',q:'"Our library is a great place. It has quiet corners. It has shelves of comics. A kind woman helps us choose." What is the main idea?',opts:['The library is a great place to be',{t:'The library has comic shelves',m:'main-detail'},{t:'Quiet corners, comics and a woman',m:'main-everything'}],a:0,why:'The other three sentences all show why the library is great. Comics are just one detail.',hint:'Which idea covers all the sentences?'},
    {c:'main-topic',q:'"Dad was busy all day. He fixed the tap. He washed the car. He even fed a very silly duck." What is it mostly about?',opts:[{t:'A very silly duck got fed',m:'main-funny'},'It was a very busy day for Dad',{t:'Dad fixed a tap that day',m:'main-detail'}],a:1,why:'All the jobs show that Dad was busy. The duck is fun, but it is only one detail.',hint:'What do all the jobs show?'},
    {c:'main-where',q:'"He wakes at five. He feeds the hens. He milks the goat. My uncle works hard every morning." Which is the topic sentence?',opts:[{t:'The first one, about waking at five',m:'main-first'},'The third one, about the goat','The last one, about working hard'],a:2,why:'The last sentence sums up the others. A topic sentence can come at the end.',hint:'Which sentence covers all the others?'},
    {c:'main-where',q:'"Rain is useful. It fills the wells. It waters the crops. It washes the dusty roads." Where is the topic sentence?',opts:['It is first: "Rain is useful."',{t:'It is last: the line about roads',m:'main-ending'},'It is third: the line about crops'],a:0,why:'"Rain is useful" covers all the other lines. Here the topic sentence comes first.',hint:'Read to the end, then pick the line that covers the rest.'}
  ],
  recall:[
    {c:'find-scan',q:'You need the day of the fair from a long poster. What do you do?',opts:['Scan the poster for the day',{t:'Read every word, slowly',m:'find-readall'},{t:'Read only the first line',m:'find-firstword'}],a:0,why:'To find one fact fast, scan for the exact detail you need and skip the rest.',hint:'Which way is fastest for one fact?'},
    {c:'sent-sense',q:'Which one is a full sentence?',opts:['The postman climbed the hill.',{t:'up the hill in the rain and the mist',m:'sent-anywords'},{t:'climbed the hill',m:'sent-nowho'}],a:0,why:'A sentence tells who did something and makes complete sense. The others are missing a who or a verb.',hint:'Which one has a who and makes complete sense?'},
    {type:'fill',c:'sent-marks',q:'A sentence starts with a capital letter and ends with a ___.',bank:['full stop',{t:'comma',m:'sent-comma'},'capital letter'],a:'full stop',why:'A full stop ends a sentence. A comma is only a tiny pause inside one.',hint:'What ends a telling sentence?'}
  ],
  gadget:{id:'topic-sentence-pin',name:'Topic-Sentence Pin',line:'Pin it on the sentence the others are about. Never on the longest by mistake.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: write the main idea of your day in one sentence.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) one sentence, 2) the whole day, not one detail, 3) a capital letter and a full stop. Then read it aloud!'},
    {who:'narrator',scene:'postOffice',say:'The painters finish. The loose board is nailed down. Six envelopes, all home, all CHECKED. Daud Sahib tucks letter 6 into his old mail bag.'},
    {who:'daud',face:'happy',holds:{daud:'mailBag'},say:'Twenty houses, twenty gates and one thank-you.'},
    {who:'narrator',say:'Two weeks later the rain has stopped and the hills are green. Rani from the bakery bursts in, flour on her nose, waving a rolled newspaper.'},
    {who:'mehru',face:'think',say:'The Lafzabad Leaf needs a front page for Saturday\'s Spring Fair. And Rani says she is not a writer.'},
    {who:'narrator',say:'In the red letterbox lies a folded note. One perfect sentence, and no name.'}
  ],teaser:'One paragraph, one topic',to:'w4-para'}
});
})();
