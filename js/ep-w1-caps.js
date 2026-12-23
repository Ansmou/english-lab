/* World 1 "The Market of Signs", chapter 4: Big Letters for Names (w1-caps). Highlight toy: tap each name that starts with a small letter. Pen Time. */
(function(){
PL.word({id:'capital',w:'capital letter',say:'KAP-ih-tul LET-er',room:'1.4',mean:'A big letter of the alphabet, like L in Lafzabad.',ex:'Every sentence starts with a capital letter, and so does every name.',root:'From a Latin word for "head". A capital letter stands at the head of a word.',ur:'بڑا حرف'});
PL.word({id:'propernoun',w:'proper noun',say:'PROP-er NOWN',room:'1.4',mean:'The name of one special person, place, day or month.',ex:'Shafiq, Lahore, Friday and March are proper nouns.',root:'Proper is from a Latin word meaning "one\'s own".',ur:'اسمِ خاص'});

NEXT.concept({id:'cap-names',name:'Names get capital letters',world:'w1',room:'1.4',sum:'Names of people, places, days and months always start with a capital letter. These names are called proper nouns.',
  dinner:'Ask them to read it aloud and point to each capital letter. Look for: town, name, day, month, full stop. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.',
  home:'Pen Time: write one sentence with your town, a friend\'s first name (an invented one is fine), a day and a month. Check: 1) the town 2) the name 3) the day and the month all start with a capital letter 4) a full stop at the end.'});
NEXT.concept({id:'cap-common',name:'Ordinary naming words stay small',world:'w1',room:'1.4',sum:'Ordinary naming words like shoes and street stay small, unless they start a sentence.',
  dinner:'Name three ordinary things in the kitchen and three names. Which get capital letters?',
  home:'Find two names with capital letters on a calendar or a sign.'});

NEXT.misc({id:'cap-pagestart',c:'cap-names',kid:'Capital letters start every sentence and every name, not just the page.',parent:'Children often think capital letters belong only at the top of a page.',talk:'Ask them to find a capital letter in the middle of a sentence. What word is it?'});
NEXT.misc({id:'cap-allnouns',c:'cap-common',kid:'Ordinary naming words like shoes stay small; only names get capital letters.',parent:'Children often give a capital letter to every noun they write.',talk:'Ask: is "dog" a name? What if the dog is called Biscuit?'});
NEXT.misc({id:'cap-important',c:'cap-common',kid:'A word does not get a capital letter for being important; names do.',parent:'Children often add capital letters to words that feel big or important.',talk:'Ask: is "birthday" a name? Why does "Saturday" get a capital letter?'});
NEXT.misc({id:'cap-dayssmall',c:'cap-names',kid:'Days and months are names, so they start with a capital letter.',parent:'Children often write days and months with small letters.',talk:'Ask them to write today\'s day and the month. Where do the capital letters go?'});
NEXT.misc({id:'cap-onlypeople',c:'cap-names',kid:'Places, days and months are names too, so they get capital letters.',parent:'Children often think only people\'s names need capital letters.',talk:'Ask: name a town and a month. Do they get capital letters?'});
NEXT.misc({id:'cap-allbig',c:'cap-names',kid:'Only the first letter of a name is a capital letter: Lahore.',parent:'Children often write a whole name in capital letters.',talk:'Ask: where in "Lahore" does the capital letter go? What about the other letters?'});

NEXT.episode({
  id:'w1-caps',title:'Big Letters for Names',world:'w1',room:'1.4',age:'8+',scene:'bazaar',guest:'shafiq',
  concepts:['cap-names','cap-common'],words:['capital','propernoun'],
  hook:[
    {who:'rayyan',face:'wow',say:'Live from the bazaar: the S has gone missing! HOES MENDED. Umpire, that\'s a no-ball!'},
    {who:'shafiq',face:'think',holds:{shafiq:'brush'},say:'I will paint new tiles when we know where the old ones go.'},
    {who:'shafiq',face:'worry',say:'And something odd. I heard chirping at dawn by the bazaar. Many little voices.'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'Chirping at dawn. Many little voices. I am writing that down.'},
    {who:'kaghaz',face:'smug',say:'It wasn\'t Kaghaz. I do not chirp. I only say meh.'},
    {who:'narrator',say:'The shoe mender must have written his notice in a hurry. It hangs beside his door, and most of the names on it look odd.'},
    {who:'kaghaz',face:'happy',say:'Small letters are cosy. Keep them.'},
    {who:'mehru',face:'think',say:'Let\'s read it again, slowly. Which words are somebody\'s or somewhere\'s NAME?'},
    {who:'rayyan',face:'think',say:'Which words need a big letter?'}
  ],
  predict:{q:'The notice says "lahore" with a small l. What should it be?',c:'cap-names',truth:'cap',opts:[
    {k:'cap',label:'Lahore: it is a name',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="20" width="72" height="60" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="68" font-size="46" text-anchor="middle" fill="#2a9d6f">L</text></svg>'},
    {k:'small',label:'lahore: small is fine',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="20" width="72" height="60" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="66" font-size="40" text-anchor="middle" fill="#8a5530">l</text></svg>',m:'cap-pagestart'},
    {k:'all',label:'LAHORE: all big letters',icon:'<svg viewBox="0 0 100 100"><rect x="8" y="30" width="84" height="40" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="58" font-size="22" text-anchor="middle" fill="#d62828">LAHORE</text></svg>',m:'cap-allbig'}]},
  toyTip:'Tap each name that starts with a small letter.',
  toy:{type:'highlight',prompt:'Tap each name that starts with a small letter. The Capital Stencil fixes it!',
    text:'Hello, everyone in [[lafzabad|Lafzabad]]! My little shop is open again. I mend sandals, boots and shoes. Bring them to me before [[friday|Friday]], and they will be ready by Sunday. My new sign was painted by [[shafiq|Shafiq]], the kindest painter in the bazaar. Last [[march|March]] I learnt new stitches in [[lahore|Lahore]]. Please keep goats away from the leather. Yes, [[kaghaz|Kaghaz]], I mean you! You will find my green shop at the end of the street.',
    need:6,
    notes:['Lafzabad is the name of a town, a place.','Friday is the name of a day.','Shafiq is the name of a person.','March is the name of a month.','Lahore is the name of a city, a place.','Kaghaz is the name of one special goat.'],
    decoys:[{t:'shoes',hint:'Shoes is an ordinary naming word, not a name. It stays small.',m:'cap-allnouns'},{t:'street',hint:'Any street is just a street. It is not a name here, so it stays small.',m:'cap-important'}],
    miss:'That word is right already. Look for a name with a small first letter.',
    done:'Six names, six capital letters!'},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='cap'?'You said "lahore" should be "Lahore". Right! It is the name of a city, so it starts with a capital letter.':(E.pred==='small'?'You said small is fine. A fair guess! But Lahore is a name, so it needs a capital letter, in the middle of a sentence too.':'You said LAHORE in all big letters. A fair guess! But only the first letter of a name is big: Lahore.');}},
    {who:'mehru',face:'think',say:'The names were of people (Shafiq, Kaghaz), places (Lafzabad, Lahore), days (Friday) and months (March).'},
    {who:'inaya',face:'cheer',say:'A {{capital|capital letter}} starts each one. A name like these is a {{propernoun|proper noun}}, the name of one special person, place, day or month.'},
    {who:'inaya',face:'smug',holds:{inaya:'notebook'},say:'That makes seven names, if you count Sunday. It was right already.'},
    {who:'mehru',face:'think',say:'And "shoes" and "street" stay small. They are ordinary naming words: any shoes, any street.'},
    {who:'narrator',holds:{shafiq:'brush',mehru:'stamp'},say:'Shafiq cuts a neat card S and patches the shoe mender\'s sign: SHOES MENDED. Mehru Apa stamps it CHECKED.'},
    {who:'kaghaz',face:'happy',say:'Please may my mat say Kaghaz with a capital K? A name should look important. I mean, special.'},
    {who:'mehru',face:'cheer',say:'Names of people, places, days and months always start with a capital letter.'}
  ],
  why:[
    {q:'But WHY is the sign all in capital letters?',a:'Signs often use all capital letters so you can read them from far away. In sentences, only the first letter of a name is big.'},
    {q:'But WHY does "street" stay small?',a:'Street is an ordinary naming word: any street. A name is for one special person, place, day or month.'}
  ],
  turn:[
    {type:'teach',c:'cap-names',q:'Kaghaz shows you his note: "On Friday we go to lahore." Is there a slip in it?',opts:['Yes: Lahore is a place, so it needs a big L',{t:'Yes: Friday is wrong, only people get capitals',m:'cap-onlypeople'},{t:'No: a capital on the first word is enough',m:'cap-pagestart'}],a:0,why:'Lahore is a place, so it needs a capital L, just as Friday needs a capital F. Places, days, months and people all get capitals.',hint:'Think about the notice: which names did the Capital Stencil fix?',uses:['propernoun']},
    {c:'cap-common',q:'In the middle of a sentence, which word starts with a small letter?',opts:['sandals',{t:'Friday',m:'cap-dayssmall'},{t:'Lahore',m:'cap-onlypeople'}],a:0,why:'Sandals is an ordinary naming word. Friday is a day and Lahore is a place, so both need capital letters.',hint:'Which one is not the name of one special day, place or person?'},
    {type:'fill',c:'cap-names',q:'We will fly kites in ___.',bank:['March',{t:'march',m:'cap-dayssmall'},{t:'MARCH',m:'cap-allbig'}],a:'March',why:'March is the name of a month, so it starts with a capital letter. Only the first letter is big.',hint:'A month is a name. How should a name start?',uses:['capital']},
    {c:'cap-names',q:'Which sentence uses capital letters the right way?',opts:['On Friday I met Shafiq at the bazaar.',{t:'On friday I met Shafiq at the bazaar.',m:'cap-dayssmall'},{t:'On Friday I met Shafiq at the Bazaar.',m:'cap-important'}],a:0,why:'Friday and Shafiq are names, so both start with a capital letter. Bazaar is an ordinary naming word.',hint:'Check the day, the person and the place. Which ones are names?'},
    {think:'Pen Time! On paper, write ONE sentence with your town, a friend\'s first name (an invented one is fine), a day and a month. Then tap Peek.',peek:'One way: "On Monday in May, Rayyan and I walked round Lafzabad." Check yours: 1) your town has a capital letter? 2) the name has one? 3) the day and the month have one? 4) a full stop at the end?',c:'cap-names'},
    {c:'cap-common',transfer:true,q:'You write a birthday card. In the middle of a sentence, which word needs a capital letter?',opts:['Saturday',{t:'candles',m:'cap-allnouns'},{t:'party',m:'cap-important'}],a:0,why:'Saturday is the name of a day. Candles and party are ordinary words, so they stay small.',hint:'Which one is the name of a day, a month, a place or a person?'}
  ],
  more:[
    {c:'cap-names',q:'You are writing a sentence about a city. Which spelling of its name is right?',opts:[{t:'karachi',m:'cap-onlypeople'},'Karachi',{t:'KARACHI',m:'cap-allbig'}],a:1,why:'A city is a place, so its name starts with a capital letter. Only the first letter is big.',hint:'Is a city’s name a name?'},
    {c:'cap-names',q:'Which sentence is written correctly?',opts:[{t:'We swim in june with Aisha.',m:'cap-dayssmall'},{t:'We swim in JUNE with AISHA.',m:'cap-allbig'},'We swim in June with Aisha.'],a:2,why:'June and Aisha are names, so each starts with one capital letter.',hint:'Look at the month and the person.'},
    {c:'cap-common',q:'"Bilal put his Pencil in his bag." What is wrong?',opts:['Pencil should start with a small p',{t:'Bag should start with a capital B',m:'cap-allnouns'},{t:'Nothing: a pencil is very important',m:'cap-important'}],a:0,why:'Pencil is an ordinary naming word, so it stays small in the middle of a sentence.',hint:'Is pencil the name of one special person or place?'},
    {c:'cap-common',q:'Aisha says: “My kite is very important, so it needs a big K.” Is she right?',opts:[{t:'Yes: important things get capitals',m:'cap-important'},'No: kite is an ordinary naming word',{t:'Yes: every noun starts with one',m:'cap-allnouns'}],a:1,why:'A kite is an ordinary thing, even if you love it. Its name stays small.',hint:'Does loving a thing make its word a name?'}
  ],
  recall:[
    {c:'sent-sense',q:'Which one makes complete sense?',opts:['The chai in my cup is hot',{t:'The hot sweet chai in the blue cup',m:'sent-long'},{t:'Is very hot and sweet today',m:'sent-nowho'}],a:0,why:'"The chai in my cup is hot" has something (the chai) and what it is (hot).',hint:'Look for someone or something, and what they do or are.'},
    {type:'fill',c:'sent-marks',q:'A telling sentence ends with a ___.',bank:['full stop',{t:'comma',m:'sent-comma'},'capital letter'],a:'full stop',why:'A telling sentence ends with a full stop. A comma means "more is coming".',hint:'Which mark tells the reader "finished"?'},
    {c:'nv-verb',q:'"The painter paints a sign." Which word is the doing word?',opts:['paints',{t:'The painter',m:'nv-first'},{t:'sign',m:'nv-swap'}],a:0,why:'Paints is the verb: it tells what the painter does.',hint:'Which word tells what someone does?'}
  ],
  gadget:{id:'capital-stencil',name:'Capital Stencil',line:'Big letters for names. Kaghaz asked for a capital K on his mat.'},
  next:{beats:[
    {who:'mehru',face:'happy',say:'Pen Time for tonight: write one sentence with your town, a friend\'s first name, a day and a month.'},
    {who:'inaya',face:'happy',say:'My checklist: 1) the town, 2) the name, 3) the day and month all start with a capital letter, 4) a full stop at the end. Then read it aloud!'},
    {who:'narrator',say:'Next morning, the chai stall sign says H T CHAI.'},
    {who:'rayyan',face:'smug',say:'Hat chai? Hut chai? Hit chai!'}
  ],teaser:'Words that sound alike'}
});
})();
