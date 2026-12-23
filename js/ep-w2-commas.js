/* World 2 "Radio Lafzabad", chapter 2: Commas in a List (w2-commas). Highlight toy: tap the words that need a comma after them. Pen Time. */
(function(){
PL.word({id:'comma',w:'comma',say:'KOM-uh',room:'2.2',mean:'A small mark , that makes a tiny pause, like between the things in a list.',ex:'Rayyan put a comma after "carts" to show a tiny pause.',root:'from Greek "komma", a small piece cut off',ur:'سکتہ'});
PL.word({id:'list',w:'list',say:'LIST',room:'2.2',mean:'A set of things written one after another.',ex:'Inaya wrote a list of what the goat likes to eat.',ur:'فہرست'});

NEXT.concept({id:'comma-list',name:'Commas go between the things',world:'w2',room:'2.2',sum:'Commas go between the things in a list. Then "and" joins the last one.',home:'Pen Time: write one sentence listing four things in a fair basket. Check: 1) four things 2) a comma between the things 3) "and" before the last, with no comma 4) a capital letter and a full stop.',dinner:'Ask them to read it aloud. Look for: four things, commas between them, "and" before the last, a capital letter and a full stop. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'comma-and',name:'And joins the last thing',world:'w2',room:'2.2',sum:'Two things need only "and"; a longer list needs commas with none before "and".',dinner:'Make a list of what is on the table, out loud, pausing at each comma.',home:'Find a list on a packet or a sign. Count its commas.'});

NEXT.misc({id:'comma-before-and',c:'comma-and',kid:'In our lists, "and" joins the last thing, so a comma before it is not needed.',parent:'Some writers and some countries do use a comma before "and". This app teaches one clear habit: none before "and".',talk:'Ask them to read "tea, cake and jam" aloud. Where did they pause?'});
NEXT.misc({id:'comma-everyword',c:'comma-list',kid:'Commas go between the things, not after the last one.',parent:'Children often add a comma after every word, even the last one.',talk:'Ask: which word in the list is the last one? Does anything come after it?'});
NEXT.misc({id:'comma-count',c:'comma-and',kid:'Four things with "and" need two commas: "and" does the last join.',parent:'Children often give one comma to every thing in the list.',talk:'Ask them to count the things in a list, then count the commas. Are the numbers the same?'});
NEXT.misc({id:'comma-twoitems',c:'comma-and',kid:'Two things just need "and": tea and cake.',parent:'Children may think any list, even a tiny one, needs a comma.',talk:'Ask: how many things are in "bat and ball"? Does it need a comma?'});
NEXT.misc({id:'comma-anywhere',c:'comma-list',kid:'In a list, commas go only between the things.',parent:'Children often put a comma wherever they would take a breath.',talk:'Ask them to read a list aloud. Do the pauses come between the things?'});
NEXT.misc({id:'comma-isfullstop',c:'comma-list',kid:'A comma is a tiny pause inside a sentence; a full stop ends it.',parent:'Children may treat a comma as a small full stop.',talk:'Ask: after a comma does the sentence go on, or end?'});

NEXT.episode({
  id:'w2-commas',title:'Commas in a List',world:'w2',room:'2.2',age:'8+',scene:'studio',
  concepts:['comma-list','comma-and'],words:['comma','list'],
  hook:[
    {who:'narrator',say:'Page 2 lies under the desk lamp. The ON AIR lamp is dark tonight.'},
    {who:'mehru',face:'think',say:'Listen. "It flew over carts stalls rooftops and a sleepy goat."'},
    {who:'kaghaz',face:'happy',say:'A sleepy goat! That is me. I counted the hole list.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'The whole list, Kaghaz: w-h-o-l-e, all of it. A hole is a gap, like the one in your carrot sack.'},
    {who:'rayyan',face:'think',say:'Saffron sky blue brick red leaf green: is that one colour or four? The umpire is checking!'},
    {who:'inaya',face:'think',say:'Saffron, sky blue, brick red and leaf green: those are names on paint pots. Who knows paint names?'},
    {who:'mehru',face:'worry',say:'On Friday I read this aloud. Where do I pause?'},
    {who:'rayyan',face:'think',holds:{rayyan:'wordjar'},say:'Which words need a comma after them? And how many?'}
  ],
  predict:{q:'The list "carts stalls rooftops and a sleepy goat" has 4 things. How many commas?',c:'comma-and',truth:'two',opts:[
    {k:'two',label:'Two',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="26" width="72" height="48" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="66" font-size="44" font-weight="700" text-anchor="middle" fill="#1f7a3a">, ,</text></svg>'},
    {k:'three',label:'Three',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="26" width="72" height="48" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="66" font-size="40" font-weight="700" text-anchor="middle" fill="#8a5530">, , ,</text></svg>',m:'comma-before-and'},
    {k:'four',label:'Four',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="26" width="72" height="48" rx="8" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="66" font-size="30" font-weight="700" text-anchor="middle" fill="#8a5530">, , , ,</text></svg>',m:'comma-count'}]},
  toyTip:'Tap the word that needs a comma after it.',
  toy:{type:'highlight',prompt:'Tap each word that needs a comma after it. Two lists are hiding here.',
    text:'The wind carried the kite over the town. It flew over [[carts|carts,]] [[stalls|stalls,]] rooftops and a sleepy goat. At last it landed in a small workshop full of signs. A kind painter lifted it gently from the floor. Around him stood pots of [[saffron|saffron,]] [[sky blue|sky blue,]] brick red and leaf green. Brushes stood in jars by the window. The painter saw that one wing was torn. He smiled and put down his brush.',
    need:4,
    notes:['Carts, then a comma: the list goes on.','Stalls, then a comma. Rooftops comes just before "and".','Saffron is the first colour, so a comma follows.','Sky blue, then a comma. Brick red comes just before "and".'],
    decoys:[
      {t:'rooftops',hint:'No comma here: "and" comes next and does the joining.',m:'comma-before-and'},
      {t:'brick red',hint:'This comes just before "and", so no comma.',m:'comma-before-and'},
      {t:'leaf green',hint:'The list ends here. The full stop finishes it.',m:'comma-everyword'}
    ],
    miss:'That word is not in a list. Find a list of things first.',
    done:'Four commas in! Both lists are tidy.'},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='two'?'You said two. Right! Two commas: one after carts, one after stalls.':(E.pred==='three'?'You said three. A fair guess, but the comma before "and" is not needed in our lists.':'You said four. Not quite: "and" joins the last thing, so we need only two.');}},
    {who:'mehru',face:'think',say:'A {{comma}} is a tiny pause between the things in a {{list}}. The way we write lists here, "and" joins the last thing, with no comma before it.'},
    {who:'sabeen',face:'cheer',say:'Listen to the mended page. Saffron, sky blue, brick red and leaf green. Four colours, not one long colour.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Here is my list for Kaghaz: "carrots, hay, and apples."'},
    {who:'inaya',face:'cheer',say:'Oh! I put a comma before "and". Crossing it out now. Even checkers need checking.'},
    {who:'kaghaz',face:'happy',say:'Carrots, hay and apples. My favourite list.'},
    {who:'mehru',face:'happy',say:'And here is your carrot, Kaghaz.'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},say:'Page 2 is mended. CHECKED! Oh dear. I stamped your sandwich too, Rayyan.'},
    {who:'rayyan',face:'smug',holds:{rayyan:'wordjar'},say:'A checked sandwich! Bread, cheese and chutney. A perfect list.'},
    {who:'inaya',face:'smug',say:'In a list I put commas between the things. Then "and" goes before the last one.'}
  ],
  why:[
    {q:'But WHY no comma before "and"?',a:'"And" already joins the last thing on. In our lists we do not need a comma as well.'},
    {q:'But WHY do commas matter on the radio?',a:'A comma is a tiny pause. Listeners hear four colours, not one long colour.'}
  ],
  turn:[
    {type:'teach',c:'comma-list',q:'Kaghaz shows you his list: "I like hay, carrots and, rusks." What do you tell him?',opts:['Take out the comma after "and"',{t:'Add more: put one after every word',m:'comma-everyword'},{t:'Add one at the very end, after "rusks"',m:'comma-everyword'}],a:0,why:'Commas go between the things, not after every word. "And" joins the last thing, so no comma comes after it.',hint:'Look at the two lists in the tap game. Where did the commas go?'},
    {type:'fill',c:'comma-and',q:'A list of four things with "and" needs ___ commas.',bank:['two',{t:'three',m:'comma-before-and'},{t:'four',m:'comma-count'}],a:'two',why:'Four things with "and" need two commas: "and" does the last join.',hint:'Where does "and" do the joining?'},
    {c:'comma-list',q:'Which sentence is written our way?',opts:['I saw kites, carts and goats.','I saw kites carts and goats.',{t:'I saw, kites, carts and goats.',m:'comma-anywhere'}],a:0,why:'A comma goes between kites and carts, and "and" joins the last thing. A comma before "and" is not needed.',hint:'Where should commas go, and where should they not?'},
    {c:'comma-and',q:'Rayyan writes "tea, and cake". What is wrong?',opts:['Two things should have no comma',{t:'Nothing: two things need a comma',m:'comma-twoitems'},{t:'The comma should be a full stop',m:'comma-isfullstop'}],a:0,why:'Two things just need "and": tea and cake. A comma is a pause inside a sentence, never an ending.',hint:'How many things are in his list?'},
    {think:'Pen Time! On paper, write ONE sentence that lists four things in a fair basket. Then tap Peek.',peek:'One way: "My basket has mangoes, rusks, a kite and a whistle." Check yours: 1) four things? 2) a comma between the things? 3) "and" before the last one, with no comma? 4) a capital letter and a full stop?',c:'comma-list'},
    {c:'comma-list',transfer:true,q:'A shop sign: Pens pencils rubbers and rulers. How many commas does it need?',opts:['Two',{t:'Three',m:'comma-before-and'},{t:'Four',m:'comma-count'}],a:0,why:'There are four things, and "and" joins the last one. That leaves two commas.',hint:'Count the things, then remember what "and" does.'}
  ],
  more:[
    {c:'comma-list',q:'Which sentence has its commas in the right places?',opts:[{t:'We packed, socks hats and gloves.',m:'comma-anywhere'},'We packed socks, hats and gloves.',{t:'We packed socks, hats and gloves,',m:'comma-isfullstop'}],a:1,why:'The comma goes between the things, and the sentence ends with a full stop.',hint:'Commas go between the things.'},
    {c:'comma-list',q:'"I can draw stars fish and boats." Where does the one comma go?',opts:[{t:'After draw',m:'comma-anywhere'},{t:'After boats',m:'comma-everyword'},'After stars'],a:2,why:'The comma goes between the first two things: stars, fish and boats.',hint:'Find the things in the list first.'},
    {c:'comma-and',q:'"We need glue and paper." How many commas does this need?',opts:['None',{t:'One',m:'comma-twoitems'},'Two'],a:0,why:'There are only two things, so "and" is all you need.',hint:'Count the things.'},
    {c:'comma-and',q:'"Bilal bought figs dates nuts plums and melons." How many commas does it need?',opts:[{t:'Five',m:'comma-count'},'Three','One'],a:1,why:'There are five things. "And" does the last join, so three commas do the others.',hint:'Count the gaps between things, but not the "and" gap.'}
  ],
  recall:[
    {type:'fill',c:'end-marks',q:'Are you coming to Story Hour ___',bank:['?',{t:'.',m:'end-fullonly'},{t:'!!',m:'end-doublebang'}],a:'?',why:'The line asks something, so it ends with a question mark.',hint:'Is the line asking or telling?'},
    {c:'end-voice',q:'How should "What a tall tower that is" end?',opts:['With an exclamation mark: it shows surprise',{t:'With a question mark: it starts with What',m:'end-whatq'},{t:'With a full stop or a ?, it is the same',m:'end-same'}],a:0,why:'It shows surprise and asks nothing, so it gets an exclamation mark.',hint:'Is anyone asking something?'},
    {c:'nv-noun',q:'In "Sabeen fixed the radio." how many nouns (naming words) are there?',opts:['Two: both Sabeen and radio',{t:'One: only radio is a thing',m:'nv-thingsonly'},{t:'Three: fixed is one too',m:'nv-swap'}],a:0,why:'Sabeen and radio are nouns. Fixed is a verb: it tells what she did.',hint:'Names count as naming words too.'}
  ],
  gadget:{id:'comma-clip',name:'Comma Clip',line:'It clips a tiny pause between the things in a list. It never clips before "and".'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: write one sentence that lists four things in a fair basket.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) four things, 2) a comma between the things, 3) "and" before the last, with no comma. Then read it aloud!'},
    {who:'narrator',scene:'chaiStall',say:'Wednesday evening. Sabeen is testing the old radio on the chai stall\'s shelf.'},
    {who:'sabeen',face:'happy',say:'Bring page 3! Little words have washed out of it so the story sounds like a list of separate thoughts.'}
  ],teaser:'Joining words'}
});
})();
