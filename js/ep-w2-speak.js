/* World 2 "Radio Lafzabad", chapter 5: Live on Air (w2-speak). Sort toy: Sabeen's tips, which help the listener? Say Time. The case is solved here. */
(function(){
PL.word({id:'audience',w:'audience',say:'AW-dee-uns',room:'2.5',mean:'The people who listen to or watch something.',ex:'The whole audience clapped when the story ended.',root:'from Latin "audire", to hear',ur:'سامعین'});
PL.word({id:'pace',w:'pace',say:'PAYSS',room:'2.5',mean:'How fast or slow you speak or move.',ex:'Mehru Apa read at a slow, steady pace.',root:'from Latin "passus", a step',ur:'رفتار'});

NEXT.concept({id:'speak-listener',name:'Speak so the listener can follow',world:'w2',room:'2.5',sum:'A good speaker helps the listener: slow and clear, pauses at full stops, looks up and gives a reason.',home:'Say Time: a 3-sentence radio talk about your favourite season, with one reason using "because". Check: 1) slow and clear 2) look up 3) a reason with "because" 4) a clear last sentence.',dinner:'Listen for: a slow, clear pace, looking up, a reason with "because", a clear last sentence. Say one thing you liked using those words. Then swap: you give a talk, they check you with the same list.'});
NEXT.concept({id:'speak-turns',name:'Take turns and disagree kindly',world:'w2',room:'2.5',sum:'Take turns, let others finish, and disagree politely: "I see what you mean, but..."',dinner:'Pick something to disagree about (the best fruit). Each answer starts "I see what you mean, but..."',home:'At dinner, let everyone finish before you speak. Count how many turns you took.'});

NEXT.misc({id:'speak-fast',c:'speak-listener',kid:'Fast talk is hard to follow; slow and clear helps the listener.',parent:'Children often think that talking fast sounds clever or confident.',talk:'Say a short sentence very fast, then slowly. Which one could a listener follow on a radio?'});
NEXT.misc({id:'speak-loud',c:'speak-listener',kid:'Clear is not loud: speak steadily so every word is heard.',parent:'Children may think that a loud voice and a clear voice are the same thing.',talk:'Ask them to say a sentence clearly in a normal voice. Could you hear every word without shouting?'});
NEXT.misc({id:'speak-noreason',c:'speak-listener',kid:'Give a reason with because, so listeners know why.',parent:'Children often state an opinion and stop, without saying why.',talk:'Ask "I like ... because ..." about a food, a game or a place. Can they finish it?'});
NEXT.misc({id:'speak-interrupt',c:'speak-turns',kid:'Let the speaker finish, then take your turn.',parent:'Children who know the answer often jump in before another person has finished.',talk:'Play a game: one speaks, the other waits and counts to three before answering.'});
NEXT.misc({id:'speak-rude',c:'speak-turns',kid:'Say "I see what you mean, but..." and stay kind.',parent:'Children may think that disagreeing means telling someone they are wrong.',talk:'Ask them to disagree about the best fruit without saying "you are wrong".'});
NEXT.misc({id:'speak-nopause',c:'speak-listener',kid:'A short pause at each full stop helps listeners keep up.',parent:'Children may read aloud in one breath without stopping at the full stops.',talk:'Read a short paragraph aloud and stop for a tiny pause at each full stop.'});

NEXT.episode({
  id:'w2-speak',title:'Live on Air',world:'w2',room:'2.5',age:'8+',scene:'studio',guest:'sabeen',
  concepts:['speak-listener','speak-turns'],words:['audience','pace'],
  hook:[
    {who:'narrator',say:'Friday, ten minutes to 7 o\'clock. In the studio the ON AIR lamp is still dark.'},
    {who:'sabeen',face:'happy',say:'Ten minutes to Story Hour. Headphones on. Nobody touch the big dial.'},
    {who:'kaghaz',face:'think',say:'Which is the write button?'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'The right button, Kaghaz: r-i-g-h-t, the correct one. Write is what a pen does.'},
    {who:'sabeen',face:'smug',say:'And no button is for goats.'},
    {who:'rayyan',face:'worry',say:'My knees are doing cricket commentary on their own!'},
    {who:'sabeen',face:'happy',say:'Half of Lafzabad is round the old radio at the chai stall tonight.'},
    {who:'mehru',face:'think',holds:{mehru:'stamp'},say:'Listeners cannot see our page. They only hear us.'},
    {who:'inaya',face:'think',say:'How do we speak so every listener can follow?'}
  ],
  predict:{q:'Live on air in ten minutes! What helps listeners most?',c:'speak-listener',truth:'slow',opts:[
    {k:'slow',label:'Slow and clear',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="10" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><circle cx="50" cy="50" r="22" fill="none" stroke="#1f7a3a" stroke-width="5"/><path d="M50 50 L50 34 M50 50 L62 56" stroke="#1f7a3a" stroke-width="5" stroke-linecap="round"/></svg>'},
    {k:'fast',label:'Fast, to fit more in',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="10" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><path d="M28 34 L48 50 L28 66 M50 34 L70 50 L50 66" fill="none" stroke="#8a5530" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>',m:'speak-fast'},
    {k:'loud',label:'Shout every word',icon:'<svg viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="10" fill="#fff6dc" stroke="#8a5530" stroke-width="4"/><text x="50" y="68" font-size="50" font-weight="700" text-anchor="middle" fill="#8a5530">!</text></svg>',m:'speak-loud'}]},
  toyTip:'Would this help someone listening on a radio?',
  toy:{type:'sort',prompt:'Sabeen\'s tips for the show. Which help the listener?',
    bins:[{id:'helps',label:'Helps the listener'},{id:'hard',label:'Makes it hard'}],
    items:[
      {t:'Speak slowly and clearly',bin:'helps',hint:'Listeners hear every word.'},
      {t:'Look up sometimes',bin:'helps',hint:'Looking up sends your voice out, not down into the page.'},
      {t:'Say why with because',bin:'helps',hint:'A reason helps listeners understand.'},
      {t:'Pause at a full stop',bin:'helps',hint:'A tiny pause lets listeners keep up.'},
      {t:'Mumble into a scarf',bin:'hard',hint:'Muffled words are hard to hear.'},
      {t:'Talk super fast',bin:'hard',hint:'Too fast to follow.',m:'speak-fast'},
      {t:'Talk over the caller',bin:'hard',hint:'Two voices at once: nobody hears either.',m:'speak-interrupt'},
      {t:'Trail off, never finish',bin:'hard',hint:'Listeners wait for an ending that never comes.'}
    ],need:8},
  reveal:[
    {who:'sabeen',face:'happy',say:function(E){return E.pred==='slow'?'You said slow and clear. Right! Listeners cannot rewind a voice.':(E.pred==='fast'?'You said fast. A fair guess, but fast talk is hard to follow. Slow and clear wins.':'You said shout. Not quite: clear is not the same as loud. Slow and clear wins.');}},
    {who:'sabeen',face:'cheer',say:'Everyone listening is the {{audience}}. Your {{pace}} is how fast you speak: steady, with a pause at each full stop.'},
    {who:'mehru',face:'think',holds:{mehru:'stamp'},say:'Say why, with "because". And take turns: let each speaker finish.'},
    {who:'narrator',fx:'ding',say:'The ON AIR lamp glows red. Mehru Apa reads all five pages, slowly.'},
    {who:'rayyan',face:'cheer',say:'The best part is the string snapping!'},
    {who:'inaya',face:'happy',say:'I see what you mean, but I like K best, because it is the kite\'s first letter.'},
    {who:'mehru',face:'think',say:'The last line is smudged. Does any listener know how the story ends?'},
    {who:'narrator',say:'The studio phone rings. A caller is on the line.'},
    {who:'shafiq',face:'worry',radio:true,say:'Salaam. It ends: "Now I can read my way home," said the kite. I... I wrote it.'},
    {who:'mehru',face:'happy',say:'Thank you, Shafiq. That was a lovely ending.'},
    {who:'inaya',face:'wow',say:'Paint flecks, paint names, the curly H, lettering: all Shafiq!'},
    {who:'rayyan',face:'smug',say:'When I speak, I go slowly and clearly, give a reason and let others have a turn.'}
  ],
  why:[
    {q:'But WHY speak slowly when we are in a hurry?',a:'Listeners cannot go back and read it again. A steady pace gives them time to hear every word.'},
    {q:'But WHY say "I see what you mean, but..."?',a:'It shows you listened first. Then you can disagree and still be kind.'}
  ],
  turn:[
    {type:'teach',c:'speak-listener',q:'Kaghaz says: "Fast talkers sound clever. I will gabble!" What do you tell him?',opts:['Slow and clear is easier to follow',{t:'Yes, fast means you know a lot',m:'speak-fast'},{t:'Yes, and loud is even better than clear',m:'speak-loud'}],a:0,why:'A slow, clear pace helps listeners follow. Fast talk and shouting make words hard to hear.',hint:'Think about a listener who cannot see the page.'},
    {type:'fill',c:'speak-turns',q:'To disagree kindly, say: "I see what you mean, ___ I like the rain part best."',bank:['but',{t:'you are wrong, so',m:'speak-rude'},'because'],a:'but',why:'"I see what you mean, but..." shows you listened first. Then you disagree kindly.',hint:'The first half agrees a little. The second half shows a different idea.'},
    {c:'speak-listener',q:'Which radio talk gives a reason?',opts:['I like rain because it smells fresh.',{t:'I like rain. I really, really like it a lot.',m:'speak-noreason'},{t:'I LIKE RAIN! I LIKE IT SO MUCH!',m:'speak-loud'}],a:0,why:'Because gives the reason: rain smells fresh. The other two never say why.',hint:'Which one tells you WHY?'},
    {c:'speak-turns',q:'Inaya is talking on air. Rayyan knows the answer. What should he do?',opts:['Wait until she finishes, then answer',{t:'Jump in: knowing it is what counts',m:'speak-interrupt'},{t:'Tell her she is wrong, loudly',m:'speak-rude'}],a:0,why:'Let the speaker finish, then take your turn. Listeners cannot follow two voices at once.',hint:'Two people talking at once on the radio: what do listeners hear?'},
    {think:'Say Time! Say it aloud to a grown-up at home, or to a toy: a 3-sentence radio talk about your favourite season, with one reason using "because". Then tap Peek.',peek:'One way: "My favourite season is winter. I love it because the hills look white. Thank you for listening." Check yours: 1) slow and clear? 2) did you look up? 3) a reason with "because"? 4) a clear last sentence?',c:'speak-listener'},
    {c:'speak-listener',transfer:true,q:'You read a cricket report aloud to a friend. Where should you pause?',opts:['At each full stop',{t:'Nowhere: pausing is dull',m:'speak-nopause'},{t:'Never: just read fast',m:'speak-fast'}],a:0,why:'A short pause at each full stop gives your listener time to keep up.',hint:'Where does each sentence end?'}
  ],
  more:[
    {c:'speak-listener',q:'You say on air: "Dogs are great pets." How can you help listeners more?',opts:['Add a reason, using because',{t:'Say it again, much faster',m:'speak-fast'},{t:'Shout the word great',m:'speak-loud'}],a:0,why:'A reason helps listeners know why you think it.',hint:'Would a listener wonder why?'},
    {c:'speak-listener',q:'Your grandad cannot follow your story. What should you do?',opts:[{t:'Shout so each word is very loud',m:'speak-loud'},'Slow down and pause at full stops',{t:'Rush on and finish it quickly',m:'speak-fast'}],a:1,why:'A slower pace with short pauses gives a listener time to keep up.',hint:'What gives him time to think?'},
    {c:'speak-turns',q:'Your friend says summer is best. You like winter. What is a kind reply?',opts:[{t:'That is silly. Winter is the only one.',m:'speak-rude'},{t:'Be quiet now. You are wrong about it.',m:'speak-rude'},'I see what you mean, but I like winter.'],a:2,why:'It shows you listened, and then says what you think in a kind way.',hint:'Which reply shows you listened?'},
    {c:'speak-turns',q:'Three friends all want to speak on the class radio. What is fair?',opts:['Take turns and let each one finish',{t:'All talk at once to save more time',m:'speak-interrupt'},{t:'Laugh at any idea you do not like',m:'speak-rude'}],a:0,why:'Taking turns lets everyone be heard.',hint:'How can all three be heard?'}
  ],
  recall:[
    {type:'fill',c:'join-meaning',q:'The studio was cold ___ Sabeen wore a sweater.',bank:['so',{t:'because',m:'join-becauseso'},{t:'but',m:'join-butnocontrast'}],a:'so',why:'The cold is the reason and wearing a sweater is the result, so "so" fits.',hint:'Which idea is the result?'},
    {c:'end-voice',q:'Reading "Are you listening?" on air, what does your voice do at the end?',opts:['It goes up, because you are asking',{t:'It stays flat: marks change nothing',m:'end-flat'},{t:'It shouts, like every sentence',m:'end-bangall'}],a:0,why:'In a yes-or-no question like this one, the voice goes up.',hint:'Say it aloud. Where does your voice go?'},
    {c:'speech-marks',q:'Which is written correctly?',opts:['"Thank you," said Mehru Apa.',{t:'"Thank you, said Mehru Apa."',m:'speech-round-said'},{t:'"Thank you," Said Mehru Apa.',m:'speech-capsaid'}],a:0,why:'The marks go round the spoken words only. After them, "said" starts with a small letter.',hint:'Which words did she actually say?'}
  ],
  gadget:{id:'golden-microphone',name:'Golden Microphone',line:'Speak slowly, look up, give a reason. Sabeen polishes it every Friday.'},
  next:{beats:[
    {who:'mehru',face:'happy',scene:'studio',holds:{mehru:'stamp'},say:'Say Time for tonight: a 3-sentence radio talk about your favourite season, with one reason using \'because\'.'},
    {who:'inaya',face:'happy',holds:{inaya:'notebook'},say:'My checklist: 1) slow and clear, 2) look up, 3) a reason with \'because\', 4) a clear last sentence. Then try it on someone!'},
    {who:'narrator',scene:'chaiStall',sky:'night',say:'Listeners clap round the old radio. Shafiq stands at the back, shy, with paint on his apron. Mehru Apa stamps his script CHECKED.'},
    {who:'rayyan',face:'cheer',sky:'night',say:'Lafzabad, it\'s a SIX! The kite flies home!'},
    {who:'narrator',scene:'postOffice',say:'Monday morning, rain again. Two painters arrive with tins of paint for the sorting room at the back.'},
    {who:'mehru',face:'think',say:'The damp has made those walls peel. Time for fresh paint.'},
    {who:'kaghaz',face:'smug',say:'I will help. From a safe distance.'}
  ],teaser:'A loose board in the sorting room',to:'w3-find'}
});
})();
