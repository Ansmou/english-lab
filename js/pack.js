/* Story Lab: the SUBJECT PACK (runtime part). Everything subject-dependent that the engine needs lives here.
   The engine files (core, brain, engine, art, sfx, simlib, toykit) must never name a subject, a cast member or a world.
   Full format: references/pack-format.md in the story-lab skill. Subject: English (a skill: reading, words, sentences, writing, speaking).
   Planning notes (outside git): english-notes/PACK.md and PLAN.md. */
window.PACK={
  /* ---- identity ---- */
  subject:'English',
  syllabus:'Foundation reading, writing and speaking skills (anchored to Cambridge O Level English Language 1123; foundation coverage only)',
  title:'English',                            /* browser tab + og title (index.html <title> must match) */
  sign:['Lafzabad','Post Office'],            /* the wooden sign on the home screen: small line, big line */
  keyPrefix:'engLab_',                        /* NEVER change after publishing */
  voiceLang:'en-GB',
  wordsLabel:'word cards in your Word Jar',
  openWorlds:true,                            /* every world's first chapter is open from the start */

  /* ---- the cast: Lafzabad, a small made-up hill town in Pakistan where words matter.
     shafiq, sabeen, daud and rani are GUESTS (not on PACK.stage): they join chapters via episode.guest / a beat's who.
     All characters are invented; first names with a friendly title only. ---- */
  cast:{
    mehru:{name:'Mehru Apa',art:'mehru',color:'#f0b8c0',voice:[175,.3],hold:'stamp'},
    rayyan:{name:'Rayyan',art:'rayyan',color:'#a8c8ff',voice:[310,.45],hold:'wordjar'},
    inaya:{name:'Inaya',art:'inaya',color:'#d4b8f6',voice:[270,.35],hold:'notebook'},
    kaghaz:{name:'Kaghaz',art:'kaghaz',color:'#f4ead2',voice:[520,.3],small:true,sfx:'meow'},
    shafiq:{name:'Shafiq',art:'shafiq',color:'#f5c4a8',voice:[190,.3],hold:'brush'},
    sabeen:{name:'Sabeen',art:'sabeen',color:'#a8dcd4',voice:[290,.4]},
    daud:{name:'Daud Sahib',art:'daud',color:'#c9d3dc',voice:[150,.28]},
    rani:{name:'Rani',art:'rani',color:'#ffc4d6',voice:[250,.4],hold:'rollingpin'},
    narrator:{name:'The story',color:'#e8dcc8',voice:[230,.2]}
  },
  roles:{teacher:'mehru',asker:'rayyan',pupil:'kaghaz',riddler:'inaya'},
  avatars:['rayyan','inaya','kaghaz'],        /* buddies on the "Who is exploring?" screen */
  /* everyone stands inside x 226..574: that is all a tall phone shows */
  stage:{people:{rayyan:[290,.9],mehru:[395,.98],inaya:[500,.9]},small:{kaghaz:[544,332,.5]}},
  scene:'postOffice',                         /* the home scene; chapters and beats move elsewhere with scene:'bazaar' etc. */

  /* ---- worlds: one crate each on the bench. The serial is the case's name. ---- */
  worlds:[
    {id:'w1',name:'The Market of Signs',prop:'paintbrush',serial:'The Case of the Swapped Signs'},
    {id:'w2',name:'Radio Lafzabad',prop:'microphone',serial:'The Case of the Smudged Script'},
    {id:'w3',name:'The Hill Post',prop:'mailSack',serial:'The Case of the Faded Letters'},
    {id:'w4',name:'The Fair Paper',prop:'newspaper',serial:'The Case of the Secret Notes'}
  ],

  /* ---- words the engine says (in the cast's voice) ---- */
  text:{
    greets:['Salaam, {name}! The morning post is in, and it is full of words.','Ah, {name}! Kaghaz has been waiting by the door. He says he was not eating the post.','Welcome back, {name}. Inaya has a riddle ready, and Rayyan has a new word for the jar.'],
    soon:'This parcel is still being wrapped. It arrives soon!',
    riddleCrate:'Inaya’s Riddle Box',
    riddleIntro:'Inaya opens her notebook. “A riddle before we start?”',
    riddleOpen:'Read it twice. The answer is hiding in the words.',
    riddleDone:'Solved! Rayyan drops the answer in the Word Jar.',
    riddleStep:'Next riddle',
    confHint:'How sure are you? Be honest: guessing is allowed.',
    turnIntro:'Your turn, detective. Kaghaz is watching closely.',
    gadgetTitle:'New thing for the post-office shelf!',
    gadgetBtn:'Put it on the shelf',
    askWho:'a grown-up',
    hintFill:'Read the whole sentence with each word in the gap. Which one sounds right AND makes sense?',
    hintMc:'Look back at the words. Which word tells you?',
    hintTeach:'How would you explain it to a goat who is very sure of himself?'
  },

  /* ---- the home-language helper on word cards: OFF since 22 Dec 2026 (owner's decision). The ur:'...' words stay in the chapter files and are never shown.
        To show them again: helper:{label:'Urdu',dir:'rtl',note:'...'} ---- */
  helper:null,

  /* ---- the grown-ups page ---- */
  grownups:{note:'English here is practised as a skill: reading closely, choosing words, building sentences and paragraphs, and speaking clearly. This is foundation practice only. It does not prepare for any exam paper, claims no exam readiness and shows no marks. Pen Time and Say Time tasks are done on paper or aloud with you; the app never marks them, and each one has a short "what to look for" note on this page.',links:[{href:'/learnwithfamza/',text:'Learn with Famza'}]},

  /* ---- a button on the home bench & welcome screen back to the family hub ---- */
  homeLink:{text:'🦉 Learn with Famza',href:'/learnwithfamza/english/'},

  /* ---- toy types this subject uses (the checker fails an episode that uses another one) ---- */
  toyTypes:['canvas','sort','highlight']
};
