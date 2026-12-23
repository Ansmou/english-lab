/* World 1 "The Market of Signs", chapter 5: Sound-Alike Words (w1-spell). Highlight toy with FIX spans: tap the words that sound right but are spelled wrong. */
(function(){
PL.word({id:'homophone',w:'homophone',say:'HOM-uh-fone',room:'1.5',mean:'A word that sounds the same as another but is spelled differently and means something else.',ex:'Sea and see are homophones: one is water, and the other is what your eyes do.',root:'homo = same, phone = sound, from Greek.',ur:'ہم آواز لفظ'});

NEXT.concept({id:'homo-pick',name:'The meaning picks the spelling',world:'w1',room:'1.5',sum:'Sound-alike words (there/their, to/too/two, see/sea, right/write, piece/peace) sound the same, so the meaning of the sentence picks the right spelling.',home:'Pen Time: write two sentences, one using "there" and one using "their". Check: 1) there = a place 2) their = belongs to them 3) a capital letter and a full stop in each.',dinner:'Ask them to read both sentences aloud and say what each word means. Look for: there for a place, their for belonging, capital letters, full stops. Say one thing you liked, then give one tip only.'});
NEXT.concept({id:'homo-same',name:'Words that sound the same',world:'w1',room:'1.5',sum:'Homophones sound the same but are spelled differently and mean different things; a sound-alike word is only wrong if its meaning does not fit.',dinner:'Find a sound-alike pair together: sea and see, or right and write. Make a funny sentence with the wrong one.',home:'Draw a picture for "sea" and one for "see".'});

NEXT.misc({id:'homo-nomatter',c:'homo-pick',kid:'Sound-alike words sound the same, but the meaning decides the spelling.',parent:'Children often trust their ear: if a word sounds right when read aloud, they assume it is spelled right.',talk:'Ask: can you spell "their" and "there" from the sound alone? What tells you which one to write?'});
NEXT.misc({id:'homo-allwrong',c:'homo-same',kid:'A sound-alike word is only wrong if its meaning does not fit the sentence.',parent:'Children who learn about homophones sometimes start to distrust every one of them.',talk:'Ask: is "two" wrong in "two cups of chai"? Why not?'});
NEXT.misc({id:'homo-there',c:'homo-pick',kid:'Their means it belongs to them; there means in that place.',parent:'There and their are the most commonly swapped pair in children\'s writing.',talk:'Ask them to point at something over there, then at something that belongs to a family member (their hat).'});
NEXT.misc({id:'homo-to',c:'homo-pick',kid:'Too means also, two is the number 2, and to is the little word in "go to the shop".',parent:'To, too and two sound the same, so children often use one for all three jobs.',talk:'Ask: can you make one sentence that uses to, too and two?'});
NEXT.misc({id:'homo-sea',c:'homo-pick',kid:'See is what your eyes do; the sea is the big salty water.',parent:'See and sea are a pair where the picture in the mind makes the choice easy.',talk:'Ask them to draw the sea, then draw someone who can see it.'});
NEXT.misc({id:'homo-samemean',c:'homo-same',kid:'Two words can sound the same but mean different things.',parent:'Children may think words that sound alike must also mean alike.',talk:'Ask: "right" and "write" sound alike. Do they mean the same? What does each one do?'});

NEXT.episode({
  id:'w1-spell',title:'Sound-Alike Words',world:'w1',room:'1.5',age:'8+',scene:'bazaar',
  concepts:['homo-pick','homo-same'],words:['homophone'],
  hook:[
    {who:'rayyan',face:'cheer',holds:{rayyan:'wordjar'},say:'There! A card O on the chai stall sign, and Mehru Apa has stamped it CHECKED. HOT CHAI again, not hat or hut.'},
    {who:'kaghaz',face:'happy',say:'I would like a peace of rusk, please.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'A piece, Kaghaz: p-i-e-c-e, a bit of something. Peace means calm. A peace of rusk would be a very quiet rusk.'},
    {who:'narrator',scene:'bazaar',say:'The chai seller wrote a new menu board at dawn, in a hurry. It stands beside the stall, and the chalk is still dusty.'},
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Let us read it again, slowly. Read aloud, it sounds perfect.'},
    {who:'inaya',face:'think',say:'But look closely at how the words are spelled.'},
    {who:'rayyan',face:'think',say:'How can a word sound right and still be wrong?'}
  ],
  predict:{q:'The board says "Try a hot samosa to." Is "to" right?',c:'homo-pick',truth:'too',opts:[
    {k:'too',label:'No: it should be "too"',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="26" width="72" height="48" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="60" font-size="28" font-weight="700" text-anchor="middle" fill="#1f7a3a">too</text></svg>'},
    {k:'ok',label:'Yes: it sounds right',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="26" width="72" height="48" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="60" font-size="28" font-weight="700" text-anchor="middle" fill="#8a5530">to</text></svg>',m:'homo-nomatter'},
    {k:'two',label:'No: it should be "two"',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="26" width="72" height="48" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="60" font-size="28" font-weight="700" text-anchor="middle" fill="#8a5530">two</text></svg>',m:'homo-to'}]},
  toyTip:'Tap a word that sounds right but is spelled wrong. The Spectacles change it.',
  toy:{type:'highlight',prompt:'Tap the 5 words that sound right but are spelled wrong. The Spectacles fix them!',
    text:'Welcome, friends! Customers love [[there|their]] morning cup here. One cup of chai is 50 rupees. Two cups are 100 rupees. Try a hot samosa [[to|too]]. Come early and you can [[sea|see]] the sun rise over the clock tower. If you pay with a big note, I will give you the [[write|right]] change. Every cup comes with a [[peace|piece]] of rusk. Please keep your rusk away from Kaghaz. He says he is not hungry. He is always a little hungry.',
    need:5,
    notes:['Their means belonging to them: their cup.','Too means also: a samosa as well.','See is what your eyes do. The sea is water.','Right means correct here. Write is what a pen does.','A piece is a bit of something. Peace means calm.'],
    decoys:[{t:'here',hint:'Here means in this place. It is right already!',m:'homo-allwrong'},{t:'Two',hint:'Two is the number 2. Two cups is right!',m:'homo-allwrong'}],
    miss:'That word is spelled right. Look for one that sounds right but means something else.',
    done:'Five sound-alikes fixed!'},
  reveal:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:function(E){return E.pred==='too'?'You said "too". Yes! Too means also: a samosa as well as the chai.':(E.pred==='ok'?'You said it was fine because it sounds right. A fair thought, but the sound is not enough.':'You said "two". Close, and it sounds the same! But two is the number 2, and the board means also.');}},
    {who:'inaya',face:'think',say:'They sound the same, but the spelling and the meaning are different. That is a {{homophone}}, a sound-alike word: homo means same, phone means sound.'},
    {who:'rayyan',face:'smug',say:'So the trick is to ask what the word MEANS in the sentence. Then pick the spelling that has that meaning.'},
    {who:'mehru',face:'happy',say:'And "here" and "two" were right all along. Here means in this place, and two is the number 2. Not every sound-alike is a mistake.'},
    {who:'kaghaz',face:'happy',say:'I wore the Spectacles upside down, and the board looked fine. May I have a piece of rusk, please? A piece, not a peace.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Let me write it down. "The shopkeepers want there tiles back."'},
    {who:'rayyan',face:'wow',say:'Inaya! Their tiles. The tiles belong to the shopkeepers.'},
    {who:'inaya',face:'cheer',say:'Oh! Even checkers need checking.'},
    {who:'rayyan',face:'wow',holds:{rayyan:'wordjar'},say:'Look! On the path to the clock tower there is a flake of red tile paint. Another clue for the jar.'},
    {who:'mehru',face:'happy',say:'Some words sound the same but have different spellings and meanings, so I check the meaning.'}
  ],
  why:[
    {q:'But WHY does English have words that sound the same?',a:'Some came from different old words. Over hundreds of years they ended up sounding alike, but kept their own spellings.'},
    {q:'But WHY were "here" and "two" not mistakes?',a:'Here means in this place, and two is the number 2. Both fit their sentences.'}
  ],
  turn:[
    {type:'teach',c:'homo-pick',q:'Kaghaz says: "Sound-alike words sound the same, so any spelling is fine." What do you tell him?',opts:['No, the meaning picks which spelling',{t:'Yes, if it sounds right it is right',m:'homo-nomatter'},{t:'Yes, they mean the same thing too',m:'homo-samemean'}],a:0,why:'Sound-alike words sound the same, but each one means something different. The meaning decides the spelling.',hint:'Think about "peace" and "piece" of rusk.'},
    {type:'fill',c:'homo-pick',q:'The boys drank ___ chai.',bank:['their',{t:'there',m:'homo-there'},'they'],a:'their',why:'The chai belongs to the boys, so we write their. There is for a place.',hint:'Whose chai is it? Does it belong to them?'},
    {type:'fill',c:'homo-pick',q:'I would like some chai ___, please.',bank:['too',{t:'to',m:'homo-to'},{t:'two',m:'homo-to'}],a:'too',why:'Here "too" means also: some chai as well.',hint:'Can you swap in the word "also"?'},
    {c:'homo-same',q:'Which sentence is spelled right?',opts:['The rusks are on the tray over there.',{t:'The boys ate there samosas.',m:'homo-there'},{t:'I can sea the clock tower from here.',m:'homo-sea'}],a:0,why:'There is a place: over there. In the others, "their samosas" and "see the clock tower" were needed.',hint:'Check what each word means in its sentence.'},
    {think:'Pen Time! On paper, write TWO sentences: one using "there" and one using "their". Then tap Peek.',peek:'One way: "The rusks are over there." "The boys drank their chai." Check yours: 1) "there" is about a place? 2) "their" means it belongs to them? 3) a capital letter and a full stop in each?',c:'homo-pick'},
    {c:'homo-same',transfer:true,q:'A cricket scoreboard says "Too runs". What is wrong?',opts:['It should say "Two runs"',{t:'Nothing: too sounds like two',m:'homo-nomatter'},{t:'All sound-alike words are wrong',m:'homo-allwrong'}],a:0,why:'Two is the number 2, and runs are counted. Too means also, so it does not fit here.',hint:'Is the board counting runs, or saying also?'}
  ],
  more:[
    {type:'fill',c:'homo-pick',q:'My hand hurts, so I cannot ___ my name.',bank:['write',{t:'right',m:'homo-nomatter'},'white'],a:'write',why:'You write with a pen. Right sounds the same but means correct, or not left.',hint:'Which spelling is about using a pen?'},
    {type:'fill',c:'homo-pick',q:'Aisha has ___ sisters.',bank:[{t:'to',m:'homo-to'},'two',{t:'too',m:'homo-to'}],a:'two',why:'Two is the number 2. Too means also.',hint:'The gap is a number.'},
    {c:'homo-same',q:'Rayyan is checking "Fish swim in the sea." What should he do with "sea"?',opts:[{t:'Swap in see: both mean the same',m:'homo-samemean'},{t:'Fix it: sound-alikes are wrong',m:'homo-allwrong'},'Leave it: its meaning fits well'],a:2,why:'The sea is the big salty water, so this spelling is right.',hint:'What does "sea" mean?'},
    {c:'homo-same',q:'What is true about "two" and "too"?',opts:['Same sound, different meanings',{t:'Same sound, so same meaning',m:'homo-samemean'},{t:'One of them is always a mistake',m:'homo-allwrong'}],a:0,why:'Two is the number 2 and too means also. Each is right in its own place.',hint:'Think what each one means.'}
  ],
  recall:[
    {c:'cap-names',q:'Which word always starts with a capital letter?',opts:['Monday',{t:'shoes',m:'cap-allnouns'},{t:'important',m:'cap-important'}],a:0,why:'Days of the week are names, so they start with a capital letter.',hint:'Think about days, months and places.'},
    {c:'cap-common',q:'Rayyan writes: "I live on a Street in Lafzabad." What is wrong?',opts:['street should be small',{t:'Lafzabad should be small',m:'cap-onlypeople'},{t:'Nothing: streets are important',m:'cap-important'}],a:0,why:'Street here is an ordinary naming word, so it stays small. Lafzabad is a name.',hint:'Is that street a special name, or an ordinary word?'},
    {c:'adj-picture',q:'"The rusk is crunchy." Which word describes the rusk?',opts:['crunchy',{t:'none',m:'adj-beforeonly'},{t:'The rusk',m:'adj-isnoun'}],a:0,why:'Crunchy tells us what the rusk is like. A describing word can come after is.',hint:'Which word tells us what the rusk is like?'}
  ],
  gadget:{id:'sound-alike-spectacles',name:'Sound-Alike Spectacles',line:'They hear the same and see the difference. Kaghaz wears them upside down.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: write two sentences, one with "there" and one with "their".'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) there is about a place, 2) their means it belongs to them, 3) a capital letter and a full stop in each. Then read it aloud!'},
    {who:'narrator',scene:'postOffice',say:'Next morning at the post office. In the morning post lies a small notebook from Jalal the night watchman. Then Shafiq rushes in.'},
    {who:'shafiq',face:'worry',say:'The clock tower plaque! Two more tiles are gone.'}
  ],teaser:'What happened last night?'}
});
})();
