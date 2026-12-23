/* World 1 "The Market of Signs", chapter 1: Naming Words and Doing Words (w1-nouns). Sort toy: naming word or doing word? Say Time. */
(function(){
PL.word({id:'noun',w:'noun',say:'NOWN',room:'1.1',mean:'A naming word: a person, place or thing.',ex:'Bazaar is a noun: it names a place in Lafzabad.',root:'From a Latin word for "name".',ur:'اسم'});
PL.word({id:'verb',w:'verb',say:'VURB',room:'1.1',mean:'A doing (or being) word: what someone or something does.',ex:'In "Mehru Apa stamps the parcel", the verb is stamps.',root:'From a Latin word for "word".',ur:'فعل'});
PL.word({id:'stall',w:'stall',say:'STAWL',room:'1.1',mean:'A small shop with an open front, often in a bazaar.',ex:'Rayyan bought a guava at the fruit stall in the Lafzabad bazaar.',ur:'اسٹال'});

NEXT.concept({id:'nv-verb',name:'Verbs: doing words',world:'w1',room:'1.1',sum:'A verb is a doing (or being) word. It tells what someone or something does, like sells, reads and sniffs. Is, was and has are verbs too.',
  home:'Say Time: say three doing words for what Kaghaz does in the morning. Check: 1) three words 2) each one is a doing word 3) slow and clear.',
  dinner:'Ask them to say their three doing words to you. Listen for: three words, each one something you DO, said slowly and clearly. Say one thing you liked using those words ("Your doing word stretches made me see it"), then give one tip only. Then swap: you say three, they check you.'});
NEXT.concept({id:'nv-noun',name:'Nouns: naming words',world:'w1',room:'1.1',sum:'A noun is a naming word: a person, a place or a thing, like shopkeeper, bazaar and pencil.',
  home:'Find five naming words on a sign or a box at home.',
  dinner:'Round the table: who can name five nouns in one breath, a person, a place and a thing among them?'});

NEXT.misc({id:'nv-swap',c:'nv-verb',kid:'Naming words name a person, place or thing; doing words tell what someone does.',parent:'Children often mix up the two jobs: naming and doing.',talk:'Ask: is "bazaar" a word for a thing, or for something you do?'});
NEXT.misc({id:'nv-thingsonly',c:'nv-noun',kid:'People and places have naming words too, like shopkeeper and bazaar.',parent:'Children often think a noun must be something they can hold.',talk:'Ask: can you hold a bazaar? Is it still a naming word?'});
NEXT.misc({id:'nv-first',c:'nv-verb',kid:'The first word is often the doer; the doing word tells what the doer does.',parent:'Children often pick the first word of a sentence as the answer.',talk:'Ask: in "The goat sniffs", who does the sniffing, and which word tells what he does?'});
NEXT.misc({id:'nv-verbend',c:'nv-verb',kid:'In English the doing word comes after the doer: Kaghaz eats hay.',parent:'Some children put the doing word last, as other languages sometimes do.',talk:'Ask: say "Kaghaz eats hay" with the doing word last. Does it sound like English?'});
NEXT.misc({id:'nv-isnotverb',c:'nv-verb',kid:'Is, was and has are verbs too: being and having words.',parent:'Children often think a verb must show an action, so is, was and has get left out.',talk:'Ask: which are the verbs in "Kaghaz is hungry and has a carrot"?'});
NEXT.misc({id:'nv-feel',c:'nv-verb',kid:'Sleepy and hungry describe Kaghaz; doing words tell what he does, like wakes or eats.',parent:'Children often think a feeling word tells what someone does.',talk:'Ask: is "sleepy" something Kaghaz does, or something he is?'});

NEXT.episode({
  id:'w1-nouns',title:'Naming Words and Doing Words',world:'w1',room:'1.1',age:'8+',scene:'postOffice',guest:'shafiq',
  serial:'The Case of the Swapped Signs',
  opener:'Letter tiles are vanishing from the bazaar signs! Six signs, six nights. Who is taking them?',
  concepts:['nv-verb','nv-noun'],words:['noun','verb','stall'],
  hook:[
    {who:'narrator',say:'A sunny morning at Lafzabad Post Office. A parcel shaped like a paintbrush sits on the counter. Kaghaz lies on his NOT FOR EATING mat.'},
    {who:'shafiq',face:'worry',say:'Salaam, Mehru Apa. Sorry to bother you. Two letter tiles vanished from the bookshop sign last night.'},
    {who:'mehru',face:'happy',say:'Thump! CHECKED, says the stamp, right on your parcel, Shafiq. Now let us go and see.'},
    {who:'narrator',scene:'bazaar',say:'In the bazaar, the bookshop sign now reads OOKS AND APS. Two painted letter tiles are gone. The bookseller blames the fruit seller. The fruit seller blames Kaghaz.'},
    {who:'rayyan',face:'cheer',say:'Ooks! A brand new word for my Word Jar!'},
    {who:'inaya',face:'think',say:'Not a real word yet, Rayyan. And look at the bookseller\'s word cards for his new notice. They are all mixed up: some name things, some tell what people do.'},
    {who:'kaghaz',face:'worry',say:'Ooks and aps. Is it a snack? And it wasn\'t Kaghaz!'},
    {who:'mehru',face:'think',say:'Let us read it again, slowly. What does a bookshop sell?'},
    {who:'rayyan',face:'think',say:'And how do we tell a naming word from a doing word?'}
  ],
  predict:{q:'The sign lost tiles from two words. What job do those words do?',c:'nv-noun',truth:'name',opts:[
    {k:'name',label:'They name what it sells',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="30" width="30" height="42" rx="3" fill="#d62828"/><rect x="50" y="30" width="36" height="42" rx="3" fill="#efdcae" stroke="#8a5a34" stroke-width="3"/><path d="M56 50 q8 -10 16 0 t10 -4" fill="none" stroke="#3a86ff" stroke-width="3"/></svg>'},
    {k:'do',label:'They tell what someone does',icon:'<svg viewBox="0 0 100 100"><circle cx="50" cy="26" r="12" fill="#c48a5c"/><path d="M50 38 V64 M50 46 L32 58 M50 46 L70 34 M50 64 L36 86 M50 64 L64 86" stroke="#3a86ff" stroke-width="6" stroke-linecap="round" fill="none"/></svg>',m:'nv-swap'},
    {k:'join',label:'They join words, like "and"',icon:'<svg viewBox="0 0 100 100"><circle cx="30" cy="50" r="16" fill="none" stroke="#e63946" stroke-width="6"/><circle cx="70" cy="50" r="16" fill="none" stroke="#3a86ff" stroke-width="6"/><path d="M42 50 H58" stroke="#2b1d16" stroke-width="6" stroke-linecap="round"/></svg>'}]},
  toyTip:'Tap a card, then tap the tray it belongs in.',
  toy:{type:'sort',prompt:'Naming word or doing word? Tap a card, then a tray.',
    bins:[{id:'noun',label:'Naming word (noun)'},{id:'verb',label:'Doing word (verb)'}],
    items:[
      {t:'shopkeeper',bin:'noun',hint:'A shopkeeper is a person. Words that name people are naming words.'},
      {t:'goat',bin:'noun',hint:'A goat is an animal you can point at.'},
      {t:'bazaar',bin:'noun',hint:'The bazaar is a place. Places have naming words too.',m:'nv-thingsonly'},
      {t:'pencil',bin:'noun',hint:'A pencil is a thing you can hold.'},
      {t:'sells',bin:'verb',hint:'Sells tells what the shopkeeper does.',m:'nv-swap'},
      {t:'carries',bin:'verb',hint:'Carries tells what someone does with a bag.'},
      {t:'reads',bin:'verb',hint:'Reads tells what Inaya does with a book.'},
      {t:'sniffs',bin:'verb',hint:'Sniffs tells what Kaghaz does. Sniff, sniff!'}
    ],need:8},
  reveal:[
    {who:'mehru',face:'happy',scene:'bazaar',say:function(E){return E.pred==='name'?'You said the lost words name what the shop sells. Right! Books and maps are things, so they are naming words.':(E.pred==='do'?'You said they tell what someone does. A fair guess, but books and maps are things, not doings.':'You said they join words, like "and". A fair guess, but the sign still has its AND. The lost tiles came from words that name things.');}},
    {who:'inaya',face:'cheer',say:'Four naming words, four doing words. A {{noun}} is a naming word: a person, place or thing.'},
    {who:'mehru',face:'think',say:'A {{verb}} is a doing word: it tells what someone or something does. Sells, reads and sniffs are verbs. Is and has are verbs too: being and having words.'},
    {who:'narrator',say:'The lost tiles were B and M, from BOOKS and MAPS: both naming words. Rayyan glues card letters in their place. Mehru stamps them CHECKED. Kaghaz sniffs the card.'},
    {who:'mehru',face:'think',say:'Not for eating, Kaghaz. Hmm, what is that on the step by the fruit {{stall}}? A small brown feather.'},
    {who:'rayyan',face:'smug',say:'Suspect: a feather duster?'},
    {who:'kaghaz',face:'worry',say:'I have no feathers.'},
    {who:'inaya',face:'happy',say:'A noun names a person, place or thing, and a verb tells what someone does.'}
  ],
  why:[
    {q:'But WHY can "book" be a doing word?',a:'Some words do two jobs. "I read a book" names a thing. "Book a seat on the bus" tells what you do.'},
    {q:'But WHY does English put the doing word in the middle?',a:'In English the doer comes first, then the doing word: "Kaghaz eats hay." In Urdu it often comes last. Each language has its own order.'}
  ],
  turn:[
    {type:'teach',c:'nv-noun',q:'Kaghaz says: "A noun must be a thing you can hold. So bazaar is not a noun!" What do you tell him?',opts:['No: a bazaar is a place, so it is a noun',{t:'Yes: only things you can hold count',m:'nv-thingsonly'},{t:'No: bazaar is a doing word',m:'nv-swap'}],a:0,why:'A noun names a person, place or thing. A bazaar is a place, so it is a noun even though you cannot hold it.',hint:'Think of the sort: where did bazaar go?'},
    {c:'nv-verb',q:'"The goat sniffs the parcels." Which word tells what the goat does?',opts:['sniffs',{t:'The goat',m:'nv-first'},{t:'parcels',m:'nv-swap'}],a:0,why:'Sniffs is the doing word. The goat is who does it, and parcels are the things sniffed.',hint:'Ask: what does the goat DO?'},
    {type:'fill',c:'nv-noun',q:'The ___ sells maps and books.',bank:['owner',{t:'delivers',m:'nv-swap'},{t:'happy',m:'nv-feel'}],a:'owner',why:'Owner names a person, so it is a naming word. Delivers is a doing word, and happy tells a feeling.',hint:'The gap needs a naming word for a person.',uses:['noun']},
    {c:'nv-verb',q:'Which list has three doing words for Kaghaz\'s morning?',opts:['wakes, munches, skips',{t:'carrot, straw mat, bell',m:'nv-swap'},{t:'sleepy, happy, hungry',m:'nv-feel'}],a:0,why:'Wakes, munches and skips each tell what Kaghaz does. The other lists name things or describe how he feels.',hint:'Each word should be something Kaghaz DOES.'},
    {think:'Say Time! Say it aloud to a grown-up at home, or to a toy. Give three doing words for what Kaghaz does in the morning. Then tap Peek.',peek:'One way: "Kaghaz wakes, stretches and sniffs." Check yours: 1) three words? 2) each one tells what Kaghaz DOES? 3) slow and clear, so a listener hears each one?',c:'nv-verb'},
    {c:'nv-verb',transfer:true,q:'"The wicketkeeper catches the ball." Which word is the doing word?',opts:['catches',{t:'wicketkeeper',m:'nv-swap'},{t:'The',m:'nv-first'}],a:0,why:'Catches tells what the wicketkeeper does. Wicketkeeper names a person.',hint:'Which word tells what the wicketkeeper DOES?'}
  ],
  more:[
    {c:'nv-noun',q:'"The farmer walked to the village with a bucket." Which list has all the naming words?',opts:[{t:'only the word bucket',m:'nv-thingsonly'},'farmer, walked, bucket','farmer, village, bucket'],a:2,why:'A farmer is a person, a village is a place and a bucket is a thing. All three are nouns.',hint:'Look for a person, a place and a thing.'},
    {c:'nv-noun',q:'Is "hospital" a noun?',opts:['Yes: it names a place',{t:'No: you cannot pick it up',m:'nv-thingsonly'},'No: it is a doing word'],a:0,why:'A noun names a person, place or thing. A hospital is a place.',hint:'What kinds of things do nouns name?'},
    {c:'nv-verb',q:'"Nana knits socks." Which word is the doing word?',opts:[{t:'Nana',m:'nv-first'},'knits',{t:'socks',m:'nv-swap'}],a:1,why:'Knits tells what Nana does. Nana is the doer, and socks are what gets made.',hint:'Which word tells what Nana does?'},
    {c:'nv-verb',q:'"Bilal has a red ball." Which word is the verb?',opts:[{t:'red',m:'nv-feel'},{t:'ball',m:'nv-swap'},'has'],a:2,why:'Has is a verb: a having word. Red describes the ball, and ball names a thing.',hint:'Being and having words are verbs too.'}
  ],
  recall:[
    {c:'nv-verb',q:'Kaghaz says: "In English the doing word goes last: Kaghaz hay eats." What is right?',opts:['No: we should say "Kaghaz eats hay"',{t:'Yes: doing words always go last',m:'nv-verbend'},{t:'No: hay is the doing word here',m:'nv-swap'}],a:0,why:'In English the doer comes first, then the doing word: Kaghaz eats hay.',hint:'Say each sentence aloud. Which one sounds like English?'},
    {c:'nv-verb',q:'In "Kaghaz is hungry", which word is the verb?',opts:['is',{t:'hungry',m:'nv-isnotverb'},{t:'Kaghaz',m:'nv-first'}],a:0,why:'Is is a verb: a being word. Hungry describes Kaghaz, and Kaghaz names him.',hint:'Is, was and has are verbs too.'}
  ],
  gadget:{id:'two-tray-sorter',name:'Two-Tray Sorter',line:'One tray for naming words, one for doing words. Kaghaz sat in both.'},
  next:{beats:[
    {who:'mehru',face:'happy',say:'Say Time for tonight: tell a grown-up three doing words for what Kaghaz does in the morning.'},
    {who:'inaya',face:'think',say:'My checklist: 1) three words, 2) each one is a doing word, 3) say them slowly and clearly. Then ask: is each one something you DO?'},
    {who:'kaghaz',face:'smug',say:'Mine are easy: eat, nap, eat.'},
    {who:'narrator',scene:'postOffice',say:'Next morning, the fruit seller hurries into the post office. Her sign says F ESH FRUIT, and nobody stops at her stall.'},
    {who:'rayyan',face:'wow',say:'Fesh fruit? Is it fishy? And her notice just says "The fruit is here." Nobody can picture it!'}
  ],teaser:'Paint it with words'}
});
})();
