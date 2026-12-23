/* World 2 "Radio Lafzabad", chapter 4: Who Said That? (w2-speech). Highlight toy: tap the exact spoken words and the speech marks appear. Pen Time. */
(function(){
PL.word({id:'speechmarks',w:'speech marks',say:'SPEECH marks',room:'2.4',mean:'The marks " " that go round the exact words someone says.',ex:'Inaya put speech marks round "Can you teach me to read?"',ur:'واوین'});
PL.word({id:'dialogue',w:'dialogue',say:'DY-uh-log',room:'2.4',mean:'Talk between people in a story.',ex:'The dialogue between the kite and the painter is on page 4.',root:'from Greek "dialogos", a conversation',ur:'مکالمہ'});

NEXT.concept({id:'speech-marks',name:'Speech marks round spoken words',world:'w2',room:'2.4',sum:'Speech marks go round the exact words someone says.',home:'Pen Time: write one thing Kaghaz says, with speech marks and "said Kaghaz". Check: 1) marks round his exact words only 2) the comma or ? inside 3) "said Kaghaz" outside, small s 4) a capital letter starting his words.',dinner:'Ask them to read it aloud in Kaghaz\'s voice. Look for: speech marks round the exact words, the comma or ? inside, "said Kaghaz" outside. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'speech-inside',name:'The comma goes inside',world:'w2',room:'2.4',sum:'The comma, ? or ! of the spoken words goes inside the marks; "said" starts small.',dinner:'Open any story book: find one line of speech and point to the comma inside.',home:'Copy two lines of speech from a book, marks and all.'});

NEXT.misc({id:'speech-round-said',c:'speech-marks',kid:'The words "said the painter" tell who spoke, so they stay outside the marks.',parent:'Children often put the marks round the whole line, including "said" and the speaker.',talk:'Ask: which words did the painter really say, and which words only tell us who spoke?'});
NEXT.misc({id:'speech-outside',c:'speech-inside',kid:'The comma or question mark belongs to the spoken words, so it goes inside.',parent:'Children often close the speech marks first and put the comma or question mark after them.',talk:'Ask them to point to the comma in a line of speech. Is it inside or outside the marks?'});
NEXT.misc({id:'speech-reported',c:'speech-marks',kid:'Speech marks go round exact words only: "He promised to teach" needs none.',parent:'Children may put marks round words that only tell what someone said, not the words themselves.',talk:'Ask: "He said he was hungry" or "I am hungry," he said. Which one gives his exact words?'});
NEXT.misc({id:'speech-capsaid',c:'speech-inside',kid:'After the spoken words, "said" starts with a small letter.',parent:'Children may give "said" a capital letter because it follows a mark.',talk:'Ask: in "Hello," said Sabeen, does said start a new sentence?'});
NEXT.misc({id:'speech-onemark',c:'speech-marks',kid:'Speech marks come in pairs: one before the words, one after.',parent:'Children often open the speech marks but forget to close them.',talk:'Ask them to point to the opening mark and the closing mark in a line of speech.'});
NEXT.misc({id:'speech-stopcomma',c:'speech-inside',kid:'Before "said", the spoken words end with a comma, not a full stop.',parent:'Children often end the spoken words with a full stop, then add "said" as if it were a new sentence.',talk:'Ask: does the sentence end after the spoken words, or does it carry on with "said"?'});

NEXT.episode({
  id:'w2-speech',title:'Who Said That?',world:'w2',room:'2.4',age:'10+',scene:'postOffice',
  concepts:['speech-marks','speech-inside'],words:['speechmarks','dialogue'],
  hook:[
    {who:'narrator',say:'Only one more day until Story Hour. The giant dictionary props the door open.'},
    {who:'mehru',face:'think',say:'Page 4 as it came: "Can you teach me to read asked the kite Lettering is my job said the painter"'},
    {who:'rayyan',face:'wow',say:'The kite speaks! No, the painter! No, the kite! The crowd is confused!'},
    {who:'kaghaz',face:'happy',say:'I herd every word.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Heard, Kaghaz: h-e-a-r-d, with your ears. A herd is a group of goats.'},
    {who:'inaya',face:'think',say:'Lettering. That is a sign painter\'s word: painting letters on signs. And the kite\'s teacher is a painter.'},
    {who:'rayyan',face:'wow',holds:{rayyan:'wordjar'},say:'A sign painter wrote it! Shall we knock on every workshop door?'},
    {who:'mehru',face:'smug',say:'No. The writer left no name. Let them choose when to tell us. Our job is to read it well.'},
    {who:'mehru',face:'think',say:'On the radio nobody sees the page. Which words did someone really say?'}
  ],
  predict:{q:'Can you teach me to read asked the kite. Where do the speech marks go?',c:'speech-marks',truth:'words',opts:[
    {k:'words',label:'Round "Can you teach me to read?"',icon:'<svg viewBox="0 0 100 100"><text x="50" y="66" font-size="56" font-weight="700" text-anchor="middle" fill="#1f7a3a">" "</text></svg>'},
    {k:'all',label:'Round the whole line',icon:'<svg viewBox="0 0 100 100"><rect x="10" y="30" width="80" height="40" rx="8" fill="none" stroke="#8a5530" stroke-width="5"/><path d="M20 50 H80" stroke="#8a5530" stroke-width="5"/></svg>',m:'speech-round-said'},
    {k:'start',label:'Just one, at the start',icon:'<svg viewBox="0 0 100 100"><text x="30" y="66" font-size="56" font-weight="700" text-anchor="middle" fill="#8a5530">"</text><path d="M44 50 H88" stroke="#8a5530" stroke-width="5"/></svg>',m:'speech-onemark'}]},
  toyTip:'Tap the words someone really says out loud.',
  toy:{type:'highlight',prompt:'Tap the exact words someone says. The speech marks will appear.',
    text:'The kite looked up at the painted signs. [[Can you teach me to read|"Can you teach me to read?"]] asked the kite. The painter wiped his brush and smiled. [[Lettering is my job|"Lettering is my job,"]] said the painter. He promised to teach the kite one letter every day. That evening he painted a big red K on a board. [[What does it say|"What does it say?"]] the kite whispered. [[K is for kite|"K is for kite,"]] he answered with a smile. The kite looked at the K for a long time. It was the first letter it had ever read.',
    need:4,
    notes:['The kite asks, so the question mark goes inside.','His words, then a comma, inside the marks.','A whispered question: ? inside the marks.','His exact words, with the comma inside.'],
    decoys:[
      {t:'asked the kite',hint:'These words tell us who spoke. They stay outside the marks.',m:'speech-round-said'},
      {t:'said the painter',hint:'This tells us who spoke. No speech marks here.',m:'speech-round-said'},
      {t:'one letter every day',hint:'This tells what he promised, but not his exact words.',m:'speech-reported'}
    ],
    miss:'Did someone say that out loud? Look for exact spoken words.',
    done:'Four speeches marked! Now we know who said what.'},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='words'?'You said round the spoken words. Right! Speech marks hold the exact words, and nothing else.':(E.pred==='all'?'You said round the whole line. A fair guess, but "asked the kite" only tells us who spoke.':'You said just one mark. A fair guess, but speech marks come in pairs: one before, one after.');}},
    {who:'mehru',face:'think',say:'{{speechmarks|Speech marks}} go round the exact words someone says, like two pegs holding them.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'The comma or question mark belongs to the spoken words, so it goes inside.'},
    {who:'inaya',face:'think',say:'The words "said the painter" stay outside the marks, and said starts with a small s.'},
    {who:'inaya',face:'think',say:'"He promised to teach..." gets no marks. Those are not his exact words.'},
    {who:'mehru',face:'think',say:'Talk between characters is {{dialogue}}. In a longer dialogue, each new speaker starts a new line.'},
    {who:'rayyan',face:'cheer',say:'Listen! I read it as two voices: a squeaky kite and a soft painter.'},
    {who:'kaghaz',face:'happy',say:'Heard, not herd. A herd of me would be very loud.'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},say:'Page 4 is mended. CHECKED!'},
    {who:'kaghaz',face:'smug',say:'May I have a stamp too?'},
    {who:'mehru',face:'happy',say:'Here is a carrot instead, Kaghaz. Stamps are for pages.'},
    {who:'inaya',face:'smug',say:'Speech marks go round the exact words someone says, with the comma or question mark inside.'}
  ],
  why:[
    {q:'But WHY no speech marks round "He promised to teach the kite one letter every day"?',a:'Those are not his exact words. The story tells us what he promised, so there are no speech marks.'},
    {q:'But WHY does the comma go inside?',a:'It belongs to the spoken words. It shows where the speaking pauses before "said the painter".'}
  ],
  turn:[
    {type:'teach',c:'speech-marks',q:'Kaghaz says: "Only spoken words go inside speech marks." Rayyan wants "said Kaghaz" inside too. Who is right?',opts:['Kaghaz: only the words said aloud go in',{t:'Rayyan: the whole line goes inside',m:'speech-round-said'},{t:'Neither: one mark at the start will do',m:'speech-onemark'}],a:0,why:'Speech marks go round the exact words someone says. "Said Kaghaz" only tells us who spoke.',hint:'Which words are really said out loud?'},
    {type:'fill',c:'speech-inside',q:'The comma or question mark of the spoken words goes ___ the speech marks.',bank:['inside',{t:'outside',m:'speech-outside'},'before'],a:'inside',why:'The comma or ? belongs to the spoken words, so it goes inside the marks.',hint:'Look at the question mark in the tap game. Was it inside?'},
    {c:'speech-inside',q:'Which line is written correctly?',opts:['"Hello," said Sabeen.',{t:'"Hello", said Sabeen.',m:'speech-outside'},{t:'"Hello, said Sabeen."',m:'speech-round-said'},{t:'"Hello," Said Sabeen, loudly.',m:'speech-capsaid'}],a:0,why:'The comma goes inside the marks, and "said" starts with a small letter outside them.',hint:'Check the comma, the marks and the letter after them.'},
    {c:'speech-marks',q:'Where do speech marks go in: The painter said that he loved kites.',opts:['Nowhere: not his exact words',{t:'Round "he loved kites"',m:'speech-reported'},{t:'Round the whole sentence, start to end',m:'speech-round-said'}],a:0,why:'The sentence only tells what he said. His exact words would be "I love kites."',hint:'Is this what he said out loud, word for word?'},
    {think:'Pen Time! On paper, write ONE thing Kaghaz says, with speech marks and "said Kaghaz". Then tap Peek.',peek:'One way: "I love carrots," said Kaghaz. Check yours: 1) speech marks round his exact words only? 2) the comma or ? inside the marks? 3) "said Kaghaz" outside, with a small s? 4) a capital letter starting his words?',c:'speech-marks'},
    {c:'speech-inside',transfer:true,q:'At a bus stop a girl shouts that the bus is here. Which is right?',opts:['"The bus is here!" she shouted.',{t:'"The bus is here"! she shouted.',m:'speech-outside'},{t:'"The bus is here." she shouted.',m:'speech-stopcomma'}],a:0,why:'The ! belongs to her shout, so it goes inside the marks. "She shouted" carries on after it.',hint:'Where does the shout\'s own mark belong?'}
  ],
  more:[
    {c:'speech-marks',q:'Which line has its speech marks right?',opts:[{t:'"I am hungry, said Bilal."',m:'speech-round-said'},'"I am hungry," said Bilal.',{t:'"I am hungry, said Bilal.',m:'speech-onemark'}],a:1,why:'One mark goes before the spoken words and one after them. "Said Bilal" stays outside.',hint:'Which words did Bilal say?'},
    {c:'speech-marks',q:'"Aisha told us that she was tired." Should this have speech marks?',opts:[{t:'Yes: round the words "she was tired"',m:'speech-reported'},{t:'Yes: round all of the sentence',m:'speech-round-said'},'No: these are not her exact words'],a:2,why:'It tells us what she said, but not in her exact words. Her words might be "I am tired."',hint:'Are these the words she spoke?'},
    {c:'speech-inside',q:'Nana is looking for a hat. Which line shows the question correctly?',opts:['"Where is my hat?" asked Nana.',{t:'"Where is my hat"? asked Nana.',m:'speech-outside'},{t:'"Where is my hat?" Asked Nana.',m:'speech-capsaid'}],a:0,why:'The question mark is part of the question, so it goes inside. "Asked" starts small.',hint:'Check the ? and the word "asked".'},
    {c:'speech-inside',q:'"I can swim___ said Aisha. What goes in the gap?',opts:[{t:'A speech mark, then a comma',m:'speech-outside'},'A comma, then a speech mark',{t:'A full stop, then a speech mark',m:'speech-stopcomma'}],a:1,why:'The spoken words end with a comma before "said", and the comma goes inside the marks.',hint:'The comma belongs to the spoken words.'}
  ],
  recall:[
    {type:'fill',c:'end-marks',q:'What a smudge that is ___',bank:['!',{t:'?',m:'end-whatq'},{t:'!!',m:'end-doublebang'}],a:'!',why:'It shows surprise and asks nothing, so it gets one exclamation mark.',hint:'Is anyone asking something?'},
    {c:'comma-list',q:'Which list is written our way?',opts:['red, blue and green','red blue and green',{t:'red, blue, and, green',m:'comma-everyword'}],a:0,why:'A comma goes between red and blue, and "and" joins the last one. No comma goes after "and".',hint:'Where does "and" do the joining?'},
    {c:'cap-names',q:'In "We met Sabeen on thursday." which word needs a capital letter?',opts:['thursday, because days need a capital',{t:'None: days stay small',m:'cap-dayssmall'},{t:'met, because it is important',m:'cap-important'}],a:0,why:'Days of the week are special names, so Thursday needs a capital letter.',hint:'Which word is the name of a day?'}
  ],
  gadget:{id:'speech-mark-pegs',name:'Speech-Mark Pegs',line:'Two pegs hold up the spoken words. Kaghaz tried to peg his ears.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: write one thing Kaghaz says, with speech marks and "said Kaghaz".'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) marks round his exact words only, 2) the comma or ? inside, 3) "said Kaghaz" outside, with a small s. Then read it aloud!'},
    {who:'narrator',say:'Friday. Mehru Apa turns to page 5. The very last line is one grey smudge.'},
    {who:'mehru',face:'worry',say:'We can mend commas. But we cannot mend words we cannot see.'},
    {who:'rayyan',face:'wow',say:'A story with no ending, live on air tonight!'}
  ],teaser:'Live on air'}
});
})();
