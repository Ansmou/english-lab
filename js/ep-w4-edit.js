/* World 4 "The Fair Paper", chapter 6: The Green Pen Check (w4-edit). Highlight toy (fix mode): tap each mistake in Rayyan's front page. Pen Time. Saturday: the case of the secret notes is solved, and this is the last chapter of the app. */
(function(){
PL.word({id:'proofread',w:'proofread',say:'PROOF-reed',room:'4.6',mean:'To read your writing slowly to find and fix mistakes.',ex:'Inaya proofread the front page before Rani printed it.',ur:'غلطیاں جانچنا'});
PL.word({id:'edit',w:'edit',say:'ED-it',room:'4.6',mean:'To change writing to make it correct or better.',ex:'Rayyan edited one word: goed became went.',ur:'تدوین کرنا'});

NEXT.concept({id:'edit-check',name:'Proofread one thing at a time',world:'w4',room:'4.6',sum:'When I proofread, I read slowly and check capitals, end marks, spellings and commas one at a time.',home:'Pen Time: Green Pen check one of your own Pen Time pieces with the 5-point list. Check: 1) capital letters for names and starts 2) the right end mark 3) sound-alike spellings 4) commas in lists 5) past tense verbs.',dinner:'Ask them to show you their fixes and read the piece aloud. Look for: capital letters, end marks, sound-alike spellings, commas in lists, past tense verbs. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'edit-real',name:'Fix only real mistakes',world:'w4',room:'4.6',sum:'Editing fixes only real mistakes: a long, correct sentence stays as it is.',dinner:'Write a sentence with one mistake for them to find, then swap.',home:'Check a shopping list or a note at home for one capital letter or comma.'});

NEXT.misc({id:'edit-fast',c:'edit-check',kid:'Read slowly: small marks hide from fast eyes.',parent:'Children often read their work once and quickly, so they see what they meant to write, not what is on the page.',talk:'Ask them to read a sentence word by word, with a finger. Do they find anything a fast read missed?'});
NEXT.misc({id:'edit-rewrite',c:'edit-real',kid:'Fix the real mistakes; do not rewrite the whole page.',parent:'Children may think that checking means starting again, which is slow and can add new mistakes.',talk:'Ask: if only one word on a page is wrong, what is the quickest way to fix it?'});
NEXT.misc({id:'edit-long',c:'edit-real',kid:'Long is not wrong: if it makes sense and has its marks, leave it.',parent:'Children may have been told to keep sentences short, so they distrust a long one.',talk:'Ask them to find a long sentence in a book. Does it have a capital letter, an end mark and a clear meaning?'});
NEXT.misc({id:'edit-everything',c:'edit-real',kid:'Only fix real mistakes: "eight" is right here.',parent:'Children who are asked to find mistakes may feel they must change something in every line.',talk:'Write a correct sentence and ask them to check it. Can they say it is right and leave it alone?'});
NEXT.misc({id:'edit-spellonly',c:'edit-check',kid:'Check capitals, end marks and commas too.',parent:'Children often think that proofreading means a spelling check and nothing else.',talk:'Ask them to name the five things the Green Pen checks. Is spelling the only one?'});
NEXT.misc({id:'edit-soundsright',c:'edit-check',kid:'Sounding right is not enough: the meaning picks the spelling.',parent:'Children who read aloud may miss sound-alike words, because their and there sound the same.',talk:'Say "their" and "there" aloud. Do they sound different? How does the meaning tell us which to write?'});

NEXT.episode({
  id:'w4-edit',title:'The Green Pen Check',world:'w4',room:'4.6',age:'8+',scene:'printRoom',guest:'rani',
  concepts:['edit-check','edit-real'],words:['proofread','edit'],
  hook:[
    {who:'narrator',say:'The hand press is inked and ready. In the tray, 200 blank pages wait for the front page.'},
    {who:'rayyan',face:'smug',holds:{rayyan:'wordjar'},say:'I wrote the whole page in one rush! It must be perfect. Probably.'},
    {who:'kaghaz',face:'happy',say:'I red it already. It is not red. It is white.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Read, Kaghaz: r-e-a-d. When you have already done it, it sounds like red. But red, r-e-d, is the colour.'},
    {who:'rani',face:'happy',holds:{rani:'rollingpin'},say:'I came to help. I am not a writer, but I am a very good checker of buns.'},
    {who:'mehru',face:'happy',holds:{mehru:'green-pen'},say:'Before we print, we check. Inaya, the green pen.'},
    {who:'rayyan',face:'worry',say:'Can\'t we just read it fast and print?'},
    {who:'mehru',face:'think',say:'Mistakes hide in plain words. How do we catch every one?'}
  ],
  predict:{q:'The page must be right before 200 copies are printed. How should we check it?',c:'edit-check',truth:'slow',opts:[
    {k:'slow',label:'Slowly, one thing at a time',icon:'<svg viewBox="0 0 100 100"><circle cx="42" cy="42" r="24" fill="#e4f3fb" stroke="#2a9d6f" stroke-width="7"/><path d="M60 60 L84 84" stroke="#2a9d6f" stroke-width="9" stroke-linecap="round"/><path d="M32 42 H52" stroke="#8a5530" stroke-width="5" stroke-linecap="round"/></svg>'},
    {k:'fast',label:'Fast: read it once and print',icon:'<svg viewBox="0 0 100 100"><path d="M16 36 H56 M10 52 H60 M20 68 H52" stroke="#8a5530" stroke-width="6" stroke-linecap="round"/><path d="M62 30 L90 52 L62 74Z" fill="#e63946"/></svg>',m:'edit-fast'},
    {k:'redo',label:'Rewrite the whole page again',icon:'<svg viewBox="0 0 100 100"><rect x="22" y="12" width="56" height="76" rx="6" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M32 30 L68 30 L32 46 L68 46 L32 62 L68 62" fill="none" stroke="#b3261e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'edit-rewrite'}]},
  toyTip:'Check one thing at a time: capitals, end marks, spellings, commas.',
  toy:{type:'highlight',prompt:'Rayyan\'s front page has 6 mistakes. Tap each one to fix it with the Green Pen.',
    text:'The [[lafzabad|Lafzabad]] Spring Fair is today, by the stream. It opens at 3 o\'clock and the council says it can stay open until 8 o\'clock. There will be [[kites|kites,]] music and a Ferris wheel with eight bright seats. The kite contest starts at 4 o\'clock. Families can bring [[there|their]] own kites. Last year, nearly everyone in town [[goed|went]] to the fair. At Rani\'s stall you can smell warm cardamom buns and hear the trays clatter all afternoon. [[Will you come|Will you come?]] We hope so because it will be the best fair yet! Copies of this page are at the post office, so ask [[mehru|Mehru]] Apa for one.',
    need:6,
    notes:['Lafzabad is the name of a place: capital letter.','A comma between kites and music. No comma before "and".','Their means it belongs to them: their own kites.','Go changes shape in the past: went, not goed.','It asks something, so it needs a question mark.','Mehru is a name: capital letter.'],
    decoys:[
      {t:'At Rani\'s stall you can smell warm cardamom buns and hear the trays clatter all afternoon',hint:'Long, but it makes sense and has its full stop. Leave it.',m:'edit-long'},
      {t:'eight',hint:'Eight is the number 8. It is right here.',m:'edit-everything'}
    ],
    miss:'That part is right. Read slowly: capitals, end marks, spellings, commas.',
    done:'Six fixes. The page is ready to print!'},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='slow'?'You said slowly, one thing at a time. Right! Small marks hide from fast eyes.':(E.pred==='fast'?'You said fast. A fair guess, but fast eyes skip small marks. We read slowly.':'You said rewrite it all. A fair guess, but rewriting makes new mistakes. We fix only what is wrong.');}},
    {who:'mehru',face:'think',say:'To {{proofread}} is to read slowly, checking one thing at a time. To {{edit}} is to fix only what is really wrong.'},
    {who:'inaya',face:'smug',holds:{inaya:'green-pen'},say:'And this long sentence about Rani\'s stall must be wrong. Too long! Wait. Let me check that. It makes sense. It has its full stop. It is right. Even checkers need checking.'},
    {who:'rayyan',face:'cheer',say:'Six fixes! The Green Pen takes six wickets!'},
    {who:'inaya',face:'happy',holds:{inaya:'green-pen'},say:'When I proofread, I read slowly and check capitals, end marks, spellings and commas one at a time.'},
    {who:'narrator',say:'Mehru Apa goes to fetch more ink. Inaya copies the five notes with the green pen. She puts them in a box on the page, one under the other.'},
    {who:'inaya',face:'wow',holds:{inaya:'green-pen'},say:'Look at the first letters, going down. M. E. H. R. U.'},
    {who:'rayyan',face:'wow',say:'MEHRU! The notes are for Apa!'},
    {who:'rani',face:'smug',say:'Shh. It is a surprise from the whole town. I will print the copies myself.'},
    {who:'narrator',scene:'fair',sky:'dusk',say:'Sunset at the fair. Fairy lights glow and the Ferris wheel shines. The whole bazaar fills the stage. Kaghaz wears a shiny rosette. Rani hands Mehru Apa the first copy.'},
    {who:'mehru',face:'wow',sky:'dusk',say:'The five notes, in a box. And the first letters: M, E, H, R, U... that is me.'},
    {who:'rani',face:'happy',sky:'dusk',say:'Twenty-five years of letters, Apa. Thank you.'},
    {who:'shafiq',face:'happy',sky:'dusk',say:'I wrote the M.'},
    {who:'sabeen',face:'happy',sky:'dusk',say:'I wrote the E.'},
    {who:'daud',face:'happy',sky:'dusk',say:'The H was mine.'},
    {who:'rani',face:'cheer',sky:'dusk',say:'The R is mine. I wrote one! So I am a writer, once. And the U is from the whole bazaar, written together at the chai stall.'},
    {who:'kaghaz',face:'happy',sky:'dusk',say:'It wasn\'t Kaghaz. But I would have.'},
    {who:'narrator',sky:'dusk',say:'Mehru Apa stamps the front page CHECKED. Then she holds the stamp to her heart.'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},sky:'dusk',say:'Thank you. Every one of you.'}
  ],
  why:[
    {q:'But WHY check one thing at a time?',a:'Eyes hunt best for one kind of mistake. Capitals first, then end marks, then spellings, then commas.'},
    {q:'But WHY not just rewrite the whole page?',a:'Rewriting takes ages and makes new mistakes. Proofreading fixes only what is wrong.'}
  ],
  turn:[
    {type:'teach',c:'edit-check',q:'Kaghaz says: "Proofreading means reading super fast, once." What do you tell him?',opts:['No: read slowly and do one check at a time',{t:'Right: fast is best, then it is done',m:'edit-fast'},{t:'No: you must rewrite the whole page',m:'edit-rewrite'}],a:0,why:'Small marks hide from fast eyes. Read slowly and check one thing at a time. Rewriting everything is not needed.',hint:'Think of the six mistakes. Would a fast read catch them all?'},
    {type:'fill',c:'edit-real',q:'When you proofread, change only what is ___.',bank:['wrong',{t:'long',m:'edit-long'},'short'],a:'wrong',why:'Fix only what is really wrong. A long sentence can be perfectly right.',hint:'Which word means a real mistake?'},
    {c:'edit-check',q:'Which line needs the Green Pen?',opts:['we went to the fair with our Nani.',{t:'The Ferris wheel has eight seats.',m:'edit-everything'},{t:'The kite stall sells red and yellow kites today.',m:'edit-long'}],a:0,why:'The first line starts with a small w, so it needs a capital letter. The other two are right, so they stay.',hint:'Check the capital letter and the end mark of each line.'},
    {c:'edit-check',q:'Rayyan checks only the spelling. What might he miss?',opts:['A question mark that has been left out',{t:'Nothing: spelling is all there is',m:'edit-spellonly'},{t:'Nothing, if it sounds right aloud',m:'edit-soundsright'}],a:0,why:'Proofreading also checks capitals, end marks and commas. Spelling is only one check.',hint:'Think of "Will you come" on the page.'},
    {think:'Pen Time! On paper, Green Pen check one of your own Pen Time pieces with the 5-point list. Then tap Peek.',peek:'One way: "we flew kites on saturday" becomes "We flew kites on Saturday." Check yours: 1) capital letters for names and starts? 2) the right end mark? 3) sound-alike spellings? 4) commas in lists? 5) past tense verbs?',c:'edit-check'},
    {c:'edit-real',transfer:true,q:'A shopkeeper checks her sign: "Fresh mangoes, 50 rupees each." What should she do?',opts:['Leave it as it is: nothing is wrong',{t:'Rewrite it with longer words',m:'edit-rewrite'},{t:'Fix it anyway: signs always have mistakes',m:'edit-everything'}],a:0,why:'The sign has its capital letter, its comma and its full stop. It is already right, so she leaves it.',hint:'Check the capital, the comma and the end mark. Is anything wrong?'}
  ],
  more:[
    {c:'edit-check',q:'"my cousin lives in Multan." You are checking capitals. What needs fixing?',opts:[{t:'Nothing, as each word is spelt right',m:'edit-spellonly'},'The first word needs a capital M','The word "cousin" needs a capital C'],a:1,why:'A sentence starts with a capital letter. "Cousin" is an everyday word here, so it stays small.',hint:'Look at the very first letter.'},
    {c:'edit-check',q:'"We packed apples pears and figs." Which check will catch the mistake?',opts:['The comma check: one is missing',{t:'The spelling check, and no other',m:'edit-spellonly'},{t:'No check: it sounds right aloud',m:'edit-soundsright'}],a:0,why:'A list needs a comma between "apples" and "pears". Reading for spelling alone would miss it.',hint:'Look at the list of fruit.'},
    {c:'edit-real',q:'"After lunch, we walked to the park and played on the swings until it was dark." What should you do?',opts:[{t:'Cut it, as long lines are wrong',m:'edit-long'},{t:'Write the whole line out again',m:'edit-rewrite'},'Keep it: it is long but correct'],a:2,why:'It makes sense and has its capital, comma and full stop. Long is not the same as wrong.',hint:'Can you find a real mistake?'},
    {c:'edit-real',q:'"I can sea the hills. They are tall and green." What should you change?',opts:[{t:'Both lines: write them all again',m:'edit-rewrite'},'Only "sea", which should be "see"',{t:'Also "tall", for a longer word',m:'edit-everything'}],a:1,why:'"See" is for looking. "Sea" is water. The other words are right, so they stay.',hint:'Which word has the wrong meaning?'}
  ],
  recall:[
    {c:'cap-names',q:'Which word needs a capital letter?',opts:['saturday',{t:'fair, it is important',m:'cap-important'},{t:'stream',m:'cap-allnouns'}],a:0,why:'Saturday is a day, so it gets a capital letter. Fair and stream are everyday nouns, even when they matter.',hint:'Which one is the name of a day?'},
    {type:'fill',c:'homo-pick',q:'From the Ferris wheel you can ___ the whole town.',bank:['see',{t:'sea',m:'homo-sea'},'sees'],a:'see',why:'See means to look with your eyes. Sea is the big water. Sees goes with he or she: she sees.',hint:'Which one means to look?'},
    {type:'fill',c:'end-marks',q:'What a beautiful evening___',bank:['!',{t:'?',m:'end-whatq'},{t:'!!',m:'end-doublebang'}],a:'!',why:'It shows surprise and asks nothing, so it gets one exclamation mark.',hint:'Is anyone asking something?'},
    {c:'comma-and',q:'Which list is written our way?',opts:['kites, music and lights','kites music and lights',{t:'kites, music, and, lights,',m:'comma-everyword'}],a:0,why:'Commas go between the things. In our lists, "and" joins the last one with no comma before it.',hint:'Where does "and" do the joining?'}
  ],
  gadget:{id:'green-pen',name:'Green Pen',line:'It fixes only what is really wrong. Kaghaz says green is his favourite flavour.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: Green Pen check one of your own Pen Time pieces with the 5-point list.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) capital letters, 2) the right end mark, 3) sound-alike spellings, 4) commas in lists, 5) past tense verbs. Then read it aloud!'},
    {who:'narrator',scene:'postOffice',say:'Monday morning. The front page hangs in a frame above the counter, next to the round clock.'},
    {who:'kaghaz',face:'happy',say:'I am keeping my rosette. I promise not to eat it.'},
    {who:'mehru',face:'happy',say:'No secret note today, just the morning post. Every letter still needs a home. Shall we?'},
    {who:'rayyan',face:'happy',holds:{rayyan:'wordjar'},say:'Thank you. The best two words in the jar.'},
    {who:'narrator',say:'The case is closed. At 9 o\'clock the post office opens, as it always does.'}
  ],teaser:'The end of the case'}
});
})();
