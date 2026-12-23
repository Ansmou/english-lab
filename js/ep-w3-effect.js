/* World 3 "The Hill Post", chapter 5: How Writers Make You Feel (w3-effect). Highlight toy: tap the words that make you see, hear or feel the bazaar. Pen Time. 10+. */
(function(){
PL.word({id:'simile',w:'simile',say:'SIM-ih-lee',room:'3.5',mean:'A way of comparing two things using "like" or "as".',ex:'Ali wrote that the chai sellers were "as loud as a brass band".',root:'from Latin "similis", like',ur:'تشبیہ'});
PL.word({id:'effect',w:'effect',say:'ih-FEKT',room:'3.5',mean:'What words make the reader see, hear or feel.',ex:'The effect of "sizzled" is that you can hear the hot oil.',ur:'اثر'});

NEXT.concept({id:'effect-words',name:'Words chosen for an effect',world:'w3',room:'3.5',sum:'Writers choose strong words and comparisons on purpose, so I see, hear and feel a place.',home:'Pen Time: write one simile about rain or the fair: "as ___ as ___". Check: 1) "as ... as" or "like" 2) two different things compared 3) the reader can see or hear it 4) a capital letter and a full stop.',dinner:'Ask them to read it aloud. Look for: "as ... as" or "like", two things compared, a picture you can see or hear. Say one thing you liked using those words, then give one tip only. Do not correct every mistake.'});
NEXT.concept({id:'effect-simile',name:'A simile compares with like or as',world:'w3',room:'3.5',sum:'A simile compares two things using "like" or "as"; "I like tea" is not one.',dinner:'Take turns: "as cold as...", "as fast as...". Who has the funniest comparison?',home:'Spot one simile in a book or a song title you hear (do not copy it out).'});

NEXT.misc({id:'effect-like',c:'effect-simile',kid:'"I like samosas" means enjoy; nothing is compared.',parent:'Children may think every "like" in a sentence makes a simile, even when it only means enjoy.',talk:'Ask: in "I like tea" and "as warm as tea", which one compares two things?'});
NEXT.misc({id:'effect-fact',c:'effect-words',kid:'A time is a plain fact; look for picture words.',parent:'Children may think that adding times and numbers makes writing vivid.',talk:'Ask them to find a number in a story and say if it paints a picture or just tells a fact.'});
NEXT.misc({id:'effect-long',c:'effect-words',kid:'Short strong words like rattled paint the picture.',parent:'Children often think a longer word must be a better or stronger word.',talk:'Ask: "The door banged" or "The door was closed loudly". Which can you hear?'});
NEXT.misc({id:'effect-real',c:'effect-simile',kid:'A simile compares: the sellers were not really a band.',parent:'Children may take a comparison as a true statement about the thing.',talk:'Ask: if someone is "as quiet as a mouse", are they really a mouse?'});
NEXT.misc({id:'effect-noreason',c:'effect-words',kid:'Writers choose words on purpose, for an effect.',parent:'Children may think a writer simply uses the first word that comes to mind.',talk:'Pick one word from a story. Ask why the writer chose it and what else could have been written.'});
NEXT.misc({id:'effect-sightonly',c:'effect-words',kid:'Words can make you hear and feel too: rattled is a sound.',parent:'Children may think that writing only paints pictures you can see.',talk:'Read "The rain drummed on the roof." Ask what they can hear, not see.'});

NEXT.episode({
  id:'w3-effect',title:'How Writers Make You Feel',world:'w3',room:'3.5',age:'10+',scene:'sorting',
  concepts:['effect-words','effect-simile'],words:['simile','effect'],
  hook:[
    {who:'narrator',say:'Rain keeps drumming on the window. Mehru Apa holds letter 5 under the lamp.'},
    {who:'kaghaz',face:'happy',say:'I can hear the bazaar from hear.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'From here, Kaghaz: h-e-r-e, this place. Hear, h-e-a-r, is what ears do.'},
    {who:'mehru',face:'think',say:'Listen to Ali: "The chai sellers were as loud as a brass band."'},
    {who:'rayyan',face:'wow',holds:{rayyan:'wordjar'},say:'A band in the bazaar? Did they have trumpets?'},
    {who:'inaya',face:'think',say:'And Ali also writes "I like samosas." Is that like a band too?'},
    {who:'mehru',face:'happy',say:'Ali was not just telling us. He wanted Noor to be there.'},
    {who:'mehru',face:'think',say:'Which words make you see, hear and feel the bazaar?'}
  ],
  predict:{q:'"The chai sellers were as loud as a brass band." Were they playing music?',c:'effect-simile',truth:'no',opts:[
    {k:'no',label:'No, it shows how loud they were',icon:'<svg viewBox="0 0 100 100"><path d="M22 40 H38 L58 24 V76 L38 60 H22Z" fill="#fff6dc" stroke="#8a5530" stroke-width="4" stroke-linejoin="round"/><path d="M68 38 Q78 50 68 62 M76 28 Q94 50 76 72" fill="none" stroke="#1f7a3a" stroke-width="5" stroke-linecap="round"/></svg>'},
    {k:'yes',label:'Yes, it says a band',icon:'<svg viewBox="0 0 100 100"><path d="M14 46 H56 L84 28 V72 L56 54 H14Z" fill="#f2b134" stroke="#8a5530" stroke-width="4" stroke-linejoin="round"/><circle cx="36" cy="50" r="5" fill="#8a5530"/></svg>',m:'effect-real'},
    {k:'likes',label:'It means Ali likes bands',icon:'<svg viewBox="0 0 100 100"><path d="M50 82 L18 50 Q8 36 20 26 Q34 16 50 34 Q66 16 80 26 Q92 36 82 50Z" fill="#e2574c" stroke="#8a5530" stroke-width="4" stroke-linejoin="round"/></svg>',m:'effect-like'}]},
  toyTip:'Tap words that make you see, hear or feel the bazaar.',
  toy:{type:'highlight',prompt:'Tap the words that make you see, hear or feel the bazaar. Find 3.',
    text:'Dear Noor, The bazaar woke me at 6 o\'clock this morning. The chai sellers were [[as loud as a brass band]]. Carts [[rattled]] over the stones. I [[squeezed]] between baskets of oranges and sacks of rice. Samosas [[sizzled]] in a giant pan. I like samosas more than anything, so I bought two. A man on a ladder was painting a sign. By 9 o\'clock my bag was full and my feet were tired. Tomorrow I will walk up the hill to your house at the very top, by the tallest pine. Your cousin, Ali',
    need:3,
    notes:['A simile! The sellers are compared to a band: very loud.','Rattled: we HEAR the carts shake.','Squeezed: we FEEL how crowded it is.','Sizzled: we hear the hot oil.'],
    decoys:[
      {t:'I like',hint:'Here "like" means enjoy. Nothing is compared.',m:'effect-like'},
      {t:'6 o\'clock',hint:'A time is a plain fact. Look for picture words.',m:'effect-fact'},
      {t:'tallest pine',hint:'A plain fact about where. It helps find the house.',m:'effect-fact'}
    ],
    miss:'A plain word. Which words make a picture or a sound?',
    done:'You can hear the bazaar now!'},
  reveal:[
    {who:'mehru',face:'happy',say:function(E){return E.pred==='no'?'You said no, it shows how loud they were. Right! Ali compares the sellers to a band to show the noise.':(E.pred==='yes'?'You said yes, it says a band. A fair guess, but the sellers were not really a band. The words only compare them.':'You said Ali likes bands. A fair guess, but "as loud as" compares two things. It does not tell what Ali enjoys.');}},
    {who:'mehru',face:'think',say:'"As loud as a brass band" is a {{simile}}, a comparison. It compares two things using "as" or "like".'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'Rattled, squeezed and sizzled are strong {{verb|verbs}}, doing words. Their {{effect}} is what they make us hear and feel: the whole bazaar.'},
    {who:'inaya',face:'think',say:'"I like samosas" is not a simile. Like means enjoy there, and nothing is compared.'},
    {who:'rayyan',face:'cheer',say:'Rattled! Sizzled! I can hear it all. The crowd is cheering!'},
    {who:'inaya',face:'think',say:'Ali wrote "the very top, by the tallest pine". On Daud Sahib\'s map, that is house 20.'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},say:'Letter 5 is CHECKED, and sealed again.'},
    {who:'kaghaz',face:'happy',say:'Sniff, sniff. Still samosas.'},
    {who:'mehru',face:'smug',say:'Writers pick strong words and comparisons to make me see and feel a place.'}
  ],
  why:[
    {q:'But WHY say "as loud as a brass band", not just "very loud"?',a:'We can hear a brass band in our heads. The comparison makes the noise real for us.'},
    {q:'But WHY is "I like samosas" not a simile?',a:'Here "like" means enjoy. A simile compares two different things.'}
  ],
  turn:[
    {type:'teach',c:'effect-words',q:'Kaghaz says: "Writers just pick any old word." What do you tell him?',opts:['They choose words for an effect',{t:'Yes: any word, any order, same job',m:'effect-noreason'},{t:'Yes, but long words work best',m:'effect-long'}],a:0,why:'Writers choose words on purpose, to make the reader see, hear and feel. A short strong word often works best.',hint:'Think about "rattled" and "went". Which one do you hear?'},
    {type:'fill',c:'effect-simile',q:'A simile compares two things using "like" or ___.',bank:['as','and','but'],a:'as',why:'A simile uses "like" or "as" to compare two things.',hint:'Look at "as loud as a brass band".'},
    {c:'effect-simile',q:'Which one is a simile?',opts:['It was as white as milk',{t:'I like milk very much',m:'effect-like'},{t:'The milk is 50 rupees',m:'effect-fact'}],a:0,why:'"As white as milk" compares two things with "as". "I like milk" only says what I enjoy, and a price is a plain fact.',hint:'Which one compares two different things?'},
    {c:'effect-simile',q:'"The sellers were as loud as a brass band." What does it mean?',opts:['They were very loud',{t:'They really played trumpets',m:'effect-real'},{t:'Ali likes the band',m:'effect-like'}],a:0,why:'A simile is a comparison. It shows how loud the sellers were. They were not really a band.',hint:'What is being compared with the band?'},
    {think:'Pen Time! On paper, write ONE simile about rain or the fair: "as ___ as ___". Then tap Peek.',peek:'One way: "The rain was as loud as a drum." Check yours: 1) "as ... as" or "like"? 2) two different things compared? 3) can the reader see or hear it? 4) a capital letter and a full stop?',c:'effect-simile'},
    {c:'effect-words',hard:true,q:'"Rain drummed on the roof." Which sense does "drummed" wake up most?',opts:['Hearing: it is a sound word',{t:'Sight: words only make pictures',m:'effect-sightonly'},{t:'None: it is not a long word',m:'effect-long'}],a:0,why:'Drummed is a sound word. Words can make you hear and feel as well as see. Short words can be strong.',hint:'Which of your senses would the rain on a roof reach?'},
    {c:'effect-words',transfer:true,q:'A cricket report: "The ball flew like a rocket." Why "like a rocket"?',opts:['To show it was fast',{t:'The writer likes rockets',m:'effect-like'},{t:'It really was a rocket',m:'effect-real'}],a:0,why:'It is a simile. Comparing the ball to a rocket shows how fast it flew. It was not really a rocket.',hint:'What does a rocket do that the ball also did?'}
  ],
  more:[
    {c:'effect-simile',q:'Which sentence has a simile?',opts:['Her hands were as cold as ice.',{t:'I like ice in my drink.',m:'effect-like'},{t:'The ice shop opens at ten.',m:'effect-fact'}],a:0,why:'"As cold as ice" compares her hands with ice. "I like ice" only says what I enjoy.',hint:'Which line compares two things?'},
    {c:'effect-simile',q:'"The boy ran like the wind." What does this tell us?',opts:[{t:'The wind carried him off',m:'effect-real'},'He ran very, very fast',{t:'He likes windy weather',m:'effect-like'}],a:1,why:'It is a simile. It compares the boy with the wind to show his speed. The wind did not carry him.',hint:'What is the wind like when it rushes past?'},
    {c:'effect-words',q:'"The old gate creaked open." Why might a writer pick "creaked", not "moved"?',opts:[{t:'No reason: both words do one job',m:'effect-noreason'},{t:'Because longer words are better',m:'effect-long'},'So that we can hear the old gate'],a:2,why:'Creaked is a sound word. It lets us hear the gate, but moved does not.',hint:'Say both words. Which one has a sound?'},
    {c:'effect-words',q:'Which sentence helps you HEAR a busy street?',opts:['Horns blared and bells jangled.',{t:'The street was extremely pleasant.',m:'effect-long'},{t:'We got to the street at 5 o’clock.',m:'effect-fact'}],a:0,why:'Blared and jangled are sound words. A long word or a time does not let us hear the street.',hint:'Look for words that make a noise.'}
  ],
  recall:[
    {c:'shade-strength',q:'Which is the strongest way to eat?',opts:['devour',{t:'nibble',m:'shade-order'},{t:'eat',m:'shade-same'}],a:0,why:'Devour means eating something up fast and hungrily. Nibble is the softest of the four.',hint:'Think of the goat and the mint.'},
    {type:'fill',c:'shade-synonym',q:'A word that means nearly the same as another is a ___.',bank:['synonym',{t:'opposite',m:'shade-opposite'},'sentence'],a:'synonym',why:'A synonym means nearly the same. An opposite means something different.',hint:'Nibble and devour both mean eat.'},
    {c:'adj-describe',q:'In "the hot, crowded bazaar" which words are adjectives?',opts:['hot and crowded, they describe it',{t:'bazaar, it is a place',m:'adj-isnoun'},{t:'crowded, it is a doing word',m:'adj-isverb'}],a:0,why:'Hot and crowded describe the bazaar. Bazaar is a noun, and crowded does not show an action here.',hint:'Which words describe the bazaar?'}
  ],
  gadget:{id:'story-spice-tin',name:'Story Spice Tin',line:'A pinch of strong verbs and one simile. Kaghaz tried to eat the tin. He was given a carrot.'},
  next:{beats:[
    {who:'mehru',face:'happy',holds:{mehru:'stamp'},say:'Pen Time for tonight: write one simile about rain or the fair: \'as ___ as ___\'.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) \'as ... as\' or \'like\', 2) two different things compared, 3) can the reader see or hear it? Then read it aloud!'},
    {who:'narrator',scene:'hillRoad',say:'Mist hangs on the hill. At house 20, by the tallest pine, Noor reads her cousin\'s letter and laughs. "I can still smell those samosas," she says. "Thank you for bringing it."'},
    {who:'narrator',scene:'sorting',say:'Saturday morning. One envelope left. No name, no house: just "Hill Road" and two neat paragraphs inside.'},
    {who:'inaya',face:'think',say:'So many details. What is it mostly about?'}
  ],teaser:'What is it mostly about?'}
});
})();
