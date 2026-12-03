'use strict';
const $ = id => document.getElementById(id);
const TEXT = {
  da: {
    instituteName:'Grønlands Naturinstitut',
    exploreIntro:'Opdag hvaler, sæler og hvalrosser i rigtige flyfotos fra Arktis.',
    exploreDescription:'{total} flyfotoudsnit i dette spor · op til {size} ad gangen.',
    chooseTrack:'Vælg et billedspor', starterTrack:'Start her', challengeTrack:'Udfordring',
    starterDetails:'{count} billeder · tydeligere dyr og lidt åbent vand.',
    challengeDetails:'{count} billeder · svagere spor, bølger og genskin.',
    startSet:'Start et billedsæt', nextSet:'Næste billedsæt', resumeSet:'Fortsæt billedsættet',
    setComplete:'Dit billedsæt er færdigt. Vælg næste sæt for at se flere billeder.',
    allComplete:'Du har gennemgået alle billederne i dette spor. Start en ny runde for at blande dem igen.',
    startCycle:'Bland alle billeder igen', exploreHome:'Tilbage til start', pauseExplore:'Du kan fortsætte billedsættet her.',
    boxSelect:'Vælg firkanter', boxSelectionList:'Vælg fra en liste',
    boxSelectTip:'Træk omkring flere firkanter, eller tryk på en firkant for at vælge eller fravælge den.',
    boxSelected:'1 firkant valgt', boxesSelected:'{count} firkanter valgt', boxLabel:'Firkant {number}: {label}',
    deleteBoxes:'Slet valgte firkanter', ageBox:'Alder · firkant {number}', ageBoxes:'Alder · {count} valgte firkanter',
    ageMixed:'Forskellige aldre', ageUnknown:'Ukendt alder', ageAdult:'Voksen', ageCalf:'Kalv/unge',

    pilotTitle:'Undersøg billederne', fieldLink:'Åbn undersøgelsesrunden', reviewerCode:'Deltagerkode', reviewerHelp:'Brug koden fra din underviser, fx R01.', dfoCredit:'HACS 2023 flyfotos © Fisheries and Oceans Canada (DFO).', downloadResults:'Download svar', exportReminder:'Download dine svar og giv filen til din underviser.', pilotInfo:'Billedsæt {block} · {count} billeder. Kig på hele billedet, og tegn en firkant om hvert dyr, du kan se. Arbejd selvstændigt.', pilotDraw:'Markér hvert synligt dyr. Vælg “Ved ikke” ved usikker art, eller “Jeg er ikke sikker”, hvis du er i tvivl om, hvad billedet viser.', pilotStart:'Start billedsættet', pilotResume:'Fortsæt billedsættet', invalidCode:'Indtast din deltagerkode, fx R01.', invalidBlock:'Billedsættet findes ikke. Brug linket fra din underviser.', practiceLink:'Øv dig først',
    localOnly:'Svar gemmes i denne browser.', storageUnavailable:'Browseren kunne ikke gemme. Du kan fortsætte, mens siden er åben.', packUnavailable:'Billederne kunne ikke indlæses.',
    brand:'Arktisdetektiver',hero:'Kan du få øje<br>på dyrene?',intro:'Flyv med over Arktis. Kig godt efter, og hjælp os med at finde dyr i billederne.',whale:'Hval',seal:'Sæl',walrus:'Hvalros',unknown:'Ved ikke',choose:'Vælg din mission',drawMission:'Tegn om dyrene',drawMissionSub:'Tegn en firkant om hvert dyr, du ser.',spotMission:'Kan du se et dyr?',spotMissionSub:'Kig på billedet og svar ja, nej eller måske.',noPressure:'Du behøver ikke gætte. “Ved ikke” er også et godt svar.',start:'Start en ny gruppe →',resume:'Fortsæt vores tur →',anonymous:'Ingen navne. Ingen point. Bare nysgerrighed.',
    back:'← Tilbage',takeBreak:'Tag en pause',fieldPhoto:'KIG GODT EFTER',look:'Hvad gemmer sig i havet?',loading:'Henter billede…',closeUp:'Tæt på',wholePatch:'Hele udsnittet',resetView:'Startzoom',movePhoto:'✥ Flyt foto',wholePhoto:'Hele fotoet',drawTip:'Træk fra et hjørne til et andet for at tegne. Zoom ud for at se mere.',spotTip:'Zoom og flyt fotoet, hvis du har brug for at se mere.',drawTask:'Tegn om hvert dyr',drawTaskSub:'En firkant til hvert dyr. Prøv at få hele dyret med, men ikke for meget vand.',spotTask:'Kan du se et dyr?',spotTaskSub:'Se godt efter. Måske er der et dyr, flere dyr — eller måske kan du ikke se noget.',whichAnimal:'Hvilket dyr?',speciesTip:'Vælg et dyr før du tegner, eller klik på en firkant for at ændre den.',undo:'↶ Fortryd',remove:'Slet firkant',saveNext:'Gem & næste →',yesAnimal:'Ja, jeg ser et dyr! →',noAnimal:'Jeg kan ikke se et dyr',unsure:'Jeg er ikke sikker',hint:'Et lille hint?',hideHint:'Skjul hint',skip:'Spring over →',kindNote:'Nogle dyr er svære at se. Det er helt okay at være i tvivl.',
    wellDone:'TAK FOR DINE SKARPE ØJNE',thankYou:'Sikke en opdagelsesrejse!',allSaved:'Jeres svar er gemt. I kan vende tilbage og kigge videre senere.',continue:'Kig videre →',newTeam:'En ny gruppe',howItWorks:'Sådan gør I',help1:'Kig efter dyr i billedet. I må gerne zoome og flytte rundt.',help2:'Tegn en firkant om hvert dyr. Vælg hval, sæl, hvalros eller ved ikke.',help3:'Tryk “Gem & næste”. Hvis du ikke kan se noget, eller er i tvivl, så brug de andre knapper.',help4:'Billeder kan være svære, også for voksne. Der er ingen konkurrence — jeres iagttagelser hjælper.',keyboard:'Tastatur: + / − zoom · mellemrum + træk flytter · Delete sletter valgt firkant · Ctrl+Z fortryder.',gotIt:'Det er forstået!',overviewHelp:'Den gule firkant viser det udsnit, I arbejder med.',backToPicture:'Tilbage til billedet',cancel:'Annuller',yesContinue:'Ja, fortsæt',
    practice:'ØVEBILLEDER',survey:'FLYFOTOS',practiceToast:'Dette er tegninger til at øve med — ikke rigtige flyfotos.',saved:'Gemt ✓',draftLocal:'Kladde gemt på denne enhed',drawFirst:'Tegn mindst én firkant, eller vælg et andet svar.',removeFirst:'Der er stadig firkanter. Gem dem, eller slet dem først.',hintFound:'En gul ring viser et sted, hvor du kan kigge. Der kan være flere dyr i billedet.',hintEmpty:'Zoom lidt ind, og kig efter en tydelig kropsform mellem bølger eller is. Brug “Jeg er ikke sikker”, hvis du er i tvivl.',progress:'{n} af {total} billeder undersøgt',finalCount:'I har undersøgt {n} billeder sammen.',boxCount:'{n} firkanter',reachedEnd:'I har set alle billeder. I kan gå tilbage og kigge igen.',newTeamTitle:'En ny gruppe?',newTeamText:'Det erstatter den gemte tur for denne billedpakke i browseren.',oops:'Billederne kunne ikke indlæses',retry:'Prøv igen'
  },
  en: {
    instituteName:'Greenland Institute of Natural Resources',
    exploreIntro:'Find whales, seals and walruses in real aerial survey photos from the Arctic.',
    exploreDescription:'{total} aerial photo crops in this track · up to {size} at a time.',
    chooseTrack:'Choose a photo track', starterTrack:'Starter', challengeTrack:'Challenge',
    starterDetails:'{count} photos · clearer animals and some open water.',
    challengeDetails:'{count} photos · fainter clues, waves and glare.',
    startSet:'Start a photo set', nextSet:'Next photo set', resumeSet:'Resume this photo set',
    setComplete:'You’ve finished this set. Choose the next set to see more pictures.',
    allComplete:'You’ve gone through every picture in this track. Start a new round to shuffle them again.',
    startCycle:'Shuffle all photos again', exploreHome:'Back to start', pauseExplore:'You can resume this set here.',
    boxSelect:'Select boxes', boxSelectionList:'Select from a list',
    boxSelectTip:'Drag around several boxes, or tap a box to select or deselect it.',
    boxSelected:'1 box selected', boxesSelected:'{count} boxes selected', boxLabel:'Box {number}: {label}',
    deleteBoxes:'Delete selected boxes', ageBox:'Age · box {number}', ageBoxes:'Age · {count} selected boxes',
    ageMixed:'Mixed ages', ageUnknown:'Unknown age', ageAdult:'Adult', ageCalf:'Calf/young',

    pilotTitle:'Explore the images', fieldLink:'Open the annotation round', reviewerCode:'Participant code', reviewerHelp:'Use the code from your teacher, for example R01.', dfoCredit:'HACS 2023 aerial imagery © Fisheries and Oceans Canada (DFO).', downloadResults:'Download answers', exportReminder:'Download your answers and give the file to your teacher.', pilotInfo:'Set {block} · {count} images. Check the whole image and draw a box around every animal you can see. Work independently.', pilotDraw:'Mark every visible animal. Use “Not sure” for an uncertain species, or “I’m not sure” for an uncertain picture.', pilotStart:'Start the image set', pilotResume:'Continue the image set', invalidCode:'Enter your participant code, for example R01.', invalidBlock:'This image set could not be found. Use the link from your teacher.', practiceLink:'Practise first',
    localOnly:'Answers are saved in this browser.', storageUnavailable:'This browser could not save. You can keep exploring while this page stays open.', packUnavailable:'The pictures could not be loaded.',
    brand:'Arctic Detectives',hero:'Can you spot<br>the animals?',intro:'Fly over the Arctic with us. Look closely and help us find animals in the pictures.',whale:'Whale',seal:'Seal',walrus:'Walrus',unknown:'Not sure',choose:'Choose your mission',drawMission:'Draw around the animals',drawMissionSub:'Draw one box around each animal you can see.',spotMission:'Can you see an animal?',spotMissionSub:'Look at the picture and answer yes, no or maybe.',noPressure:'You don’t have to guess. “Not sure” is a useful answer too.',start:'Start a new team →',resume:'Continue our adventure →',anonymous:'No names. No scores. Just curiosity.',
    back:'← Back',takeBreak:'Take a break',fieldPhoto:'TAKE A CLOSER LOOK',look:'What is hiding in the ocean?',loading:'Loading picture…',closeUp:'Close up',wholePatch:'Whole patch',resetView:'Start view',movePhoto:'✥ Move photo',wholePhoto:'Whole photo',drawTip:'Drag from one corner to the other to draw. Zoom out to see more.',spotTip:'Zoom and move the photo if you need to see more.',drawTask:'Draw around each animal',drawTaskSub:'One box for each animal. Try to include the whole animal without too much water.',spotTask:'Can you see an animal?',spotTaskSub:'Look carefully. There might be one animal, several animals — or you might not see anything.',whichAnimal:'Which animal?',speciesTip:'Choose an animal before drawing, or click a box to change its label.',undo:'↶ Undo',remove:'Delete box',saveNext:'Save & next →',yesAnimal:'Yes, I see an animal! →',noAnimal:'I can’t see an animal',unsure:'I’m not sure',hint:'A little hint?',hideHint:'Hide hint',skip:'Skip picture →',kindNote:'Some animals are hard to see. It is completely okay to be unsure.',
    wellDone:'THANK YOU FOR YOUR SHARP EYES',thankYou:'What an adventure!',allSaved:'Your answers are saved. You can come back and look again later.',continue:'Keep exploring →',newTeam:'A new team',howItWorks:'How to explore',help1:'Look for animals in the picture. You can zoom and move around.',help2:'Draw a box around each animal. Choose whale, seal, walrus or not sure.',help3:'Press “Save & next”. If you can’t see anything, or you are unsure, use the other buttons.',help4:'Pictures can be difficult, even for grown-ups. This is not a competition — your observations help.',keyboard:'Keyboard: + / − zoom · Space + drag moves · Delete removes the selected box · Ctrl+Z undoes.',gotIt:'Let’s explore!',overviewHelp:'The yellow box shows the patch you are working on.',backToPicture:'Back to our picture',cancel:'Cancel',yesContinue:'Yes, continue',
    practice:'PRACTICE DRAWINGS',survey:'AERIAL PHOTOS',practiceToast:'These are drawings to practise with, not real aerial photographs.',saved:'Saved ✓',draftLocal:'Draft saved on this device',drawFirst:'Draw at least one box, or choose another answer.',removeFirst:'There are still boxes. Save them, or delete them first.',hintFound:'A yellow ring shows a place to look. There may be more animals in the picture.',hintEmpty:'Zoom in a little and look for a distinct body shape among the waves or ice. Choose “I’m not sure” if you can’t tell.',progress:'{n} of {total} pictures explored',finalCount:'You explored {n} pictures together.',boxCount:'{n} boxes',reachedEnd:'You have seen every picture. You can go back and look again.',newTeamTitle:'Start a new team?',newTeamText:'This will replace the saved adventure for this image pack in this browser.',oops:'The pictures could not be loaded',retry:'Try again'
  },
  // Initial Kalaallisut translation provided by Else Løvstrøm.
  // Only translated phrases are listed; all remaining text falls back to Danish.
  kl: {
    back: '← Uterit',
    takeBreak: 'Unillatsiarneq',
    look:'sunaana imaaniittoq?',
    drawTask:'Uumasut tamaasa titartaaffigikkit',
    drawTaskSub:'uumasut ataasiakkaarlugit kipparissuliorfigikkit',
    whichAnimal:'Uumasoq sorleq?',
    boxCount:'{n} kipparissut',
    whale:'Arfeq',seal:'Puisi',walrus:'Aaveq',unknown:'Naluara',
    speciesTip:'Uumasut arlaat toqqaqqaarlugu kipparissuliortassaatit',
    undo:'↶ Peqqissimineq',
    remove:'Kipparissoq piiaruk',
    saveNext:'Toqqoruk & Tullianut →',
    noAnimal:'Uumasoqarpasinngilaq',unsure:'Nalornivunga',
    hint:'Tikkuussissut?',skip:'Qaangiinnaruk →',
    kindNote:'Uumasut ilai takujuminaapput. Nalornineq aamma ajunngilaq.',
    wholePatch:'Tamakkerlugu',
    movePhoto:'✥ Asseq nikisiuk',wholePhoto:'Asseq tamakkerlugu',
    drawTip:'Titartaaniarlutit teqeqquaniit teqeqquanukartiguk tikkuut. Asseq alliseqqissavat takusaqaqqinniaruit.'
  }
};
const ls = {
  get(k, fallback=null) {try {const x=localStorage.getItem(k);return x===null?fallback:JSON.parse(x);}catch{return fallback;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}},
};
const query = new URLSearchParams(location.search);
const languageKey = 'arctic.pages.language';
const requestedLanguage = query.get('lang');
const supportedLanguage = value => Object.hasOwn(TEXT, value);
let lang = supportedLanguage(requestedLanguage) ? requestedLanguage : ls.get(languageKey, 'da');
if (!supportedLanguage(lang)) lang = 'da';
if (supportedLanguage(requestedLanguage)) ls.set(languageKey, lang);
const t = (key,args={}) => Object.entries(args).reduce((s,[k,v])=>s.replaceAll('{'+k+'}',v),TEXT[lang][key] ?? TEXT.da[key] ?? key);
const textLanguage = key => Object.hasOwn(TEXT[lang], key) ? lang : 'da';
function setText(element,key,args={}) {
  element.textContent = t(key,args);
  element.lang = textLanguage(key);
}
const exploreTracks = ['starter', 'challenge'];
const trackSessions = new Map();
let track = exploreTracks[0];
let block = null;
let pack=null,session=null,mode=ls.get('arctic.pages.mode','boxes'),index=0,current=null,image=null;
let boxes=[],selection=new Set(),selecting=false,species='unknown',undoStack=[],hintPoints=[],hintVisible=false,hintUsed=false,overviewUsed=false;
let scale=1,ox=0,oy=0,canvasW=1,canvasH=1,drag=null,pan=false,space=false,saving=false,loadSequence=0;
let entered=Date.now(),elapsedBase=0,dirty=false,toastTimer,statusKey='',statusError=false,celebrationEnd=false;
const colors={whale:'#8ce1d7',seal:'#f5ce76',walrus:'#f0a589',unknown:'#ffffff'};
const ageLabels = {unknown:'ageUnknown', adult:'ageAdult', calf:'ageCalf'};
const clone=x=>JSON.parse(JSON.stringify(x));
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const canvas=$('annotation-canvas'),ctx=canvas.getContext('2d');

function loadImage(url){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error(t('packUnavailable')));im.src=url;});}
function show(section){for(const id of ['welcome','workspace','celebration','error-screen'])$(id).hidden=id!==section;}
function toast(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,4200);}
function status(key,error=false){
  statusKey=key;statusError=error;
  setText($('save-status'),key);
  $('save-status').classList.toggle('error',error);
}
function applyLanguage(){
  document.documentElement.lang=lang;document.title=t('brand')+' · Arctic Detectives';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key=el.dataset.i18n;
    if(key==='hero'){el.innerHTML=t(key);el.lang=textLanguage(key);}
    else setText(el,key);
  });
  $('language').value=lang;
  $('language-note').hidden=lang!=='kl';
  status(statusKey,statusError);
  if(pack){setText($('pack-badge'),pack.demo?'practice':'survey');$('pack-badge').className='pill '+(pack.demo?'demo':'live');}
  $('choose-mission').hidden = !!block;
  $('mode-grid').hidden = !!block;
  $('pilot-setup').hidden = !block;
  $('dfo-credit').hidden = !pack || pack.demo;
  if (block) {
    setText($('pilot-instructions'),'pilotInfo',{block,count:pack.assignments[block].length});
    setText($('start'),'pilotStart');
    setText($('resume'),'pilotResume');
  }
  updateMode();updateControls();
  updateExploreLabels();
  if(session) {
    updateProgress();
    if(!$('celebration').hidden){
      setText($('final-count'),'finalCount',{n:Object.keys(session.responses).length});
      setText($('continue'),celebrationEnd?'backToPicture':'continue');
      if(!pack?.batch_size) setText($('completion-message'),block?'exportReminder':'allSaved');
    }
  }
  if(current){
    setText($('hint'),hintVisible?'hideHint':'hint');
    if(hintVisible) setText($('hint-message'),hintPoints.length?'hintFound':'hintEmpty');
    draw();
  }
}
function updateMode(){
  for(const m of ['boxes','spot']){$('mode-'+m).classList.toggle('selected',mode===m);$('mode-'+m).setAttribute('aria-pressed',String(mode===m));}
  $('box-controls').hidden=mode==='spot';
  setText($('task-title'),mode==='spot'?'spotTask':'drawTask');
  setText($('task-description'),block?'pilotDraw':mode==='spot'?'spotTaskSub':'drawTaskSub');
  setText($('picture-tip'),mode==='spot'?'spotTip':'drawTip');
  setText($('save-next'),mode==='spot'?'yesAnimal':'saveNext');
  $('canvas-holder').classList.toggle('moving',pan||mode==='spot'||space);
  $('canvas-holder').classList.toggle('selecting-boxes', selecting && mode === 'boxes' && !pan && !space);
}
function setMode(m){mode=m;ls.set('arctic.pages.mode',mode);updateMode();}
function reviewerCode() {
  return $('reviewer-code').value.trim().toUpperCase();
}

function validCode() {
  return /^[A-Z0-9_-]{1,20}$/.test(reviewerCode());
}

function trackPreferenceKey() {
  return 'arctic.pages.track.' + pack.pack_id;
}

function sessionKey(reviewer = reviewerCode()) {
  const suffix = block ? '.' + block + '.' + reviewer : pack.tracks ? '.' + track : '';
  return 'arctic.pages.session.' + pack.pack_id + suffix;
}

function setExploreTrack(nextTrack) {
  if (!pack?.tracks || track === nextTrack || $('start').disabled) return;
  if (session) trackSessions.set(track, session);
  track = nextTrack;
  session = trackSessions.get(track) ?? null;
  ls.set(trackPreferenceKey(), track);
  updateResume();
}

function savedSession() {
  if (block && !validCode()) return null;
  return (session && (!block || session.reviewer === reviewerCode())) ? session : ls.get(sessionKey());
}

let observationPackId;
let observations = {};

function realExplore() {
  return Boolean(pack?.batch_size && !pack.demo && !block);
}

function observationKey() {
  return 'arctic.pages.explore.observations.' + pack.pack_id;
}

function readObservations(incoming = {}) {
  if (!realExplore()) return {};
  let legacy;
  if (observationPackId !== pack.pack_id) {
    observationPackId = pack.pack_id;
    observations = {};
    legacy = ls.get('arctic.pages.session.' + pack.pack_id)?.responses;
  }
  for (const source of [legacy || {}, ls.get(observationKey(), {}) || {}, incoming]) {
    for (const [id, row] of Object.entries(source)) {
      if (row?.case_id === id && (!Object.hasOwn(observations, id) || row.saved_at >= observations[id].saved_at)) {
        observations[id] = row;
      }
    }
  }
  if (legacy && Object.keys(legacy).length) ls.set(observationKey(), observations);
  return observations;
}

function persistObservations(incoming) {
  return !realExplore() || ls.set(observationKey(), readObservations(incoming));
}

function updateObservationDownload() {
  const enabled = realExplore();
  if (enabled) readObservations();
  window.ArcticTeacherExport?.update({enabled, lang, getExport: observationExport});
}

function shuffle(ids) {
  const order = [...ids];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function dealPhotoSet(ids, remaining, batchSize) {
  const deck = remaining?.length ? remaining : shuffle(ids);
  return {order: deck.slice(0, batchSize), remaining: deck.slice(batchSize)};
}

function sessionComplete(previous) {
  return previous?.order.every(id => Object.hasOwn(previous.responses, id));
}

function updateExploreLabels() {
  if (!pack?.batch_size) return;
  $('explore-track-picker').hidden = !pack.tracks;
  if (pack.tracks) {
    for (const name of exploreTracks) {
      const button = $('track-' + name);
      button.classList.toggle('selected', track === name);
      button.setAttribute('aria-pressed', String(track === name));
      setText($('track-'+name+'-details'),name+'Details',{count:pack.tracks[name].length});
    }
  }
  const previous = savedSession();
  const complete = sessionComplete(previous);
  const next = previous && !previous.remaining.length ? 'startCycle' : 'nextSet';
  setText(document.querySelector('[data-i18n="intro"]'),'exploreIntro');
  const total = pack.tracks?.[track].length ?? pack.cases.length;
  setText($('explore-description'),'exploreDescription',{total,size:Math.min(pack.batch_size,total)});
  setText($('start'),previous?next:'startSet');
  setText($('resume'),'resumeSet');
  setText($('new-team'),complete?next:'exploreHome');
  setText($('completion-message'),complete?(previous.remaining.length?'setComplete':'allComplete'):'pauseExplore');
}

function persistSession() {
  session.index = index;
  return ls.set(sessionKey(session.reviewer), session);
}

function updateResume() {
  const previous = savedSession();
  const active = previous && (!pack.batch_size || !sessionComplete(previous));
  $('resume').hidden = !active;
  $('start').hidden = !!(pack.batch_size && active);
  $('download-results').hidden = !block || !Object.keys(previous?.responses ?? {}).length;
  if (previous?.responses && Object.keys(previous.responses).length) persistObservations(previous.responses);
  updateObservationDownload();
  updateExploreLabels();
}

async function startSession(resume = false) {
  if (block && !validCode()) {
    toast(t('invalidCode'));
    $('reviewer-code').focus();
    return;
  }
  const previous = savedSession();
  if (resume && previous) {
    session = previous;
  } else {
    const ids = block ? pack.assignments[block] : (pack.tracks?.[track] ?? pack.cases.map(picture => picture.id));
    const selection = pack.batch_size
      ? dealPhotoSet(ids, previous?.remaining, pack.batch_size)
      : {order: shuffle(ids)};
    session = {
      number: (previous?.number || 0) + 1,
      reviewer: block ? reviewerCode() : null,
      ...selection,
      index: 0,
      responses: {},
      drafts: {},
    };
  }
  $('start').disabled = true;
  $('resume').disabled = true;
  show('workspace');
  try {
    await openCase(clamp(session.index, 0, session.order.length - 1));
    const saved = persistSession();
    if (!saved) toast(t('storageUnavailable'));
    else if (pack.demo && !resume) toast(t('practiceToast'));
  } finally {
    $('start').disabled = false;
    $('resume').disabled = false;
  }
}

function answerPayload(statusName = 'unsure') {
  return {
    case_id: current.id,
    status: statusName,
    mode,
    boxes: mode === 'boxes' ? clone(boxes) : [],
    hint_used: hintUsed,
    overview_used: overviewUsed,
    elapsed_seconds: elapsedBase + (Date.now() - entered) / 1000,
    language: lang,
  };
}

function storeDraft() {
  if (!current || !session || !dirty) return;
  session.drafts[current.id] = answerPayload();
  const saved = persistSession();
  status(saved?'draftLocal':'storageUnavailable',!saved);
}

function changed() {
  dirty = true;
  storeDraft();
  updateControls();
  draw();
}

async function openCase(nextIndex) {
  const sequence = ++loadSequence;
  current = null;
  image = null;
  drag = null;
  dirty = false;
  index = nextIndex;
  setText($('loading'),'loading');
  $('loading').hidden = false;
  updateProgress();
  updateControls();
  try {
    const picture = pack.cases.find(item => item.id === session.order[index]);
    const pictureImage = await loadImage(picture.crop_file);
    if (sequence !== loadSequence) return;
    current = picture;
    image = pictureImage;
    const draft = session.drafts[picture.id];
    const committed = session.responses[picture.id];
    const stored = draft || committed;
    boxes = mode === 'boxes' ? clone(stored?.boxes || []) : [];
    selection = new Set();
    selecting = false;
    $('canvas-holder').classList.remove('selecting-boxes');
    $('box-selection-list-panel').open = false;
    species = 'unknown';
    undoStack = [];
    hintUsed = !!stored?.hint_used;
    overviewUsed = !!stored?.overview_used;
    hintPoints = [];
    hintVisible = false;
    elapsedBase = stored?.elapsed_seconds || 0;
    entered = Date.now();
    dirty = !!draft;
    $('hint-message').hidden = true;
    setText($('hint'),'hint');
    $('hint').setAttribute('aria-pressed', 'false');
    $('loading').hidden = true;
    resizeCanvas(true);
    updateControls();
    status(dirty?'draftLocal':committed?'saved':'');
  } catch {
    if (sequence === loadSequence) {
      show('error-screen');
      setText($('error-text'),'packUnavailable');
    }
  }
}
function updateProgress(){
  if(!session)return;
  const n=Object.keys(session.responses).length,total=session.order.length;
  $('team-name').textContent = block ? session.reviewer : (lang==='en'?'Team ':'Gruppe ')+session.number;
  $('team-name').lang = lang==='en'?'en':'da';
  $('download-results').hidden = !block || n === 0;
  updateObservationDownload();
  setText($('progress-text'),'progress',{n,total});$('progress-bar').style.width=(n/total*100)+'%';
  $('photo-number').textContent=String(index+1).padStart(2,'0')+' / '+total;
  $('back').disabled=saving||index===0;
}
function updateControls(){
  const edited = [...selection];
  const family = edited.length ? boxes[edited[0]].species : species;
  const commonFamily = edited.every(index => boxes[index].species === family) ? family : null;
  document.querySelectorAll('.species').forEach(el=>{
    const matching = el.dataset.species === commonFamily;
    el.classList.toggle('selected', matching);
    el.setAttribute('aria-pressed', String(matching));
    el.disabled = saving || (selecting && !edited.length);
  });
  if(boxes.length===1){
    $('box-count').textContent=lang==='en'?'1 box':lang==='kl'?'1 kipparissoq':'1 firkant';
    $('box-count').lang=lang;
  }else setText($('box-count'),'boxCount',{n:boxes.length});$('undo').disabled=saving||!undoStack.length;
  $('delete-box').disabled = saving || !edited.length;
  setText($('delete-box'),edited.length>1?'deleteBoxes':'remove');
  $('pan-tool').setAttribute('aria-pressed',String(pan));
  for(const id of ['save-next','no-animal','unsure','skip','finish','back'])$(id).disabled=saving||!current;
  if(session)$('back').disabled=saving||!current||index===0;
  $('hint').hidden = !Array.isArray(current?.reference_points);
  $('full-photo').hidden = !current?.overview_file;
  const enabled = realExplore() && !!current && mode === 'boxes';
  const targets = editableBoxIndices();
  updateSelectionControls(enabled, targets);
  window.ArcticSpecies?.render({
    enabled, boxes, targets, lang, caseId: current?.id, saving,
    started: Object.values(observations).filter(row => row.status === 'seen' || row.boxes?.length).length,
    onChange: changeSpeciesDetail,
    onAdditionalChange: changeAdditionalSighting,
  });
}

function boxLabel(box, includeAge = false) {
  const name = window.ArcticSpecies?.label(box.species_detail, lang) || t(box.species);
  const age = ageLabels[box.age_class];
  return name + (includeAge && age && box.age_class !== 'unknown' ? ' · ' + t(age) : '');
}

function editableBoxIndices() {
  return selection.size || selecting || !boxes.length ? [...selection] : [boxes.length - 1];
}

function updateSelectionControls(enabled, targets) {
  const canSelect = enabled && boxes.length > 0;
  const button = $('select-boxes');
  button.hidden = !canSelect;
  button.disabled = saving;
  setText(button,'boxSelect');
  button.setAttribute('aria-pressed', String(selecting));
  $('box-select-tip').hidden = !canSelect || !selecting;
  setText($('box-select-tip'),'boxSelectTip');
  $('selected-box-count').hidden = !canSelect || !selection.size;
  $('selected-box-count').textContent = selection.size
    ? t(selection.size === 1 ? 'boxSelected' : 'boxesSelected', {count: selection.size}) : '';
  $('box-selection-list-panel').hidden = !canSelect;
  $('box-age-panel').hidden = !canSelect || !targets.length;
  if (!canSelect) return;

  const list = $('box-selection-list');
  if (list.children.length !== boxes.length) {
    list.replaceChildren(...boxes.map((_, index) => {
      const row = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.addEventListener('change', () => toggleBoxSelection(index));
      row.append(checkbox, document.createElement('span'));
      return row;
    }));
  }
  for (const [index, row] of Array.from(list.children).entries()) {
    const [checkbox, label] = row.children;
    checkbox.checked = selection.has(index);
    checkbox.disabled = saving;
    label.textContent = t('boxLabel', {number: index + 1, label: boxLabel(boxes[index], true)});
  }
  if (!targets.length) return;
  const ages = new Set(targets.map(index => boxes[index].age_class || 'unknown'));
  const select = $('box-age-choice');
  select.disabled = saving;
  $('box-age-mixed').hidden = ages.size === 1;
  select.value = ages.size === 1 ? ages.values().next().value : 'mixed';
  $('box-age-target').textContent = targets.length === 1
    ? t('ageBox', {number: targets[0] + 1}) : t('ageBoxes', {count: targets.length});
}

function setBoxSelection(indices) {
  selection = new Set(indices);
  if (selection.size === 1) species = boxes[selection.values().next().value].species;
}

function toggleBoxSelection(index) {
  if (saving || drag || !boxes[index]) return;
  const next = new Set(selection);
  if (next.has(index)) next.delete(index);
  else next.add(index);
  setBoxSelection(next);
  updateControls();
  draw();
}

function toggleSelectMode() {
  if (!current || saving || drag || !boxes.length) return;
  selecting = !selecting;
  if (selecting) pan = false;
  updateMode();
  updateControls();
  draw();
}

function historySnapshot() {
  return {boxes: clone(boxes), indices: [...selection], species};
}

function historyPush(snapshot = historySnapshot()) {
  undoStack.push(snapshot);
  if (undoStack.length > 60) undoStack.shift();
}

function undo() {
  if (!undoStack.length || saving || drag) return;
  const previous = undoStack.pop();
  boxes = previous.boxes;
  selection = new Set(previous.indices);
  species = previous.species;
  changed();
}

function deleteBox() {
  if (!selection.size || saving || drag) return;
  historyPush();
  boxes = boxes.filter((_, index) => !selection.has(index));
  selection.clear();
  if (!boxes.length && selecting) {
    selecting = false;
    updateMode();
  }
  changed();
}

function chooseSpecies(family) {
  if (saving || drag || (selecting && !selection.size)) return;
  const targets = [...selection].filter(index => boxes[index].species !== family);
  if (!targets.length) {
    species = family;
    updateControls();
    return;
  }
  historyPush();
  species = family;
  for (const index of targets) {
    boxes[index].species = family;
    delete boxes[index].species_detail;
  }
  changed();
}

function changeSpeciesDetail(indices, detail, family) {
  if (!realExplore() || saving || drag) return;
  const targets = indices.map(index => boxes[index]).filter(box => box &&
    ((box.species_detail || '') !== detail || (family && box.species !== family)));
  if (!targets.length) return;
  historyPush();
  if (family && selection.size) species = family;
  for (const box of targets) {
    if (family) box.species = family;
    if (detail) box.species_detail = detail;
    else delete box.species_detail;
  }
  changed();
}

function changeAgeClass(age) {
  if (!realExplore() || saving || drag || !Object.hasOwn(ageLabels, age)) return;
  const indices = editableBoxIndices();
  const targets = indices.filter(index => (boxes[index].age_class || 'unknown') !== age);
  if (!targets.length) return;
  historyPush();
  for (const index of targets) {
    boxes[index].age_class = age;
  }
  changed();
}

function changeAdditionalSighting(index, marked) {
  if (!realExplore() || saving || drag || !boxes[index]) return;
  historyPush();
  if (marked) boxes[index].possible_additional_sighting = true;
  else delete boxes[index].possible_additional_sighting;
  changed();
}

function resizeCanvas(reset=false){
  const holder=$('canvas-holder');const rect=holder.getBoundingClientRect();if(!rect.width||!rect.height)return;
  const previousW=canvasW,previousH=canvasH;
  const cx=current?(previousW/2-ox)/scale:0,cy=current?(previousH/2-oy)/scale:0;
  canvasW=rect.width;canvasH=rect.height;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(canvasW*dpr);canvas.height=Math.round(canvasH*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  if(current){if(reset)resetView();else{ox=canvasW/2-cx*scale;oy=canvasH/2-cy*scale;constrain();draw();}}
}
function minScale(){return Math.min(canvasW/current.width,canvasH/current.height);}
function constrain(){
  if(!current)return;scale=clamp(scale,minScale(),minScale()*24);
  const w=current.width*scale,h=current.height*scale;
  ox=w<=canvasW?(canvasW-w)/2:clamp(ox,canvasW-w,0);
  oy=h<=canvasH?(canvasH-h)/2:clamp(oy,canvasH-h,0);
}
function resetView(){
  if(!current)return;
  scale=minScale();
  constrain();
  draw();
}
function zoom(factor,sx=canvasW/2,sy=canvasH/2){
  if(!current||saving)return;
  const ix=(sx-ox)/scale,iy=(sy-oy)/scale;
  scale=clamp(scale*factor,minScale(),minScale()*24);ox=sx-ix*scale;oy=sy-iy*scale;constrain();draw();
}
function point(event){const r=canvas.getBoundingClientRect();return {sx:event.clientX-r.left,sy:event.clientY-r.top};}
function imagePoint(p){return {x:(p.sx-ox)/scale,y:(p.sy-oy)/scale};}
function boxDraw(context,box,i,transform,active=false,handles=false){
  const [x1,y1,x2,y2]=box.xyxy;const {s,x,y}=transform;
  const a=x+x1*s,b=y+y1*s,w=(x2-x1)*s,h=(y2-y1)*s;
  context.strokeStyle=colors[box.species];context.fillStyle=colors[box.species]+'12';context.lineWidth=active?3:2;
  context.fillRect(a,b,w,h);context.strokeRect(a,b,w,h);
  context.font='bold 12px Trebuchet MS,Arial';
  const label = (i + 1) + ' · ' + boxLabel(box, true) + (box.possible_additional_sighting ? ' +?' : '');
  const textW=context.measureText(label).width+12;
  const top=Math.max(2,b-24);context.fillStyle=colors[box.species];context.fillRect(a,top,textW,22);
  context.fillStyle='#123744';context.fillText(label,a+6,top+15);
  if (active && !handles) {
    context.strokeStyle = '#fff';
    context.lineWidth = 1.5;
    context.setLineDash([4, 4]);
    context.strokeRect(a, b, w, h);
    context.setLineDash([]);
  }
  if(handles){for(const [cx,cy] of [[a,b],[a+w,b],[a+w,b+h],[a,b+h]]){context.fillStyle='#123744';context.fillRect(cx-4,cy-4,8,8);context.strokeStyle=colors[box.species];context.strokeRect(cx-4,cy-4,8,8);}}
}
function draw(){
  ctx.clearRect(0,0,canvasW,canvasH);ctx.fillStyle='#102f3e';ctx.fillRect(0,0,canvasW,canvasH);
  if(!image||!current)return;
  ctx.imageSmoothingEnabled=false;ctx.drawImage(image,ox,oy,current.width*scale,current.height*scale);
  ctx.save();ctx.beginPath();ctx.rect(ox,oy,current.width*scale,current.height*scale);ctx.clip();
  if(mode==='boxes')boxes.forEach((b,i)=>boxDraw(ctx,b,i,{s:scale,x:ox,y:oy},selection.has(i),
    selection.size === 1 && selection.has(i) && !selecting));
  if(drag?.type==='new'&&drag.ghost)boxDraw(ctx,{xyxy:drag.ghost,species},boxes.length,{s:scale,x:ox,y:oy},false);
  if (drag?.type === 'marquee' && drag.ghost) {
    const [left, top, right, bottom] = drag.ghost;
    const x = ox + left * scale, y = oy + top * scale;
    const width = (right - left) * scale, height = (bottom - top) * scale;
    ctx.fillStyle = '#b5f5dc44';
    ctx.strokeStyle = '#b5f5dc';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.fillRect(x, y, width, height);
    ctx.strokeRect(x, y, width, height);
    ctx.setLineDash([]);
  }
  if(hintVisible){ctx.strokeStyle='#f9cf76';ctx.lineWidth=3;ctx.setLineDash([6,5]);for(const p of hintPoints){ctx.beginPath();ctx.arc(ox+p.x*scale,oy+p.y*scale,Math.max(18,14*scale),0,Math.PI*2);ctx.stroke();}ctx.setLineDash([]);}
  ctx.restore();
  setText($('view-label'),scale<minScale()*1.1?'wholePatch':'closeUp');
  const mm=$('minimap'),mc=mm.getContext('2d'),ms=Math.min(mm.width/current.width,mm.height/current.height);
  const mx=(mm.width-current.width*ms)/2,my=(mm.height-current.height*ms)/2;
  mc.fillStyle='#123744';mc.fillRect(0,0,mm.width,mm.height);mc.drawImage(image,mx,my,current.width*ms,current.height*ms);
  mc.strokeStyle='#f9cf76';mc.lineWidth=2;
  mc.strokeRect(mx+clamp(-ox/scale,0,current.width)*ms,my+clamp(-oy/scale,0,current.height)*ms,
    (Math.min(current.width,(canvasW-ox)/scale)-Math.max(0,-ox/scale))*ms,
    (Math.min(current.height,(canvasH-oy)/scale)-Math.max(0,-oy/scale))*ms);
}
function boxAt(p) {
  for (let index = boxes.length - 1; index >= 0; index--) {
    const [left, top, right, bottom] = boxes[index].xyxy;
    if (p.x >= left && p.x <= right && p.y >= top && p.y <= bottom) return index;
  }
  return -1;
}

function hitBox(p){
  const tolerance=10/scale;
  const selected = selection.size === 1 ? selection.values().next().value : -1;
  if(selected>=0){const b=boxes[selected].xyxy;const corners=[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]];
    for(let i=0;i<4;i++)if(Math.abs(p.x-corners[i][0])<tolerance&&Math.abs(p.y-corners[i][1])<tolerance)return {type:'resize',i:selected,corner:i};}
  const index = boxAt(p);
  return index < 0 ? null : {type:'move', i:index};
}
function draggedRectangle(start, end) {
  const [x1, x2] = [start.x, end.x].map(value => clamp(value, 0, current.width));
  const [y1, y2] = [start.y, end.y].map(value => clamp(value, 0, current.height));
  return [Math.min(x1, x2), Math.min(y1, y2), Math.max(x1, x2), Math.max(y1, y2)];
}

canvas.addEventListener('pointerdown',event=>{
  if(!current||saving||drag||event.isPrimary===false||event.button>0)return;
  event.preventDefault();canvas.focus({preventScroll:true});canvas.setPointerCapture(event.pointerId);
  const pointerId = event.pointerId;
  const p = point(event), ip = imagePoint(p);
  if(pan||space||mode==='spot'){
    drag = {type:'pan', pointerId, start:p, ox, oy};
    $('canvas-holder').classList.add('dragging');
    return;
  }
  const additive = event.ctrlKey || event.metaKey;
  if (realExplore() && (selecting || additive)) {
    drag = {type:'marquee', pointerId, start:ip, startScreen:p, additive, ghost:null};
    return;
  }
  const hit = hitBox(ip);
  const beforeSelection = {indices:[...selection], species};
  setBoxSelection(hit ? [hit.i] : []);
  if (hit) {
    drag = {...hit, pointerId, start:ip, beforeSelection, before:historySnapshot(), original:boxes[hit.i].xyxy.slice(), moved:false};
  } else if (ip.x >= 0 && ip.x <= current.width && ip.y >= 0 && ip.y <= current.height) {
    drag = {type:'new', pointerId, start:ip, beforeSelection, ghost:null};
  }
  updateControls();draw();
});
canvas.addEventListener('pointermove',event=>{
  if(!drag||!current||drag.pointerId!==event.pointerId)return;event.preventDefault();const p=point(event),ip=imagePoint(p);
  if(drag.type==='pan'){ox=drag.ox+p.sx-drag.start.sx;oy=drag.oy+p.sy-drag.start.sy;constrain();draw();return;}
  const x=clamp(ip.x,0,current.width),y=clamp(ip.y,0,current.height);
  if(drag.type==='new'||drag.type==='marquee')drag.ghost=draggedRectangle(drag.start,ip);
  else{
    const a=drag.original;let b;
    if(drag.type==='move'){
      const dx=clamp(x-drag.start.x,-a[0],current.width-a[2]),dy=clamp(y-drag.start.y,-a[1],current.height-a[3]);
      b=[a[0]+dx,a[1]+dy,a[2]+dx,a[3]+dy];
    }else{
      const opposite=[[a[2],a[3]],[a[0],a[3]],[a[0],a[1]],[a[2],a[1]]][drag.corner];
      b=[Math.min(x,opposite[0]),Math.min(y,opposite[1]),Math.max(x,opposite[0]),Math.max(y,opposite[1])];
      if(b[2]-b[0]<1||b[3]-b[1]<1)return;
    }
    boxes[drag.i].xyxy=b;drag.moved=true;
  }
  draw();
});

function endMarquee(gesture, p) {
  if (Math.hypot(p.sx - gesture.startScreen.sx, p.sy - gesture.startScreen.sy) < 4) {
    const hit = boxAt(imagePoint(p));
    if (hit >= 0) toggleBoxSelection(hit);
    else if (!gesture.additive) setBoxSelection([]);
    return;
  }
  const [left, top, right, bottom] = draggedRectangle(gesture.start, imagePoint(p));
  const next = new Set(gesture.additive ? selection : []);
  for (const [index, box] of boxes.entries()) {
    const [x1, y1, x2, y2] = box.xyxy;
    const x = (x1 + x2) / 2, y = (y1 + y2) / 2;
    if (x >= left && x <= right && y >= top && y <= bottom) next.add(index);
  }
  setBoxSelection(next);
}

function endPointer(event,cancelled=false){
  if(!drag||drag.pointerId!==event.pointerId)return;const d=drag;drag=null;$('canvas-holder').classList.remove('dragging');
  if (cancelled) {
    if (d.beforeSelection) {
      selection = new Set(d.beforeSelection.indices);
      species = d.beforeSelection.species;
    }
    if (d.moved) boxes = d.before.boxes;
  } else if (d.type === 'marquee') endMarquee(d, point(event));
  else if(d.type==='new'&&d.ghost&&d.ghost[2]-d.ghost[0]>=2&&d.ghost[3]-d.ghost[1]>=2){
    historyPush();
    const box = {xyxy:d.ghost, species};
    if (realExplore()) box.age_class = 'unknown';
    boxes.push(box);
    selection.clear();
    changed();
  }
  else if(d.moved){
    historyPush(d.before);
    changed();
  }
  updateControls();draw();
}
canvas.addEventListener('pointerup',e=>endPointer(e));canvas.addEventListener('pointercancel',e=>endPointer(e,true));
canvas.addEventListener('lostpointercapture',e=>endPointer(e,true));
canvas.addEventListener('contextmenu',event=>{if(realExplore()&&event.ctrlKey)event.preventDefault();});
canvas.addEventListener('wheel',e=>{if(!current)return;e.preventDefault();const p=point(e);zoom(Math.exp(-clamp(e.deltaY,-120,120)*.003),p.sx,p.sy);},{passive:false});
document.addEventListener('keydown',e=>{
  if($('workspace').hidden||document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(e.code==='Space'&&!/^(BUTTON|A|SUMMARY)$/.test(e.target.tagName)){e.preventDefault();space=true;updateMode();}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo();}
  else if(e.key==='Escape'&&selecting&&!drag){setBoxSelection([]);updateControls();draw();}
  else if(e.key==='Delete'||e.key==='Backspace'){if(e.target===canvas){e.preventDefault();deleteBox();}}
  else if(e.key==='+'||e.key==='=')zoom(1.3);else if(e.key==='-')zoom(1/1.3);
});
document.addEventListener('keyup',e=>{if(e.code==='Space'){space=false;updateMode();}});
window.addEventListener('blur',()=>{space=false;updateMode();});

async function commit(answerStatus) {
  if (!current || saving || drag) return;
  if (answerStatus === 'seen' && mode === 'boxes' && !boxes.length) return toast(t('drawFirst'));
  if (mode === 'boxes' && ['no_animal', 'skipped'].includes(answerStatus) && boxes.length) return toast(t('removeFirst'));
  saving = true;
  updateControls();
  try {
    session.responses[current.id] = {...answerPayload(answerStatus), saved_at: new Date().toISOString()};
    const ledgerSaved = persistObservations({[current.id]: session.responses[current.id]});
    delete session.drafts[current.id];
    dirty = false;
    const nextIndex = Math.min(index + 1, session.order.length - 1);
    session.index = nextIndex;
    const saved = ls.set(sessionKey(session.reviewer), session);
    if (nextIndex > index) await openCase(nextIndex);
    else finishAdventure(true);
    if (!saved || !ledgerSaved) toast(t('storageUnavailable'));
  } finally {
    saving = false;
    updateControls();
  }
}

async function previous() {
  if (index <= 0 || saving) return;
  storeDraft();
  await openCase(index - 1);
  persistSession();
}

function finishAdventure(end = false) {
  celebrationEnd = end;
  updateProgress();
  setText($('final-count'),'finalCount',{n:Object.keys(session.responses).length});
  setText($('completion-message'),block?'exportReminder':'allSaved');
  setText($('continue'),end?'backToPicture':'continue');
  show('celebration');
  if (pack.batch_size) updateExploreLabels();
  else if (end) toast(t('reachedEnd'));
}

function takeBreak() {
  if (saving) return;
  storeDraft();
  finishAdventure();
}

function ask(title, text) {
  return new Promise(resolve => {
    const dialog = $('confirm-dialog');
    $('confirm-title').textContent = title;
    $('confirm-text').textContent = text;
    $('confirm-no').onclick = () => { dialog.close(); resolve(false); };
    $('confirm-yes').onclick = () => { dialog.close(); resolve(true); };
    dialog.oncancel = () => resolve(false);
    dialog.showModal();
  });
}

function getHint() {
  if (!Array.isArray(current?.reference_points) || saving) return;
  hintVisible = !hintVisible;
  hintPoints = current.reference_points;
  $('hint-message').hidden = !hintVisible;
  setText($('hint-message'),hintPoints.length?'hintFound':'hintEmpty');
  setText($('hint'),hintVisible?'hideHint':'hint');
  $('hint').setAttribute('aria-pressed', String(hintVisible));
  if (hintVisible) {
    hintUsed = true;
    changed();
  } else {
    draw();
  }
}

async function showOverview() {
  const picture = current;
  if (!picture?.overview_file) return;
  try {
    const overview = await loadImage(picture.overview_file);
    if (current !== picture) return;
    const canvas = $('overview-canvas');
    canvas.width = overview.width;
    canvas.height = overview.height;
    const pen = canvas.getContext('2d');
    pen.drawImage(overview, 0, 0);
    const sx = overview.width / picture.source_width;
    const sy = overview.height / picture.source_height;
    const [left, top, right, bottom] = picture.bounds_native;
    pen.strokeStyle = '#ffd16c';
    pen.lineWidth = Math.max(3, overview.width / 350);
    pen.strokeRect(left * sx, top * sy, (right - left) * sx, (bottom - top) * sy);
    $('overview-dialog').showModal();
    overviewUsed = true;
    changed();
  } catch {
    toast(t('packUnavailable'));
  }
}

$('language').onchange=()=>{
  if (!supportedLanguage($('language').value)) return;
  lang=$('language').value;
  ls.set(languageKey,lang);
  const url=new URL(location.href);
  if (url.searchParams.has('lang')) {
    url.searchParams.set('lang',lang);
    history.replaceState(history.state,'',url);
  }
  applyLanguage();
};
for(const m of ['boxes','spot'])$('mode-'+m).onclick=()=>setMode(m);
for (const name of exploreTracks) $('track-' + name).onclick = () => setExploreTrack(name);
$('start').onclick = async () => {
  if (!pack.batch_size && savedSession() && !await ask(t('newTeamTitle'), t('newTeamText'))) return;
  await startSession();
};
$('resume').onclick=()=>startSession(true);
$('reviewer-code').oninput = () => { if (pack) updateResume(); };
function observationExport() {
  if (!realExplore()) return null;
  const responses = Object.values(readObservations());
  return {
    schema_version: 1,
    protocol: 'arctic-detectives-explore-observations-v1',
    pack_id: pack.pack_id,
    exported_at: new Date().toISOString(),
    unreviewed_observations: true,
    responses,
  };
}
$('download-results').onclick = () => {
  const completed = $('welcome').hidden ? session : savedSession();
  if (!block || !completed?.reviewer || !Object.keys(completed.responses).length) return;
  const data = {
    schema_version: 1,
    pack_id: pack.pack_id,
    protocol: pack.protocol,
    block,
    reviewer: completed.reviewer,
    exported_at: new Date().toISOString(),
    responses: Object.values(completed.responses),
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'arctic-' + pack.pack_id.slice(0, 8) + '-' + block + '-' + completed.reviewer + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
$('home-link').onclick = event => {
  if (!$('welcome').hidden || !$('error-screen').hidden) return;
  event.preventDefault();
  if (!pack || saving) return;
  storeDraft();
  updateResume();
  show('welcome');
};
$('help').onclick=()=>$('info-dialog').showModal();
document.querySelectorAll('.close-dialog').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.querySelectorAll('.species').forEach(b=>b.onclick=()=>chooseSpecies(b.dataset.species));
$('undo').onclick=undo;$('delete-box').onclick=deleteBox;
$('select-boxes').onclick=toggleSelectMode;
$('box-age-choice').onchange=event=>changeAgeClass(event.target.value);
$('zoom-in').onclick=()=>zoom(1.35);$('zoom-out').onclick=()=>zoom(1/1.35);$('reset-view').onclick=resetView;
$('pan-tool').onclick=()=>{
  if (drag || saving) return;
  pan = !pan;
  if (pan) selecting = false;
  updateMode();
  updateControls();
  draw();
};
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('canvas-holder').requestFullscreen();}catch{toast('Use your browser’s fullscreen control.');}};
$('save-next').onclick=()=>commit('seen');$('no-animal').onclick=()=>commit('no_animal');$('unsure').onclick=()=>commit('unsure');$('skip').onclick=()=>commit('skipped');
$('back').onclick=previous;$('finish').onclick=takeBreak;$('hint').onclick=getHint;$('full-photo').onclick=showOverview;
$('continue').onclick=()=>{show('workspace');resizeCanvas();};
$('new-team').onclick = () => {
  if (pack.batch_size && sessionComplete(session)) return startSession();
  updateResume();
  show('welcome');
};
$('retry').onclick=()=>boot();
new ResizeObserver(()=>resizeCanvas()).observe($('canvas-holder'));
async function boot() {
  applyLanguage();
  try {
    const response = await fetch('./pack.json');
    if (!response.ok) throw new Error('Could not load image pack');
    pack = await response.json();
    if (pack.schema_version !== 1 || !pack.cases?.length) throw new Error(t('packUnavailable'));
    if (pack.batch_size && (!Number.isInteger(pack.batch_size) || pack.batch_size < 1)) {
      throw new Error(t('packUnavailable'));
    }
    if (pack.tracks) {
      const ids = new Set(pack.cases.map(picture => picture.id));
      for (const name of exploreTracks) {
        if (!Array.isArray(pack.tracks[name]) || !pack.tracks[name].length ||
            !pack.tracks[name].every(id => ids.delete(id))) {
          throw new Error(t('packUnavailable'));
        }
      }
      if (ids.size) throw new Error(t('packUnavailable'));
      const previousTrack = ls.get(trackPreferenceKey());
      track = exploreTracks.includes(previousTrack) ? previousTrack : exploreTracks[0];
    }
    if (pack.assignments) {
      const selected = (query.get('block') || 'A').toUpperCase();
      if (!Object.hasOwn(pack.assignments, selected) || !pack.assignments[selected]?.length) {
        throw new Error(t('invalidBlock'));
      }
      block = selected;
      mode = 'boxes';
      const fromLink = query.get('reviewer')?.toUpperCase();
      if (fromLink && /^[A-Z0-9_-]{1,20}$/.test(fromLink)) $('reviewer-code').value = fromLink;
    }
    applyLanguage();
    updateResume();
    show('welcome');
  } catch (error) {
    show('error-screen');
    $('error-text').textContent = error.message || t('packUnavailable');
  }
}
boot();
