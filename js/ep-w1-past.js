/* World 1 "The Market of Signs", chapter 6: What Happened Last Night? (w1-past). Sort toy: just add -ed, or change shape? The case of the Swapped Signs is solved here. */
(function(){
PL.word({id:'tense',w:'tense',say:'TENSS',room:'1.6',mean:'The time of a verb: now, before or later. (Not the feeling: for that we say nervous.)',ex:'The tense of "jumped" tells us the jumping already happened.',root:'From an old French word, from Latin "tempus", time.',ur:'زمانہ'});
PL.word({id:'pasttense',w:'past tense',say:'PAHST TENSS',room:'1.6',mean:'The verb form for things that already happened: jumped, went.',ex:'"Jalal climbed the steps" is in the past tense.',root:'Past means gone by, and tense means time.',ur:'زمانۂ ماضی'});

NEXT.concept({id:'past-ed',name:'The past tense adds -ed',world:'w1',room:'1.6',sum:'The past tense tells what already happened. Most verbs add -ed to show it: jumped, painted, climbed, pulled.',home:'Pen Time: write three sentences about what you did yesterday. Check: 1) each tells what already happened 2) -ed added or the changed shape 3) a capital letter and a full stop in each.',dinner:'Ask them to read it aloud. Look for: past tense in every sentence (played, went, saw), capital letters, full stops. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'past-change',name:'Verbs that change shape',world:'w1',room:'1.6',sum:'Some very common verbs change shape in the past tense instead of adding -ed: go/went, see/saw, fly/flew, take/took. Never "goed".',dinner:'Play "yesterday": one says a verb (eat, run, swim), the other says its past (ate, ran, swam).',home:'Write five verbs that change shape in the past.'});

NEXT.misc({id:'past-goed',c:'past-change',kid:'Some verbs change shape in the past: go becomes went, not goed.',parent:'Children who have learned the -ed rule often apply it to every verb, which is a sign they are spotting patterns.',talk:'Ask: why do you think "goed" feels right? What does English say instead?'});
NEXT.misc({id:'past-yesterdaygo',c:'past-change',kid:'For yesterday, use the past tense: I went, not I go.',parent:'Children may keep the present form when the time word (yesterday) already says it was before.',talk:'Ask them to say "I go to school" about yesterday. What word needs to change?'});
NEXT.misc({id:'past-future',c:'past-ed',kid:'Will paint is about later; the past tense tells what already happened.',parent:'Children can mix up before and after when both sound like "another time".',talk:'Ask: which of these happened already: "I painted", "I will paint"?'});
NEXT.misc({id:'past-ingpast',c:'past-ed',kid:'I am painting is happening now; I painted already happened.',parent:'Children may think -ing words belong to the past because they describe an action in progress.',talk:'Ask: if I say "I am painting", can you see me painting now or earlier?'});
NEXT.misc({id:'past-wentnot',c:'past-change',kid:'Went is the past of go, even without -ed.',parent:'Children who think the past always ends in -ed may not recognise went, saw or took as past forms.',talk:'Ask: what is the past of see, take and fly? Do any end in -ed?'});
NEXT.misc({id:'past-nervous',c:'past-ed',kid:'Here tense means the time of a verb; for the feeling we say nervous.',parent:'In everyday talk "tense" can mean worried, so children may carry that meaning into grammar.',talk:'Ask: what two meanings does "tense" have? How can you tell which is meant?'});

NEXT.episode({
  id:'w1-past',title:'What Happened Last Night?',world:'w1',room:'1.6',age:'8+',scene:'postOffice',guest:'shafiq',
  concepts:['past-ed','past-change'],words:['tense','pasttense'],
  hook:[
    {who:'shafiq',face:'worry',say:'The plaque now reads TI E FOR TE. That makes nine tiles in six nights.'},
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Jalal the night watchman writes a note every night as things happen. This morning, his notebook came in the post.'},
    {who:'narrator',say:'The notebook is small, with a pencil tied to it by string. The last page is the neatest.'},
    {who:'inaya',face:'think',holds:{inaya:'notebook'},say:'"I climb the steps. I see a little brown bird. It jumps onto the plaque. It pulls a tile loose. It takes the tile in its beak. It flies up to the clock tower. I go home."'},
    {who:'rayyan',face:'wow',say:'Is it happening NOW? Quick!'},
    {who:'kaghaz',face:'worry',say:'It wasn\'t Kaghaz. I cannot fly. I tried once.'},
    {who:'mehru',face:'think',say:'Jalal wrote it as it happened. Now it is the next morning.'},
    {who:'inaya',face:'think',say:'To tell it as last night, the doing words must change, but not all the same way.'},
    {who:'rayyan',face:'think',say:'How do we turn the notes into what already happened?'}
  ],
  predict:{q:'The note says "I go home." How do we say it about last night?',c:'past-change',truth:'went',opts:[
    {k:'went',label:'"I went home."',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="26" width="72" height="48" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="60" font-size="26" font-weight="700" text-anchor="middle" fill="#1f7a3a">went</text></svg>'},
    {k:'goed',label:'"I goed home."',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="26" width="72" height="48" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="60" font-size="26" font-weight="700" text-anchor="middle" fill="#8a5530">goed</text></svg>',m:'past-goed'},
    {k:'go',label:'"I go home last night."',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="26" width="72" height="48" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="60" font-size="26" font-weight="700" text-anchor="middle" fill="#8a5530">go</text></svg>',m:'past-yesterdaygo'}]},
  toyTip:'Tap a verb, then tap the box it belongs in.',
  toy:{type:'sort',prompt:'Last night! Did the verb just add -ed, or change its shape? Tap a verb, then a box.',
    bins:[{id:'ed',label:'Just add -ed'},{id:'shape',label:'Changes its shape'}],
    items:[
      {t:'jump \u2192 jumped',bin:'ed',hint:'Just add -ed: jump, jumped.'},
      {t:'fly \u2192 flew',bin:'shape',hint:'Not flyed: fly changes to flew.',m:'past-goed'},
      {t:'paint \u2192 painted',bin:'ed',hint:'Just add -ed: paint, painted.'},
      {t:'go \u2192 went',bin:'shape',hint:'Not goed: go changes to went.',m:'past-goed'},
      {t:'climb \u2192 climbed',bin:'ed',hint:'Just add -ed: climb, climbed.'},
      {t:'see \u2192 saw',bin:'shape',hint:'See changes to saw.'},
      {t:'pull \u2192 pulled',bin:'ed',hint:'Just add -ed: pull, pulled.'},
      {t:'take \u2192 took',bin:'shape',hint:'Take changes to took.'}
    ],need:8},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='went'?'You said "I went home." Right! Went is the past of go.':(E.pred==='goed'?'You said "goed". A clever guess, because most verbs add -ed. But go changes shape: went.':'You said "I go home last night." Close, but for last night the doing word changes to went.');}},
    {who:'inaya',face:'happy',say:'Four verbs just add -ed, and four change their shape. Both kinds tell what already happened.'},
    {who:'mehru',face:'think',say:'The {{tense}} of a verb tells us WHEN: now, before or later. The {{pasttense|past tense}} tells what already happened.'},
    {who:'inaya',face:'smug',holds:{inaya:'notebook'},say:'"I climbed the steps. I saw a little brown bird. It jumped onto the plaque. It pulled a tile loose. It took the tile in its beak. It flew up to the clock tower. I went home."'},
    {who:'narrator',scene:'clockTower',say:'Mehru Apa opens the tower door with Jalal\'s spare key. They climb the safe wooden stairs, holding the rail. On a ledge sits a sparrows\' nest of straw, twigs, feathers and letter tiles.'},
    {who:'rayyan',face:'wow',holds:{rayyan:'wordjar'},say:'Nine! B, M, R, S, H, S, O, M, A. That is every tile we lost, and not one goat bite on them.'},
    {who:'inaya',face:'think',say:'Now the clues fit. A brown feather, a curled straw, a twig, chirping at dawn and a red paint flake. All were sparrow clues.'},
    {who:'shafiq',face:'happy',say:'I painted those tiles last month. I think the sparrows liked the paint. We will not touch the nest. They can keep them. I will paint nine new tiles.'},
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Sorry, Kaghaz. You were never the one. Here is a carrot, from all of us.'},
    {who:'rayyan',face:'smug',say:'To say what already happened I use the past tense. Most verbs add -ed, and some change, like go and went.'}
  ],
  why:[
    {q:'But WHY is it not "goed"?',a:'Some very common verbs have an odd past shape. Went even came from another old verb, wend. "Goed" is a clever guess, just not the English one.'},
    {q:'But WHY did sparrows take tiles?',a:'Sparrows build nests from straw, twigs and feathers, and sometimes odd bits too. In our story, these ones liked light painted tiles.'}
  ],
  turn:[
    {type:'teach',c:'past-change',q:'Kaghaz says: "Went is the past of go." Rayyan thinks it cannot be, with no -ed. Who is right?',opts:['Kaghaz: go changes its shape to went',{t:'Rayyan: the past of go must be goed',m:'past-goed'},{t:'Rayyan: with no -ed, it is not the past',m:'past-wentnot'},{t:'Neither: say "Yesterday I go"',m:'past-yesterdaygo'}],a:0,why:'Go is a verb that changes shape in the past: I went. Went has no -ed, but it is still the past tense.',hint:'Think about the four verbs that changed shape in the sort.'},
    {type:'fill',c:'past-ed',q:'Last night the bird ___ a tile off the sign.',bank:['pulled',{t:'pulls',m:'past-yesterdaygo'},{t:'pulling',m:'past-ingpast'}],a:'pulled',why:'Last night already happened, so the verb is in the past tense: pull becomes pulled.',hint:'Did it already happen? Which verb adds -ed?'},
    {type:'fill',c:'past-change',q:'Yesterday the sparrow ___ up to the clock tower.',bank:['flew',{t:'flied',m:'past-goed'},{t:'flies',m:'past-yesterdaygo'}],a:'flew',why:'Fly changes shape in the past tense: flew. We never say "flied".',hint:'Fly is one of the verbs that changes shape.'},
    {c:'past-ed',q:'Which sentence tells what already happened?',opts:['I painted a sign in the workshop.',{t:'I will paint a sign tomorrow.',m:'past-future'},{t:'I am painting a sign now.',m:'past-ingpast'}],a:0,why:'Painted is the past tense. Will paint is about later, and am painting is happening now.',hint:'Look for the verb that ends in -ed.'},
    {c:'past-ed',q:'In "the past tense", what does the word "tense" mean?',opts:['When a verb happens',{t:'Feeling nervous and worried',m:'past-nervous'},'A tent for camping'],a:0,why:'Here tense means the time of a verb: now, before or later. For the feeling we say nervous.',hint:'Think about what the past tense tells us.'},
    {think:'Pen Time! On paper, write THREE sentences about what you did yesterday. Then tap Peek.',peek:'One way: "Yesterday I played cricket. I climbed a tree. Then I went home." Check yours: 1) does each one tell what already happened? 2) -ed added, or the changed shape (went, saw, took)? 3) a capital letter and a full stop in each?',c:'past-ed'},
    {c:'past-change',transfer:true,q:'Your cousin writes about last week\'s cricket: "We see a huge six." Which is right?',opts:['We saw a huge six last week.',{t:'We seed a huge six last week.',m:'past-goed'},{t:'We see a huge six last week.',m:'past-yesterdaygo'}],a:0,why:'See changes shape in the past tense: saw. Last week already happened.',hint:'Last week is over. Which verb tells that?'}
  ],
  more:[
    {type:'fill',c:'past-ed',q:'Last Sunday Bilal ___ the window.',bank:['cleaned',{t:'will clean',m:'past-future'},{t:'is cleaning',m:'past-ingpast'}],a:'cleaned',why:'Last Sunday is over, so we use the past tense: clean becomes cleaned.',hint:'When did he do it?'},
    {c:'past-ed',q:'"The rain stopped." When did this happen?',opts:[{t:'It will happen later',m:'past-future'},'It already happened',{t:'It is happening now',m:'past-ingpast'}],a:1,why:'Stopped ends in -ed. It is the past tense, so the rain has already stopped.',hint:'Look at the end of the word "stopped".'},
    {c:'past-change',q:'"I take the bus." How do you say this about yesterday?',opts:[{t:'I taked the bus.',m:'past-goed'},{t:'I take the bus.',m:'past-yesterdaygo'},'I took the bus.'],a:2,why:'Take changes shape in the past tense: took.',hint:'Take is a verb that changes shape.'},
    {c:'past-change',q:'"Aisha went home." Is "went" in the past tense?',opts:['Yes: it is the past of go',{t:'No: it has no -ed on the end',m:'past-wentnot'},{t:'No: it should be goed',m:'past-goed'}],a:0,why:'Go changes shape in the past tense. Went is the past of go.',hint:'Which verb does "went" come from?'}
  ],
  recall:[
    {c:'nv-verb',q:'"The tower is tall." Which word is the verb?',opts:['is',{t:'tall',m:'nv-isnotverb'},{t:'The tower',m:'nv-first'}],a:0,why:'Is is a verb: a being word. Tall describes the tower.',hint:'Is, was and has are verbs too.'},
    {c:'sent-sense',q:'Which one is NOT a sentence yet?',opts:['Up the old tower',{t:'The sparrows sing',m:'sent-long'},'Kaghaz naps in the sun'],a:0,why:'"Up the old tower" does not say who or what, or what they do. "The sparrows sing" is short, but it makes complete sense.',hint:'Which one leaves you asking who or what?'},
    {type:'fill',c:'homo-pick',q:'From the tower you can ___ the whole bazaar.',bank:['see',{t:'sea',m:'homo-sea'},'saw'],a:'see',why:'See is what your eyes do. The sea is the big salty water.',hint:'What do your eyes do?'}
  ],
  gadget:{id:'yesterday-key',name:'Yesterday Key',line:'The watchman\'s spare key to the clock tower. It opens the door to what already happened.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: write three sentences about what you did yesterday.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) each one tells what already happened, 2) -ed or the changed shape, 3) a capital letter and a full stop in each. Then read it aloud!'},
    {who:'narrator',scene:'postOffice',say:'That evening, soft rain falls on Lafzabad. The ON AIR lamp glows over the stairs. In the red letterbox waits a fat envelope with no name, just "For Story Hour".'},
    {who:'kaghaz',face:'think',say:'It smells of rain.'},
    {who:'mehru',face:'think',say:'A story for Friday\'s Story Hour, at 7 o\'clock in the evening. But the rain got in.'},
    {who:'rayyan',face:'worry',say:'The full stops, the question marks, all smudged! Who sent it?'}
  ],teaser:'A smudged story for the radio',to:'w2-ends'}
});
})();
