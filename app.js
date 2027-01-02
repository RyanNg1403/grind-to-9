"use strict";
const WORDS=[{"id":1,"date":"2026-12-26","term":"aerator","category":"Everyday","ipa":"/ˈer.eɪ.t̬ɚ/","definition":"A fitting that mixes air into flowing water.","example":"The faucet aerator needs cleaning.","example2":"I unscrewed the aerator and soaked it in vinegar."},{"id":2,"date":"2026-12-26","term":"ferrule","category":"Everyday","ipa":"/ˈfer.uːl/","definition":"A metal or plastic ring that strengthens an object or connection.","example":"The ferrule keeps the brush bristles in place.","example2":"The eraser slipped out of the pencil’s metal ferrule."},{"id":3,"date":"2026-12-26","term":"wince","category":"Everyday","ipa":"/wɪns/","definition":"To react physically to pain or embarrassment.","example":"I winced when he touched the bruise.","example2":"I still wince when I hear my old voicemail greeting."},{"id":4,"date":"2026-12-26","term":"conflate","category":"Advanced","ipa":"/kənˈfleɪt/","definition":"To mistakenly treat two different things as one.","example":"Don't conflate correlation with causation.","example2":"The survey conflates living alone with feeling lonely."},{"id":5,"date":"2026-12-26","term":"paper over the cracks","category":"Expression","ipa":"/ˈpeɪ.pɚ ˈoʊ.vɚ ðə kræks/","definition":"To hide problems without solving them.","example":"The new policy only papers over the cracks.","example2":"A weekend away won’t paper over the cracks in their marriage."},{"id":6,"date":"2026-12-26","term":"strike plate","category":"Everyday","ipa":"/ˈstraɪk ˌpleɪt/","definition":"The metal plate on a door frame that receives the lock's latch.","example":"The latch missed the strike plate.","example2":"I had to move the strike plate up an eighth of an inch to get the door to close."},{"id":7,"date":"2026-12-26","term":"gusset","category":"Everyday","ipa":"/ˈɡʌs.ɪt/","definition":"An extra piece of material that adds strength or room to clothing.","example":"These pants have a gusset for easier movement.","example2":"The gusset under each arm lets me reach overhead without pulling my shirt up."},{"id":8,"date":"2026-12-26","term":"fidget","category":"Everyday","ipa":"/ˈfɪdʒ.ɪt/","definition":"To make small restless movements.","example":"He kept fidgeting during the interview.","example2":"She fidgeted with her keys while she waited."},{"id":9,"date":"2026-12-26","term":"delineate","category":"Advanced","ipa":"/dɪˈlɪn.i.eɪt/","definition":"To describe or mark something precisely.","example":"The paper delineates the study's limitations.","example2":"The agreement clearly delineates each partner’s responsibilities."},{"id":10,"date":"2026-12-26","term":"ride roughshod over","category":"Expression","ipa":"/raɪd ˈrʌf.ʃɑːd ˈoʊ.vɚ/","definition":"To disregard others' rights or feelings.","example":"Management rode roughshod over staff concerns.","example2":"The city can’t just ride roughshod over residents’ objections."},{"id":11,"date":"2026-12-27","term":"colander","category":"Everyday","ipa":"/ˈkɑː.lən.dɚ/","definition":"A perforated bowl used for draining food.","example":"Drain the pasta in a colander.","example2":"I rinsed the berries in a colander."},{"id":12,"date":"2026-12-27","term":"doorstop","category":"Everyday","ipa":"/ˈdɔːr.stɑːp/","definition":"Something that keeps a door open or prevents it from striking a wall.","example":"Put a doorstop under the door.","example2":"We used a stack of textbooks as a doorstop."},{"id":13,"date":"2026-12-27","term":"wring out","category":"Expression","ipa":"/rɪŋ aʊt/","definition":"To twist something to squeeze water out.","example":"Wring out the towel before hanging it up.","example2":"I got so wet I had to wring out my socks."},{"id":14,"date":"2026-12-27","term":"equivocal","category":"Advanced","ipa":"/ɪˈkwɪv.ə.kəl/","definition":"Open to more than one interpretation; unclear.","example":"The results were equivocal.","example2":"Asked whether she’d run again, the senator gave an equivocal answer."},{"id":15,"date":"2026-12-27","term":"go out on a limb","category":"Expression","ipa":"/ɡoʊ aʊt ɑːn ə lɪm/","definition":"To express a risky opinion or take a chance.","example":"I'll go out on a limb and say it will work.","example2":"My boss went out on a limb for me when she recommended me for the job."},{"id":16,"date":"2026-12-28","term":"pry open","category":"Expression","ipa":"/praɪ ˈoʊ.pən/","definition":"To force something open using leverage.","example":"She pried open the lid with a screwdriver.","example2":"I had to pry the paint can open with a putty knife."},{"id":17,"date":"2026-12-28","term":"preclude","category":"Advanced","ipa":"/prɪˈkluːd/","definition":"To prevent something from happening or being possible.","example":"The sample size precludes firm conclusions.","example2":"A full-time job doesn’t preclude studying part time."},{"id":18,"date":"2026-12-28","term":"get the short end of the stick","category":"Expression","ipa":"/ɡet ðə ʃɔːrt end əv ðə stɪk/","definition":"To receive an unfair or unfavorable outcome.","example":"I got the short end of the stick in that deal.","example2":"Whoever gets stuck closing on Fridays gets the short end of the stick."},{"id":19,"date":"2026-12-29","term":"flinch","category":"Everyday","ipa":"/flɪntʃ/","definition":"To make a sudden involuntary movement in fear or pain.","example":"He flinched when the needle touched his skin.","example2":"She didn’t even flinch when the balloon popped."},{"id":20,"date":"2026-12-29","term":"substantiate","category":"Advanced","ipa":"/səbˈstæn.ʃi.eɪt/","definition":"To support a statement with evidence.","example":"The figures substantiate her claim.","example2":"The landlord couldn’t substantiate the charges for repairs."},{"id":21,"date":"2026-12-29","term":"get the hang of","category":"Expression","ipa":"/ɡet ðə hæŋ əv/","definition":"To learn how to do something through practice.","example":"I'm finally getting the hang of this software.","example2":"Once you get the hang of it, parallel parking is pretty easy."},{"id":22,"date":"2026-12-30","term":"grommet","category":"Everyday","ipa":"/ˈɡrɑː.mɪt/","definition":"A ring that reinforces a hole in fabric or protects a cable.","example":"Run the cable through the grommet.","example2":"One of the metal grommets ripped out of the tarp."},{"id":23,"date":"2026-12-30","term":"intractable","category":"Advanced","ipa":"/ɪnˈtræk.tə.bəl/","definition":"Very difficult to solve or manage.","example":"The dispute has become intractable.","example2":"The housing shortage has proved especially intractable in coastal cities."},{"id":24,"date":"2026-12-30","term":"throw someone for a loop","category":"Expression","ipa":"/θroʊ ˈsʌm.wʌn fər ə luːp/","definition":"To surprise or confuse someone.","example":"The unexpected news threw me for a loop.","example2":"Hearing my own voice on the radio really threw me for a loop."},{"id":25,"date":"2026-12-31","term":"snag","category":"Everyday","ipa":"/snæɡ/","definition":"To catch on something sharp or projecting.","example":"My sweater snagged on the fence.","example2":"My bracelet snagged on the lining of my jacket."},{"id":26,"date":"2026-12-31","term":"corroborate","category":"Advanced","ipa":"/kəˈrɑː.bə.reɪt/","definition":"To confirm a claim with independent evidence.","example":"Several witnesses corroborated the account.","example2":"Security footage corroborated his version of events."},{"id":27,"date":"2026-12-31","term":"give someone the runaround","category":"Expression","ipa":"/ɡɪv ˈsʌm.wʌn ðə ˈrʌn.ə.raʊnd/","definition":"To evade a request through excuses or delays.","example":"The company kept giving us the runaround.","example2":"Every time I call about my refund, they give me the runaround."},{"id":28,"date":"2027-01-01","term":"scuff","category":"Everyday","ipa":"/skʌf/","definition":"To scrape a surface and leave a mark.","example":"Be careful not to scuff your new shoes.","example2":"We scuffed the floor dragging the couch across the room."},{"id":29,"date":"2027-01-01","term":"salient","category":"Advanced","ipa":"/ˈseɪ.li.ənt/","definition":"Especially important or noticeable.","example":"The report outlines the salient points.","example2":"The most salient difference between the two plans is who pays."},{"id":30,"date":"2027-01-01","term":"take a rain check","category":"Expression","ipa":"/teɪk ə ˈreɪn tʃek/","definition":"To postpone an invitation until another time.","example":"Can I take a rain check on dinner?","example2":"I’ll have to take a rain check. My sitter just canceled."},{"id":31,"date":"2027-01-02","term":"shimmy","category":"Everyday","ipa":"/ˈʃɪmi/","definition":"To move through a tight space by twisting or wiggling your body.","example":"I had to shimmy sideways between two parked cars.","example2":"She shimmied out of her wetsuit on the beach."},{"id":32,"date":"2027-01-02","term":"flush","category":"Everyday","ipa":"/flʌʃ/","definition":"Level with an adjoining surface, with neither side sticking out.","example":"The screw head should sit flush with the wood.","example2":"The new fridge is flush with the cabinets."},{"id":33,"date":"2027-01-02","term":"tease apart","category":"Expression","ipa":"/tiːz əˈpɑrt/","definition":"To distinguish things that are closely connected and hard to separate.","example":"It’s hard to tease apart the effects of sleep and stress on memory.","example2":"The audit helped us tease apart two different causes of the delays."},{"id":34,"date":"2027-01-02","term":"spurious","category":"Advanced","ipa":"/ˈspjʊriəs/","definition":"Seemingly valid but actually false or misleading.","example":"The link between the two trends turned out to be spurious.","example2":"The landlord kept my deposit on the spurious grounds that I’d damaged the carpet."},{"id":35,"date":"2027-01-02","term":"run interference","category":"Expression","ipa":"/rʌn ˌɪntɚˈfɪrəns/","definition":"To handle obstacles or interruptions so someone else can get on with a task.","example":"Can you run interference for me while I finish this report?","example2":"My sister ran interference with the guests while I fixed the cake."}];
const STORE_KEY="grind-to-nine-v1";
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safe=escapeHtml;
let state={saved:[],progress:{},total:0,correct:0};
try{let stored=JSON.parse(localStorage.getItem(STORE_KEY)||"{}");state={...state,...stored};}catch(e){}
let view="home",filter="All",search="",mode="meaning",quiz=[],quizIndex=0,quizScore=0,quizAnswered=false,dueOnly=false;
function persist(){try{localStorage.setItem(STORE_KEY,JSON.stringify(state));}catch(e){}}
function today(){return new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",timeZone:"Asia/Ho_Chi_Minh"});}
function dayLabel(d){return new Date(d+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"});}
function latest(){return [...WORDS].sort((a,b)=>b.date.localeCompare(a.date))[0].date;}
function toast(message){let t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2500);}
async function speak(word){try{const cached=window.__audioCache||(window.__audioCache=new Map());let url=cached.get(word);if(url===undefined && !word.includes(" ")){try{const res=await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/"+encodeURIComponent(word));if(res.ok){let data=await res.json();url=data.flatMap(e=>e.phonetics||[]).map(p=>p.audio).find(a=>a&&a.startsWith("https://"))||null;}}catch(e){}cached.set(word,url||null);}
 if(url){window.__currentAudio?.pause();window.__currentAudio=new Audio(url);await window.__currentAudio.play();return;}if("speechSynthesis" in window){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(word);u.lang="en-US";u.rate=.83;let voices=speechSynthesis.getVoices();u.voice=voices.find(v=>v.lang==="en-US")||voices.find(v=>v.lang.startsWith("en"))||null;speechSynthesis.speak(u);}else toast("Audio isn't supported by this browser.");}catch(e){toast("Audio playback unavailable; try again.");}}
function due(word){const p=state.progress[word.id];return !p||new Date(p.next||0)<=new Date();}
function mastered(word){return (state.progress[word.id]?.level||0)>=3;}
const ranks=[
 {min:0,name:"Wanderer"}, {min:3,name:"Knight"},
 {min:12,name:"Paladin"}, {min:30,name:"Sunwarden"}
];
const points=()=>Object.values(state.progress).filter(p=>p.earned).length;
const rankFor=n=>ranks.findLast(r=>r.min<=n);
const levelFor=n=>1+Math.floor(n/3);
const marks=w=>Math.min(3,state.progress[w.id]?.level||0);
// Credit existing mastery before any subsequent review can reduce it.
for(const p of Object.values(state.progress)) if(p.level>=3)p.earned=true;
function renderCharacter(){
 const n=points(),rank=rankFor(n),level=levelFor(n);
 const complete=n===WORDS.length;
 $("#level").textContent="Lv. "+level;
 $("#character-name").textContent=rank.name+" · Level "+level;
 $("#profile").setAttribute("aria-label","Character: "+rank.name+", level "+level+", "+n+" points");
 $("#progress").textContent=complete?"Max":(n%3)+" / 3";
 $$(".meter i").forEach(el=>el.style.width=(complete?100:n%3*100/3)+"%");
 $$(".portrait").forEach(el=>el.dataset.tier=ranks.indexOf(rank));
 $("#armor").innerHTML=ranks.map((r,i)=>`<div class="${r===rank?"equipped":""}"><i class="portrait" data-tier="${i}"></i>${r.name}<small>${r===rank?"Equipped":n>=r.min?"Unlocked":r.min+" points"}</small></div>`).join("");
}
$("#profile").onclick=()=>$("#character").showModal();

const paths={
 Everyday:"M4 20C4 9 10 5 21 3c-1 11-5 17-17 17ZM2 22l13-13M8 16v-5m3 2h5",
 Advanced:"M3 9l5-6h8l5 6-9 12zM3 9h18M12 3L8 9l4 12 4-12z",
 Expression:"M5 4h14a2 2 0 0 1 2 2v3h-4M5 4a2 2 0 0 1 2 2v11m10 1V6a2 2 0 0 1 2-2M3 17h10v1a2 2 0 0 0 4 0M3 17v1a2 2 0 0 0 2 2h10M10 9h4m-4 4h3",
 sound:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14",
 save:"M6 3h12v18l-6-4-6 4z"
};
const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;

function record(word,correct){let p=state.progress[word.id]||{level:0};let level=correct?Math.min(5,p.level+1):Math.max(0,p.level-1);let days=[0,1,3,7,14,30][level];const earned=p.earned||level>=3;state.progress[word.id]={level,earned,next:new Date(Date.now()+days*86400000).toISOString(),seen:Date.now()};state.total++;if(correct)state.correct++;persist();}
function renderStats(){
 renderCharacter();
 $("#stat-words").textContent=WORDS.length;
 $("#stat-mastered").textContent=WORDS.filter(mastered).length;
 $("#stat-accuracy").textContent=state.total?Math.round(state.correct*100/state.total)+"%":"—";
}
const localDate=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Ho_Chi_Minh"}).format(new Date());
const shift=(date,days)=>new Date(Date.parse(date+"T12:00Z")+days*86400000).toISOString().slice(0,10);
const mondayOf=date=>shift(date,-((new Date(date+"T12:00Z").getUTCDay()+6)%7));
let selected=WORDS.some(w=>w.date===localDate())?localDate():latest(),whole=false;
const weekWords=()=>WORDS.filter(w=>w.date>=mondayOf(selected)&&w.date<=shift(mondayOf(selected),6));
function renderLatest(){
 const start=mondayOf(selected),end=shift(start,6),current=localDate(),week=weekWords(),words=whole?week:week.filter(w=>w.date===selected);
 const range=dayLabel(start)+(start.slice(0,4)!==end.slice(0,4)?", "+start.slice(0,4):"")+" – "+dayLabel(end)+", "+end.slice(0,4);
 $("#period").textContent=range;
 $("#heading").textContent=whole?"Weekly review":selected===current?"Today’s words":dayLabel(selected);
 $("#prev").disabled=start<=mondayOf(WORDS.map(w=>w.date).sort()[0]);
 $("#next").disabled=start>=mondayOf(current);
 $("#whole").textContent=whole?"Day view":"Whole week";
 $("#whole").setAttribute("aria-pressed",whole);
 $("#days").innerHTML=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((name,i)=>{
 let d=shift(start,i),n=week.filter(w=>w.date===d).length;
 return `<button data-date="${d}" aria-pressed="${!whole&&selected===d}" class="${d===current?'current':''}" ${d>current?'disabled':''}><span>${name}</span><b>${Number(d.slice(-2))}</b><small>${n?n+" words":"—"}</small></button>`
 }).join("");
 $("#daily-quiz").textContent=whole?"Quiz this week":"Quiz these words";
 $("#daily-quiz").disabled=!words.length;
 $("#weekly-home").disabled=$("#weekly").disabled=!week.length;
 $("#latest-words").innerHTML=words.length?(whole?[...new Set(words.map(w=>w.date))].sort().map(d=>`<h3 class="group-date">${dayLabel(d)}</h3>`+words.filter(w=>w.date===d).map(wordCard).join("")).join(""):words.map(wordCard).join("")):`<div class="panel">No lesson published yet. <button class="text-link" id="jump">Open latest lesson →</button></div>`;
 if(!words.length)$("#jump").onclick=()=>selectDate(latest());
}
function selectDate(d,all=false){selected=d;whole=all;renderLatest()}
function moveWeek(step){
 let start=shift(mondayOf(selected),step*7);
 const dates=WORDS.map(w=>w.date).filter(d=>d>=start&&d<=shift(start,6)).sort();
 selectDate(dates.at(-1)||start,whole)
}
$("#days").onclick=e=>{let btn=e.target.closest("[data-date]");if(btn)selectDate(btn.dataset.date)};
$("#prev").onclick=()=>moveWeek(-1);
$("#next").onclick=()=>moveWeek(1);
$("#today").onclick=()=>selectDate(localDate());
$("#whole").onclick=()=>selectDate(selected,!whole);
$("#search-open").onclick=()=>{navigate("library");$("#search-input").focus()};
$("#due-open").onclick=()=>navigate("review");
$("#weekly-home").onclick=()=>startTrial("week");
// Oxford groups idioms under headwords and numbers some parts of speech.
const oxfordEntries = new Map([
  ["wince", "wince_2"],
  ["paper over the cracks", "paper-over"],
  ["ride roughshod over", "roughshod#roughshod_idm_2"],
  ["wring out", "wring"],
  ["go out on a limb", "limb#limb_idm_1"],
  ["pry open", "pry"],
  ["get the short end of the stick", "stick_2#stick_idm_8"],
  ["get the hang of", "hang_2#hang_idm_8"],
  ["throw someone for a loop", "loop#loop_idm_3"],
  ["snag", "snag_2"],
  ["give someone the runaround", "runaround#runaround_idm_1"],
  ["scuff", "scuff_2"],
  ["take a rain check", "rain-check#raincheck_idm_1"],
  ["tease apart", "tease_1"],
  ["run interference", "interference"],
]);

function oxfordLink(term) {
  const key = term.trim().toLowerCase();
  const search = key === "aerator" || key === "strike plate";
  const slug = oxfordEntries.get(key) ?? encodeURIComponent(key.replace(/\s+/g, "-"));
  const url = search
    ? "https://www.oed.com/search/dictionary/?q=" + encodeURIComponent(key)
    : "https://www.oxfordlearnersdictionaries.com/definition/english/" + slug;
  const label = search ? "Search the Oxford English Dictionary for" : "Open Oxford Learner’s Dictionaries for";
  return `<a class="oxford" href="${safe(url)}" target="_blank" rel="noopener noreferrer" title="${label} ${safe(term)} (new tab)">${safe(term)}<span aria-hidden="true">↗</span></a>`;
}

function wordCard(w){return `<article class="word-card ${w.category}"><div class="word-card-head"><span class="tag ${w.category}">${icon(w.category)}${w.category}</span><div class="card-buttons"><button class="speak-btn" data-speak="${w.id}" aria-label="Play pronunciation for ${safe(w.term)}" title="Play audio">${icon("sound")}</button><button class="save-btn ${state.saved.includes(w.id)?"saved":""}" data-save="${w.id}" aria-label="Save ${safe(w.term)} to favorites" aria-pressed="${state.saved.includes(w.id)}" title="Save word">${icon("save")}</button></div></div><h3>${oxfordLink(w.term)}</h3><div class="ipa">${safe(w.ipa)}</div><p>${safe(w.definition)}</p><blockquote>“${safe(w.example)}”${w.example2?`<div style="margin-top:8px">“${safe(w.example2)}”</div>`:""}</blockquote><div class="card-footer"><span class="marks" role="img" title="${marks(w)} of 3 mastery marks" aria-label="${marks(w)} of 3 mastery marks">${[1,2,3].map(i=>`<i class="${i<=marks(w)?"lit":""}"></i>`).join("")}</span><span>${mastered(w)?"Mastered":due(w)?"Due for review":"Learning"}</span></div></article>`;}
function renderLibrary(){let items=WORDS.filter(w=>(filter==="All"||filter===w.category||filter==="Saved"&&state.saved.includes(w.id))&&(!search||[w.term,w.definition,w.example,w.example2].join(" ").toLowerCase().includes(search.toLowerCase()))).reverse();$("#library-grid").innerHTML=items.map(wordCard).join("");$("#library-count").textContent=items.length+" words";$("#library-empty").classList.toggle("hidden",!!items.length);$$(".filter").forEach(el=>el.classList.toggle("active",el.dataset.filter===filter));}
function renderReview(){let items=WORDS.filter(due);$("#due-count").textContent=items.length;$("#due-description").textContent=items.length?"words due":"All caught up.";$("#review-list").innerHTML=items.map(w=>`<div class="review-item"><div><strong>${safe(w.term)}</strong><small>${safe(w.definition)}</small></div><button class="speak-btn" data-speak="${w.id}" aria-label="Hear ${safe(w.term)}">▶</button></div>`).join("")||'<p>Nothing due. Explore the library for more words!</p>';$("#due-info").textContent=items.length+" due now";}
function render(){renderStats();renderLatest();renderLibrary();renderReview();$("#due-number").textContent=WORDS.filter(due).length;}
function navigate(target){view=target;if(target==="home")renderLatest();$$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+target));$$(".nav-link").forEach(n=>n.classList.toggle("active",n.dataset.view===target));location.hash=target;window.scrollTo({top:0,behavior:"instant"});}
function shuffle(arr){let copy=[...arr];for(let i=copy.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
function optionsFor(w){return shuffle([w,...shuffle(WORDS.filter(x=>x.id!==w.id&&(mode!=="listening"||x.category===w.category))).slice(0,3)]);}
let scope="all",startingPoints=0;
function startTrial(kind){
 scope=kind;mode="meaning";$$(".mode-card").forEach(el=>el.classList.toggle("selected",el.dataset.mode===mode));dueOnly=false;$("#due-only").checked=false;navigate("practice");makeQuiz();
}
$("#daily-quiz").onclick=()=>startTrial(whole?"week":"day");
$("#weekly").onclick=()=>startTrial("week");
function makeQuiz(){
 let pool=scope==="day"?WORDS.filter(w=>w.date===selected):scope==="week"?weekWords():dueOnly?WORDS.filter(due):WORDS;
 if(!pool.length){resetQuiz();return toast("Nothing due right now.")}
 startingPoints=points();
 quiz=shuffle(pool).slice(0,scope==="all"?10:pool.length);
quizIndex=0;quizScore=0;$("#quiz-setup").classList.add("hidden");$("#quiz-results").classList.add("hidden");$("#quiz-stage").classList.remove("hidden");nextQuestion();}
function questionText(w){if(mode==="meaning")return "What does “"+w.term+"” mean?";if(mode==="listening")return "Listen, then choose the word you heard.";return "Which word completes this example?";}
function blankExample(w){
 const forms={3:"The loud feedback made me wince.",5:"A quick fix would only paper over the cracks.",8:"I tend to fidget during meetings.",9:"The authors delineate the limits of the study.",10:"The board cannot ride roughshod over staff concerns.",16:"Can you pry open the lid?",17:"These restrictions preclude further tests.",18:"Why do I always get the short end of the stick?",19:"The sudden movement made him flinch.",21:"It takes time to get the hang of skating.",24:"An unexpected bill can throw someone for a loop.",25:"Be careful or your sleeve might snag on that nail.",26:"Two other witnesses corroborate her story.",27:"It's frustrating when companies give someone the runaround."};
 const line=forms[w.id]||w.example,i=line.toLowerCase().indexOf(w.term.toLowerCase());
 return i<0?w.definition+" → ____":line.slice(0,i)+"____"+line.slice(i+w.term.length);
}
function nextQuestion(){if(quizIndex>=quiz.length)return results();quizAnswered=false;let w=quiz[quizIndex],opts=optionsFor(w);let header=mode==="cloze"?blankExample(w):questionText(w);$("#quiz-stage").innerHTML=`<div class="quiz-progress"><span>QUESTION ${quizIndex+1} / ${quiz.length}</span><span>${quizScore} CORRECT</span></div><div class="progress-track"><div class="progress-fill" style="width:${quizIndex/quiz.length*100}%"></div></div><h2 class="quiz-prompt">${safe(header)}</h2><div class="question-controls">${mode==="listening"?`<button class="btn btn-outline" data-speak="${w.id}">▶ Play pronunciation</button>`:""}<button class="btn btn-dark" disabled id="next-button" data-action="next-question">${quizIndex===quiz.length-1?"See results":"Next question"} →</button></div><div class="quiz-options">${opts.map((o,i)=>`<button class="quiz-option" data-answer="${o.id}"><span class="option-key">${"ABCD"[i]}</span><span>${safe(mode==="meaning"?o.definition:o.term)}</span></button>`).join("")}</div><div id="feedback"></div><div class="quiz-actions"><button class="text-link" data-action="end-quiz">End session</button></div>`;}
function answer(id){if(quizAnswered)return;quizAnswered=true;let w=quiz[quizIndex],correct=Number(id)===w.id;if(correct)quizScore++;record(w,correct);$$(".quiz-option").forEach(o=>{o.disabled=true;if(Number(o.dataset.answer)===w.id)o.classList.add("correct");else if(Number(o.dataset.answer)===Number(id))o.classList.add("wrong");});$("#feedback").innerHTML=`<div class="quiz-feedback"><strong>${correct?"Correct":"Correct answer"}</strong><br>${safe(w.term)} — ${safe(w.definition)}<br><em>${safe(w.example)}</em></div>`;$("#next-button").disabled=false;render();}
function results(){
 const n=points(),gain=n-startingPoints;
 const reward=gain?`<button class="reward" data-action="character"><i class="portrait" data-tier="${ranks.indexOf(rankFor(n))}"></i><span>${levelFor(n)>levelFor(startingPoints)?"Level up! ":""}${rankFor(n).name} · Lv. ${levelFor(n)}<br>+${gain} mastery point${gain===1?"":"s"}</span></button>`:"";
let percent=Math.round(100*quizScore/quiz.length);$("#quiz-stage").classList.add("hidden");$("#quiz-results").classList.remove("hidden");$("#quiz-results").innerHTML=`<div class="result-symbol">✳</div><h2>Quiz complete</h2><div class="result-score">${percent}%</div><p>You got ${quizScore} out of ${quiz.length} right.</p>${reward}<button class="btn btn-dark" data-action="retry-quiz">Play another round ↗</button><button class="btn btn-outline" data-action="finish-quiz" style="margin-left:8px">Back to modes</button>`;}
function resetQuiz(){scope="all";quiz=[];$("#quiz-setup").classList.remove("hidden");$("#quiz-stage").classList.add("hidden");$("#quiz-results").classList.add("hidden");}
document.addEventListener("click",e=>{let speakButton=e.target.closest("[data-speak]");if(speakButton){let w=WORDS.find(x=>x.id===Number(speakButton.dataset.speak));if(w)speak(w.term);return;}let save=e.target.closest("[data-save]");if(save){let id=Number(save.dataset.save);state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];persist();save.classList.toggle("saved",state.saved.includes(id));save.setAttribute("aria-pressed",state.saved.includes(id));renderLibrary();toast(state.saved.includes(id)?"Saved to your library":"Removed from saved");return;}let nav=e.target.closest("[data-view]");if(nav){navigate(nav.dataset.view);return;}let f=e.target.closest("[data-filter]");if(f){filter=f.dataset.filter;renderLibrary();return;}let selectedMode=e.target.closest("[data-mode]");if(selectedMode){mode=selectedMode.dataset.mode;$$(".mode-card").forEach(el=>el.classList.toggle("selected",el===selectedMode));return;}let option=e.target.closest("[data-answer]");if(option){answer(option.dataset.answer);return;}let action=e.target.closest("[data-action]")?.dataset.action;if(!action)return;if(action==="character")$("#character").showModal();else if(action==="start-practice"){navigate("practice");resetQuiz();}else if(action==="open-library")navigate("library");else if(action==="review-due"){dueOnly=true;$("#due-only").checked=true;navigate("practice");resetQuiz();makeQuiz();}else if(action==="next-question"){quizIndex++;nextQuestion();}else if(action==="end-quiz"||action==="finish-quiz")resetQuiz();else if(action==="retry-quiz")makeQuiz();});
$("#search-input").addEventListener("input",e=>{search=e.target.value;renderLibrary();});
$("#due-only").addEventListener("change",e=>dueOnly=e.target.checked);
$("#launch-quiz").addEventListener("click",()=>{dueOnly=$("#due-only").checked;makeQuiz();});
window.addEventListener("hashchange",()=>{let h=location.hash.replace("#","");if(!h)h="home";if(["home","library","practice","review"].includes(h)&&h!==view)navigate(h);});
navigate("home"===location.hash.slice(1)?"home":(["library","practice","review"].includes(location.hash.slice(1))?location.hash.slice(1):"home"));render();if(["home","library","practice","review"].includes(location.hash.slice(1)))navigate(location.hash.slice(1));

