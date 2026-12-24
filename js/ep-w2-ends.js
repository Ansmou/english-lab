/* World 2 "Radio Lafzabad", chapter 1: How a Sentence Ends (w2-ends). Sort toy: which end mark does each line of page 1 need? Say Time. */
(function(){
PL.word({id:'questionmark',w:'question mark',say:'KWES-chun mark',room:'2.1',mean:'The mark ? at the end of a question.',ex:'Kaghaz put a question mark after "Where is my carrot?"',root:'question: from Latin "quaerere", to ask',ur:'سوالیہ نشان'});
PL.word({id:'exclamationmark',w:'exclamation mark',say:'eks-kluh-MAY-shun mark',room:'2.1',mean:'The mark ! that shows a strong feeling or a shout.',ex:'Rayyan ended "What a catch!" with an exclamation mark.',root:'from Latin "exclamare", to cry out',ur:'علامتِ استعجاب'});

NEXT.concept({id:'end-marks',name:'Three ways to end a sentence',world:'w2',room:'2.1',sum:'A full stop ends a telling sentence, a question mark ends a question. An exclamation mark shows strong feeling.',home:'Say Time: say a telling sentence, a yes-or-no question and an exclamation about the radio. Check: 1) one of each kind 2) your voice goes up at the question 3) slow and clear.',dinner:'Listen for: one telling sentence, one yes-or-no question with the voice going up, one exclamation, slow and clear. Say one thing you liked using those words. Then swap: you say three, they check you with the same list.'});
NEXT.concept({id:'end-voice',name:'The end mark tells your voice what to do',world:'w2',room:'2.1',sum:'The end mark tells you how to say a sentence; "What a..." can be an exclamation.',dinner:'Say "What a day" two ways: as a shout and as a question. Which mark fits each?',home:'Find three questions and one exclamation in a book or on a packet.'});

NEXT.misc({id:'end-same',c:'end-marks',kid:'Each end mark tells you something different: telling, asking or strong feeling.',parent:'Children often think the end mark is just a "stop sign" and any one will do.',talk:'Ask: read "You are late." and "You are late!" aloud. Do they sound the same?'});
NEXT.misc({id:'end-fullonly',c:'end-marks',kid:'A question needs a question mark, even if it is short.',parent:'Children who have learned the full stop may put it on every sentence.',talk:'Ask them to write a short question, like "Why?" What mark does it need?'});
NEXT.misc({id:'end-whatq',c:'end-voice',kid:'"What a windy day!" is not asking anything, so it gets an exclamation mark.',parent:'Children often think every sentence that starts with What or How is a question.',talk:'Ask: "What a goal!" and "What is a goal?" Which one asks? Which one shouts?'});
NEXT.misc({id:'end-doublebang',c:'end-marks',kid:'One exclamation mark is enough; we never use two.',parent:'Children often add two or three exclamation marks to show more feeling.',talk:'Ask: can a sentence shout louder with three marks, or with better words?'});
NEXT.misc({id:'end-bangall',c:'end-voice',kid:'If every sentence shouts, nothing stands out; save ! for strong feeling.',parent:'Children often think an exclamation mark on every sentence makes writing exciting.',talk:'Ask: if everyone in a room shouts, can you hear any one person?'});
NEXT.misc({id:'end-flat',c:'end-voice',kid:'In a yes-or-no question your voice goes up; at a full stop it settles down.',parent:'Children may read aloud in one flat voice and not hear that the end mark changes it. In questions that start with a word like where or why, the voice often goes down at the end. That is right too.',talk:'Ask them to read "Is it raining?" and "It is raining." Where does the voice go?'});

NEXT.episode({
  id:'w2-ends',title:'How a Sentence Ends',world:'w2',room:'2.1',age:'8+',scene:'postOffice',guest:'sabeen',
  concepts:['end-marks','end-voice'],words:['questionmark','exclamationmark'],
  hook:[
    {who:'narrator',say:'Sabeen hurries down the wooden stairs from the radio studio, with her headphones round her neck.'},
    {who:'sabeen',face:'happy',scene:'studio',say:'Up you come, all of you. Radio rule one: no chai near the mixing desk. Rule two: Story Hour starts Friday at 7 o\'clock, script or no script.'},
    {who:'kaghaz',face:'think',say:'Is it a tail for Story Hour? I have a tail.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'A tale, Kaghaz: t-a-l-e, a story. Your tail is t-a-i-l and it is wagging.'},
    {who:'mehru',face:'think',say:'Page 1, as it came. "A red kite lived on a roof it looked down at the bazaar what did all the signs say..."'},
    {who:'rayyan',face:'wow',say:'She is out of breath! Nobody knows where one sentence stops!'},
    {who:'inaya',face:'think',say:'Look. There are tiny orange flecks on the corner of the envelope.'},
    {who:'kaghaz',face:'smug',say:'*sniff sniff* Paint. Not goat. It wasn\'t Kaghaz.'},
    {who:'rayyan',face:'think',say:'Which lines are telling? Which are asking? Which are shouting?'}
  ],
  predict:{q:'Sabeen reads "Could a kite learn to read". Which mark is missing?',c:'end-marks',truth:'q',opts:[
    {k:'q',label:'A question mark',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="10" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="70" font-size="56" font-weight="700" text-anchor="middle" fill="#1f7a3a">?</text></svg>'},
    {k:'stop',label:'A full stop',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="10" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="72" font-size="56" font-weight="700" text-anchor="middle" fill="#8a5530">.</text></svg>',m:'end-fullonly'},
    {k:'bang',label:'An exclamation mark',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="10" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="70" font-size="56" font-weight="700" text-anchor="middle" fill="#8a5530">!</text></svg>',m:'end-same'}]},
  toyTip:'Read each line aloud. Is it telling, asking or a strong feeling?',
  toy:{type:'sort',prompt:'Page 1 lost its end marks. Which mark ends each line?',
    bins:[{id:'stop',label:'Full stop ( . )'},{id:'q',label:'Question mark ( ? )'},{id:'bang',label:'Exclamation mark ( ! )'}],
    items:[
      {t:'A red kite lived on a roof',bin:'stop',hint:'It just tells us something.'},
      {t:'It looked down at the bazaar',bin:'stop',hint:'A telling sentence: no asking, no shout.'},
      {t:'What did all the signs say',bin:'q',hint:'It asks something. Your voice goes up.',m:'end-fullonly'},
      {t:'Oh, how it wanted to read',bin:'bang',hint:'"Oh, how" shows a strong wish. It is not asking.',m:'end-whatq'},
      {t:'Could a kite learn to read',bin:'q',hint:'It asks a question we want answered.'},
      {t:'One day the wind blew hard',bin:'stop',hint:'It tells what happened.'},
      {t:'What a windy day it was',bin:'bang',hint:'"What a..." shows surprise. Nothing is asked.',m:'end-whatq'},
      {t:'Oh no, the string snapped',bin:'bang',hint:'"Oh no" is a strong feeling.'},
      {t:'Where would the kite go now',bin:'q',hint:'It asks where. Your voice goes up.'}
    ],need:9},
  reveal:[
    {who:'mehru',face:'happy',scene:'studio',say:function(E){return E.pred==='q'?'You said a question mark. Right! "Could a kite learn to read?" asks something.':(E.pred==='stop'?'You said a full stop. A full stop tells; this line asks, so it needs a question mark.':'You said an exclamation mark. Close! But this line asks rather than shouts.');}},
    {who:'sabeen',face:'cheer',say:'Test, test. I am reading the mended page on the test mic. Hear my voice go up at this {{questionmark|question mark}}? "Could a kite learn to read?"'},
    {who:'mehru',face:'think',holds:{mehru:'stamp'},say:'An {{exclamationmark|exclamation mark}} shows strong feeling or a shout. A {{fullstop|full stop}} ends a telling {{sentence}}.'},
    {who:'inaya',face:'think',say:'"What a windy day it was!" starts with What but it asks nothing. It shows surprise.'},
    {who:'rayyan',face:'cheer',say:'Three telling, three asking, three shouting! A perfect over!'},
    {who:'mehru',face:'cheer',holds:{mehru:'stamp'},say:'Page 1 is mended. Stamp time: CHECKED!'},
    {who:'sabeen',face:'worry',say:'Not the microphone, Apa!'},
    {who:'rayyan',face:'smug',say:'A full stop ends a telling sentence. A question mark ends a question. An exclamation mark shows strong feeling.'}
  ],
  why:[
    {q:'But WHY does "What a windy day it was" get !, when it starts with What?',a:'It is not asking anything. It shows surprise, so it gets an exclamation mark.'},
    {q:'But WHY not put ! on every line?',a:'If every line shouts, nothing stands out. Save one ! for a real surprise or a strong feeling.'}
  ],
  turn:[
    {type:'teach',c:'end-marks',q:'Kaghaz says: "Any end mark will do. They all just mean stop." What do you tell him?',opts:['Each mark tells you how to say it',{t:'Right, they all mean the same',m:'end-same'},{t:'Right, a full stop fits every time',m:'end-fullonly'}],a:0,why:'Each end mark tells the reader something different: telling, asking or strong feeling.',hint:'Think about how Sabeen read the lines in the sort.'},
    {type:'fill',c:'end-marks',q:'Where is the studio ___',bank:['?',{t:'.',m:'end-fullonly'},{t:'!!',m:'end-doublebang'}],a:'?',why:'The line asks where, so it needs a question mark. One mark is enough.',hint:'Is the line asking something, or telling?'},
    {c:'end-voice',q:'Read it aloud: "What a loud goat you are" How should it end?',opts:['One exclamation mark: it shows surprise',{t:'A question mark: it starts with What',m:'end-whatq'},{t:'Two exclamation marks, to be loud',m:'end-doublebang'}],a:0,why:'It shows surprise and asks nothing, so it gets one exclamation mark. One is enough.',hint:'Is it asking anything, or showing a strong feeling?'},
    {c:'end-voice',q:'Sabeen reads "Is the mic on?" aloud. What does her voice do at the end?',opts:['It goes up, like asking',{t:'Nothing: marks do not change voices',m:'end-flat'},{t:'It gets loud, like a shout',m:'end-bangall'}],a:0,why:'In a yes-or-no question like this one, the voice goes up. At a full stop it settles down.',hint:'Say "Is the mic on?" aloud. Where does your voice go?'},
    {think:'Say Time! Say it aloud to a grown-up at home, or to a toy: one telling sentence, one yes-or-no question and one exclamation about the radio. Then tap Peek.',peek:'One way: "The radio is on." "Can you hear me?" "What a great song!" Check yours: 1) one of each kind? 2) did your voice go up at the question? 3) slow and clear? 4) only one ! at a time?',c:'end-marks'},
    {c:'end-marks',transfer:true,q:'A bus stop sign says: Does this bus go to the hills. What is missing at the end?',opts:['A question mark, as it asks something',{t:'A full stop, like every sentence',m:'end-fullonly'},{t:'Three exclamation marks, to shout',m:'end-doublebang'}],a:0,why:'The sign asks whether the bus goes to the hills, so it needs a question mark.',hint:'Is the sign asking something?'}
  ],
  more:[
    {c:'end-marks',q:'"Can I come" Which mark should end it, and why?',opts:[{t:'A full stop, as it is very short',m:'end-fullonly'},'A question mark, as it asks',{t:'Any mark, as they all mean stop',m:'end-same'}],a:1,why:'It asks something, so it needs a question mark, even though it is short.',hint:'Is it telling or asking?'},
    {c:'end-marks',q:'Which telling sentence has the right end mark?',opts:[{t:'I have a new kite?',m:'end-same'},{t:'I have a new kite!!',m:'end-doublebang'},'I have a new kite.'],a:2,why:'A telling sentence ends with a full stop.',hint:'Which mark is for telling?'},
    {c:'end-voice',q:'"Help! The pan is on fire!" How should you read it?',opts:['With strong feeling, like a shout',{t:'In a flat voice: marks change nothing',m:'end-flat'},'Gently, like asking a question'],a:0,why:'Exclamation marks show strong feeling, so your voice should show it too.',hint:'What do the ! marks tell your voice?'},
    {c:'end-voice',q:'"We eat lunch at one o’clock." What does your voice do at the end?',opts:['It goes up high','It settles down',{t:'It ends in a shout',m:'end-bangall'}],a:1,why:'At a full stop your voice settles down.',hint:'Look at the end mark.'}
  ],
  recall:[
    {c:'sent-sense',q:'Which one is a full sentence?',opts:['The goat sleeps.',{t:'the old radio on a shelf',m:'sent-anywords'},{t:'Up the wooden stairs.',m:'sent-dotsonly'}],a:0,why:'"The goat sleeps." says who and what it does. The other two never say what happens.',hint:'Which one makes complete sense?'},
    {type:'fill',c:'sent-marks',q:'A telling sentence ends with a ___.',bank:['full stop',{t:'comma',m:'sent-comma'},'capital letter'],a:'full stop',why:'A full stop ends a telling sentence. A comma is only a tiny pause inside it.',hint:'Which mark comes at the very end?'},
    {c:'cap-names',q:'Which word always starts with a capital letter?',opts:['Friday',{t:'microphone',m:'cap-allnouns'},{t:'radio',m:'cap-important'}],a:0,why:'Days of the week are names, so they start with a capital letter. A microphone is just a common thing.',hint:'Which word is the name of a day?'}
  ],
  gadget:{id:'end-mark-dial',name:'End-Mark Dial',line:'Turn it to . ? or ! and hear how the line is said. Kaghaz looked for !! on it. There is none.'},
  next:{beats:[
    {who:'mehru',face:'happy',scene:'studio',holds:{mehru:'stamp'},say:'Say Time for tonight: say a telling sentence, a yes-or-no question and an exclamation about the radio.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) one of each kind, 2) your voice goes up at the question, 3) slow and clear. Then try it on someone!'},
    {who:'narrator',say:'Tuesday evening. Sabeen turns over page 2. The rain has washed away every comma.'},
    {who:'sabeen',face:'worry',say:'Page 2 sounds like one long breathless shopping list.'},
    {who:'rayyan',face:'worry',say:'Carts stalls rooftops saffron sky blue... where do I breathe?'}
  ],teaser:'Commas in a list'}
});
})();
