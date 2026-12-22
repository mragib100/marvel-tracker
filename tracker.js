// MARVEL_TRACKER_MODULE_V1
// V8.5.0 — Widget logos, halftone artwork and fixed-size stats.
module.exports = async function run(ctx) {
  const KEY="marvel-protocol-v6-fresh", RELEASE="2027-12-17T00:00:00+04:00";
  const C={red:"#FF4055",gold:"#FFC857",blue:"#61B9FF",purple:"#B79AFF",green:"#65D6A0",grey:"#9DA9BC",white:"#F5F6FA",track:"#303746",panel:"#1B2331"};
  const colors=[C.red,C.gold,C.blue,C.purple,C.grey], labels=["★ Essential","★ Recommended","MCU Completion","Alternate Universe","Optional"];
  const groups=[
["Infinity Saga",2,`Iron Man|126|1
The Incredible Hulk|112
Iron Man 2|124
Thor|115|1
Captain America: The First Avenger|124|0
The Consultant|4
A Funny Thing Happened on the Way to Thor’s Hammer|4
The Avengers|143|0
Item 47|12
Iron Man 3|130
Agent Carter (One-Shot)|15
Thor: The Dark World|112
All Hail the King|14
Captain America: The Winter Soldier|136|1
Guardians of the Galaxy|121
Avengers: Age of Ultron|141|1
Ant-Man|117
Captain America: Civil War|147|1
Doctor Strange|115|1
Guardians of the Galaxy Vol. 2|137
Spider-Man: Homecoming|133
Thor: Ragnarok|130|1
Black Panther|134
Avengers: Infinity War|149|0
Ant-Man and the Wasp|118
Captain Marvel|123
Avengers: Endgame|181|0
Spider-Man: Far From Home|129`],
["Multiverse Saga",2,`WandaVision|350|1
The Falcon and the Winter Soldier|304|1
Loki – Season 1|288|0
Black Widow|134
What If...? S1|297
Shang-Chi and the Legend of the Ten Rings|132|0
Eternals|156
Hawkeye|282
Spider-Man: No Way Home|148|0
Moon Knight|294
Doctor Strange in the Multiverse of Madness|126|0
Ms. Marvel|264
Thor: Love and Thunder|119
I Am Groot S1|25
She-Hulk: Attorney at Law|306
Werewolf by Night|53
Black Panther: Wakanda Forever|161|0
Guardians of the Galaxy Holiday Special|42
Ant-Man and the Wasp: Quantumania|125|1
Guardians of the Galaxy Vol. 3|150
Secret Invasion|282
I Am Groot S2|25
Loki – Season 2|288|0
The Marvels|105|1
What If...? S2|297
Echo|220
Deadpool & Wolverine|128|0
Agatha All Along|351|1
What If...? S3|264
Your Friendly Neighborhood Spider-Man S1|300
Captain America: Brave New World|118|0
Daredevil: Born Again S1|459|1
Thunderbolts*|127|0
Ironheart|306
The Fantastic Four: First Steps|115|0
Eyes of Wakanda|124
Marvel Zombies|136
Wonder Man|248
Daredevil: Born Again S2|408|1
The Punisher: One Last Kill|60|1
Spider-Man: Brand New Day|135|1
VisionQuest|416|1`],
["Defenders Saga",2,`Daredevil S1|690|1
Jessica Jones S1|690
Daredevil S2|710|1
Luke Cage S1|680
Iron Fist S1|690
The Defenders|375|1
The Punisher S1|650|1
Jessica Jones S2|715
Luke Cage S2|676
Iron Fist S2|480
Daredevil S3|715|1
The Punisher S2|670
Jessica Jones S3|715`],
["Marvel Television",4,`Agent Carter S1|344
Agent Carter S2|430
Agents of SHIELD S1|990
Agents of SHIELD S2|990
Agents of SHIELD S3|990
Agents of SHIELD S4|990
Agents of SHIELD S5|990
Agents of SHIELD S6|585
Agents of SHIELD S7|585
Agents of SHIELD: Slingshot|30
Inhumans|344
Runaways S1|500
Runaways S2|650
Runaways S3|500
Cloak & Dagger S1|450
Cloak & Dagger S2|450
Legion S1|400
Legion S2|550
Legion S3|400
The Gifted S1|520
The Gifted S2|800
Helstrom|500`],
["X-Men Universe",3,`X-Men|104|0
X2: X-Men United|134|0
X-Men: The Last Stand|104|1
X-Men Origins: Wolverine|107
X-Men: First Class|132|1
The Wolverine|126
X-Men: Days of Future Past|132|1
Deadpool|108|1
X-Men: Apocalypse|144
Logan|137|1
Deadpool 2|119|1
Dark Phoenix|114
The New Mutants|94
X-Men ’97 S1|330|1
X-Men ’97 S2|330|1`],
["Spider-Man Universe",3,`Spider-Man (2002)|121|1
Spider-Man 2|127|1
Spider-Man 3|139|1
The Amazing Spider-Man|136|1
The Amazing Spider-Man 2|142|1
Venom|112
Spider-Man: Into the Spider-Verse|117
Venom: Let There Be Carnage|97
Morbius|104
Spider-Man: Across the Spider-Verse|140
Madame Web|116
Venom: The Last Dance|109
Kraven the Hunter|127`],
["Fantastic Four",3,`Fantastic Four (2005)|106|1
Fantastic Four: Rise of the Silver Surfer|92|1
Fantastic Four (2015)|100`],
["Legacy Films",4,`Blade|120
Blade II|117
Blade: Trinity|113
Daredevil (2003)|103
Elektra|97
Hulk (2003)|138
The Punisher (2004)|124
Ghost Rider|114
Punisher: War Zone|103
Ghost Rider: Spirit of Vengeance|96`]];
  const titles=groups.flatMap(([g,p,s])=>s.split("\n").map(line=>{const [t,m,q]=line.split("|");return {t,g,m:Number(m),p:q===undefined?p:Number(q)};}));
  // Appended after the groups so existing title order and ids stay unchanged.
  titles.push({t:"Avengers: Doomsday",g:"Multiverse Saga",m:151,p:0});
  const counts={"WandaVision":9,"The Falcon and the Winter Soldier":6,"Loki – Season 1":6,"What If...? S1":9,"Hawkeye":6,"Moon Knight":6,"Ms. Marvel":6,"I Am Groot S1":5,"She-Hulk: Attorney at Law":9,"Secret Invasion":6,"I Am Groot S2":5,"Loki – Season 2":6,"What If...? S2":9,"Echo":5,"Agatha All Along":9,"What If...? S3":8,"Your Friendly Neighborhood Spider-Man S1":10,"Daredevil: Born Again S1":9,"Ironheart":6,"Eyes of Wakanda":4,"Marvel Zombies":4,"Wonder Man":8,"Daredevil: Born Again S2":8,"VisionQuest":8,"Daredevil S1":13,"Jessica Jones S1":13,"Daredevil S2":13,"Luke Cage S1":13,"Iron Fist S1":13,"The Defenders":8,"The Punisher S1":13,"Jessica Jones S2":13,"Luke Cage S2":13,"Iron Fist S2":10,"Daredevil S3":13,"The Punisher S2":13,"Jessica Jones S3":13,"Agent Carter S1":8,"Agent Carter S2":10,"Agents of SHIELD S1":22,"Agents of SHIELD S2":22,"Agents of SHIELD S3":22,"Agents of SHIELD S4":22,"Agents of SHIELD S5":22,"Agents of SHIELD S6":13,"Agents of SHIELD S7":13,"Agents of SHIELD: Slingshot":6,"Inhumans":8,"Runaways S1":10,"Runaways S2":13,"Runaways S3":10,"Cloak & Dagger S1":10,"Cloak & Dagger S2":10,"Legion S1":8,"Legion S2":11,"Legion S3":8,"The Gifted S1":13,"The Gifted S2":16,"Helstrom":10,"X-Men ’97 S1":10,"X-Men ’97 S2":9};
  titles.forEach((x,i)=>{x.id=i;x.n=counts[x.t]||0;});
  const shorts=new Set(["The Consultant","A Funny Thing Happened on the Way to Thor’s Hammer","Item 47","Agent Carter (One-Shot)","All Hail the King","Werewolf by Night","Guardians of the Galaxy Holiday Special","The Punisher: One Last Kill"]);

  if(new Set(titles.map(x=>x.t)).size!==titles.length||titles.some(x=>!Number.isFinite(x.m)||x.m<=0))throw Error("Invalid catalog");
  if(ctx.testCatalog)return {count:titles.length,minutes:titles.reduce((a,x)=>a+x.m,0),essentials:titles.filter(x=>x.p===0).reduce((a,x)=>a+x.m,0)};
  const defaults={group:"All",priority:-1,status:"All",sort:"Smart viewing order",search:"",kind:""};
  const saved=Keychain.contains(KEY)?JSON.parse(Keychain.get(KEY)):{};
  let watchlist=Array.isArray(saved.watchlist)?saved.watchlist.filter(title=>typeof title==="string"):[];
  let recentPlays=Array.isArray(saved.recentPlays)?saved.recentPlays.filter(entry=>entry&&typeof entry.title==="string").slice(0,40):[];
  let hiddenContinue=Array.isArray(saved.hiddenContinue)?saved.hiddenContinue:[];
  let playerPreferences={...(saved.playerPreferences||{})};
  let updateInfo={...(saved.updateInfo||{})};
  if(updateInfo.version!=="8.5.0"){
    updateInfo.version="8.5.0";
    updateInfo.firstOpened=new Date().toISOString();
  }
  let progress={...(saved.progress||{})}, episodes={...(saved.episodes||{})}, committed={...progress}, committedEpisodes=JSON.parse(JSON.stringify(episodes));
  const TMDB_KEY="marvel-tmdb-read-token-v1";
  const metadata={...(saved.metadata||{})},metadataFailures={...(saved.metadataFailures||{})};
  const originalBasis={};
  for(const x of titles){originalBasis[x.t]={m:x.m,n:x.n};const md=metadata[x.t];if(md&&Number.isFinite(md.runtime)&&md.runtime>0){x.m=md.runtime;if(Array.isArray(md.episodes)&&md.episodes.length&&md.episodes.every(e=>Number.isFinite(e.minutes)&&e.minutes>0)){x.n=md.episodes.length;}}}
  let filters={...defaults,...saved.filters},history=Array.isArray(saved.history)?saved.history:[],redoHistory=Array.isArray(saved.redoHistory)?saved.redoHistory:[];
  if(!saved.theme&&filters.sort==="Priority + viewing order")filters.sort="Smart viewing order";
  let dailyBudget=Math.max(0,Math.min(1440,Math.round(Number(saved.dailyBudget)||0))),widgetPosters=saved.widgetPosters!==false,autoMetadataRefresh=saved.autoMetadataRefresh===true;
  let interfaceMode=saved.interfaceMode==="classic"?"classic":"modern";
  let theme=saved.theme||"Doctor Doom",autoBackup=saved.autoBackup!==false,backupStatus=saved.lastBackupStatus||"Not run yet",showFilters=false;
  const themes={
    "Doctor Doom":{accent:"#8AE1A5",silver:"#D4E3DA",bg:["#153C2B","#101F1A","#090F10","#14241D","#090E0D"],panel:"#192C24",track:"#34493F",tag:"LATVERIA // MULTIVERSE PROTOCOL"},
    Avengers:{accent:"#FF4055",silver:"#F5F6FA",bg:["#460C16","#1C0C13","#090C13","#121B2A","#080A10"],panel:"#1B2331",track:"#303746",tag:"EARTH-616 // MULTIVERSE PROTOCOL"},
    TVA:{accent:"#FFB55F",silver:"#E9D7BF",bg:["#412718","#241911","#100F0D","#271C13","#100E0B"],panel:"#35281C",track:"#584432",tag:"TVA // SACRED TIMELINE"},
    JARVIS:{accent:"#61B9FF",silver:"#DCEBFA",bg:["#103454","#11253B","#080F1A","#12283C","#080E16"],panel:"#192C42",track:"#304961",tag:"STARK // MULTIVERSE SYSTEMS"}
  };
  if(!themes[theme])theme="Doctor Doom";
  let T=themes[theme];
  function applyTheme(){T=themes[theme];C.panel=T.panel;C.track=T.track;C.white=T.silver;}
  applyTheme();
  function allocations(x){const md=metadata[x.t];if(x.n&&md&&Array.isArray(md.episodes)&&md.episodes.length===x.n&&md.episodes.every(e=>e.minutes>0)&&md.episodes.reduce((a,e)=>a+e.minutes,0)===x.m)return md.episodes.map(e=>e.minutes);return Array.from({length:x.n},(_,i)=>Math.floor(x.m/x.n)+(i<x.m%x.n?1:0));}
  const watched=x=>Math.max(0,Math.min(x.m,Number(progress[x.t])||0)),completed=x=>watched(x)>=x.m;
  function epState(x){const limits=allocations(x), stored=episodes[x.t];if(Array.isArray(stored)&&stored.length===x.n&&stored.every((v,i)=>Number.isFinite(v)&&v>=0&&v<=limits[i])&&stored.reduce((a,b)=>a+b,0)===watched(x))return stored.slice();let left=watched(x);return limits.map(m=>{const v=Math.min(left,m);left-=v;return v;});}
  function epCount(x){return x.n?epState(x).filter((v,i)=>v===allocations(x)[i]).length:0;}
  function normalize(){for(const x of titles){if(!x.n||!episodes[x.t])continue;const a=epState(x);if(a.reduce((s,v)=>s+v,0)===watched(x))episodes[x.t]=a;else delete episodes[x.t];}}
  function backupFile(){const payload=backup();let localOK=false;try{const fm=FileManager.local(),dir=fm.joinPath(fm.documentsDirectory(),"MarvelTrackerBackups");if(!fm.fileExists(dir))fm.createDirectory(dir,true);fm.writeString(fm.joinPath(dir,"latest.json"),payload);localOK=true;}catch(e){console.log(String(e));}if(!autoBackup){backupStatus=localOK?"Local copy saved; iCloud off":"Local backup failed";return;}try{const fm=FileManager.iCloud(),dir=fm.joinPath(fm.documentsDirectory(),"MarvelTrackerBackups");if(!fm.fileExists(dir))fm.createDirectory(dir,true);fm.writeString(fm.joinPath(dir,"latest.json"),payload);backupStatus="iCloud copy written";}catch(e){backupStatus=localOK?"Local backup saved; iCloud unavailable":"Backup failed";console.log(String(e));}}
  let deferBackup=false,backupDirty=false;
  function save(record=true,forceBackup=false){
    normalize();
    const changes={},epChanges={};for(const k of new Set([...Object.keys(committed),...Object.keys(progress),...Object.keys(committedEpisodes),...Object.keys(episodes)])){const before=Number(committed[k])||0,after=Number(progress[k])||0;if(before!==after||JSON.stringify(committedEpisodes[k]||null)!==JSON.stringify(episodes[k]||null)){changes[k]=before;epChanges[k]=committedEpisodes[k]||null;}}
    const changed=Object.keys(changes).length>0;
    if(record&&changed){history.push({changes,epChanges,date:new Date().toISOString()});history=history.slice(-30);redoHistory=[];}
    Keychain.set(KEY,JSON.stringify({ ...saved,progress,episodes,filters,history,redoHistory,theme,autoBackup,metadata,metadataFailures,dailyBudget,widgetPosters,autoMetadataRefresh,interfaceMode,watchlist,recentPlays,hiddenContinue,playerPreferences,updateInfo,lastBackupStatus:backupStatus}));committed={...progress};committedEpisodes=JSON.parse(JSON.stringify(episodes));
    if(changed||forceBackup){if(deferBackup){backupDirty=true;}else{backupFile();Keychain.set(KEY,JSON.stringify({...saved,progress,episodes,filters,history,redoHistory,theme,autoBackup,metadata,metadataFailures,dailyBudget,widgetPosters,autoMetadataRefresh,interfaceMode,watchlist,recentPlays,hiddenContinue,playerPreferences,updateInfo,lastBackupStatus:backupStatus}));}}
  }
  function setMinutes(x,m){const v=Math.max(0,Math.min(x.m,Math.round(Number(m)||0)));if(v)progress[x.t]=v;else delete progress[x.t];delete episodes[x.t];save();}
  function setEpisodeMinutes(x,index,minutes){
    const values=epState(x);
    values[index]=minutes;
    episodes[x.t]=values;
    const total=values.reduce((sum,value)=>sum+value,0);
    if(total)progress[x.t]=total;
    else delete progress[x.t];
    save();
  }
  function setEpisode(x,i){
    const limit=allocations(x)[i];
    setEpisodeMinutes(x,i,epState(x)[i]===limit?0:limit);
  }
  function reverse(from,to){if(!from.length)return;const h=from.pop(),changes={},epChanges={};for(const [k,v] of Object.entries(h.changes||{})){changes[k]=Number(progress[k])||0;epChanges[k]=episodes[k]||null;if(v>0)progress[k]=v;else delete progress[k];if(h.epChanges&&Array.isArray(h.epChanges[k]))episodes[k]=h.epChanges[k];else delete episodes[k];}to.push({changes,epChanges,date:new Date().toISOString()});save(false);}
  function undo(){reverse(history,redoHistory);}
  function redo(){reverse(redoHistory,history);}
  function stats(list){const total=list.reduce((s,x)=>s+x.m,0),seen=list.reduce((s,x)=>s+watched(x),0);return {total,seen,left:total-seen,ratio:total?seen/total:0,percent:total?Math.round(seen/total*100):0,count:list.filter(completed).length,length:list.length};}
  const hours=m=>(m/60).toFixed(1).replace(/\.0$/,"")+"h";
  function duration(m){m=Math.max(0,Math.round(m));return m>=60?Math.floor(m/60)+"h "+m%60+"m":m+"m";}
  const order=["X-Men Universe","Spider-Man Universe","Fantastic Four","Infinity Saga","Defenders Saga","Multiverse Saga","Marvel Television","Legacy Films"];
  const sequence=(a,b)=>order.indexOf(a.g)-order.indexOf(b.g)||a.id-b.id;
  const essentials=titles.filter(x=>x.p===0),recommended=titles.filter(x=>x.p===1),mcu=titles.filter(x=>x.p===2&&["Infinity Saga","Multiverse Saga","Defenders Saga"].includes(x.g));
  const dependencies={"Avengers: Doomsday":["Avengers: Endgame","Loki – Season 2","Deadpool & Wolverine","Captain America: Brave New World","Thunderbolts*","The Fantastic Four: First Steps"],"X2: X-Men United":["X-Men"],"X-Men: The Last Stand":["X2: X-Men United"],"X-Men: Days of Future Past":["X-Men: First Class","X-Men: The Last Stand"],"X-Men: Apocalypse":["X-Men: Days of Future Past"],"Dark Phoenix":["X-Men: Apocalypse"],"Deadpool 2":["Deadpool"],"Logan":["The Wolverine"],"Deadpool & Wolverine":["Deadpool 2","Logan","Loki – Season 2"],"Spider-Man 2":["Spider-Man (2002)"],"Spider-Man 3":["Spider-Man 2"],"The Amazing Spider-Man 2":["The Amazing Spider-Man"],"Spider-Man: Across the Spider-Verse":["Spider-Man: Into the Spider-Verse"],"Venom: Let There Be Carnage":["Venom"],"Venom: The Last Dance":["Venom: Let There Be Carnage"],"Fantastic Four: Rise of the Silver Surfer":["Fantastic Four (2005)"],"Iron Man 2":["Iron Man"],"Iron Man 3":["The Avengers"],"Thor: The Dark World":["Thor","The Avengers"],"Captain America: The Winter Soldier":["Captain America: The First Avenger","The Avengers"],"Avengers: Age of Ultron":["The Avengers","Captain America: The Winter Soldier"],"Captain America: Civil War":["Avengers: Age of Ultron"],"Thor: Ragnarok":["Thor: The Dark World","Avengers: Age of Ultron"],"Guardians of the Galaxy Vol. 2":["Guardians of the Galaxy"],"Avengers: Infinity War":["Captain America: Civil War","Thor: Ragnarok","Guardians of the Galaxy Vol. 2","Doctor Strange","Black Panther"],"Avengers: Endgame":["Avengers: Infinity War","Ant-Man and the Wasp","Captain Marvel"],"Ant-Man and the Wasp":["Ant-Man","Captain America: Civil War"],"Spider-Man: Homecoming":["Captain America: Civil War"],"Spider-Man: Far From Home":["Spider-Man: Homecoming","Avengers: Endgame"],"Loki – Season 1":["Avengers: Endgame"],"Loki – Season 2":["Loki – Season 1"],"WandaVision":["Avengers: Endgame"],"The Falcon and the Winter Soldier":["Avengers: Endgame"],"Doctor Strange in the Multiverse of Madness":["Doctor Strange","WandaVision","Spider-Man: No Way Home"],"Spider-Man: No Way Home":["Spider-Man: Far From Home","Spider-Man 3","The Amazing Spider-Man 2"],"Black Panther: Wakanda Forever":["Black Panther","Avengers: Endgame"],"Captain America: Brave New World":["The Falcon and the Winter Soldier","The Incredible Hulk"],"Thunderbolts*":["Black Widow","The Falcon and the Winter Soldier","Captain America: Brave New World"],"Agatha All Along":["WandaVision"],"VisionQuest":["WandaVision","Agatha All Along"],"The Marvels":["Captain Marvel","Ms. Marvel","WandaVision"],"Ant-Man and the Wasp: Quantumania":["Ant-Man and the Wasp","Avengers: Endgame"],"Guardians of the Galaxy Holiday Special":["Avengers: Endgame","Guardians of the Galaxy Vol. 2"],"Guardians of the Galaxy Vol. 3":["Guardians of the Galaxy Holiday Special"],"Daredevil S2":["Daredevil S1"],"The Defenders":["Daredevil S2","Jessica Jones S1","Luke Cage S1","Iron Fist S1"],"Daredevil S3":["The Defenders"],"The Punisher S1":["Daredevil S2"],"The Punisher S2":["The Punisher S1"],"Daredevil: Born Again S1":["Daredevil S3","The Punisher S2"],"Daredevil: Born Again S2":["Daredevil: Born Again S1"],"The Punisher: One Last Kill":["Daredevil: Born Again S1"],"Spider-Man: Brand New Day":["Spider-Man: No Way Home"],"X-Men ’97 S2":["X-Men ’97 S1"]};
  const byName=new Map(titles.map(x=>[x.t,x]));
  function missing(x){return (dependencies[x.t]||[]).map(t=>byName.get(t)).filter(y=>y&&!completed(y));}
  function smart(a,b){return Number(missing(a).length>0)-Number(missing(b).length>0)||Number(watched(b)>0)-Number(watched(a)>0)||a.p-b.p||sequence(a,b);}
  function upcoming(list,n){return list.filter(x=>!completed(x)).sort(smart).slice(0,n);}
  const films=mcu.filter(x=>!x.n&&!shorts.has(x.t)),series=titles.filter(x=>x.n&&x.p>=2);
  function route(targets){const result=[],seen=new Set(),visiting=new Set();function visit(x){if(!x||completed(x)||seen.has(x.t)||visiting.has(x.t))return;visiting.add(x.t);for(const name of dependencies[x.t]||[])visit(byName.get(name));visiting.delete(x.t);seen.add(x.t);result.push(x);}targets.slice().sort(sequence).forEach(visit);return result;}
  function dailyPlan(){const list=route(essentials),days=Math.max(1,Math.ceil((new Date(RELEASE)-new Date())/86400000)),minutes=stats(list).left,required=Math.ceil(minutes/days),target=dailyBudget||required;let day=1,left=target,lines=["Includes selected storyline prerequisites, not just essentials.","Remaining: "+duration(minutes)+" • Required: "+duration(required)+"/day","Your plan: "+duration(target)+"/day • "+Math.ceil(minutes/Math.max(1,target))+" viewing days",dailyBudget&&dailyBudget<required?"Warning: your budget will not finish by the deadline.":"On pace for the deadline.",""];if(!minutes)return "Secret Wars ready!";for(const x of list){let rem=x.m-watched(x);while(rem>0){if(left<=0){day++;left=target;}const use=Math.min(rem,left);lines.push("Day "+day+" · "+x.t+" — "+duration(use));rem-=use;left-=use;}}return lines.join("\n");}

  const action=ctx.action;
  if(action&&action.id==="undo")undo();
  if(action&&action.id==="redo")redo();
  if(action&&String(action.id).startsWith("complete:")){const x=titles.find(x=>x.t===String(action.id).slice(9));if(x&&!completed(x))setMinutes(x,x.m);}
  async function choose(title,options){const a=new Alert();a.title=title;options.forEach(x=>a.addAction(x));a.addCancelAction("Cancel");return await a.presentSheet();}
  async function confirm(title,message,button="Confirm"){const a=new Alert();a.title=title;a.message=message;a.addDestructiveAction(button);a.addCancelAction("Cancel");return await a.presentAlert()===0;}
  async function edit(x){const a=new Alert();a.title=x.t;a.message="Runtime: "+duration(x.m)+"\nEnter total watched minutes.";a.addTextField("Minutes",String(watched(x)));a.addAction("Save");a.addAction("Complete");a.addDestructiveAction("Reset");a.addCancelAction("Cancel");const r=await a.presentAlert();if(r===0){const raw=a.textFieldValue(0);const n=Number(raw);if(raw.trim()!==""&&Number.isFinite(n))setMinutes(x,n);}else if(r===1)setMinutes(x,x.m);else if(r===2)setMinutes(x,0);}
  async function episodeEditor(x){
    const t=new UITable();t.showSeparators=true;
    function build(){t.removeAllRows();const head=new UITableRow();head.isHeader=true;head.height=54;head.addText(x.t,epCount(x)+"/"+x.n+" episodes • "+duration(watched(x))+" watched");t.addRow(head);
      function row(label,sub,fn){const r=new UITableRow();r.height=46;r.dismissOnSelect=false;r.addText(label,sub);r.onSelect=async()=>{await fn();build();t.reload();};t.addRow(r);}
      row("TMDB details","Poster, year, rating and UAE watch providers",()=>details(x));
      row("Mark full season watched","Complete all episodes",()=>setMinutes(x,x.m));
      row("Edit watched minutes","Existing partial minutes are mapped in sequence",()=>edit(x));
      row("Reset season","Remove progress",async()=>{if(await confirm("Reset season?","Remove this season's progress.","Reset"))setMinutes(x,0);});
      const a=epState(x),lim=allocations(x);a.forEach((v,i)=>row((v===lim[i]?"✓ ":v>0?"◐ ":"○ ")+"Episode "+(i+1)+(metadata[x.t]&&metadata[x.t].episodes&&metadata[x.t].episodes[i]?" • "+metadata[x.t].episodes[i].name:""),duration(v)+" / "+(metadata[x.t]&&metadata[x.t].episodes?"":"~")+duration(lim[i]),()=>setEpisode(x,i)));
    }build();await t.present();
  }
  function backup(){return JSON.stringify({format:"MarvelMultiverseBackup",version:2,exportedAt:new Date().toISOString(),progress,episodes,runtimeBasis:Object.fromEntries(titles.map(x=>[x.t,{m:x.m,limits:allocations(x)}])),statistics:{completed:stats(titles).count,totalTitles:titles.length,minutesWatched:stats(titles).seen}},null,2);}
  async function exportProgress(){const n=await choose("Export progress",["Save JSON to Files","Copy JSON","Copy readable history","Save CSV to Files"]);const date=new Date().toISOString().slice(0,10);if(n===0)await DocumentPicker.exportString(backup(),"Marvel-Backup-"+date+".json");if(n===1)Pasteboard.copyString(backup());if(n===2)Pasteboard.copyString("MARVEL WATCH HISTORY\n"+titles.map(x=>(completed(x)?"✓":watched(x)?"◐":"○")+" "+x.t+" — "+watched(x)+"/"+x.m+" min").join("\n"));if(n===3){const rows=[["Title","Universe","Priority","Runtime","Watched","Remaining","Completed"],...titles.map(x=>[x.t,x.g,labels[x.p],x.m,watched(x),x.m-watched(x),completed(x)?"Yes":"No"])];await DocumentPicker.exportString(rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n"),"Marvel-Progress-"+date+".csv");}}
  async function restore(){const n=await choose("Restore backup",["Files","Clipboard","Latest automatic backup"]);if(n<0)return;try{let raw;if(n===0){const p=await DocumentPicker.open(["public.json","public.plain-text"]);if(!p||!p.length)return;raw=FileManager.local().readString(p[0]);}else if(n===1){raw=Pasteboard.pasteString();}else{try{const fm=FileManager.iCloud(),p=fm.joinPath(fm.joinPath(fm.documentsDirectory(),"MarvelTrackerBackups"),"latest.json");if(!fm.fileExists(p))throw Error("No cloud copy");await fm.downloadFileFromiCloud(p);raw=fm.readString(p);}catch(e){const fm=FileManager.local();raw=fm.readString(fm.joinPath(fm.joinPath(fm.documentsDirectory(),"MarvelTrackerBackups"),"latest.json"));}}const data=JSON.parse(raw);if(data.format!=="MarvelMultiverseBackup"||!data.progress||typeof data.progress!=="object"||Array.isArray(data.progress))throw Error("Invalid backup");const restored={};let matched=0;for(const x of titles){if(!Object.prototype.hasOwnProperty.call(data.progress,x.t))continue;matched++;const v=Number(data.progress[x.t]);if(!Number.isFinite(v)||v<0)throw Error("Invalid runtime");const basis=data.runtimeBasis&&data.runtimeBasis[x.t];const oldM=basis&&basis.m>0?basis.m:originalBasis[x.t].m;if(v>0)restored[x.t]=v>=oldM?x.m:Math.min(x.m-1,Math.round(v));}if(Object.keys(data.progress).length&&!matched)throw Error("No matching titles");const choice=await choose("Restore "+Object.keys(restored).length+" titles",["Merge (keep highest minutes)","Replace current progress"]);if(choice===0||choice===1){if(choice===1){progress={};episodes={};}for(const [k,v] of Object.entries(restored)){if(choice===1||v>=(Number(progress[k])||0)){progress[k]=v;delete episodes[k];if(data.episodes&&Array.isArray(data.episodes[k])){const x=titles.find(x=>x.t===k),old=data.runtimeBasis&&data.runtimeBasis[k];if(x&&old&&JSON.stringify(old.limits)===JSON.stringify(allocations(x)))episodes[k]=data.episodes[k];}}}save();}}catch(e){const a=new Alert();a.title="Import unsuccessful";a.message=String(e);a.addAction("OK");await a.presentAlert();}}
  function getList(){const list=titles.filter(x=>(!filters.kind||(filters.kind==="Series"&&x.n)||(filters.kind==="Movies"&&!x.n&&!shorts.has(x.t)&&["Infinity Saga","Multiverse Saga"].includes(x.g)))&&(filters.group==="All"||x.g===filters.group)&&(filters.priority<0||x.p===filters.priority)&&(!filters.search||x.t.toLowerCase().includes(filters.search.toLowerCase()))&&(filters.status==="All"||filters.status==="Unfinished"&&!completed(x)||filters.status==="Completed"&&completed(x)||filters.status==="In progress"&&watched(x)>0&&!completed(x)||filters.status==="Not started"&&!watched(x)));switch(filters.sort){case "Smart viewing order":return list.sort(smart);case "Universe viewing order":return list.sort(sequence);case "Shortest remaining":return list.sort((a,b)=>a.m-watched(a)-b.m+watched(b));case "Longest remaining":return list.sort((a,b)=>b.m-watched(b)-a.m+watched(a));case "Alphabetical":return list.sort((a,b)=>a.t.localeCompare(b.t));case "Continue watching":return list.sort((a,b)=>watched(b)/b.m-watched(a)/a.m);default:return list.sort((a,b)=>a.p-b.p||sequence(a,b));}}

  // TMDB application-level read access. Never place a token in source or backups.
  const aliases={"Avengers: Age of Ultron":"Avengers: Age of Ultron","X2: X-Men United":"X2","Thunderbolts*":"Thunderbolts*","Agent Carter (One-Shot)":"Marvel One-Shot: Agent Carter","The Consultant":"Marvel One-Shot: The Consultant","A Funny Thing Happened on the Way to Thor’s Hammer":"Marvel One-Shot: A Funny Thing Happened on the Way to Thor's Hammer","Item 47":"Marvel One-Shot: Item 47","All Hail the King":"Marvel One-Shot: All Hail the King","Agents of SHIELD":"Marvel's Agents of S.H.I.E.L.D.","Agents of SHIELD: Slingshot":"Marvel's Agents of S.H.I.E.L.D.: Slingshot","The Punisher: One Last Kill":"The Punisher: One Last Kill"};
  const yearHints={"Avengers: Doomsday":2026,"X-Men":2000,"X2: X-Men United":2003,"The Avengers":2012,"Fantastic Four: Rise of the Silver Surfer":2007,"The Incredible Hulk":2008,"Blade":1998,"Elektra":2005,"Daredevil":2015,"The Punisher":2017,"Jessica Jones":2015,"Luke Cage":2016,"Iron Fist":2017,"The Defenders":2017,"Agent Carter":2015,"Legion":2017,"The Gifted":2017,"Loki":2021,"Spider-Man 2":2004,"Spider-Man 3":2007,"Iron Man":2008,"Thor":2011,"Black Panther":2018,"The Wolverine":2013,"Logan":2017,"VisionQuest":2026};
  const norm=v=>String(v||"").toLowerCase().replace(/[^a-z0-9]/g,"").replace(/^marvels/,"").replace(/^marveloneshot/,"");
  function spec(x){let q=x.t,season=1,year=0;const sm=q.match(/(?:\s+[–-]\s+Season\s+|\s+S)(\d+)$/i);if(sm){season=Number(sm[1]);q=q.slice(0,sm.index);}const ym=q.match(/\s+\((\d{4})\)$/);if(ym){year=Number(ym[1]);q=q.slice(0,ym.index);}year=year||yearHints[q]||0;return {q:aliases[x.t]||aliases[q]||q,season,year,type:x.n?"tv":"movie"};}
  async function api(path,token){token=token|| (Keychain.contains(TMDB_KEY)?Keychain.get(TMDB_KEY):"");if(!token)throw Error("Set your TMDB credential first.");const isKey=/^[a-f0-9]{32}$/i.test(token);const url="https://api.themoviedb.org/3"+path+(isKey?(path.includes("?")?"&":"?")+"api_key="+encodeURIComponent(token):"");const r=new Request(url);r.timeoutInterval=12;r.headers=isKey?{accept:"application/json"}:{accept:"application/json",Authorization:"Bearer "+token};let d;try{d=await r.loadJSON();}catch(e){throw Error("TMDB request failed. Check connection or credential.");}const code=r.response.statusCode;if(code!==200)throw Error("TMDB HTTP "+code+(code===401?" — check your credential":code===429?" — try again later":""));return d;}
  async function msg(title,message){const a=new Alert();a.title=title;a.message=message;a.addAction("OK");await a.presentAlert();}
  async function tmdbCredits(){try{const view=new WebView();await view.loadHTML('<html><meta name="viewport" content="width=device-width, initial-scale=1"><body style="background:#111820;color:#e9f4ef;font:17px -apple-system;padding:24px"><h1>Credits</h1><a href="https://www.themoviedb.org"><img width="125" alt="TMDB" src="https://www.themoviedb.org/assets/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg"></a><p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p><p>Watch provider data is powered by JustWatch.</p><p>Movie and series details are cached locally. Availability can change.</p></body></html>');await view.present();}catch(e){await msg("Credits","This product uses the TMDB API but is not endorsed or certified by TMDB. Watch provider data is powered by JustWatch.");}}
  async function configureTMDB(){const a=new Alert();a.title="TMDB API credential";a.message="Paste your API Read Access Token (recommended), or v3 API key. Saved only in this phone's Keychain, never exported.";a.addSecureTextField("Read access token or v3 key","");a.addAction("Connect");a.addAction("Open TMDB settings");a.addDestructiveAction("Disconnect");a.addCancelAction("Cancel");const i=await a.presentAlert();if(i===1){Safari.open("https://www.themoviedb.org/settings/api");return;}if(i===2){if(Keychain.contains(TMDB_KEY))Keychain.remove(TMDB_KEY);return;}if(i!==0)return;const t=a.textFieldValue(0).trim().replace(/^Bearer\s+/i,"");if(!t)return;try{await api("/configuration",t);Keychain.set(TMDB_KEY,t);await msg("Connected","Run Sync TMDB metadata to populate the catalog.");}catch(e){await msg("Not connected",String(e));}}
  function migration(x,newM,newLimits){const oldM=x.m,oldLimits=allocations(x);function convert(v,ep){v=Math.max(0,Number(v)||0);if(v>=oldM)return {m:newM,ep:null};if(!v)return {m:0,ep:null};if(Array.isArray(ep)&&oldLimits.length===newLimits.length&&ep.length===oldLimits.length&&ep.reduce((a,b)=>a+b,0)===v){const a=ep.map((n,i)=>n>=oldLimits[i]?newLimits[i]:Math.min(newLimits[i]-1,n));return {m:a.reduce((a,b)=>a+b,0),ep:a};}return {m:Math.min(newM-1,Math.round(v)),ep:null};}function assign(obj,epObj,k,v){if(v.m)obj[k]=v.m;else delete obj[k];if(v.ep)epObj[k]=v.ep;else delete epObj[k];}const k=x.t;assign(progress,episodes,k,convert(progress[k],episodes[k]));assign(committed,committedEpisodes,k,convert(committed[k],committedEpisodes[k]));for(const h of [...history,...redoHistory]){if(!h.changes||!Object.prototype.hasOwnProperty.call(h.changes,k))continue;if(!h.epChanges)h.epChanges={};const c=convert(h.changes[k],h.epChanges[k]);h.changes[k]=c.m;h.epChanges[k]=c.ep;}}
  async function fetchMeta(x,manual=false){const sp=spec(x),old=metadata[x.t];let id=old&&old.id;if(manual||!id){const result=await api("/search/"+sp.type+"?query="+encodeURIComponent(sp.q)+"&language=en-US&include_adult=false");const hits=(result.results||[]).filter(v=>!v.adult);const yr=v=>Number(String(v.release_date||v.first_air_date||"").slice(0,4));const exact=hits.filter(v=>(norm(v.title||v.name)===norm(sp.q)||norm(v.original_title||v.original_name)===norm(sp.q))&&(!sp.year||yr(v)===sp.year));if(manual){const list=(exact.length?exact:hits).slice(0,10);if(!list.length)throw Error("No TMDB results");const i=await choose("Match "+x.t,list.map(v=>(v.title||v.name)+" ("+(yr(v)||"?")+") • #"+v.id));if(i<0)return false;id=list[i].id;}else{if(exact.length!==1)return false;id=exact[0].id;}}
    const d=await api("/"+sp.type+"/"+id+"?language=en-US&append_to_response=watch%2Fproviders");const provider=d["watch/providers"]&&d["watch/providers"].results&&d["watch/providers"].results.AE;let m={id,type:sp.type,season:sp.season,year:Number(String(d.release_date||d.first_air_date||"").slice(0,4))||null,poster:d.poster_path||null,backdrop:d.backdrop_path||null,rating:d.vote_count>0?d.vote_average:null,overview:String(d.overview||"").slice(0,600),providers:provider?{link:provider.link,stream:(provider.flatrate||[]).map(v=>v.provider_name),rent:(provider.rent||[]).map(v=>v.provider_name),buy:(provider.buy||[]).map(v=>v.provider_name)}:null,updated:new Date().toISOString(),runtime:x.m,runtimeVerified:false};
    let limits=allocations(x);
    if(sp.type==="movie"&&Number.isFinite(d.runtime)&&d.runtime>0){m.runtime=d.runtime;m.runtimeVerified=true;}
    if(sp.type==="tv"){const season=await api("/tv/"+id+"/season/"+sp.season+"?language=en-US");m.poster=season.poster_path||m.poster;m.year=Number(String(season.air_date||"").slice(0,4))||m.year;const ep=(season.episodes||[]).slice().sort((a,b)=>a.episode_number-b.episode_number);if(ep.length&&ep.every((e,i)=>e.episode_number===i+1&&Number.isFinite(e.runtime)&&e.runtime>0&&e.air_date&&e.air_date<=new Date().toISOString().slice(0,10))){m.episodes=ep.map(e=>({name:String(e.name||"Episode "+e.episode_number),minutes:e.runtime}));limits=m.episodes.map(e=>e.minutes);m.runtime=limits.reduce((a,b)=>a+b,0);m.runtimeVerified=true;}else if(old&&old.episodes&&old.id===id){m.episodes=old.episodes;m.runtime=old.runtime;m.runtimeVerified=old.runtimeVerified===true;}}
    migration(x,m.runtime,limits);metadata[x.t]=m;delete metadataFailures[x.t];x.m=m.runtime;if(m.episodes)x.n=m.episodes.length;save(false,true);return true;
  }
  function syncCandidates(mode){const pending=titles.filter(x=>!metadata[x.t]&&!metadataFailures[x.t]);if(mode==="essentials")return pending.filter(x=>x.p===0);if(mode==="filtered"){const ids=new Set(getList().map(x=>x.t));return pending.filter(x=>ids.has(x.t));}if(mode==="refresh")return titles.filter(x=>metadata[x.t]).sort((a,b)=>String(metadata[a.t].updated||"").localeCompare(String(metadata[b.t].updated||"")));return pending.sort((a,b)=>a.p-b.p||sequence(a,b));}
  async function syncBatch(list,notify){let ok=0,failed=0,error="",processed=0;deferBackup=true;try{for(const x of list){try{if(await fetchMeta(x)){ok++;}else{failed++;metadataFailures[x.t]="Ambiguous or missing";save(false);}}catch(e){error=String(e);if(/401|403|429|connection|request failed|HTTP 5/.test(error))break;failed++;metadataFailures[x.t]="Needs review";save(false);}processed++;if(notify)await notify(processed,list.length,x.t,ok,failed);}}finally{deferBackup=false;if(backupDirty){backupDirty=false;save(false,true);}else save(false);}return {ok,failed,processed,error};}
  async function syncTMDB(){if(!Keychain.contains(TMDB_KEY)){await configureTMDB();if(!Keychain.contains(TMDB_KEY))return;}const opts=["Sync / resume entire catalog","Secret Wars essentials","Current filtered list","Refresh 20 oldest cached titles","Retry unresolved matches"];const pick=await choose("TMDB metadata",opts);if(pick<0)return;if(pick===4){for(const k of Object.keys(metadataFailures))delete metadataFailures[k];save(false);}const mode=pick===1?"essentials":pick===2?"filtered":pick===3?"refresh":"all",list=syncCandidates(mode);if(mode==="refresh")list.splice(20);if(!list.length){await msg("Nothing to sync",Object.keys(metadata).length+"/"+titles.length+" cached • "+Object.keys(metadataFailures).length+" need manual review.");return;}
    const a=new Alert();a.title="Sync "+list.length+" titles?";a.message="Keep Scriptable open during the sync. Every title is saved as it finishes, so you can close and resume later. Network or rate-limit errors stop the run safely.";a.addAction("Start sync");a.addCancelAction("Cancel");if(await a.presentAlert()!==0)return;
    const result=await syncBatch(list);await msg("TMDB sync",result.ok+" updated • "+result.failed+" need review\n"+Object.keys(metadata).length+"/"+titles.length+" cached\n"+syncCandidates("all").length+" still pending"+(result.error?"\nStopped: "+result.error:"")+"\nRun Sync again to resume if needed.");
  }
  async function details(x){let md=metadata[x.t];if(!md){if(!Keychain.contains(TMDB_KEY)){await configureTMDB();if(!Keychain.contains(TMDB_KEY))return;}if(!await fetchMeta(x,true))return;md=metadata[x.t];}const table=new UITable();table.showSeparators=true;const h=new UITableRow();h.height=160;h.dismissOnSelect=false;if(md.poster&&/^\/[a-z0-9_.-]+$/i.test(md.poster)){try{const fm=FileManager.local(),dir=fm.joinPath(fm.documentsDirectory(),"MarvelTrackerPosters");if(!fm.fileExists(dir))fm.createDirectory(dir,true);const p=fm.joinPath(dir,md.poster.slice(1));let im;if(fm.fileExists(p))im=fm.readImage(p);else{const r=new Request("https://image.tmdb.org/t/p/w185"+md.poster);r.timeoutInterval=8;im=await r.loadImage();fm.writeImage(p,im);}h.addImage(im).widthWeight=27;}catch(e){console.log(String(e));}}h.addText(x.t,(md.year||"Year unknown")+" • "+(md.runtimeVerified?"":"~")+duration(x.m)+(md.rating!=null?" • TMDB "+Number(md.rating).toFixed(1)+"/10":"")).widthWeight=73;table.addRow(h);
    function row(t,sub,fn){const r=new UITableRow();r.height=60;r.dismissOnSelect=false;r.addText(t,sub);if(fn)r.onSelect=fn;table.addRow(r);}
    const p=md.providers;row("UAE streaming — JustWatch",p&&p.stream.length?p.stream.join(", "):"No subscription provider listed",()=>{if(p&&p.link)Safari.open(p.link);});row("Rent / buy — JustWatch",p?[...p.rent,...p.buy].filter((v,i,a)=>a.indexOf(v)===i).join(", ")||"Not listed":"No UAE provider data");row("Synopsis",md.overview||"Not provided",()=>msg(x.t,md.overview||"Not provided"));row("Open TMDB","Details and provider link",()=>Safari.open("https://www.themoviedb.org/"+md.type+"/"+md.id));row("Refresh / correct match","Select the correct film or series",async()=>{await fetchMeta(x,true);await msg("Metadata saved","Close and reopen to see the updated details.");});row("Credits","Metadata and images: TMDB. Provider data: JustWatch.",tmdbCredits);await table.present();
  }

  const posterMemory=new Map();
  async function posterImage(x,allowNetwork=true){const md=metadata[x.t];if(!md||!md.poster||!/^\/[a-z0-9_.-]+$/i.test(md.poster))return null;if(posterMemory.has(md.poster))return posterMemory.get(md.poster);try{const fm=FileManager.local(),dir=fm.joinPath(fm.documentsDirectory(),"MarvelTrackerPosters");if(!fm.fileExists(dir))fm.createDirectory(dir,true);const p=fm.joinPath(dir,md.poster.slice(1));let im;if(fm.fileExists(p))im=fm.readImage(p);else if(allowNetwork){const r=new Request("https://image.tmdb.org/t/p/w185"+md.poster);r.timeoutInterval=5;im=await r.loadImage();fm.writeImage(p,im);}else return null;if(im)posterMemory.set(md.poster,im);return im;}catch(e){return null;}}
  async function titleMenu(x){const options=[completed(x)?"Reset progress":"Mark completed",x.n?"Episodes":"Edit watched minutes","TMDB details"];const i=await choose(x.t,options);if(i===0){if(completed(x)){if(await confirm("Reset title?","Remove progress from "+x.t,"Reset"))setMinutes(x,0);}else setMinutes(x,x.m);}if(i===1){if(x.n)await episodeEditor(x);else await edit(x);}if(i===2){try{await details(x);}catch(e){await msg("TMDB",String(e));}}}
  async function posterLibrary(initial="all"){const table=new UITable();table.showSeparators=true;let tab=initial,page=0,query="",universe="All";const perPage=12;
    const tabs=["all","essentials","recommended","movies","series","continue","completed"];
    const tabNames=["All titles","Essentials","Recommended","Movies","Series","Continue watching","Completed"];
    function selection(){let l=titles.filter(x=>(universe==="All"||x.g===universe)&&(!query||x.t.toLowerCase().includes(query.toLowerCase())));if(tab==="essentials")l=l.filter(x=>x.p===0);if(tab==="recommended")l=l.filter(x=>x.p===1);if(tab==="movies")l=l.filter(x=>!x.n&&!shorts.has(x.t));if(tab==="series")l=l.filter(x=>x.n);if(tab==="continue")l=l.filter(x=>watched(x)>0&&!completed(x));if(tab==="completed")l=l.filter(completed);return l.sort((a,b)=>tab==="all"||tab==="movies"||tab==="series"?sequence(a,b):smart(a,b));}
    function header(t,sub){const r=new UITableRow();r.isHeader=true;r.height=48;r.addText(t,sub);table.addRow(r);}
    function control(t,sub,fn){const r=new UITableRow();r.height=44;r.dismissOnSelect=false;r.addText(t,sub);r.onSelect=async()=>{try{await fn();await build();table.reload();}catch(e){await msg("Library",String(e));}};table.addRow(r);}
    async function build(){table.removeAllRows();const l=selection(),pages=Math.max(1,Math.ceil(l.length/perPage));page=Math.max(0,Math.min(page,pages-1));header("MARVEL // POSTER LIBRARY",l.length+" titles • "+(page+1)+"/"+pages+" pages");
      control("Browse: "+tabNames[tabs.indexOf(tab)],"Choose a collection",async()=>{const i=await choose("Library",tabNames);if(i>=0){tab=tabs[i];page=0;}});
      control("Search",query||"Search movie or series",async()=>{const a=new Alert();a.title="Search library";a.addTextField("Title",query);a.addAction("Search");a.addAction("Clear");a.addCancelAction("Cancel");const i=await a.presentAlert();if(i===0)query=a.textFieldValue(0).trim();if(i===1)query="";page=0;});
      control("Universe: "+universe,"Filter by universe",async()=>{const names=["All",...groups.map(g=>g[0])],i=await choose("Universe",names);if(i>=0){universe=names[i];page=0;}});
      const shown=l.slice(page*perPage,(page+1)*perPage),images=await Promise.all(shown.map(x=>posterImage(x,true)));
      for(let i=0;i<shown.length;i++){const x=shown[i],md=metadata[x.t],r=new UITableRow();r.height=96;r.dismissOnSelect=false;if(images[i]){r.addImage(images[i]).widthWeight=24;}else{const icon=SFSymbol.named(x.n?"tv":"film");r.addImage(icon.image).widthWeight=24;}const c=r.addText((completed(x)?"✓ ":watched(x)>0?"◐ ":"")+x.t,(md&&md.year?md.year+" • ":"")+duration(x.m)+" • "+labels[x.p]+"\n"+(x.n?epCount(x)+"/"+x.n+" episodes":duration(watched(x))+" watched")+(md&&md.rating!=null?" • ★ "+Number(md.rating).toFixed(1):""));c.widthWeight=59;c.titleColor=new Color(completed(x)?C.grey:colors[x.p]);const b=r.addButton(completed(x)?"View":x.n?"Episodes":"✓");b.widthWeight=17;b.dismissOnTap=false;b.onTap=async()=>{try{if(completed(x))await titleMenu(x);else if(x.n)await episodeEditor(x);else setMinutes(x,x.m);await build();table.reload();}catch(e){await msg("Library",String(e));}};r.onSelect=async()=>{await titleMenu(x);await build();table.reload();};table.addRow(r);}
      if(!shown.length)header("No matching titles","Try another filter or search.");
      if(page>0)control("Previous page","Page "+page,()=>{page--;});if(page+1<pages)control("Next page","Page "+(page+2),()=>{page++;});header("TMDB / JustWatch","Metadata and poster images by TMDB");
    }await build();await table.present();}

  const MODERN_HTML="<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\"><meta name=\"color-scheme\" content=\"dark\"><style>\n:root{color-scheme:dark;font:100%/1.45 -apple-system,BlinkMacSystemFont,\"Helvetica Neue\",Arial,sans-serif;--bg:#000;--raised:#1c1c1e;--text:#fff;--muted:#a6a6ad;--border:#38383c;--accent:#8ae1a5;--red:#ff7b80;--gold:#f2cd85;--pad:20px;--title:\"HelveticaNeue-CondensedBlack\",\"Helvetica Neue Condensed Black\",\"AvenirNextCondensed-Heavy\",\"Avenir Next Condensed\",\"Liberation Sans Narrow\",\"Arial Narrow\",sans-serif}\n*{box-sizing:border-box}\nhtml{background:var(--bg);color:var(--text);-webkit-text-size-adjust:100%}\nbody{margin:0;padding:calc(env(safe-area-inset-top) + 18px) var(--pad) calc(104px + env(safe-area-inset-bottom));-webkit-tap-highlight-color:transparent}\nbutton,input,select{font:inherit;color:inherit}\nbutton{border:0;cursor:pointer;touch-action:manipulation;background:#2c2c2f;border-radius:8px;padding:11px 16px;min-height:44px;font-weight:600;font-size:.9375rem}\nbutton:active{opacity:.65}button:disabled{opacity:.35}\nbutton:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:2px solid var(--text);outline-offset:3px}\ninput,select{width:100%;min-width:0;min-height:48px;border:0;border-radius:8px;background:var(--raised);padding:11px 14px;font-size:1rem}\ninput::placeholder{color:var(--muted)}\nh1,h2,h3,p{margin:0}\n.top h1,.lead,.feature h2,.sheet h2{font-family:var(--title);font-weight:900;letter-spacing:-.01em;line-height:.98;text-wrap:balance}\n.top{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:0 0 22px}.top h1{font-size:2.75rem}\n.lead{font-size:2.5rem}\n.undo{flex:none;width:44px;padding:0;border-radius:50%;font-size:1.25rem}\n.section{font-size:1.25rem;font-weight:700;letter-spacing:-.015em;line-height:1.25;margin:40px 0 14px}\n.muted{color:var(--muted);font-size:.875rem}\n.meta{display:flex;flex-wrap:wrap;gap:2px 14px;color:var(--muted);font-size:.875rem}\n.warn{color:var(--gold)}.danger{color:var(--red);background:transparent}.spacer{height:16px}\n.split{display:flex;align-items:center;justify-content:space-between;gap:14px}\n.watch,.primary{background:#fff;color:#000}\n.plain{background:transparent;color:var(--muted);padding-left:0;padding-right:0}\n.actions{display:flex;gap:10px;flex-wrap:wrap}\n.bar{height:3px;background:#ffffff2e;overflow:hidden;margin:10px 0}.bar i{display:block;height:100%;background:var(--accent)}\n\n.feature{position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-end;min-height:min(76vh,640px);margin:calc(-18px - env(safe-area-inset-top)) calc(-1*var(--pad)) 0;padding:calc(76px + env(safe-area-inset-top)) var(--pad) 8px}\n.feature.noArt{min-height:0}\n.feature>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 20%;z-index:-2}\n.feature:after{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(#0009,#0000 22%,#0000 42%,#000c 74%,#000)}\n.feature h2{font-size:clamp(2.75rem,13.5vw,4.5rem)}\n.feature .meta{color:#e4e4e8;margin:12px 0 0}\n.feature .actions{margin-top:18px}.feature .watch{flex:1;max-width:320px}\n.browse{position:absolute;top:calc(12px + env(safe-area-inset-top));left:var(--pad);right:var(--pad);display:flex;align-items:center;gap:20px}\n.browse button{background:transparent;padding:0;text-shadow:0 1px 8px #000}.browse .undo{margin-left:auto;background:#0008}\n\n.countdown{margin-top:44px}.countdown p{margin-top:10px;max-width:34ch}\n.shelf{display:flex;gap:2px;overflow:auto;scrollbar-width:none;margin:20px calc(-1*var(--pad)) 0;padding:0 var(--pad)}\n.spine{position:relative;flex:none;width:44px;height:172px;padding:0;border-radius:2px;overflow:hidden;background:#3a3a3e}\n.spine img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.spine span{position:absolute;inset:8px 0;writing-mode:vertical-rl;display:flex;align-items:center;font-size:.75rem;line-height:1.1;font-weight:700;overflow:hidden;white-space:nowrap}\n.spine i{position:absolute;top:0;left:0;right:0;background:#0009}.spine:not(:has(img)) span{z-index:1}\n.shelfFoot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px}\n\n.rail{display:grid;grid-auto-flow:column;grid-auto-columns:138px;gap:10px;overflow:auto;scroll-snap-type:x proximity;scroll-padding:0 var(--pad);scrollbar-width:none;margin:0 calc(-1*var(--pad));padding:0 var(--pad)}\n.rail>*{scroll-snap-align:start}\n.resumeRail{grid-auto-columns:min(78vw,330px);gap:14px}\n.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 12px}\n.tile{min-width:0;position:relative}\n.cover{position:relative;display:block;width:100%;aspect-ratio:2/3;overflow:hidden;border-radius:4px;background:#2c2c2f;padding:0}\n.cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.cover .bar{position:absolute;left:0;right:0;bottom:0;height:4px;margin:0;background:#000b}\n.placeholder{position:absolute;inset:0;padding:14px 12px;font-family:var(--title);font-size:1.25rem;font-weight:900;line-height:1.02;text-align:left}\n.tile .placeholder{padding-right:44px}\n.quick{position:absolute;right:2px;top:2px;width:44px;padding:0;background:transparent}\n.quick span{display:grid;place-items:center;width:30px;height:30px;margin:auto;border-radius:50%;background:#000b;font-size:1.125rem;line-height:1}\n.name{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.9375rem;font-weight:600;line-height:1.25;margin:9px 0 2px}\n.tile .meta{font-size:.8125rem}\n.resumeArt{display:block;position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:4px;padding:0;background:#2c2c2f}\n.resumeArt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 22%}\n.resumeArt .bar{position:absolute;left:0;right:0;bottom:0;height:4px;margin:0;background:#000b}\n.resumeCard .actions{gap:18px;margin-top:6px}.resumeCard .actions .watch{padding:9px 16px}\n\n.tabs{display:flex;gap:20px;overflow:auto;scrollbar-width:none;margin:14px calc(-1*var(--pad)) 14px;padding:0 var(--pad)}\n.tabs button{flex:none;background:transparent;border-radius:0;padding:0;color:var(--muted);border-bottom:2px solid transparent}\n.tabs button.on{color:var(--text);border-color:var(--accent)}\n.filters{display:grid;grid-template-columns:1fr 1fr;gap:8px}.filters select:first-child{grid-column:1/-1}.filters select{font-size:.875rem;padding:11px 10px;text-overflow:ellipsis}\n.count{margin:22px 0 14px}\n\n.row{display:flex;align-items:center;gap:14px;text-align:left;width:100%;background:transparent;border-radius:0;padding:14px 0;border-bottom:1px solid var(--border)}\n.row b{display:block;font-size:1rem;font-weight:600}.row .body{flex:1;min-width:0}.row .muted{font-weight:400}\n.row .end{color:var(--muted);font-size:.9375rem;font-weight:400;white-space:nowrap;font-variant-numeric:tabular-nums}\n.row .cover{width:52px;flex:none}.row .bar{margin:9px 0 0}.row.gauge{border:0;padding:11px 0}\n.row+.muted{margin-top:12px}\n.facts{display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;gap:16px;margin:22px 0 14px}.facts dt{color:var(--muted);font-size:.875rem}.facts dd{margin:0;font-size:1.25rem;font-weight:700}\n.day{font-size:.875rem;font-weight:600;color:var(--muted);padding:22px 0 0}\n.miles{display:flex;justify-content:space-between;font-size:1.5rem;font-weight:700;color:#77777e;font-variant-numeric:tabular-nums;margin-bottom:8px}.miles .on{color:var(--accent)}\n\n.nav{position:fixed;bottom:0;left:0;right:0;z-index:10;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));padding:8px 8px calc(6px + env(safe-area-inset-bottom));background:#000000d9;-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px)}\n.nav button{min-width:0;background:transparent;color:#8e8e94;font-size:.6875rem;padding:3px 0;font-weight:500}\n.nav span{display:block;height:25px;margin-bottom:2px}.nav svg{height:24px;width:24px;stroke-width:1.7}.nav button.on{color:#fff}\n\n.dialog{position:fixed;inset:0;z-index:20;display:flex;align-items:flex-end;background:#000b}\n.sheet{position:relative;background:#121213;max-height:92dvh;overflow:auto;overscroll-behavior:contain;border-radius:14px 14px 0 0;width:100%;padding:0 var(--pad) calc(24px + env(safe-area-inset-bottom))}\n.closeBar{position:sticky;top:0;z-index:3;height:0;text-align:right}.closeBar button{margin:12px -8px 0 0;background:#000b;width:44px;padding:0;border-radius:50%}\n.sheetArt{position:relative;height:290px;margin:0 calc(-1*var(--pad)) -64px}\n.sheetArt img{width:100%;height:100%;object-fit:cover;object-position:center 20%}\n.sheetArt:after{content:\"\";position:absolute;inset:0;background:linear-gradient(#0000 35%,#121213)}\n.sheet h2{position:relative;font-size:2.5rem;margin-bottom:10px;padding-right:36px}.sheet .noArtHead{padding-top:28px}\n.sheet .meta{position:relative;z-index:1}\n.sheet .overview{margin:16px 0 0;font-size:.9375rem;color:#d6d6db}\n.sheet .big{width:100%;margin-top:18px}.sheet .big+.actions{margin-top:10px}.sheet .actions button{flex:1 1 auto}\n.sheet .section{margin-top:32px}\n.episodeLine{display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--border)}\n.episode{display:flex;align-items:center;gap:12px;flex:1;min-width:0;text-align:left;padding:12px 0;background:transparent}.episode .mark{font-size:1.25rem;color:var(--accent)}.episode>div{flex:1;min-width:0}.episode .muted{font-weight:400}\n.episodeEdit{background:transparent;color:var(--muted);padding:8px}\ndetails{border-top:1px solid var(--border);margin-top:20px}details+details{margin-top:0}summary{min-height:48px;padding:13px 0;font-weight:600;cursor:pointer}details[open]{padding-bottom:18px}details .section{margin-top:8px}details .actions{margin-top:12px}\n.toast{position:fixed;left:20px;right:20px;bottom:calc(86px + env(safe-area-inset-bottom));z-index:40;padding:14px 16px;border-radius:8px;background:#f2f2f4;color:#000;font-size:.9375rem;font-weight:500}.toast[hidden]{display:none}\n.empty{padding:28px 0;color:var(--muted)}\n.busy button,.busy input,.busy select{pointer-events:none}.busy #app{opacity:.72}\n@media(min-width:650px){:root{--pad:32px}body{max-width:940px;margin:auto}.nav{max-width:940px;margin:auto}.rail{grid-auto-columns:170px}.resumeRail{grid-auto-columns:330px}.grid{grid-template-columns:repeat(4,minmax(0,1fr))}.sheet{max-width:650px;margin:auto auto 0}}\n@media(max-width:350px){:root{--pad:14px}.resumeRail{grid-auto-columns:86vw}}\n@media(prefers-reduced-transparency:reduce){.nav{background:#000;backdrop-filter:none;-webkit-backdrop-filter:none}}\n@media(prefers-contrast:more){:root{--muted:#dedee4;--border:#85858c}}\n</style></head><body><div id=\"app\"><div class=\"top\"><h1>Loading your library</h1></div></div><div id=\"nav\" class=\"nav\"></div><div id=\"modal\"></div><div id=\"toast\" class=\"toast\" hidden></div><script>window.__ready=false;window.__startupError=\"\";window.addEventListener(\"error\",function(e){window.__startupError=String(e.message||\"Page error\");});</script><script>\n(function(){\n\"use strict\";\nlet S=__INITIAL__, tab=\"home\", cat=\"all\", query=\"\", universe=\"all\", status=\"all\", sort=\"smart\", active=null, pending=false, toastTimer;\nconst $=id=>document.getElementById(id), E=v=>String(v??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c])), dur=m=>m>=60?Math.floor(m/60)+\"h \"+m%60+\"m\":m+\"m\", hr=m=>(m/60).toFixed(1).replace(/\\.0$/,\"\")+\"h\", pct=x=>x.m?Math.round(x.w/x.m*100):0, bar=(n,c=\"\")=>'<div class=\"bar\"><i style=\"width:'+Math.max(0,Math.min(100,n))+'%;'+(c?'background:'+c:'')+'\"></i></div>';\nconst priority=[\"Essential\",\"Recommended\",\"MCU\",\"Alternate\",\"Optional\"];\nconst cats=[[\"all\",\"All\"],[\"essentials\",\"Essentials\"],[\"recommended\",\"Recommended\"],[\"movies\",\"Movies\"],[\"series\",\"Series\"],[\"continue\",\"Continue watching\"],[\"my-list\",\"My List\"],[\"completed\",\"Completed\"]];\nfunction lookup(id){return S.items.find(x=>x.id===Number(id))}\nfunction send(action,data={}){if(pending)return;pending=true;document.body.classList.add(\"busy\");toast(\"Saving…\");window.location.href=\"https://marvel-bridge.invalid/action/__BRIDGE__/\"+encodeURIComponent(JSON.stringify({action,...data}));}\n\nwindow.__apply=function(next,message){const oldTop=window.scrollY,modalTop=document.querySelector(\".sheet\")?.scrollTop||0;S=next;pending=false;document.body.classList.remove(\"busy\");render();window.scrollTo(0,oldTop);if(active!==null){showDetail(active);const sh=document.querySelector(\".sheet\");if(sh)sh.scrollTop=modalTop;}toast(message||\"Saved\");};\nwindow.__error=function(message){pending=false;document.body.classList.remove(\"busy\");toast(message||\"Action failed\");};\nfunction toast(msg){clearTimeout(toastTimer);$(\"toast\").hidden=false;$(\"toast\").textContent=msg;toastTimer=setTimeout(()=>$(\"toast\").hidden=true,2400);}\nfunction go(t){document.body.style.overflow=\"\";tab=t;active=null;$(\"modal\").innerHTML=\"\";render();window.scrollTo(0,0);}\nfunction changeCat(c){cat=c;render();}function changeUniverse(v){universe=v;render();}function changeStatus(v){status=v;render();}function changeSort(v){sort=v;render();}\nfunction search(v){query=v;$(\"cards\").innerHTML=libraryCards();}\nconst meta=parts=>'<div class=\"meta\">'+parts.filter(Boolean).map(v=>'<span>'+E(v)+'</span>').join(\"\")+'</div>';\nconst rated=x=>x.rating>0?\"★ \"+Number(x.rating).toFixed(1):null;\nfunction cover(x){return '<div class=\"placeholder\">'+E(x.t)+'</div>'+(x.poster?'<img loading=\"lazy\" referrerpolicy=\"no-referrer\" src=\"'+E(x.poster)+'\" alt=\"\" onerror=\"this.remove()\">':'');}\nfunction tile(x){return '<article class=\"tile\"><button class=\"cover\" onclick=\"showDetail('+x.id+')\" aria-label=\"'+E(x.t)+'\">'+cover(x)+(x.w>0?bar(pct(x)):'')+'</button><button class=\"quick\" aria-label=\"'+(x.listed?'Remove from My List':'Add to My List')+'\" aria-pressed=\"'+x.listed+'\" onclick=\"send(\\'list\\',{id:'+x.id+'})\"><span>'+(x.listed?'✓':'+')+'</span></button><div class=\"name\" onclick=\"showDetail('+x.id+')\">'+E(x.t)+'</div>'+meta([x.done?\"Watched\":x.n?x.epDone+\" of \"+x.n+\" episodes\":dur(x.m),x.year,rated(x)])+'</article>';}\nfunction resumeCard(x){\n  const episode=x.mediaType===\"tv\"?nextEpisode(x):null;\n  const position=episode?x.episodes[episode-1]?.w||0:x.w;\n  const status=position>0?dur(position)+' watched':episode?'Ready to watch':'Player opened';\n  const art=x.backdrop||x.poster;\n  return '<article class=\"resumeCard\"><button class=\"resumeArt\" aria-label=\"Details for '+E(x.t)+'\" onclick=\"showDetail('+x.id+')\"><div class=\"placeholder\">'+E(x.t)+'</div>'+(art?'<img src=\"'+E(art)+'\" loading=\"lazy\" alt=\"\" onerror=\"this.remove()\">':'')+bar(pct(x))+'</button><div class=\"name\">'+E(x.t)+'</div>'+meta([episode?'Season '+x.season+', episode '+episode:null,status])+'<div class=\"actions\">'+(x.mediaId?'<button class=\"watch\" onclick=\"openPlayer('+x.id+')\">Continue</button>':'')+'<button class=\"plain\" onclick=\"showDetail('+x.id+')\">Update</button><button class=\"plain\" onclick=\"send(\\'hideContinue\\',{id:'+x.id+'})\">Remove</button></div></article>';\n}\nfunction shelf(){\n  const list=S.items.filter(x=>x.p===0).sort((a,b)=>a.order-b.order),done=list.filter(x=>x.done).length;\n  return '<section class=\"countdown\"><h2 class=\"lead\">'+S.days+(S.days===1?' day':' days')+' until Secret Wars</h2><p class=\"muted\">'+(S.essentials.left?hr(S.essentials.left)+' of essentials left. Each spine lights up as you watch it.':'Every essential is watched.')+'</p><div class=\"shelf\" id=\"shelf\" tabindex=\"0\" aria-label=\"Essential titles in universe order\">'+list.map(x=>'<button class=\"spine\" '+(x.done?'':'data-left')+' aria-label=\"'+E(x.t)+', '+(x.done?'watched':pct(x)+'% watched')+'\" onclick=\"showDetail('+x.id+')\"><span>'+E(x.t)+'</span>'+(x.poster?'<img referrerpolicy=\"no-referrer\" src=\"'+E(x.poster)+'\" alt=\"\" onerror=\"this.remove()\">':'')+'<i style=\"height:'+(100-pct(x))+'%\"></i></button>').join(\"\")+'</div><div class=\"shelfFoot\"><span class=\"muted\">'+done+' of '+list.length+' watched</span><button class=\"plain\" onclick=\"go(\\'planner\\')\">View plan</button></div></section>';\n}\nfunction undoButton(){return '<button class=\"undo\" aria-label=\"Undo\" onclick=\"send(\\'undo\\')\" '+(!S.undo?'disabled':'')+'>↶</button>';}\nfunction home(){\n  const essential=S.next.map(lookup).filter(Boolean);\n  const next=essential.length?essential:S.items.filter(y=>!y.done).sort((a,b)=>a.smart-b.smart).slice(0,6);\n  const recent=S.items.filter(x=>x.recent!==null).sort((a,b)=>a.recent.index-b.recent.index);\n  const resume=S.items.filter(canContinue).sort((a,b)=>(a.recent?.index??Infinity)-(b.recent?.index??Infinity)||a.smart-b.smart);\n  const x=resume[0]||next[0];\n  const poster=x?.poster?.replace(\"/w342/\",\"/w780/\")||x?.backdrop;\n  const picks=S.items.filter(y=>!y.done&&y.rating>0&&y.poster).sort((a,b)=>b.rating-a.rating||a.smart-b.smart).slice(0,10);\n  const releases=S.items.filter(y=>!y.done&&y.year&&y.poster).sort((a,b)=>b.year-a.year||a.smart-b.smart).slice(0,10);\n  const links='<div class=\"browse\"><button onclick=\"browse(\\'movies\\')\">Movies</button><button onclick=\"browse(\\'series\\')\">TV</button><button onclick=\"browse(\\'all\\',\\'rating\\')\">Discover</button><button onclick=\"browse(\\'my-list\\')\">My List</button>'+undoButton()+'</div>';\n  const feature='<section class=\"feature'+(poster?'':' noArt')+'\">'+(poster?'<img src=\"'+E(poster)+'\" alt=\"\">':'')+links+(x?'<h2>'+E(x.t)+'</h2>'+meta([x.w>0?dur(x.m-x.w)+\" left\":dur(x.m),x.year,rated(x)])+(x.w>0?bar(pct(x)):'')+'<div class=\"actions\">'+(x.mediaId?'<button class=\"watch\" onclick=\"openPlayer('+x.id+')\">'+(resume.length?'Continue':'Watch')+'</button>':'')+'<button onclick=\"showDetail('+x.id+')\">Details</button></div>':'<h2>Everything watched</h2>')+'</section>';\n  const continuing=resume.length?'<h2 class=\"section\">Continue watching</h2><div class=\"rail resumeRail\" tabindex=\"0\" aria-label=\"Continue watching\">'+resume.slice(0,12).map(resumeCard).join(\"\")+'</div>':'';\n  return feature+continuing+shelf()+rail(\"Up next\",next)+rail(\"My List\",S.items.filter(y=>y.listed))+rail(\"Highly rated\",picks)+rail(\"Recently opened\",recent.slice(0,12))+rail(\"Recent releases\",releases);\n}\nfunction planDate(day){const d=new Date();d.setDate(d.getDate()+day-1);return day===1?\"Today\":d.toLocaleDateString(undefined,{weekday:\"short\",day:\"numeric\",month:\"short\"});}\nfunction planRows(){\n  const runs=[];\n  for(const d of S.plan.days)for(const p of d.parts){const last=runs[runs.length-1];if(last&&last.t===p.t){last.to=d.day;last.m+=p.m;}else runs.push({t:p.t,from:d.day,to:d.day,m:p.m});}\n  let day=0;\n  return runs.map(r=>{\n    const x=S.items.find(y=>y.t===r.t),partial=x&&r.m<x.m-x.w;\n    const head=r.from===day?'':'<h3 class=\"day\">'+planDate(r.from)+'</h3>';day=r.from;\n    const span=partial?'Continues past this list':r.to>r.from?'Finish by '+planDate(r.to):'';\n    return head+'<button class=\"row\" '+(x?'onclick=\"showDetail('+x.id+')\"':'')+'><span class=\"cover\">'+(x&&x.poster?'<img loading=\"lazy\" referrerpolicy=\"no-referrer\" src=\"'+E(x.poster)+'\" alt=\"\" onerror=\"this.remove()\">':'')+'</span><span class=\"body\"><b>'+E(r.t)+'</b>'+(span?'<span class=\"muted\">'+span+'</span>':'')+'</span><span class=\"end\">'+dur(r.m)+'</span></button>';\n  }).join(\"\");\n}\nfunction facts(list){return '<dl class=\"facts\">'+list.map(([k,v])=>'<div><dt>'+E(k)+'</dt><dd>'+E(v)+'</dd></div>').join(\"\")+'</dl>';}\nfunction planner(){return '<p class=\"muted\">Essentials plus the titles they build on.</p>'+facts([[\"Needed a day\",dur(S.plan.required)],[\"Your pace\",dur(S.plan.target)],[\"Viewing days\",S.plan.daysNeeded]])+'<p class=\"'+(S.plan.late?'warn':'muted')+'\">'+(S.plan.late?'At this pace you will miss Secret Wars.':'At this pace you finish before Secret Wars.')+'</p><div class=\"row\"><div class=\"body\"><b>Daily minutes</b><div class=\"muted\">Use 0 to match the deadline</div></div><input id=\"budget\" aria-label=\"Daily minutes\" type=\"number\" min=\"0\" max=\"1440\" value=\"'+S.budget+'\" style=\"width:84px\"><button onclick=\"send(\\'budget\\',{value:document.getElementById(\\'budget\\').value})\">Save</button></div><h2 class=\"section\">Schedule</h2>'+planRows()+(S.plan.daysNeeded>S.plan.days.length?'<p class=\"muted\" style=\"margin:18px 0\">This covers the first '+S.plan.days.length+' days. Copy the full schedule for the rest.</p>':'<div class=\"spacer\"></div>')+'<button onclick=\"send(\\'copyPlan\\')\">Copy full schedule</button>';}\nfunction stats(){const marks=[10,25,50,100,200,400],next=marks.find(h=>S.all.seen<h*60);return bar(S.all.percent)+facts([[\"Watched\",hr(S.all.seen)],[\"Remaining\",hr(S.all.left)],[\"Essentials\",S.essentials.percent+\"%\"]])+'<h2 class=\"section\">Hours watched</h2><div class=\"miles\">'+marks.map(h=>'<span class=\"'+(S.all.seen>=h*60?'on':'')+'\">'+h+'</span>').join(\"\")+'</div><p class=\"muted\">'+(next?hr(next*60-S.all.seen)+' until the '+next+' hour mark.':'You have passed every mark.')+'</p><h2 class=\"section\">By universe</h2>'+S.groups.map(g=>'<button class=\"row gauge\" onclick=\"marvelUniverse='+JSON.stringify(g.name).replace(/\"/g,\"&quot;\")+';marvelCategory=\\'all\\';go(\\'library\\')\"><span class=\"body\"><span class=\"split\"><b>'+E(g.name)+'</b><span class=\"end\">'+g.count+' of '+g.length+'</span></span>'+bar(g.percent)+'</span></button>').join(\"\");}\nfunction grid(l){return l.length?'<div class=\"grid\">'+l.map(tile).join(\"\")+'</div>':'<div class=\"empty\">No titles match. Try another filter or search.</div>';}\nfunction rail(label,list){\n  if(!list.length)return \"\";\n  return '<h2 class=\"section\">'+E(label)+'</h2><div class=\"rail\" tabindex=\"0\" aria-label=\"'+E(label)+'\">'+list.map(tile).join(\"\")+'</div>';\n}\nfunction canContinue(x){return !x.hiddenContinue&&!x.done&&(x.w>0||x.recent!==null);}\nfunction nextEpisode(x){\n  const entries=x.episodes||[];\n  const previous=x.recent?.episode;\n  if(Number.isInteger(previous)&&previous>0&&entries[previous-1]&&entries[previous-1].w<entries[previous-1].m)return previous;\n  const next=entries.findIndex(e=>e.w<e.m);\n  return next<0?1:next+1;\n}\nfunction browse(category,ranking=\"smart\"){\n  cat=category;sort=ranking;query=\"\";universe=\"all\";status=\"all\";go(\"library\");\n}\nfunction libraryCards(){let l=S.items.filter(x=>(universe===\"all\"||x.g===universe)&&(!query||x.t.toLowerCase().includes(query.toLowerCase()))&&(status===\"all\"||status===\"unfinished\"&&!x.done||status===\"watched\"&&x.done||status===\"partial\"&&x.w>0&&!x.done));if(cat===\"essentials\")l=l.filter(x=>x.p===0);if(cat===\"recommended\")l=l.filter(x=>x.p===1);if(cat===\"movies\")l=l.filter(x=>!x.n&&!x.short);if(cat===\"series\")l=l.filter(x=>x.n);if(cat===\"continue\")l=l.filter(canContinue);if(cat===\"my-list\")l=l.filter(x=>x.listed);if(cat===\"completed\")l=l.filter(x=>x.done);l.sort((a,b)=>sort===\"rating\"?(b.rating||0)-(a.rating||0)||a.smart-b.smart:sort===\"az\"?a.t.localeCompare(b.t):sort===\"short\"?(a.m-a.w)-(b.m-b.w):sort===\"year\"?(a.year||9999)-(b.year||9999):sort===\"universe\"?a.order-b.order:a.smart-b.smart);return '<div class=\"muted count\">'+l.length+(l.length===1?' title':' titles')+'</div>'+grid(l);}\nfunction library(){return '<input aria-label=\"Search titles\" placeholder=\"Search movies and series\" value=\"'+E(query)+'\" oninput=\"search(this.value)\"><div class=\"tabs\">'+cats.map(([v,l])=>'<button class=\"'+(cat===v?'on':'')+'\" onclick=\"changeCat(\\''+v+'\\')\">'+l+'</button>').join(\"\")+'</div><div class=\"filters\"><select aria-label=\"Universe\" onchange=\"changeUniverse(this.value)\"><option value=\"all\">All universes</option>'+S.groups.map(g=>'<option '+(universe===g.name?'selected':'')+' value=\"'+E(g.name)+'\">'+E(g.name)+'</option>').join(\"\")+'</select><select aria-label=\"Status\" onchange=\"changeStatus(this.value)\">'+[[\"all\",\"All statuses\"],[\"unfinished\",\"Unfinished\"],[\"partial\",\"In progress\"],[\"watched\",\"Completed\"]].map(([v,l])=>'<option value=\"'+v+'\" '+(status===v?'selected':'')+'>'+l+'</option>').join(\"\")+'</select><select aria-label=\"Sort\" onchange=\"changeSort(this.value)\">'+[[\"smart\",\"Smart order\"],[\"rating\",\"Top rated\"],[\"universe\",\"Universe order\"],[\"az\",\"A–Z\"],[\"short\",\"Shortest remaining\"],[\"year\",\"Release year\"]].map(([v,l])=>'<option value=\"'+v+'\" '+(sort===v?'selected':'')+'>'+l+'</option>').join(\"\")+'</select></div><div id=\"cards\">'+libraryCards()+'</div>';}\nfunction setting(title,sub,action){return '<button class=\"row\" onclick=\"send(\\''+action+'\\')\"><span class=\"body\"><b>'+E(title)+'</b><span class=\"muted\" style=\"display:block\">'+E(sub)+'</span></span><span class=\"end\">›</span></button>';}\nfunction settings(){return '<h2 class=\"section\">App updates</h2>'+setting(\"Version \"+S.updateInfo.version,S.updateInfo.status||\"Ready\",\"checkUpdates\")+'<p class=\"muted\">First opened: '+E(new Date(S.updateInfo.firstOpened).toLocaleString())+'<br>Last check: '+E(S.updateInfo.checkedAt?new Date(S.updateInfo.checkedAt).toLocaleString():\"Not checked\")+'</p>'+'<h2 class=\"section\">Appearance</h2><div class=\"tabs\">'+S.themes.map(t=>'<button class=\"'+(t===S.theme?'on':'')+'\" onclick=\"send(\\'theme\\',{value:'+JSON.stringify(t).replace(/\"/g,\"&quot;\")+'})\">'+E(t)+'</button>').join(\"\")+'</div>'+setting(\"Widget thumbnails\",S.widgetPosters?\"On\":\"Disabled\",\"thumbnails\")+'<h2 class=\"section\">TMDB</h2>'+setting(\"TMDB connection\",S.connected?\"Connected\":\"Not connected\",\"connect\")+setting(\"Sync / resume full catalog\",S.cached+\"/\"+S.items.length+\" cached, \"+S.unresolved+\" unresolved\",\"sync\")+setting(\"Review ambiguous matches\",S.unresolved+\" titles\",\"review\")+setting(\"Automatic metadata refresh\",S.autoRefresh?\"On while the app is open\":\"Off\",\"autoRefresh\")+'<h2 class=\"section\">Data & backups</h2>'+setting(\"Automatic backup\",S.backupStatus,\"backup\")+setting(\"Export progress\",\"JSON, CSV or readable history\",\"export\")+setting(\"Restore progress\",\"Files, clipboard or latest backup\",\"restore\")+setting(\"Undo last change\",S.undo+\" changes available\",\"undo\")+setting(\"Redo last change\",S.redo+\" changes available\",\"redo\")+setting(\"Reset all progress\",\"Confirmation required\",\"resetAll\")+'<h2 class=\"section\">About</h2>'+setting(\"Classic checklist\",\"Switch to native Scriptable interface\",\"classic\")+setting(\"TMDB / JustWatch credits\",\"Metadata and provider attribution\",\"credits\")+'<p class=\"muted\">Your watch history and credentials stay on your device.</p>';}\nfunction navIcon(name){\n const paths={home:'<path d=\"m3 10 9-7 9 7v10H3z\"/><path d=\"M9 20v-7h6v7\"/>',library:'<rect x=\"3\" y=\"3\" width=\"7\" height=\"18\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"18\" rx=\"1\"/>',planner:'<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M7 3v4m10-4v4M3 11h18m-12 4h6\"/>',stats:'<path d=\"M4 20V10m8 10V4m8 16v-6\"/>',settings:'<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2\"/>'};\n return '<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" aria-hidden=\"true\">'+paths[name]+'</svg>';\n}\nfunction render(){document.documentElement.style.setProperty(\"--accent\",S.palette.accent);const title={home:\"Home\",library:\"Library\",planner:hr(S.plan.remaining)+\" left to watch\",stats:S.all.count+\" of \"+S.all.length+\" watched\",settings:\"Settings\"}[tab];$(\"app\").innerHTML=(tab===\"home\"?'':'<div class=\"top\"><h1>'+title+'</h1>'+undoButton()+'</div>')+({home,library,planner,stats,settings}[tab]());$(\"nav\").innerHTML=[[\"home\",\"⌂\",\"Home\"],[\"library\",\"▤\",\"Library\"],[\"planner\",\"▦\",\"Planner\"],[\"stats\",\"▥\",\"Progress\"],[\"settings\",\"⚙\",\"Settings\"]].map(([t,i,l])=>'<button aria-current=\"'+(tab===t?'page':'false')+'\" class=\"'+(tab===t?'on':'')+'\" onclick=\"go(\\''+t+'\\')\"><span>'+navIcon(t)+'</span>'+l+'</button>').join(\"\");const strip=$(\"shelf\"),left=strip?.querySelector(\"[data-left]\");if(left)strip.scrollLeft=Math.max(0,left.offsetLeft-strip.offsetLeft-110);}\nfunction openPlayer(id,episode,player){\n  const x=lookup(id);\n  if(!x||!x.mediaId)return;\n  const number=Number.isInteger(episode)&&episode>0?episode:nextEpisode(x);\n  send(\"watch\",{id:x.id,episode:number,player:player||x.preferredPlayer||\"auto\"});\n}\n\nlet playerTrigger=null,playerPreviousOverflow=\"\",playbackSession=null,latestPlayback=null,playbackTimer=null,lastPlaybackSent=0;\nfunction flushPlayback(){\n clearTimeout(playbackTimer);playbackTimer=null;\n if(!latestPlayback)return;\n const payload=latestPlayback;latestPlayback=null;lastPlaybackSent=Date.now();\n window.location.href=\"https://marvel-bridge.invalid/action/__BRIDGE__/\"+encodeURIComponent(JSON.stringify({action:\"playbackProgress\",...payload}));\n}\nwindow.__playbackSaved=function(next){\n S=next;\n const hint=document.querySelector(\"#cinelitePlayer .playerHint\");\n if(hint)hint.textContent=\"Progress saved to your tracker · Channel controls\";\n else{render();if(active!==null)showDetail(active);}\n};\ndocument.addEventListener(\"visibilitychange\",()=>{if(document.hidden)flushPlayback();});\nfunction closePlayer(){\n const layer=document.getElementById(\"cinelitePlayer\");\n if(!layer)return;\n flushPlayback();playbackSession=null;\n layer.remove();document.body.style.overflow=playerPreviousOverflow;\n render();if(active!==null)showDetail(active);\n playerTrigger?.focus({preventScroll:true});playerTrigger=null;\n}\nwindow.__showPlayer=function(url,title,session){\n const parsed=new URL(url);\n if(parsed.origin!==\"https://embed.cinelite.xyz\"||!/^\\/(movie|tv)\\/\\d+(?:\\/\\d+\\/\\d+)?$/.test(parsed.pathname))throw Error(\"Invalid player address\");\n closePlayer();playbackSession=session;lastPlaybackSent=0;playerTrigger=document.activeElement;playerPreviousOverflow=document.body.style.overflow;\n const layer=document.createElement(\"section\");layer.id=\"cinelitePlayer\";layer.className=\"playerLayer\";\n layer.setAttribute(\"role\",\"dialog\");layer.setAttribute(\"aria-modal\",\"true\");layer.setAttribute(\"aria-label\",\"Playing \"+title);\n const top=document.createElement(\"div\");top.className=\"playerTop\";\n const label=document.createElement(\"strong\");label.textContent=title;\n const close=document.createElement(\"button\");close.textContent=\"Close ✕\";close.onclick=closePlayer;\n top.append(label,close);\n const frame=document.createElement(\"iframe\");frame.title=title+\" — CineLite\";\n frame.allow=\"autoplay; fullscreen; encrypted-media; picture-in-picture; presentation\";\n frame.allowFullscreen=true;frame.src=url;frame.referrerPolicy=\"strict-origin-when-cross-origin\";\n const hint=document.createElement(\"p\");hint.className=\"playerHint\";hint.textContent=\"Progress sync ready · Channel controls · Fullscreen available in player\";\n layer.append(top,frame,hint);document.body.appendChild(layer);document.body.style.overflow=\"hidden\";close.focus();\n};\nwindow.addEventListener(\"message\",event=>{\n const frame=document.querySelector(\"#cinelitePlayer iframe\");\n if(!frame||event.origin!==\"https://embed.cinelite.xyz\"||event.source!==frame.contentWindow)return;\n if(event.data?.type===\"CINELITE_EXIT_PLAYER\"){closePlayer();return;}\n if(event.data?.type!==\"CINELITE_PLAYBACK_PROGRESS\"||!playbackSession)return;\n const p=event.data.payload;\n if(!p||Number(p.mediaId)!==playbackSession.mediaId||p.isAnime===true||p.isTv!==(playbackSession.type===\"tv\"))return;\n if(playbackSession.type===\"tv\"&&(Number(p.season)!==playbackSession.season||!Number.isInteger(p.episode)||p.episode<1||p.episode>playbackSession.episodes))return;\n if(!Number.isFinite(p.currentTime)||!Number.isFinite(p.duration)||p.duration<=0||p.currentTime<0||p.currentTime>p.duration+30)return;\n latestPlayback={id:playbackSession.id,token:playbackSession.token,mediaId:Number(p.mediaId),season:Number(p.season),episode:p.episode,currentTime:p.currentTime,duration:p.duration,completed:p.completed===true};\n if(p.completed===true||Date.now()-lastPlaybackSent>=15000)flushPlayback();\n else if(!playbackTimer)playbackTimer=setTimeout(flushPlayback,15000-(Date.now()-lastPlaybackSent));\n});\n\nlet detailTrigger=null;\nfunction showDetail(id){if(active===null)detailTrigger=document.activeElement;const x=lookup(id);if(!x)return;active=x.id;const eps=x.episodes||[];const provider=x.providers;const missing=x.missing||[];const art=x.backdrop||x.poster?.replace(\"/w342/\",\"/w780/\");$(\"modal\").innerHTML='<div class=\"dialog\" onclick=\"if(event.target===this)closeDetail()\"><div class=\"sheet\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Title details\"><div class=\"closeBar\"><button aria-label=\"Close\" onclick=\"closeDetail()\">✕</button></div>'+(art?'<div class=\"sheetArt\"><img referrerpolicy=\"no-referrer\" src=\"'+E(art)+'\" alt=\"\" onerror=\"this.parentNode.remove()\"></div>':'<div class=\"noArtHead\"></div>')+'<h2>'+E(x.t)+'</h2>'+meta([x.year,dur(x.m),rated(x),priority[x.p],x.g])+bar(pct(x))+'<div class=\"muted\">'+(x.done?'Watched':x.w>0?dur(x.w)+' watched, '+dur(x.m-x.w)+' left':'Not started')+'</div>'+(x.overview?'<p class=\"overview\">'+E(x.overview)+'</p>':'')+''+(x.n?'<h3 class=\"section\">Next episode</h3><select aria-label=\"Episode\" id=\"resumeEpisode\">'+eps.map((ep,i)=>'<option value=\"'+(i+1)+'\" '+(i+1===nextEpisode(x)?'selected':'')+'>Episode '+(i+1)+': '+E(ep.name)+'</option>').join(\"\")+'</select><div class=\"actions\" style=\"margin-top:10px\"><button onclick=\"send(\\'finishEpisode\\',{id:'+x.id+',index:Number(document.getElementById(\\'resumeEpisode\\').value)-1})\">Mark episode finished</button><button onclick=\"openPlayer('+x.id+',Number(document.getElementById(\\'resumeEpisode\\').value))\">Play episode</button></div>':'')+(x.mediaId?'<button class=\"watch big\" onclick=\"openPlayer('+x.id+')\">'+(canContinue(x)?'Continue':'Watch')+'</button>':'<div class=\"spacer\"></div>')+'<div class=\"actions\"><button onclick=\"send(\\'list\\',{id:'+x.id+'})\">'+(x.listed?'Remove from My List':'Add to My List')+'</button><button onclick=\"send(\\'complete\\',{id:'+x.id+'})\" '+(x.done?'disabled':'')+'>Mark completed</button><button class=\"danger\" onclick=\"if(confirm(\\'Reset this title?\\'))send(\\'resetTitle\\',{id:'+x.id+'})\">Reset</button></div>'+(x.mediaId?'<details><summary>Playback options</summary><h3 class=\"section\">Players</h3><div class=\"muted\">CineLite plays inside this dashboard with Channel controls. CineLite and Rive check their separate status pages before opening. Previously selected players remain selected for each title.</div><div class=\"actions\">'+[[\"auto\",\"CineLite · default\"],[\"cinelite\",\"CineLite\"],[\"vidlink\",\"VidLink\"],[\"vidsrc\",\"VidSrc\"],[\"vidrift\",\"VidRift\"],[\"rive\",\"Rive · status checked\"]].map(([key,label])=>'<button onclick=\"openPlayer('+x.id+',null,\\''+key+'\\')\">'+(x.preferredPlayer===key?'✓ ':'')+label+'</button>').join(\"\")+'</div></details>':'')+'<details><summary>Edit watched minutes</summary><div class=\"row\"><div class=\"body\"><b>Watched minutes</b><div class=\"muted\">Manual total</div></div><input id=\"minutes\" type=\"number\" min=\"0\" max=\"'+x.m+'\" value=\"'+x.w+'\" style=\"width:75px\"><button onclick=\"send(\\'minutes\\',{id:'+x.id+',value:document.getElementById(\\'minutes\\').value})\">Save</button></div></details>'+(x.n?'<h3 class=\"section\">'+x.epDone+' of '+x.n+' episodes watched</h3>'+eps.map((e,i)=>'<div class=\"episodeLine\"><button class=\"episode\" onclick=\"send(\\'episode\\',{id:'+x.id+',index:'+i+'})\"><span class=\"mark\">'+(e.w===e.m?'✓':e.w>0?'◐':'○')+'</span><div><b>'+E(e.name)+'</b><div class=\"muted\">'+dur(e.w)+' / '+(e.verified?'':'~')+dur(e.m)+'</div></div></button><button class=\"episodeEdit\" onclick=\"send(\\'episodeMinutes\\',{id:'+x.id+',index:'+i+'})\">Edit</button>'+(x.mediaId&&x.mediaType===\"tv\"?'<button aria-label=\"Play episode '+(i+1)+'\" onclick=\"openPlayer('+x.id+','+(i+1)+')\">▶</button>':'')+'</div>').join(\"\"):'')+(missing.length?'<h3 class=\"section\">Watch first</h3>'+missing.map(t=>'<div class=\"muted\">'+E(t)+'</div>').join(\"\"):'')+'<details><summary>Providers and metadata</summary><h3 class=\"section\">Where to watch · UAE</h3><div class=\"muted\">'+E(provider&&provider.stream&&provider.stream.length?provider.stream.join(\", \"):\"No subscription provider listed\")+'</div>'+(provider?'<div class=\"muted\">Rent: '+E((provider.rent||[]).join(\", \")||\"Not listed\")+'</div><div class=\"muted\">Buy: '+E((provider.buy||[]).join(\", \")||\"Not listed\")+'</div>':'')+'<div class=\"actions\"><button onclick=\"send(\\'provider\\',{id:'+x.id+'})\">Watch providers</button><button onclick=\"send(\\'metadata\\',{id:'+x.id+'})\">Match / refresh</button></div></details>'+'<div class=\"spacer\"></div><div class=\"muted\">Data from TMDB and JustWatch. '+(x.verified?\"Runtime verified.\":\"Runtime estimated.\")+'</div></div></div>';}\nfunction closeDetail(){active=null;$(\"modal\").innerHTML=\"\";document.body.style.overflow=\"\";detailTrigger?.focus({preventScroll:true});detailTrigger=null;}\ndocument.addEventListener(\"keydown\",event=>{\n const player=document.getElementById(\"cinelitePlayer\");\n if(player){if(event.key===\"Escape\")closePlayer();return;}\n const sheet=document.querySelector(\".sheet\");\n if(!sheet)return;\n if(event.key===\"Escape\"){closeDetail();return;}\n if(event.key!==\"Tab\")return;\n const controls=Array.from(sheet.querySelectorAll(\"button:not(:disabled),input,select,a[href]\"));\n const first=controls[0],last=controls[controls.length-1];\n if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}\n else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}\n});\nObject.assign(window,{go,browse,changeCat,changeUniverse,changeStatus,changeSort,search,showDetail,closeDetail,openPlayer,send});\nObject.defineProperties(window,{marvelUniverse:{set(v){universe=v}},marvelCategory:{set(v){cat=v}}});\ntry{render();window.__ready=true;}catch(e){window.__startupError=String(e);document.getElementById(\"app\").textContent=\"Dashboard could not start: \"+String(e);}\n})();\n</script></body></html>";

  function modernPlan(){const list=route(essentials),remaining=stats(list).left,days=Math.max(1,Math.ceil((new Date(RELEASE)-new Date())/86400000)),required=Math.ceil(remaining/days),target=dailyBudget||required,output=[];let day=1,left=target;if(target>0){for(const x of list){let rem=x.m-watched(x);while(rem>0&&day<=30){if(left<=0){day++;left=target;if(day>30)break;}const use=Math.min(rem,left);if(!output[day-1])output[day-1]={day,minutes:0,parts:[]};output[day-1].parts.push({t:x.t,m:use});output[day-1].minutes+=use;rem-=use;left-=use;}}}return {remaining,required,target,daysNeeded:Math.ceil(remaining/Math.max(1,target)),late:remaining>target*days,days:output};}
  function modernState(){
    const smartOrder=new Map(titles.slice().sort(smart).map((x,i)=>[x.id,i])),universeOrder=new Map(titles.slice().sort(sequence).map((x,i)=>[x.id,i]));
    const recentOrder=new Map(recentPlays.map((entry,index)=>[entry.title,{index,episode:entry.episode}]));
    const listed=new Set(watchlist);
    const items=titles.map(x=>{const md=metadata[x.t]||{},limits=allocations(x),es=x.n?epState(x):[];return {id:x.id,hiddenContinue:hiddenContinue.includes(x.t),preferredPlayer:playerPreferences[x.t]||"auto",listed:listed.has(x.t),recent:recentOrder.get(x.t)||null,mediaId:Number.isSafeInteger(Number(md.id))&&Number(md.id)>0&&["movie","tv"].includes(md.type)?Number(md.id):null,mediaType:md.type,season:Number.isInteger(md.season)&&md.season>=0?md.season:1,t:x.t,g:x.g,p:x.p,m:x.m,w:watched(x),done:completed(x),n:x.n,epDone:epCount(x),short:shorts.has(x.t),year:md.year||null,rating:md.rating??null,poster:md.poster&&/^\/[a-z0-9_.-]+$/i.test(md.poster)?"https://image.tmdb.org/t/p/w342"+md.poster:null,backdrop:md.backdrop&&/^\/[a-z0-9_.-]+$/i.test(md.backdrop)?"https://image.tmdb.org/t/p/w780"+md.backdrop:null,overview:md.overview||"",verified:md.runtimeVerified===true,providers:md.providers||null,missing:missing(x).map(y=>y.t),episodes:limits.map((m,i)=>({m,w:es[i],name:md.episodes&&md.episodes[i]?md.episodes[i].name:"Episode "+(i+1),verified:!!(md.runtimeVerified&&md.episodes&&md.episodes[i])})),smart:smartOrder.get(x.id),order:universeOrder.get(x.id)};});
    return {items,updateInfo,all:stats(titles),essentials:stats(essentials),groups:groups.map(([name])=>({name,...stats(titles.filter(x=>x.g===name))})),days:Math.max(0,Math.ceil((new Date(RELEASE)-new Date())/86400000)),next:upcoming(essentials,6).map(x=>x.id),route:route(essentials).map(x=>x.id),plan:modernPlan(),budget:dailyBudget,theme,themes:Object.keys(themes),palette:{bg:T.bg[2],card:T.panel,accent:T.accent,border:T.track},undo:history.length,redo:redoHistory.length,connected:Keychain.contains(TMDB_KEY),cached:Object.keys(metadata).length,unresolved:Object.keys(metadataFailures).length,autoRefresh:autoMetadataRefresh,widgetPosters,backupStatus};
  }
  function safeJSON(obj){return JSON.stringify(obj).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");}
  async function staticDashboard(){
    let html=MODERN_HTML.replace("__INITIAL__",()=>safeJSON(modernState()));
    const send='function send(action,data={}){if(pending)return;pending=true;document.body.classList.add("busy");toast("Saving…");window.location.href="https://marvel-bridge.invalid/action/__BRIDGE__/"+encodeURIComponent(JSON.stringify({action,...data}));}';
    if(!html.includes(send))throw Error("Preview bridge unavailable");
    html=html.replace(send,()=> 'function send(action,data={}){toast("Preview only. Close this page to change progress in the native checklist.");}');
    html=html.replace('<div class="top"><h1>','<div class="muted" style="padding:8px 0;color:var(--accent)">DISPLAY TEST · Read-only dashboard · Close to edit progress</div><div class="top"><h1>');
    const a=stats(titles),e=stats(essentials);
    const loading='<div id="app"><div class="top"><h1>Loading your library</h1></div></div>';
    const fallback='<div id="app"><div class="hero"><div class="muted">V8.5.0</div><h1>Your multiverse</h1><p>Essentials: '+e.percent+'% · '+a.count+'/'+a.length+' titles watched</p><p class="muted">If this remains visible without navigation tabs, HTML rendered but dashboard JavaScript did not start.</p></div></div>';
    html=html.replace(loading,()=>fallback);
    await WebView.loadHTML(html);
  }
  async function instanceDisplayTest(){const w=new WebView();await w.loadHTML('<!doctype html><html><body style="background:#153C2B;color:white;padding:40px"><h1>Instance HTML works</h1><p>Bridge-free WebView instance test.</p></body></html>');await w.present();}

  async function modernDashboard(){
    const web=new WebView();let classic=false,waiter=null,activePlayback=null;const queue=[];
    const nonce=UUID.string();
    const bridgeRoot="https://marvel-bridge.invalid/action/";
    const prefix=bridgeRoot+nonce+"/";
    web.shouldAllowRequest=req=>{const u=String(req.url||"");if(!u.startsWith(prefix))return !u.startsWith(bridgeRoot);try{const q=JSON.parse(decodeURIComponent(u.slice(prefix.length)));if(q&&typeof q.action==="string"){if(waiter){const resolve=waiter;waiter=null;resolve({value:q});}else queue.push(q);}}catch(e){console.log("Invalid dashboard action");}return false;};
    const html=MODERN_HTML.replaceAll("__BRIDGE__",nonce).replace("__INITIAL__",()=>safeJSON(modernState()));
    await web.loadHTML(html);
    const closed=web.present().then(()=>({closed:true}),e=>({closed:true,error:e}));
    try{while(true){
      const event=await Promise.race([closed,queue.length?Promise.resolve({value:queue.shift()}):new Promise(resolve=>{waiter=resolve;})]);
      if(event.closed){if(event.error)throw event.error;return classic;}
      const q=event.value||{};
      const x=Number.isInteger(q.id)?titles.find(y=>y.id===q.id):null;
      let notice="Saved";
      try{
        switch(q.action){
          case "playbackProgress": {
            const session=activePlayback;
            if(!session||!x||q.token!==session.token||q.id!==session.id||q.mediaId!==session.mediaId)break;
            const t=q.currentTime,d=q.duration;
            if(!Number.isFinite(t)||!Number.isFinite(d)||d<=0||d>86400||t<0||t>d+30)break;
            const isTV=session.type==="tv";
            if(isTV&&(q.season!==session.season||!Number.isInteger(q.episode)||q.episode<1||q.episode>x.n))break;
            const fraction=Math.min(1,t/d),done=fraction>=0.95;
            const limit=isTV?allocations(x)[q.episode-1]:x.m;
            const minutes=done?limit:Math.min(Math.max(0,limit-1),Math.floor(fraction*limit));
            const before=isTV?epState(x)[q.episode-1]:watched(x);
            if(minutes>before){
              if(isTV){
                const values=epState(x);values[q.episode-1]=minutes;episodes[x.t]=values;
                progress[x.t]=values.reduce((sum,value)=>sum+value,0);
              }else progress[x.t]=minutes;
              // Keep automatic saves out of the manual undo stack.
              redoHistory=[];
              recentPlays=[{title:x.t,episode:isTV?q.episode:null},...recentPlays.filter(entry=>entry.title!==x.t)].slice(0,40);
              hiddenContinue=hiddenContinue.filter(title=>title!==x.t);
              save(false);
            }
            await web.evaluateJavaScript("window.__playbackSaved("+safeJSON(modernState())+")",false);
            continue;
          }
          case "complete":if(x&&!completed(x))setMinutes(x,x.m);break;
          case "resetTitle":if(x)setMinutes(x,0);break;
          case "minutes":if(x&&String(q.value).trim()&&Number.isFinite(Number(q.value)))setMinutes(x,Number(q.value));else throw Error("Enter valid minutes");break;
          case "episode":if(x&&Number.isInteger(q.index)&&q.index>=0&&q.index<x.n)setEpisode(x,q.index);else throw Error("Invalid episode");break;
          case "undo":undo();break;case "redo":redo();break;
          case "budget":if(String(q.value).trim()===""||!Number.isFinite(Number(q.value))||Number(q.value)<0||Number(q.value)>1440)throw Error("Enter 0–1440 minutes");dailyBudget=Math.round(Number(q.value));save();break;
          case "copyPlan":Pasteboard.copyString(dailyPlan());notice="Schedule copied";break;
          case "theme":if(!Object.prototype.hasOwnProperty.call(themes,q.value))throw Error("Unknown theme");theme=q.value;applyTheme();save();break;
          case "connect":await configureTMDB();break;
          case "sync":await syncTMDB();break;
          case "review":{const l=titles.filter(y=>metadataFailures[y.t]);if(!l.length){notice="No unresolved matches";break;}const i=await choose("Review match",l.map(y=>y.t));if(i>=0)await fetchMeta(l[i],true);break;}
          case "metadata":if(x){if(!Keychain.contains(TMDB_KEY))await configureTMDB();if(Keychain.contains(TMDB_KEY))await fetchMeta(x,true);}break;
          case "list":
            if(!x)throw Error("Title unavailable.");
            if(watchlist.includes(x.t)){
              watchlist=watchlist.filter(title=>title!==x.t);
              notice="Removed from My List";
            }else{
              watchlist.unshift(x.t);
              notice="Added to My List";
            }
            save(false);
            break;
          case "episodeMinutes": {
            if(!x||!Number.isSafeInteger(q.index)||q.index<0||q.index>=x.n)throw Error("Invalid episode.");
            const limit=allocations(x)[q.index];
            const editor=new Alert();
            editor.title="Episode "+(q.index+1)+" progress";
            editor.message="Enter watched minutes from 0 to "+limit+".";
            editor.addTextField("Minutes",String(epState(x)[q.index]));
            editor.addAction("Save");
            editor.addCancelAction("Cancel");
            if(await editor.presentAlert()!==0){
              notice="Progress unchanged";
              break;
            }
            const entry=editor.textFieldValue(0).trim(),minutes=Number(entry);
            if(!entry||!Number.isSafeInteger(minutes)||minutes<0||minutes>limit)throw Error("Enter whole minutes between 0 and "+limit+".");
            setEpisodeMinutes(x,q.index,minutes);
            break;
          }
          case "hideContinue":
            if(x){hiddenContinue=[...new Set([...hiddenContinue,x.t])];save(false);notice="Removed from Continue Watching";}
            break;
          case "finishEpisode":
            if(!x||!Number.isInteger(q.index)||q.index<0||q.index>=x.n)throw Error("Invalid episode.");
            setEpisodeMinutes(x,q.index,allocations(x)[q.index]);
            notice="Episode completed";
            break;
          case "checkUpdates": {
            updateInfo.checkedAt=new Date().toISOString();
            try{
              const request=new Request("https://api.github.com/repos/mragib100/marvel-tracker/commits/main?refresh="+UUID.string());
              request.timeoutInterval=10;
              const head=await request.loadJSON();
              if(request.response.statusCode!==200||!/^[a-f0-9]{40}$/.test(head.sha))throw Error("GitHub could not be reached.");
              const file=new Request("https://raw.githubusercontent.com/mragib100/marvel-tracker/"+head.sha+"/tracker.js?refresh="+UUID.string());
              file.timeoutInterval=10;
              const source=await file.loadString();
              const version=source.match(/^\/\/ V(\d+\.\d+\.\d+)/m);
              if(file.response.statusCode!==200||!source.startsWith("// MARVEL_TRACKER_MODULE_V1")||!version)throw Error("Invalid update response.");
              const newer=version[1].split(".").reduce((value,n)=>value*1000+Number(n),0)>8005000;
              updateInfo.status=newer?"Version "+version[1]+" available":"Up to date";
              save(false);
              if(newer){
                const alert=new Alert();
                alert.title="Update available";
                alert.message="Version "+version[1]+" is ready. Relaunch to let the loader install it.";
                alert.addAction("Relaunch");
                alert.addCancelAction("Later");
                if(await alert.presentAlert()===0)Safari.open(ctx.openURL);
              }
              notice=updateInfo.status;
            }catch(error){
              updateInfo.status="Check failed: "+String(error);
              save(false);
              throw error;
            }
            break;
          }
          case "watch": {
            const md=x&&metadata[x.t];
            const id=Number(md?.id);
            if(!Number.isSafeInteger(id)||id<1||!["movie","tv"].includes(md.type))throw Error("Match this title in TMDB first.");
            const season=Number.isInteger(md.season)&&md.season>=0?md.season:1;
            const episode=Number.isSafeInteger(q.episode)&&q.episode>=1&&q.episode<=Math.max(1,x.n)?q.episode:1;
            const path=md.type==="tv"?"/tv/"+id+"/"+season+"/"+episode:"/movie/"+id;
            const vidSrc="https://vidsrc.ir/embed"+path;
            const vidLink="https://vidlink.pro"+path+"?title=true&poster=true&autoplay=false"+(md.type==="tv"?"&nextbutton=true":"");
            const vidRift="https://embed.vidrift.net/embed"+path+"?showTitle=1&download=1";
            const allowedPlayers=["auto","cinelite","vidlink","vidsrc","vidrift","rive"];
            const player=allowedPlayers.includes(q.player)?q.player:"auto";
            if(["auto","cinelite","rive"].includes(player)){
              const isCine=player!=="rive";
              const statusURL=isCine?"https://rentry.co/cinelite":"https://rentry.co/rivestream";
              const statusRequest=new Request(statusURL+"?check="+Date.now());
              statusRequest.timeoutInterval=12;
              statusRequest.headers={"Cache-Control":"no-cache","Pragma":"no-cache"};
              let active=false;
              try{
                const page=await statusRequest.loadString();
                const statusCode=statusRequest.response?.statusCode;
                const text=page.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"")
                  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,"")
                  .replace(/<[^>]+>/g," ").replace(/&nbsp;|&#160;/gi," ")
                  .replace(/&#(?:x2705|9989);/gi,"✅");
                active=statusCode===200&&(isCine?
                  /https:\/\/cinelite\.st\/?\s*(?:\|\s*)?✅/.test(text)&&/https:\/\/cinelite\.xyz\/?\s*(?:\|\s*)?✅/.test(text):
                  /https:\/\/rivestream\.st\/?\s*(?:\|\s*)?✅/.test(text));
              }catch(_){}
              if(!active)throw Error((isCine?"CineLite":"Rive")+" was not opened: its separate status page could not confirm the site is active. Try another player or check "+statusURL);
            }
            recentPlays=[{title:x.t,episode:md.type==="tv"?episode:null},...recentPlays.filter(entry=>entry.title!==x.t)].slice(0,40);
            save(false);
            playerPreferences[x.t]=player;
            hiddenContinue=hiddenContinue.filter(title=>title!==x.t);
            save(false);
            const rive="https://rivestream.st/embed?type="+md.type+"&id="+id+(md.type==="tv"?"&season="+season+"&episode="+episode:"");
            const cineLite="https://embed.cinelite.xyz"+path+"?ui=channel";
            const url=player==="rive"?rive:player==="vidsrc"?vidSrc:player==="vidrift"?vidRift:player==="vidlink"?vidLink:cineLite;
            if(player==="auto"||player==="cinelite"){
              activePlayback={id:x.id,token:UUID.string(),mediaId:id,type:md.type,season,episodes:x.n||0};
              await web.evaluateJavaScript("window.__showPlayer("+safeJSON(url)+","+safeJSON(x.t)+","+safeJSON(activePlayback)+")",false);
              notice="CineLite opened";
            }else{
              await Safari.openInApp(url,false);
              notice="Back from player";
            }
            break;
          }
          case "provider":if(x){const md=metadata[x.t];if(md&&md.providers&&md.providers.link&&/^https:\/\/www\.themoviedb\.org\//.test(md.providers.link))Safari.open(md.providers.link);else if(md&&md.id)Safari.open("https://www.themoviedb.org/"+md.type+"/"+md.id+"/watch?locale=AE");else notice="Sync metadata first";}break;
          case "autoRefresh":autoMetadataRefresh=!autoMetadataRefresh;save();break;
          case "backup":{const i=await choose("Backups",["Back up now",autoBackup?"Disable iCloud":"Enable iCloud"]);if(i===0)save(false,true);if(i===1){autoBackup=!autoBackup;save(false,true);}break;}
          case "export":await exportProgress();break;case "restore":await restore();break;
          case "resetAll":if(await confirm("Reset progress?","This clears your viewing history. Undo can restore it.","Reset")){progress={};episodes={};save();}break;
          case "thumbnails":{const i=await choose("Widget thumbnails",["Cache upcoming posters","Enable thumbnails","Disable thumbnails"]);if(i===0){const a=[...upcoming(essentials,2),...upcoming(recommended,2),...upcoming(films,2),...upcoming(series,2)];const im=await Promise.all(a.map(y=>posterImage(y,true)));notice=im.filter(Boolean).length+"/"+a.length+" cached";}if(i===1)widgetPosters=true;if(i===2)widgetPosters=false;save();break;}
          case "classic":interfaceMode="classic";save();classic=true;notice="Close this view to open the classic checklist";break;
          case "credits":await tmdbCredits();break;
          default:throw Error("Unknown action");
        }
        await web.evaluateJavaScript("window.__apply("+safeJSON(modernState())+","+safeJSON(notice)+")",false);
      }catch(e){try{await web.evaluateJavaScript("window.__error("+safeJSON(String(e))+")",false);}catch(_){return classic;}}
    }}finally{waiter=null;}
  }

  let classic=true;
  if(!ctx.runsInWidget&&!action){
    if(!saved.theme){save(false,Object.keys(progress).length>0);}
    if(autoMetadataRefresh&&Keychain.contains(TMDB_KEY)){const cutoff=Date.now()-14*86400000;const stale=syncCandidates("refresh").filter(x=>Date.parse(metadata[x.t].updated||"1970-01-01")<cutoff).slice(0,2);if(stale.length)await syncBatch(stale);}
    if (interfaceMode === "modern") {
      try {
        classic = await modernDashboard();
      } catch (error) {
        console.log("Dashboard unavailable; opening classic checklist: " + error);
      }
    }
  }
  if(!ctx.runsInWidget&&!action&&classic){
    const table=new UITable();table.showSeparators=true;
    function header(t,s=""){const r=new UITableRow();r.isHeader=true;r.height=42;r.addText(t,s);table.addRow(r);}
    function control(t,s,fn){const r=new UITableRow();r.height=48;r.dismissOnSelect=false;r.addText(t,s);r.onSelect=async()=>{try{await fn();save();}catch(e){const a=new Alert();a.title="Error";a.message=String(e);a.addAction("OK");await a.presentAlert();}build();table.reload();};table.addRow(r);}
    function build(){table.removeAllRows();const all=stats(titles),e=stats(essentials);header("MARVEL // "+theme.toUpperCase()+" V8.5.0",all.count+"/"+all.length+" watched · "+hours(all.seen));
      control("Open dashboard","Switch to the interactive dashboard",async()=>{
        const choseClassic = await modernDashboard();
        if (!choseClassic) {
          interfaceMode = "modern";
          save(false);
        }
      });
      control("Poster library","Browse covers, ratings, episodes and progress",()=>posterLibrary());
      control("Continue in poster library","Resume partly watched movies and series",()=>posterLibrary("continue"));
      control("Secret Wars essentials",e.percent+"% · "+hours(e.left)+" left",()=>{filters={...defaults,priority:0,status:"Unfinished"};});
      control("Recommended missions",stats(recommended).percent+"% complete",()=>{filters={...defaults,priority:1,status:"Unfinished"};});
      control("Continue watching","Partly watched titles",()=>{filters={...defaults,status:"In progress"};});
      control("Daily viewing budget",dailyBudget?duration(dailyBudget)+" per day":"Automatic deadline pace",async()=>{const a=new Alert();a.title="Available viewing time";a.message="Enter minutes available per day. Zero means automatically calculate the pace needed to finish by Secret Wars.";a.addTextField("Minutes per day",String(dailyBudget));a.addAction("Save");a.addCancelAction("Cancel");if(await a.presentAlert()===0){const raw=a.textFieldValue(0).trim(),n=Number(raw);if(raw&&Number.isFinite(n)&&n>=0&&n<=1440){dailyBudget=Math.round(n);save();}}});
      control("Achievements","Universe completion and runtime milestones",async()=>{const a=stats(titles),e=stats(essentials);let lines=["MISSION READINESS: "+e.percent+"%","WATCHED: "+hours(a.seen),"TITLES: "+a.count+"/"+titles.length,""];for(const [g] of groups){const v=stats(titles.filter(x=>x.g===g));lines.push((v.percent===100?"🏆 ":v.percent>=50?"◐ ":"○ ")+g+" — "+v.percent+"%");}for(const h of [10,25,50,100,200,400])lines.push((a.seen>=h*60?"✓ ":"○ ")+h+" hours watched");await msg("Achievements",lines.join("\n"));});
      control("Widget thumbnails",widgetPosters?"On — cache upcoming covers":"Off",async()=>{const i=await choose("Widget thumbnails",["Cache upcoming posters","Enable thumbnails","Disable thumbnails"]);if(i===0){const q=[...upcoming(essentials,2),...upcoming(recommended,2),...upcoming(films,2),...upcoming(series,2)];const im=await Promise.all(q.map(x=>posterImage(x,true)));await msg("Widget posters",im.filter(Boolean).length+"/"+q.length+" covers cached.");}if(i===1)widgetPosters=true;if(i===2)widgetPosters=false;save();});
      control("Watch plan","Daily schedule to Secret Wars • includes prerequisites",async()=>{const a=new Alert();a.title="Secret Wars watch plan";a.message=dailyPlan().split("\n").slice(0,20).join("\n");a.addAction("Copy full schedule");a.addCancelAction("Close");if(await a.presentAlert()===0)Pasteboard.copyString(dailyPlan());});
      control("Undo / Redo",history.length+" undo • "+redoHistory.length+" redo",async()=>{const n=await choose("History",["Undo last change","Redo last change"]);if(n===0)undo();if(n===1)redo();});
      control("TMDB connection",Keychain.contains(TMDB_KEY)?"Connected • "+Object.keys(metadata).length+"/"+titles.length+" cached":"Set your private read access token",configureTMDB);
      control("Sync / resume TMDB catalog",Object.keys(metadata).length+"/"+titles.length+" cached • "+syncCandidates("all").length+" pending",syncTMDB);
      control("Auto-refresh metadata",autoMetadataRefresh?"On • refresh up to 2 stale titles on app launch":"Off • manual refresh only",()=>{autoMetadataRefresh=!autoMetadataRefresh;save();});
      control("TMDB matches needing review",Object.keys(metadataFailures).length+" titles • tap to review",async()=>{const l=titles.filter(x=>metadataFailures[x.t]);if(!l.length){await msg("No unresolved matches","Sync metadata first.");return;}const n=await choose("Choose a title",l.map(x=>x.t));if(n>=0)await details(l[n]);});
      control("TMDB / JustWatch credits","Metadata and provider attribution",tmdbCredits);
      control("Theme",theme,async()=>{const names=Object.keys(themes),i=await choose("Widget theme",names);if(i>=0){theme=names[i];applyTheme();save();}});
      control("Automatic backup",backupStatus,async()=>{const n=await choose("Backup settings",["Back up now",autoBackup?"Disable iCloud backup":"Enable iCloud backup"]);if(n===0)save(false,true);if(n===1){autoBackup=!autoBackup;save(false,true);}});
      control("MCU movies","Feature films • no shorts",()=>{filters={...defaults,group:"All",priority:2,status:"Unfinished",kind:"Movies"};});
      control("TV series","Episode-level tracking",()=>{filters={...defaults,kind:"Series"};});
      control("Universe dashboard","Select a universe and see progress",async()=>{const names=groups.map(g=>g[0]);const i=await choose("Universe",names.map(g=>g+" — "+stats(titles.filter(x=>x.g===g)).percent+"%"));if(i>=0)filters={...defaults,group:names[i],sort:"Universe viewing order"};});

      control("Export progress","JSON, CSV or readable history",exportProgress);
      control("Import / restore progress","Files or clipboard",restore);
      control("Filters & sorting",showFilters?"Tap to collapse":"Tap to expand",()=>{showFilters=!showFilters;});
      if(showFilters){header("SEARCH & FILTERS");
      control("Search",filters.search||"Any title",async()=>{const a=new Alert();a.title="Search";a.addTextField("Title",filters.search);a.addAction("Search");a.addAction("Clear");a.addCancelAction("Cancel");const n=await a.presentAlert();if(n===0)filters={...defaults,search:a.textFieldValue(0)};if(n===1)filters.search="";});
      for(const [name,key,options] of [["Universe","group",["All",...groups.map(g=>g[0])]],["Priority","priority",["All priorities",...labels]],["Watch status","status",["All","Unfinished","Completed","In progress","Not started"]],["Sort","sort",["Smart viewing order","Priority + viewing order","Universe viewing order","Shortest remaining","Longest remaining","Alphabetical","Continue watching"]]])control(name,key==="priority"?labels[filters[key]]||"All":filters[key],async()=>{const n=await choose(name,options);if(n>=0)filters[key]=key==="priority"?n-1:options[n];});
      }
      control("Reset filters","Show all titles",()=>{filters={...defaults};});
      const list=getList();control("Mark filtered titles complete",list.filter(x=>!completed(x)).length+" unfinished",async()=>{const target=getList().filter(x=>!completed(x));if(target.length&&await confirm("Bulk completion","Mark "+target.length+" matching titles complete?")){target.forEach(x=>progress[x.t]=x.m);save();}});
      header(list.length+" TITLES",hours(stats(list).left)+" remaining");let last="";
      for(const x of list){const section=filters.sort==="Priority + viewing order"?labels[x.p]:filters.sort==="Universe viewing order"?x.g:"";if(section&&section!==last){header(section);last=section;}const r=new UITableRow();r.height=64;r.dismissOnSelect=false;const cell=r.addText((completed(x)?"✓ ":watched(x)?"◐ ":"○ ")+x.t,x.g+" · "+(metadata[x.t]&&metadata[x.t].year?metadata[x.t].year+" · ":"")+duration(x.m)+"\n"+(x.n?epCount(x)+"/"+x.n+" episodes • ":"")+duration(watched(x))+" watched"+(missing(x).length?" • Prerequisite pending":""));cell.titleColor=new Color(completed(x)?C.grey:colors[x.p]);cell.widthWeight=67;const info=r.addButton("Info");info.widthWeight=15;info.dismissOnTap=false;info.onTap=async()=>{try{await details(x);}catch(e){await msg("TMDB",String(e));}build();table.reload();};const b=r.addButton(x.n?"Episodes":"Edit");b.widthWeight=18;b.dismissOnTap=false;b.onTap=async()=>{if(x.n)await episodeEditor(x);else await edit(x);build();table.reload();};r.onSelect=async()=>{if(x.n)await episodeEditor(x);else setMinutes(x,completed(x)?0:x.m);build();table.reload();};table.addRow(r);}
      header("DATA MANAGEMENT");control("Reset all progress","Only this tracker",async()=>{if(await confirm("Reset progress?","All current progress will be reset. Undo can restore it.","Reset")){progress={};episodes={};save();}});
    }build();await table.present();
  }
  const all=stats(titles),ess=stats(essentials);
  const days=Math.max(0,Math.ceil((new Date(RELEASE)-new Date())/86400000));
  const family=ctx.family||"extraLargePortrait";
  const tall=family==="extraLargePortrait",small=family==="small",medium=family==="medium";
  const wide=medium||family==="extraLarge",pad=small?12:16;
  // Approximate widget canvas; iOS scales the background to fill the real one.
  const screenWidth=Math.min(Device.screenSize().width,Device.screenSize().height);
  const canvasWidth=small?160:family==="extraLarge"?715:Math.round(screenWidth*.855);
  const canvasHeight=Math.round(canvasWidth*(tall?1.62:small?1:wide?.47:1.05));
  // Slightly under the real width so fixed-size images never overflow.
  const contentWidth=(small||family==="extraLarge"?canvasWidth:Math.floor(screenWidth*.845))-pad*2;
  const ink="#FFFFFF",muted="#B9BDC2",ground=T.bg[1],display=size=>new Font("HelveticaNeue-CondensedBlack",size);
  const queue=upcoming(ess.left?essentials:recommended.some(x=>!completed(x))?recommended:titles,2);
  const lead=queue[0];
  const perGroup=family==="extraLarge"?4:2;
  const shelfGroups=small||medium?[]:[["Movies",titles.filter(x=>!x.n&&!shorts.has(x.t))],["Shows",titles.filter(x=>x.n)]]
    .map(([label,list])=>({label,left:list.filter(x=>!completed(x)).length,picks:upcoming(list.filter(x=>x!==lead),perGroup)}));
  const shelf=shelfGroups.flatMap(group=>group.picks);
  async function leadArt(x,load=true){
    const path=x&&widgetPosters?metadata[x.t]?.[wide?"backdrop":"poster"]||metadata[x.t]?.poster:null;
    if(!path||!/^\/[a-z0-9_.-]+$/i.test(path))return null;
    try{
      const fm=FileManager.local(),dir=fm.joinPath(fm.documentsDirectory(),"MarvelTrackerPosters");
      if(!fm.fileExists(dir))fm.createDirectory(dir,true);
      const file=fm.joinPath(dir,"w780-"+path.slice(1));
      if(fm.fileExists(file))return load?fm.readImage(file):null;
      const request=new Request("https://image.tmdb.org/t/p/w780"+path);
      request.timeoutInterval=5;
      const image=await request.loadImage();
      fm.writeImage(file,image);
      return image;
    }catch(error){return null;}
  }
  // Official title artwork. Cached as files so a widget refresh never rewrites saved progress.
  async function titleLogo(x,load=true){
    const md=x&&metadata[x.t],id=Number(md?.id);
    if(small||!widgetPosters||!Number.isSafeInteger(id)||id<1||!["movie","tv"].includes(md.type)||!Keychain.contains(TMDB_KEY))return null;
    try{
      const fm=FileManager.local(),dir=fm.joinPath(fm.documentsDirectory(),"MarvelTrackerPosters");
      if(!fm.fileExists(dir))fm.createDirectory(dir,true);
      const base="logo-"+md.type+"-"+id,file=fm.joinPath(dir,base+".png"),none=fm.joinPath(dir,base+".none");
      if(fm.fileExists(file))return load?fm.readImage(file):null;
      if(fm.fileExists(none))return null;
      const found=await api("/"+md.type+"/"+id+"/images?include_image_language=en");
      const logo=(found.logos||[]).filter(l=>/^\/[a-z0-9_.-]+\.png$/i.test(l.file_path)).sort((a,b)=>(b.vote_average||0)-(a.vote_average||0))[0];
      if(!logo){fm.writeString(none,"");return null;}
      const request=new Request("https://image.tmdb.org/t/p/w500"+logo.file_path);
      request.timeoutInterval=5;
      const image=await request.loadImage();
      fm.writeImage(file,image);
      return image;
    }catch(error){return null;}
  }
  const [largeArt,logo,covers]=await Promise.all([
    leadArt(lead),
    titleLogo(lead),
    Promise.all(shelf.map(x=>widgetPosters?posterImage(x):null)),
    titleLogo(queue[1],false),
    leadArt(queue[1],false) // ready for when the lead title is marked watched
  ]);
  const art=largeArt||(lead&&widgetPosters?await posterImage(lead,false):null);

  const w=new ListWidget();
  w.setPadding(pad,pad,pad,pad);
  w.spacing=0;
  w.url=ctx.openURL;
  if(art){
    const canvas=new DrawContext();
    canvas.size=new Size(canvasWidth,canvasHeight);
    canvas.opaque=true;
    canvas.respectScreenScale=true;
    canvas.setFillColor(new Color(ground));
    canvas.fillRect(new Rect(0,0,canvasWidth,canvasHeight));
    const scale=Math.max(canvasWidth/art.size.width,(tall?0:canvasHeight*(small||wide?1:.8))/art.size.height);
    const artWidth=art.size.width*scale,artHeight=art.size.height*scale;
    canvas.drawImageInRect(art,new Rect((canvasWidth-artWidth)/2,wide?(canvasHeight-artHeight)*.2:0,artWidth,artHeight));
    for(let y=0;y<70;y+=2){
      canvas.setFillColor(new Color("#000000",.6*(1-y/70)));
      canvas.fillRect(new Rect(0,y,canvasWidth,2));
    }
    // Comic-print halftone: dots in the ground colour swell until they swallow the art.
    const start=Math.round(canvasHeight*(tall?.21:small||wide?.3:.16)),end=Math.round(canvasHeight*(tall?.5:small||wide?1:.55)),pitch=small?5:7;
    for(let y=start;y<end;y+=2){
      const t=(y-start)/(end-start);
      canvas.setFillColor(new Color(ground,.95*t*(2-t)*t));
      canvas.fillRect(new Rect(0,y,canvasWidth,2));
    }
    canvas.setFillColor(new Color(ground));
    for(let y=start,line=0;y<end;y+=pitch/2,line++){
      const radius=pitch*.62*(y-start)/(end-start);
      if(radius<.5)continue;
      for(let x=line%2?pitch/2:0;x<=canvasWidth+pitch;x+=pitch)canvas.fillEllipse(new Rect(x-radius,y-radius,radius*2,radius*2));
    }
    if(end<canvasHeight){
      canvas.setFillColor(new Color(ground));
      canvas.fillRect(new Rect(0,end,canvasWidth,canvasHeight-end));
    }
    w.backgroundImage=canvas.getImage();
  }else{
    const background=new LinearGradient();
    background.colors=[new Color(T.bg[0]),new Color(ground)];
    background.locations=[0,1];
    background.startPoint=new Point(0,0);
    background.endPoint=new Point(0,1);
    w.backgroundGradient=background;
  }
  function text(parent,value,font,color=ink,lines=1){
    const node=parent.addText(String(value));
    node.font=font;
    node.textColor=new Color(color);
    node.lineLimit=lines;
    node.minimumScaleFactor=.7;
    node.leftAlignText();
    return node;
  }
  function icon(parent,name,size,color){
    const symbol=SFSymbol.named(name);
    symbol.applyFont(Font.boldSystemFont(size));
    const image=parent.addImage(symbol.image);
    image.imageSize=new Size(size,size);
    image.tintColor=new Color(color);
  }
  function act(node,title,id){
    if(typeof node.setAction==="function")node.setAction(title,{id});
    else node.url=ctx.openURL;
  }
  function round(parent,name,size,fill,color){
    const button=parent.addStack();
    button.size=new Size(size,size);
    button.cornerRadius=size/2;
    button.backgroundColor=fill;
    button.centerAlignContent();
    button.addSpacer();
    icon(button,name,Math.round(size*.4),color);
    button.addSpacer();
    return button;
  }
  const remaining=x=>x.n&&watched(x)>0?epCount(x)+" of "+x.n+" episodes":duration(x.m-watched(x))+(watched(x)>0?" left":"");
  const countdown=days===1?"1 day":days+" days";

  const top=w.addStack();
  top.centerAlignContent();
  const badge=top.addStack();
  badge.backgroundColor=new Color("#E62429");
  badge.setPadding(small?1:2,small?4:6,small?1:2,small?4:6);
  text(badge,"MARVEL",display(small?13:tall?21:17));
  top.addSpacer();
  if(!small)text(top,countdown+" to Secret Wars",Font.semiboldSystemFont(tall?14:12));
  w.addSpacer();
  const heading=w.addStack();
  heading.bottomAlignContent();
  const copy=heading.addStack();
  copy.layoutVertically();
  if(logo){
    const maxWidth=contentWidth-(tall?46:40)-20,maxHeight=tall?70:medium?46:50;
    const scale=Math.min(maxWidth/logo.size.width,maxHeight/logo.size.height);
    copy.addImage(logo).imageSize=new Size(logo.size.width*scale,logo.size.height*scale);
    copy.addSpacer(8);
    text(copy,lead.t,Font.semiboldSystemFont(tall?15:13));
  }else text(copy,lead?lead.t:"Everything watched",display(tall?36:small?20:28),ink,tall?3:small?2:1);
  copy.addSpacer(3);
  text(copy,small?countdown+" to Secret Wars":lead?remaining(lead)+(medium?", "+all.count+" of "+all.length+" watched":""):"Your whole list is complete",Font.mediumSystemFont(small?11:13),muted);
  if(lead&&!small){
    heading.addSpacer();
    act(round(heading,"checkmark",tall?46:40,new Color("#FFFFFF"),"#000000"),"Mark "+lead.t+" watched","complete:"+lead.t);
  }
  if(!small&&!medium){
    const coverWidth=tall?Math.floor((contentWidth-34)/4):50,coverHeight=Math.round(coverWidth*1.5);
    w.addSpacer(tall?16:9);
    const row=w.addStack();
    shelfGroups.forEach((group,groupIndex)=>{
      if(groupIndex)row.addSpacer();
      const block=row.addStack();
      block.layoutVertically();
      const blockWidth=coverWidth*perGroup+8*(perGroup-1);
      const label=block.addStack();
      label.size=new Size(blockWidth,tall?16:13);
      label.centerAlignContent();
      text(label,group.label,Font.semiboldSystemFont(tall?13:11));
      label.addSpacer();
      text(label,group.left?group.left+" left":"All watched",Font.regularSystemFont(tall?12:10),muted);
      block.addSpacer(tall?7:4);
      const strip=block.addStack();
      group.picks.forEach((x,position)=>{
        const index=shelf.indexOf(x);
        if(position)strip.addSpacer(8);
        const column=strip.addStack();
        column.layoutVertically();
        const cover=column.addStack();
        cover.size=new Size(coverWidth,coverHeight);
        cover.cornerRadius=5;
        cover.backgroundColor=new Color("#2C2C2F");
        cover.centerAlignContent();
        if(covers[index]){
          const image=cover.addImage(covers[index]);
          image.imageSize=new Size(coverWidth,coverHeight);
          image.applyFillingContentMode();
        }else{
          cover.setPadding(6,6,6,6);
          text(cover,x.t,Font.boldSystemFont(tall?11:9),ink,4);
        }
        column.addSpacer(6);
        const button=column.addStack();
        button.size=new Size(coverWidth,tall?25:20);
        button.cornerRadius=tall?12.5:10;
        button.backgroundColor=new Color("#FFFFFF",.14);
        button.centerAlignContent();
        button.addSpacer();
        icon(button,"checkmark",tall?9:8,T.accent);
        button.addSpacer(4);
        text(button,x.m>=60?hours(x.m-watched(x)):duration(x.m-watched(x)),Font.semiboldSystemFont(tall?11:9));
        button.addSpacer();
        act(button,"Mark "+x.t+" watched","complete:"+x.t);
      });
      if(group.picks.length<perGroup)strip.addSpacer();
    });
    w.addSpacer(tall?14:9);
    const footer=w.addStack();
    footer.centerAlignContent();
    // Drawn at fixed positions: nested widget stacks truncate these on iPhone.
    function drawing(width,height){
      const context=new DrawContext();
      context.size=new Size(width,height);
      context.opaque=false;
      context.respectScreenScale=true;
      return {
        write(value,font,color,x,y,w,h,right){context.setFont(font);context.setTextColor(new Color(color));right?context.setTextAlignedRight():context.setTextAlignedLeft();context.drawTextInRect(String(value),new Rect(x,y,w,h));},
        meter(ratio,x,y,w){for(const [length,color] of [[w,new Color("#FFFFFF",.2)],[w*Math.min(1,ratio),new Color(T.accent)]]){context.setFillColor(color);context.fillRect(new Rect(x,y,length,3));}},
        place(parent){parent.addImage(context.getImage()).imageSize=new Size(width,height);}
      };
    }
    const figureWidth=contentWidth-(tall?100:80),figures=drawing(figureWidth,tall?40:30);
    [[all.count+"/"+all.length,"titles"],[hours(all.seen),"watched"],[all.percent+"%","of Marvel"]].forEach(([value,label],index)=>{
      const x=Math.round(figureWidth*[0,.37,.76][index]),room=figureWidth*[.37,.39,.24][index];
      figures.write(value,display(tall?20:15),ink,x,0,room,tall?26:19);
      figures.write(label,Font.mediumSystemFont(tall?11:9),muted,x,tall?25:18,room,tall?15:12);
    });
    figures.place(footer);
    footer.addSpacer();
    for(const [id,label,name,enabled] of [["undo","Undo","arrow.uturn.backward",history.length>0],["redo","Redo","arrow.uturn.forward",redoHistory.length>0]]){
      if(id==="redo")footer.addSpacer(8);
      const button=round(footer,name,tall?38:30,new Color("#FFFFFF",enabled?.16:.07),enabled?ink:"#6A6A70");
      if(enabled)act(button,label,id);
      else button.url=ctx.openURL;
    }
    if(tall){
      const names={"Infinity Saga":"Infinity","Multiverse Saga":"Multiverse","Defenders Saga":"Defenders","Marvel Television":"Marvel TV","X-Men Universe":"X-Men","Spider-Man Universe":"Spider-Man","Fantastic Four":"Fantastic 4","Legacy Films":"Legacy"};
      const closest=groups.map(([name])=>({name:names[name],...stats(titles.filter(x=>x.g===name))})).filter(g=>g.left>0).sort((a,b)=>b.ratio-a.ratio).slice(0,3);
      if(closest.length){
        w.addSpacer(10);
        const meters=drawing(contentWidth,20),cell=(contentWidth-32)/3;
        closest.forEach((g,index)=>{
          const x=index*(cell+16);
          meters.write(g.name,Font.mediumSystemFont(11),muted,x,0,cell-24,14);
          meters.write(g.percent+"%",Font.boldSystemFont(11),ink,x+cell-30,0,30,14,true);
          meters.meter(g.ratio,x,16,cell);
        });
        meters.place(w);
      }
    }
  }
  w.refreshAfterDate=new Date(Date.now()+15*60000);
  return w;
};
