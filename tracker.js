// MARVEL_TRACKER_MODULE_V1
// V8.2.6 — Target Avengers: Secret Wars and add Avengers: Doomsday to the catalog.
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
  if(updateInfo.version!=="8.2.6"){
    updateInfo.version="8.2.6";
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

  const MODERN_HTML="<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\"><meta name=\"color-scheme\" content=\"dark\"><style>\n:root{color-scheme:dark;font:100%/1.5 -apple-system,BlinkMacSystemFont,\"Helvetica Neue\",sans-serif;--bg:#101113;--card:#1e2024;--text:#f5f5f7;--muted:#b8bbc3;--border:#3c3f47;--accent:#8ae1a5;--red:#ff8089;--gold:#f2cd85;--blue:#85c8f6;--purple:#c4adf0}\n*{box-sizing:border-box}html{background:var(--bg);color:var(--text);-webkit-text-size-adjust:100%}body{margin:0;padding:calc(env(safe-area-inset-top) + 18px) 20px calc(104px + env(safe-area-inset-bottom));-webkit-tap-highlight-color:transparent}\nbutton,input,select{font:inherit;color:inherit}button{border:0;cursor:pointer;touch-action:manipulation;background:var(--card);border-radius:12px;padding:11px 14px;min-height:44px;font-weight:600;font-size:.875rem}button:active{filter:brightness(1.3);transform:scale(.98)}button:disabled{opacity:.4}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:4px}input,select{width:100%;min-width:0;min-height:48px;border:1px solid var(--border);border-radius:12px;background:var(--card);padding:11px 12px;font-size:1rem}input::placeholder{color:var(--muted)}\n.brand{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:.75rem;color:var(--muted);margin-bottom:22px}.marvel{color:#fff;background:#d91c2c;padding:2px 5px;font-weight:900;letter-spacing:-.04em;font-size:.875rem}.top{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:0 0 24px}.top h1{font-size:2.1rem;line-height:1.05;letter-spacing:-.035em;margin:0;font-weight:750}.top button{background:transparent;border:1px solid var(--border)}.muted{color:var(--muted);font-size:.8125rem;line-height:1.5}.small{font-size:.75rem}.caps{font-size:.75rem;font-weight:600;color:var(--muted);letter-spacing:.025em}.section{font-size:1.25rem;font-weight:700;letter-spacing:-.025em;line-height:1.25;margin:30px 0 14px}\n.discoverBar{display:flex;gap:6px;overflow:auto;scrollbar-width:none;margin-bottom:18px}.discoverBar button{flex:none;background:transparent;border:1px solid var(--border);border-radius:22px;padding:9px 16px}\n.feature{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:flex-end;min-height:390px;border-radius:18px;background:var(--card);margin-bottom:24px}.feature>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 25%;z-index:-2}.feature:after{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,#0000 5%,#0003 25%,#08090be8 68%,#08090b 100%)}.featureCopy{padding:22px;width:100%}.featureCopy .caps{color:#e1e4ea}.feature h2{font-size:2rem;line-height:1.08;letter-spacing:-.035em;max-width:20ch;margin:8px 0 12px}.featureMeta{font-size:.8125rem;color:#e1e4ea;margin-bottom:10px}.featureSummary{font-size:.875rem;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:#c7cad1;margin:0 0 18px;max-width:50ch}.feature .actions button{flex:0 1 auto;min-width:100px}\n.actions{display:flex;gap:8px;flex-wrap:wrap}.actions button{flex:1;min-width:80px}.watch,.primary{background:var(--accent)!important;color:#101815!important}.secondary{background:#33363c;color:#fff}.danger{color:var(--red)}\n.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 12px}.tile{min-width:0;position:relative}.cover{position:relative;display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:2/3;overflow:hidden;border-radius:10px;background:var(--card);padding:0;border:1px solid #ffffff10}.cover img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;z-index:1}.placeholder{padding:12px;font-size:.8125rem;line-height:1.4;text-align:center;color:var(--muted)}.tag{position:absolute;top:7px;left:7px;z-index:2;background:#111d;color:white;font-size:.6875rem;font-weight:700;border-radius:5px;padding:3px 6px}.quick{position:absolute;right:4px;top:4px;z-index:3;min-height:44px;width:44px;padding:0;background:transparent;border-radius:50%;font-size:1.25rem}.quick>span{display:grid;place-items:center;width:29px;height:29px;margin:auto;border-radius:50%;background:#101113ed;color:#fff;border:1px solid #ffffff66}.name{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.8125rem;font-weight:600;line-height:1.35;margin:9px 0 4px;min-height:2.7em}.tile .small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bar{height:4px;background:var(--border);border-radius:4px;overflow:hidden;margin:10px 0}.bar i{display:block;height:100%;border-radius:inherit;background:var(--accent)}.tile .bar{height:3px;margin-bottom:0}.rail{display:grid;grid-auto-flow:column;grid-auto-columns:116px;gap:12px;overflow:auto;scroll-snap-type:x proximity;padding:0 0 10px;scrollbar-width:none}.rail>.tile{scroll-snap-align:start}.rankedRail{grid-auto-columns:144px}.rankedItem{position:relative;padding-left:20px}.rankedItem>span{position:absolute;top:8px;left:0;font-weight:800;font-size:2rem;line-height:1;color:white;text-shadow:0 2px 6px #000;z-index:4}\n.resumeRail{grid-auto-columns:min(82vw,340px)}.resumeCard{scroll-snap-align:start;overflow:hidden;border-radius:14px;background:var(--card)}.resumeArt{display:block;position:relative;width:100%;height:138px;overflow:hidden;border-radius:0;padding:0;background:var(--border)}.resumeArt img{width:100%;height:100%;object-fit:cover;object-position:center 26%}.resumeBody{padding:14px}.resumeTitle{display:block;font-size:.9375rem;line-height:1.3;margin-bottom:4px}.resumeActions{margin-top:12px}.resumeActions button{font-size:.8125rem}\n.hero{background:var(--card);padding:20px;border-radius:16px;margin:22px 0}.heroTop,.split{display:flex;align-items:center;justify-content:space-between;gap:14px}.huge{font-size:2rem;line-height:1.1;font-weight:700;letter-spacing:-.035em;font-variant-numeric:tabular-nums;margin-top:6px}.statgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.stat{min-width:0;padding:14px 10px;border-radius:12px;background:var(--card)}.hero .stat{background:#ffffff08}.stat b{display:block;font-size:1.25rem;line-height:1.2;letter-spacing:-.025em;margin-bottom:5px}.stat .caps{font-size:.6875rem;letter-spacing:0}\n.chips{display:flex;overflow:auto;gap:7px;padding:10px 0 18px;scrollbar-width:none}.chip{flex:none;border:1px solid var(--border);border-radius:22px;background:transparent;padding:8px 14px;font-size:.8125rem;color:var(--muted)}.chip.on{background:var(--accent);color:#101815;border-color:transparent}.filters{display:grid;grid-template-columns:1fr 1fr;gap:10px}.row{display:flex;align-items:center;gap:12px;text-align:left;width:100%;background:var(--card);padding:15px;border-bottom:1px solid #ffffff0b;border-radius:12px;margin:5px 0}.row b{font-size:.9375rem}.row .body{flex:1;min-width:0}.row .end{margin-left:auto;color:var(--muted);font-size:.8125rem;white-space:nowrap}.day{padding:18px;background:var(--card);border-radius:14px;margin:10px 0}.day h3{margin:0 0 12px;color:var(--accent);font-size:.875rem}.day div{margin:7px 0;font-size:.875rem}\n.nav{position:fixed;bottom:0;left:0;right:0;z-index:10;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;padding:10px 12px calc(8px + env(safe-area-inset-bottom));background:#191b20ed;border-top:1px solid #ffffff12;-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px)}.nav button{min-width:0;background:transparent;color:var(--muted);font-size:.625rem;padding:3px 0;font-weight:600}.nav button span{display:block;height:25px;margin-bottom:3px}.nav svg{height:23px;width:23px;stroke-width:1.8}.nav button.on{color:var(--accent)}\n.dialog{position:fixed;inset:0;z-index:20;display:flex;align-items:flex-end;background:#0009}.sheet{background:#1b1d21;border:1px solid #ffffff15;box-shadow:0 -20px 80px #0008;max-height:90dvh;overflow:auto;overscroll-behavior:contain;border-radius:24px 24px 0 0;width:100%;padding:12px 20px calc(24px + env(safe-area-inset-bottom))}.sheet:before{content:\"\";display:block;width:34px;height:4px;background:#ffffff35;border-radius:4px;margin:0 auto 12px}.sheet h2{font-size:1.5rem;letter-spacing:-.025em;line-height:1.15;margin:0 0 10px}.sheethead{display:flex;align-items:center;gap:16px;margin-top:16px}.sheethead>.cover{width:92px;flex:none}.sheethead>div{min-width:0;flex:1}.episodeLine{display:flex;align-items:center;gap:6px}.episode{display:flex;align-items:center;gap:12px;flex:1;text-align:left;width:100%;padding:12px 6px;background:transparent;border-bottom:1px solid var(--border);border-radius:0}.episode .mark{font-size:1.25rem;color:var(--accent)}.episode>div{flex:1;min-width:0}.episode b{font-size:.875rem}.episodeEdit{padding:8px;min-width:44px;font-size:.75rem}.toast{position:fixed;left:20px;right:20px;bottom:calc(86px + env(safe-area-inset-bottom));z-index:40;padding:14px 16px;border-radius:14px;background:#30343afa;box-shadow:0 6px 30px #0006;font-size:.875rem}.toast[hidden]{display:none}.empty{text-align:center;padding:36px 16px;color:var(--muted);font-size:.875rem}.spacer{height:14px}.busy button,.busy input,.busy select{pointer-events:none}.busy #app{opacity:.72}\n@media(min-width:650px){body{max-width:940px;margin:auto;padding-left:32px;padding-right:32px}.nav{max-width:940px;margin:auto}.feature{min-height:450px}.featureCopy{padding:32px}.feature h2{font-size:3rem}.rail{grid-auto-columns:152px;gap:16px}.rankedRail{grid-auto-columns:180px}.resumeRail{grid-auto-columns:330px}.grid{grid-template-columns:repeat(5,minmax(0,1fr));gap:24px 16px}.sheet{max-width:650px;margin:auto auto 0}}\n@media(max-width:350px){body{padding-left:14px;padding-right:14px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.feature h2{font-size:1.75rem}.filters{grid-template-columns:1fr}}\n@media(prefers-reduced-transparency:reduce){.nav{background:#191b20;backdrop-filter:none;-webkit-backdrop-filter:none}}\n@media(prefers-contrast:more){:root{--muted:#dedee4;--border:#737780}.row,.hero,.stat,.sheet{border:1px solid var(--border)}}\n@media(prefers-reduced-motion:reduce){button:active{transform:none}}\ndetails{margin:14px 0;border-top:1px solid var(--border);padding-top:8px}summary{min-height:44px;padding:10px 0;font-weight:600;cursor:pointer}\n.playerLayer{position:fixed;inset:0;z-index:1000;background:#050608;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}\n.playerTop{display:flex;align-items:center;gap:16px;padding:12px 16px;background:#111316;border-bottom:1px solid #ffffff18}\n.playerTop strong{flex:1;min-width:0;font-size:15px;line-height:1.4}\n.playerTop button{min-width:64px;min-height:44px}\n.playerLayer iframe{width:100%;flex:1;min-height:0;border:0;background:#000}\n.playerHint{padding:10px 16px;margin:0;color:#aeb3bc;font-size:12px;background:#111316}\n</style></head><body><div id=\"app\"><div class=\"hero\"><div class=\"caps\">MARVEL // LATVERIA</div><h1>Loading your multiverse</h1><p class=\"muted\">Preparing your local watch history…</p></div></div><div id=\"nav\" class=\"nav\"></div><div id=\"modal\"></div><div id=\"toast\" class=\"toast\" hidden></div><script>window.__ready=false;window.__startupError=\"\";window.addEventListener(\"error\",function(e){window.__startupError=String(e.message||\"Page error\");});</script><script>\n(function(){\n\"use strict\";\nlet S=__INITIAL__, tab=\"home\", cat=\"all\", query=\"\", universe=\"all\", status=\"all\", sort=\"smart\", active=null, pending=false, toastTimer;\nconst $=id=>document.getElementById(id), E=v=>String(v??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c])), dur=m=>m>=60?Math.floor(m/60)+\"h \"+m%60+\"m\":m+\"m\", hr=m=>(m/60).toFixed(1).replace(/\\.0$/,\"\")+\"h\", pct=x=>x.m?Math.round(x.w/x.m*100):0, bar=(n,c=\"\")=>'<div class=\"bar\"><i style=\"width:'+Math.max(0,Math.min(100,n))+'%;'+(c?'background:'+c:'')+'\"></i></div>';\nconst priority=[\"Essential\",\"Recommended\",\"MCU\",\"Alternate\",\"Optional\"], colors=[\"#ff6572\",\"#ffc857\",\"#61b9ff\",\"#b79aff\",\"#a0ada6\"];\nconst cats=[[\"all\",\"All\"],[\"essentials\",\"Essentials\"],[\"recommended\",\"Recommended\"],[\"movies\",\"Movies\"],[\"series\",\"Series\"],[\"continue\",\"Continue watching\"],[\"my-list\",\"My List\"],[\"completed\",\"Completed\"]];\nfunction lookup(id){return S.items.find(x=>x.id===Number(id))}\nfunction send(action,data={}){if(pending)return;pending=true;document.body.classList.add(\"busy\");toast(\"Saving…\");window.location.href=\"https://marvel-bridge.invalid/action/__BRIDGE__/\"+encodeURIComponent(JSON.stringify({action,...data}));}\n\nwindow.__apply=function(next,message){const oldTop=window.scrollY,modalTop=document.querySelector(\".sheet\")?.scrollTop||0;S=next;pending=false;document.body.classList.remove(\"busy\");render();window.scrollTo(0,oldTop);if(active!==null){showDetail(active);const sh=document.querySelector(\".sheet\");if(sh)sh.scrollTop=modalTop;}toast(message||\"Saved\");};\nwindow.__error=function(message){pending=false;document.body.classList.remove(\"busy\");toast(message||\"Action failed\");};\nfunction toast(msg){clearTimeout(toastTimer);$(\"toast\").hidden=false;$(\"toast\").textContent=msg;toastTimer=setTimeout(()=>$(\"toast\").hidden=true,2400);}\nfunction go(t){document.body.style.overflow=\"\";tab=t;active=null;$(\"modal\").innerHTML=\"\";render();window.scrollTo(0,0);}\nfunction changeCat(c){cat=c;render();}function changeUniverse(v){universe=v;render();}function changeStatus(v){status=v;render();}function changeSort(v){sort=v;render();}\nfunction search(v){query=v;$(\"cards\").innerHTML=libraryCards();}\nfunction cover(x){return '<div class=\"placeholder\">'+E(x.t)+'</div>'+(x.poster?'<img loading=\"lazy\" referrerpolicy=\"no-referrer\" src=\"'+E(x.poster)+'\" alt=\"\" onerror=\"this.remove()\">':'');}\nfunction tile(x){return '<article class=\"tile\"><button class=\"cover\" onclick=\"showDetail('+x.id+')\" aria-label=\"'+E(x.t)+'\">'+cover(x)+'<span class=\"tag\">'+(x.done?'✓':E(x.year||priority[x.p]))+'</span></button><button class=\"quick\" aria-label=\"'+(x.listed?'Remove from My List':'Add to My List')+'\" aria-pressed=\"'+x.listed+'\" onclick=\"send(\\'list\\',{id:'+x.id+'})\">'+'<span>'+(x.listed?'✓':'+')+'</span></button><div class=\"name\" onclick=\"showDetail('+x.id+')\">'+E(x.t)+'</div><div class=\"muted small\">'+(x.n?x.epDone+'/'+x.n+' ep':dur(x.m))+' · '+(x.rating==null?E(priority[x.p]):'★ '+Number(x.rating).toFixed(1))+'</div>'+bar(pct(x),colors[x.p])+'</article>';}\nfunction grid(l){return l.length?'<div class=\"grid\">'+l.map(tile).join(\"\")+'</div>':'<div class=\"empty\">No matching titles</div>';}\nfunction metric(label,v){return '<div class=\"stat\"><b>'+E(v)+'</b><span class=\"caps\">'+E(label)+'</span></div>';}\nfunction rail(label,list){\n  if(!list.length)return \"\";\n  return '<h2 class=\"section\">'+E(label)+'</h2><div class=\"rail\" tabindex=\"0\" aria-label=\"'+E(label)+'\">'+list.map(tile).join(\"\")+'</div>';\n}\nfunction canContinue(x){return !x.hiddenContinue&&!x.done&&(x.w>0||x.recent!==null);}\nfunction nextEpisode(x){\n  const entries=x.episodes||[];\n  const previous=x.recent?.episode;\n  if(Number.isInteger(previous)&&previous>0&&entries[previous-1]&&entries[previous-1].w<entries[previous-1].m)return previous;\n  const next=entries.findIndex(e=>e.w<e.m);\n  return next<0?1:next+1;\n}\nfunction resumeCard(x){\n  const episode=x.mediaType===\"tv\"?nextEpisode(x):null;\n  const position=episode?x.episodes[episode-1]?.w||0:x.w;\n  const context=episode?'S'+x.season+' · E'+episode+' · ':'';\n  const status=position>0?dur(position)+' logged':episode?'Ready to watch':'Player opened';\n  return '<article class=\"resumeCard\"><button class=\"resumeArt\" aria-label=\"Details for '+E(x.t)+'\" onclick=\"showDetail('+x.id+')\">'+(x.poster?'<img src=\"'+E(x.poster)+'\" loading=\"lazy\" alt=\"\">':'')+'</button><div class=\"resumeBody\"><b class=\"resumeTitle\">'+E(x.t)+'</b><span class=\"muted\">'+context+status+'</span>'+bar(pct(x),colors[x.p])+'<div class=\"actions resumeActions\">'+(x.mediaId?'<button class=\"watch\" onclick=\"openPlayer('+x.id+')\">▶ Continue</button>':'')+'<button onclick=\"showDetail('+x.id+')\">Update progress</button><button onclick=\"send(\\'hideContinue\\',{id:'+x.id+'})\">Remove</button></div></div></article>';\n}\nfunction browse(category,ranking=\"smart\"){\n  cat=category;sort=ranking;query=\"\";universe=\"all\";status=\"all\";go(\"library\");\n}\nfunction rankedRail(items){\n  if(!items.length)return \"\";\n  return '<h2 class=\"section\">Top rated Marvel titles</h2><div class=\"rail rankedRail\" tabindex=\"0\" aria-label=\"Top rated Marvel titles\">'+items.map((item,i)=>'<div class=\"rankedItem\"><span aria-hidden=\"true\">'+(i+1)+'</span>'+tile(item)+'</div>').join(\"\")+'</div>';\n}\nfunction home(){\n  const next=S.next.map(lookup).filter(Boolean);\n  const recent=S.items.filter(x=>x.recent!==null).sort((a,b)=>a.recent.index-b.recent.index);\n  const resume=S.items.filter(canContinue).sort((a,b)=>(a.recent?.index??Infinity)-(b.recent?.index??Infinity)||a.smart-b.smart);\n  const x=resume[0]||next[0];\n  const poster=x?.backdrop||x?.poster?.replace(\"/w342/\",\"/w780/\");\n  const picks=S.items.filter(y=>!y.done&&y.rating>0&&y.poster).sort((a,b)=>b.rating-a.rating||a.smart-b.smart).slice(0,10);\n  const releases=S.items.filter(y=>!y.done&&y.year&&y.poster).sort((a,b)=>b.year-a.year||a.smart-b.smart).slice(0,10);\n  const discovery='<div class=\"discoverBar\"><button onclick=\"browse(\\'movies\\')\">Movies</button><button onclick=\"browse(\\'series\\')\">TV</button><button onclick=\"browse(\\'all\\',\\'rating\\')\">Discover</button><button onclick=\"browse(\\'my-list\\')\">My List</button></div>';\n  const feature=x?'<section class=\"feature\">'+(poster?'<img src=\"'+E(poster)+'\" alt=\"\">':'')+'<div class=\"featureCopy\"><div class=\"caps\">'+(resume.length?'Continue watching':'Next essential')+'</div><h2>'+E(x.t)+'</h2><div class=\"featureMeta\">'+E([x.year,x.n?\"TV\":\"Movie\",x.rating>0?\"★ \"+Number(x.rating).toFixed(1):null].filter(Boolean).join(\" · \"))+'</div>'+(x.overview?'<p class=\"featureSummary\">'+E(x.overview)+'</p>':'')+'<div class=\"actions\">'+(x.mediaId?'<button class=\"watch\" onclick=\"openPlayer('+x.id+')\">▶ '+(resume.length?'Continue':'Watch')+'</button>':'')+'<button class=\"secondary\" onclick=\"showDetail('+x.id+')\">Details</button></div></div></section>':'';\n  const continuing=resume.length?'<h2 class=\"section\">Continue watching</h2><p class=\"muted\">Log your progress here after watching.</p><div class=\"rail resumeRail\" tabindex=\"0\" aria-label=\"Continue watching\">'+resume.slice(0,12).map(resumeCard).join(\"\")+'</div>':'';\n  return discovery+feature+continuing+rail(\"My List\",S.items.filter(y=>y.listed))+rail(\"Up next for Secret Wars\",next)+'<div class=\"hero\"><div class=\"split\"><div><div class=\"caps\">Until Secret Wars</div><div class=\"huge\">'+S.days+' days</div></div><div><div class=\"caps\">Essentials watched</div><div class=\"huge\">'+S.essentials.percent+'%</div></div></div>'+bar(S.essentials.percent)+'<div class=\"split muted\"><span>'+hr(S.essentials.left)+' left to watch</span><button onclick=\"go(\\'planner\\')\">View plan</button></div></div>'+rail(\"Highly rated\",picks)+rail(\"Recently opened\",recent.slice(0,12))+rail(\"Recent releases\",releases);\n}\nfunction libraryCards(){let l=S.items.filter(x=>(universe===\"all\"||x.g===universe)&&(!query||x.t.toLowerCase().includes(query.toLowerCase()))&&(status===\"all\"||status===\"unfinished\"&&!x.done||status===\"watched\"&&x.done||status===\"partial\"&&x.w>0&&!x.done));if(cat===\"essentials\")l=l.filter(x=>x.p===0);if(cat===\"recommended\")l=l.filter(x=>x.p===1);if(cat===\"movies\")l=l.filter(x=>!x.n&&!x.short);if(cat===\"series\")l=l.filter(x=>x.n);if(cat===\"continue\")l=l.filter(canContinue);if(cat===\"my-list\")l=l.filter(x=>x.listed);if(cat===\"completed\")l=l.filter(x=>x.done);l.sort((a,b)=>sort===\"rating\"?(b.rating||0)-(a.rating||0)||a.smart-b.smart:sort===\"az\"?a.t.localeCompare(b.t):sort===\"short\"?(a.m-a.w)-(b.m-b.w):sort===\"year\"?(a.year||9999)-(b.year||9999):sort===\"universe\"?a.order-b.order:a.smart-b.smart);return '<div class=\"muted\" style=\"margin:8px 0 12px\">'+l.length+' titles</div>'+grid(l);}\nfunction library(){return '<input aria-label=\"Search titles\" placeholder=\"Search movies and series\" value=\"'+E(query)+'\" oninput=\"search(this.value)\"><div class=\"chips\">'+cats.map(([v,l])=>'<button class=\"chip '+(cat===v?'on':'')+'\" onclick=\"changeCat(\\''+v+'\\')\">'+l+'</button>').join(\"\")+'</div><div class=\"filters\"><select aria-label=\"Universe\" onchange=\"changeUniverse(this.value)\"><option value=\"all\">All universes</option>'+S.groups.map(g=>'<option '+(universe===g.name?'selected':'')+' value=\"'+E(g.name)+'\">'+E(g.name)+'</option>').join(\"\")+'</select><select aria-label=\"Status\" onchange=\"changeStatus(this.value)\">'+[[\"all\",\"All statuses\"],[\"unfinished\",\"Unfinished\"],[\"partial\",\"In progress\"],[\"watched\",\"Completed\"]].map(([v,l])=>'<option value=\"'+v+'\" '+(status===v?'selected':'')+'>'+l+'</option>').join(\"\")+'</select><select aria-label=\"Sort\" onchange=\"changeSort(this.value)\">'+[[\"smart\",\"Smart order\"],[\"rating\",\"Top rated\"],[\"universe\",\"Universe order\"],[\"az\",\"A–Z\"],[\"short\",\"Shortest remaining\"],[\"year\",\"Release year\"]].map(([v,l])=>'<option value=\"'+v+'\" '+(sort===v?'selected':'')+'>'+l+'</option>').join(\"\")+'</select></div><div id=\"cards\">'+libraryCards()+'</div>';}\nfunction planner(){return '<div class=\"hero\"><div class=\"caps\">Storyline route</div><div class=\"huge\">'+hr(S.plan.remaining)+'</div><div class=\"muted\">Remaining including prerequisites</div><div class=\"spacer\"></div><div class=\"statgrid\">'+metric(\"Required\",dur(S.plan.required))+metric(\"Your pace\",dur(S.plan.target))+metric(\"Days needed\",S.plan.daysNeeded)+'</div><p class=\"muted\" style=\"color:'+(S.plan.late?'var(--gold)':'var(--accent)')+'\">'+(S.plan.late?'Your current viewing budget will miss the deadline.':'Your current pace meets the target.')+'</p></div><div class=\"row\"><div class=\"body\"><b>Daily minutes</b><div class=\"muted\">0 = automatic deadline pace</div></div><input id=\"budget\" type=\"number\" min=\"0\" max=\"1440\" value=\"'+S.budget+'\" style=\"width:80px\"><button onclick=\"send(\\'budget\\',{value:document.getElementById(\\'budget\\').value})\">Save</button></div><div class=\"actions\"><button onclick=\"send(\\'copyPlan\\')\">Copy full schedule</button></div><h2 class=\"section\">Upcoming viewing days</h2>'+S.plan.days.map(d=>'<div class=\"day\"><h3>DAY '+d.day+' · '+dur(d.minutes)+'</h3>'+d.parts.map(p=>'<div>'+E(p.t)+' <span class=\"muted\">· '+dur(p.m)+'</span></div>').join(\"\")+'</div>').join(\"\")+(S.plan.daysNeeded>S.plan.days.length?'<p class=\"muted\">Showing the first '+S.plan.days.length+' days. Copy the full schedule for the rest.</p>':'');}\nfunction stats(){return '<div class=\"hero\"><div class=\"caps\">All Marvel completion</div><div class=\"huge\">'+S.all.percent+'%</div>'+bar(S.all.percent)+'<div class=\"split muted\"><span>'+hr(S.all.seen)+' watched</span><span>'+hr(S.all.left)+' remaining</span></div></div><div class=\"statgrid\">'+metric(\"Titles\",S.all.count+\"/\"+S.all.length)+metric(\"Hours\",hr(S.all.seen))+metric(\"Essentials\",S.essentials.percent+\"%\")+'</div><h2 class=\"section\">Universe status</h2>'+S.groups.map(g=>'<button class=\"row\" onclick=\"marvelUniverse='+JSON.stringify(g.name).replace(/\"/g,\"&quot;\")+';marvelCategory=\\'all\\';go(\\'library\\')\"><div class=\"body\"><div class=\"split\"><b>'+E(g.name)+'</b><span class=\"end\">'+g.percent+'%</span></div>'+bar(g.percent)+'<div class=\"muted\">'+g.count+'/'+g.length+' titles · '+hr(g.seen)+' watched</div></div></button>').join(\"\")+'<h2 class=\"section\">Milestones</h2>'+[10,25,50,100,200,400].map(h=>'<div class=\"row\"><div class=\"body\"><b>'+h+' hours watched</b></div><span class=\"end\">'+(S.all.seen>=h*60?'✓ Unlocked':'Locked')+'</span></div>').join(\"\");}\nfunction setting(title,sub,action){return '<button class=\"row\" onclick=\"send(\\''+action+'\\')\"><span class=\"body\"><b>'+E(title)+'</b><span class=\"muted\" style=\"display:block\">'+E(sub)+'</span></span><span class=\"end\">›</span></button>';}\nfunction settings(){return '<h2 class=\"section\">App updates</h2>'+setting(\"Version 8.2.4\",S.updateInfo.status||\"Ready\",\"checkUpdates\")+'<p class=\"muted\">First opened: '+E(new Date(S.updateInfo.firstOpened).toLocaleString())+'<br>Last check: '+E(S.updateInfo.checkedAt?new Date(S.updateInfo.checkedAt).toLocaleString():\"Not checked\")+'</p>'+'<h2 class=\"section\">Appearance</h2><div class=\"chips\">'+S.themes.map(t=>'<button class=\"chip '+(t===S.theme?'on':'')+'\" onclick=\"send(\\'theme\\',{value:'+JSON.stringify(t).replace(/\"/g,\"&quot;\")+'})\">'+E(t)+'</button>').join(\"\")+'</div>'+setting(\"Widget thumbnails\",S.widgetPosters?\"Enabled · cache upcoming covers\":\"Disabled\",\"thumbnails\")+'<h2 class=\"section\">TMDB</h2>'+setting(\"TMDB connection\",S.connected?\"Connected\":\"Not connected\",\"connect\")+setting(\"Sync / resume full catalog\",S.cached+\"/\"+S.items.length+\" cached · \"+S.unresolved+\" unresolved\",\"sync\")+setting(\"Review ambiguous matches\",S.unresolved+\" titles\",\"review\")+setting(\"Automatic metadata refresh\",S.autoRefresh?\"On · foreground refresh\":\"Off\",\"autoRefresh\")+'<h2 class=\"section\">Data & backups</h2>'+setting(\"Automatic backup\",S.backupStatus,\"backup\")+setting(\"Export progress\",\"JSON, CSV or readable history\",\"export\")+setting(\"Restore progress\",\"Files, clipboard or latest backup\",\"restore\")+setting(\"Undo last change\",S.undo+\" changes available\",\"undo\")+setting(\"Redo last change\",S.redo+\" changes available\",\"redo\")+setting(\"Reset all progress\",\"Confirmation required\",\"resetAll\")+'<h2 class=\"section\">About</h2>'+setting(\"Classic checklist\",\"Switch to native Scriptable interface\",\"classic\")+setting(\"TMDB / JustWatch credits\",\"Metadata and provider attribution\",\"credits\")+'<p class=\"muted\">V8.2.4 · Your watch history and credentials stay on your device.</p>';}\nfunction navIcon(name){\n const paths={home:'<path d=\"m3 10 9-7 9 7v10H3z\"/><path d=\"M9 20v-7h6v7\"/>',library:'<rect x=\"3\" y=\"3\" width=\"7\" height=\"18\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"18\" rx=\"1\"/>',planner:'<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M7 3v4m10-4v4M3 11h18m-12 4h6\"/>',stats:'<path d=\"M4 20V10m8 10V4m8 16v-6\"/>',settings:'<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2\"/>'};\n return '<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" aria-hidden=\"true\">'+paths[name]+'</svg>';\n}\nfunction render(){document.documentElement.style.setProperty(\"--accent\",S.palette.accent);const title={home:\"Watch tonight\",library:\"Library\",planner:\"Watch plan\",stats:\"Progress\",settings:\"Settings\"}[tab];$(\"app\").innerHTML='<div class=\"brand\"><span class=\"marvel\">MARVEL</span>Watch collection</div><div class=\"top\"><h1>'+title+'</h1><button aria-label=\"Undo\" onclick=\"send(\\'undo\\')\" '+(!S.undo?'disabled':'')+'>↶</button></div>'+({home,library,planner,stats,settings}[tab]());$(\"nav\").innerHTML=[[\"home\",\"⌂\",\"Home\"],[\"library\",\"▤\",\"Library\"],[\"planner\",\"▦\",\"Planner\"],[\"stats\",\"▥\",\"Progress\"],[\"settings\",\"⚙\",\"Settings\"]].map(([t,i,l])=>'<button aria-current=\"'+(tab===t?'page':'false')+'\" class=\"'+(tab===t?'on':'')+'\" onclick=\"go(\\''+t+'\\')\"><span>'+navIcon(t)+'</span>'+l+'</button>').join(\"\");}\nfunction openPlayer(id,episode,player){\n  const x=lookup(id);\n  if(!x||!x.mediaId)return;\n  const number=Number.isInteger(episode)&&episode>0?episode:nextEpisode(x);\n  send(\"watch\",{id:x.id,episode:number,player:player||x.preferredPlayer||\"auto\"});\n}\n\nlet playerTrigger=null,playerPreviousOverflow=\"\",playbackSession=null,latestPlayback=null,playbackTimer=null,lastPlaybackSent=0;\nfunction flushPlayback(){\n clearTimeout(playbackTimer);playbackTimer=null;\n if(!latestPlayback)return;\n const payload=latestPlayback;latestPlayback=null;lastPlaybackSent=Date.now();\n window.location.href=\"https://marvel-bridge.invalid/action/__BRIDGE__/\"+encodeURIComponent(JSON.stringify({action:\"playbackProgress\",...payload}));\n}\nwindow.__playbackSaved=function(next){\n S=next;\n const hint=document.querySelector(\"#cinelitePlayer .playerHint\");\n if(hint)hint.textContent=\"Progress saved to your tracker · Channel controls\";\n else{render();if(active!==null)showDetail(active);}\n};\ndocument.addEventListener(\"visibilitychange\",()=>{if(document.hidden)flushPlayback();});\nfunction closePlayer(){\n const layer=document.getElementById(\"cinelitePlayer\");\n if(!layer)return;\n flushPlayback();playbackSession=null;\n layer.remove();document.body.style.overflow=playerPreviousOverflow;\n render();if(active!==null)showDetail(active);\n playerTrigger?.focus({preventScroll:true});playerTrigger=null;\n}\nwindow.__showPlayer=function(url,title,session){\n const parsed=new URL(url);\n if(parsed.origin!==\"https://embed.cinelite.xyz\"||!/^\\/(movie|tv)\\/\\d+(?:\\/\\d+\\/\\d+)?$/.test(parsed.pathname))throw Error(\"Invalid player address\");\n closePlayer();playbackSession=session;lastPlaybackSent=0;playerTrigger=document.activeElement;playerPreviousOverflow=document.body.style.overflow;\n const layer=document.createElement(\"section\");layer.id=\"cinelitePlayer\";layer.className=\"playerLayer\";\n layer.setAttribute(\"role\",\"dialog\");layer.setAttribute(\"aria-modal\",\"true\");layer.setAttribute(\"aria-label\",\"Playing \"+title);\n const top=document.createElement(\"div\");top.className=\"playerTop\";\n const label=document.createElement(\"strong\");label.textContent=title;\n const close=document.createElement(\"button\");close.textContent=\"Close ✕\";close.onclick=closePlayer;\n top.append(label,close);\n const frame=document.createElement(\"iframe\");frame.title=title+\" — CineLite\";\n frame.allow=\"autoplay; fullscreen; encrypted-media; picture-in-picture; presentation\";\n frame.allowFullscreen=true;frame.src=url;frame.referrerPolicy=\"strict-origin-when-cross-origin\";\n const hint=document.createElement(\"p\");hint.className=\"playerHint\";hint.textContent=\"Progress sync ready · Channel controls · Fullscreen available in player\";\n layer.append(top,frame,hint);document.body.appendChild(layer);document.body.style.overflow=\"hidden\";close.focus();\n};\nwindow.addEventListener(\"message\",event=>{\n const frame=document.querySelector(\"#cinelitePlayer iframe\");\n if(!frame||event.origin!==\"https://embed.cinelite.xyz\"||event.source!==frame.contentWindow)return;\n if(event.data?.type===\"CINELITE_EXIT_PLAYER\"){closePlayer();return;}\n if(event.data?.type!==\"CINELITE_PLAYBACK_PROGRESS\"||!playbackSession)return;\n const p=event.data.payload;\n if(!p||Number(p.mediaId)!==playbackSession.mediaId||p.isAnime===true||p.isTv!==(playbackSession.type===\"tv\"))return;\n if(playbackSession.type===\"tv\"&&(Number(p.season)!==playbackSession.season||!Number.isInteger(p.episode)||p.episode<1||p.episode>playbackSession.episodes))return;\n if(!Number.isFinite(p.currentTime)||!Number.isFinite(p.duration)||p.duration<=0||p.currentTime<0||p.currentTime>p.duration+30)return;\n latestPlayback={id:playbackSession.id,token:playbackSession.token,mediaId:Number(p.mediaId),season:Number(p.season),episode:p.episode,currentTime:p.currentTime,duration:p.duration,completed:p.completed===true};\n if(p.completed===true||Date.now()-lastPlaybackSent>=15000)flushPlayback();\n else if(!playbackTimer)playbackTimer=setTimeout(flushPlayback,15000-(Date.now()-lastPlaybackSent));\n});\n\nlet detailTrigger=null;\nfunction showDetail(id){if(active===null)detailTrigger=document.activeElement;const x=lookup(id);if(!x)return;active=x.id;const eps=x.episodes||[];const provider=x.providers;const missing=x.missing||[];$(\"modal\").innerHTML='<div class=\"dialog\" onclick=\"if(event.target===this)closeDetail()\"><div class=\"sheet\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Title details\"><div class=\"split\"><div class=\"caps\">'+E(priority[x.p])+'</div><button onclick=\"closeDetail()\">Close ✕</button></div><div class=\"sheethead\"><div class=\"cover\">'+cover(x)+'</div><div><h2>'+E(x.t)+'</h2><div class=\"muted\">'+E(x.year||\"Year unknown\")+' · '+dur(x.m)+(x.rating==null?'':' · ★ '+Number(x.rating).toFixed(1))+'</div><div class=\"muted\">'+E(x.g)+'</div>'+bar(pct(x),colors[x.p])+'<div class=\"muted\">'+dur(x.w)+' / '+dur(x.m)+' watched</div></div></div><div class=\"spacer\"></div>'+(x.n?'<div class=\"row\"><div class=\"body\"><b>Next episode</b><select aria-label=\"Episode\" id=\"resumeEpisode\">'+eps.map((ep,i)=>'<option value=\"'+(i+1)+'\" '+(i+1===nextEpisode(x)?'selected':'')+'>Episode '+(i+1)+' · '+E(ep.name)+'</option>').join(\"\")+'</select></div><button onclick=\"send(\\'finishEpisode\\',{id:'+x.id+',index:Number(document.getElementById(\\'resumeEpisode\\').value)-1})\">Mark episode finished</button><button onclick=\"openPlayer('+x.id+',Number(document.getElementById(\\'resumeEpisode\\').value))\">Play episode</button></div>':'')+'<div class=\"actions\">'+(x.mediaId?'<button class=\"watch\" onclick=\"openPlayer('+x.id+')\">▶ '+(canContinue(x)?'Continue':'Watch')+'</button>':'')+'<button onclick=\"send(\\'list\\',{id:'+x.id+'})\">'+(x.listed?'✓ My List':'+ My List')+'</button><button class=\"secondary\" onclick=\"send(\\'complete\\',{id:'+x.id+'})\" '+(x.done?'disabled':'')+'>✓ Mark completed</button><button class=\"danger\" onclick=\"if(confirm(\\'Reset this title?\\'))send(\\'resetTitle\\',{id:'+x.id+'})\">Reset</button></div>'+(x.mediaId?'<details><summary>Playback options</summary><h3 class=\"section\">Players</h3><div class=\"muted\">CineLite plays inside this dashboard with Channel controls. CineLite and Rive check their separate status pages before opening. Previously selected players remain selected for each title.</div><div class=\"actions\">'+[[\"auto\",\"CineLite · default\"],[\"cinelite\",\"CineLite\"],[\"vidlink\",\"VidLink\"],[\"vidsrc\",\"VidSrc\"],[\"vidrift\",\"VidRift\"],[\"rive\",\"Rive · status checked\"]].map(([key,label])=>'<button onclick=\"openPlayer('+x.id+',null,\\''+key+'\\')\">'+(x.preferredPlayer===key?'✓ ':'')+label+'</button>').join(\"\")+'</div></details>':'')+'<details><summary>Edit watched minutes</summary><div class=\"row\"><div class=\"body\"><b>Watched minutes</b><div class=\"muted\">Manual total</div></div><input id=\"minutes\" type=\"number\" min=\"0\" max=\"'+x.m+'\" value=\"'+x.w+'\" style=\"width:75px\"><button onclick=\"send(\\'minutes\\',{id:'+x.id+',value:document.getElementById(\\'minutes\\').value})\">Save</button></div></details>'+(x.n?'<h3 class=\"section\">Episodes · '+x.epDone+'/'+x.n+'</h3>'+eps.map((e,i)=>'<div class=\"episodeLine\"><button class=\"episode\" onclick=\"send(\\'episode\\',{id:'+x.id+',index:'+i+'})\"><span class=\"mark\">'+(e.w===e.m?'✓':e.w>0?'◐':'○')+'</span><div><b>'+E(e.name)+'</b><div class=\"muted\">'+dur(e.w)+' / '+(e.verified?'':'~')+dur(e.m)+'</div></div></button><button class=\"episodeEdit\" onclick=\"send(\\'episodeMinutes\\',{id:'+x.id+',index:'+i+'})\">Edit</button>'+(x.mediaId&&x.mediaType===\"tv\"?'<button aria-label=\"Play episode '+(i+1)+'\" onclick=\"openPlayer('+x.id+','+(i+1)+')\">▶</button>':'')+'</div>').join(\"\"):'')+(missing.length?'<h3 class=\"section\">Watch first</h3>'+missing.map(t=>'<div class=\"muted\">'+E(t)+'</div>').join(\"\"):'')+'<details><summary>Providers and metadata</summary><h3 class=\"section\">Where to watch · UAE</h3><div class=\"muted\">'+E(provider&&provider.stream&&provider.stream.length?provider.stream.join(\", \"):\"No subscription provider listed\")+'</div>'+(provider?'<div class=\"muted\">Rent: '+E((provider.rent||[]).join(\", \")||\"Not listed\")+'</div><div class=\"muted\">Buy: '+E((provider.buy||[]).join(\", \")||\"Not listed\")+'</div>':'')+'<div class=\"actions\"><button onclick=\"send(\\'provider\\',{id:'+x.id+'})\">Watch providers</button><button onclick=\"send(\\'metadata\\',{id:'+x.id+'})\">Match / refresh</button></div></details>'+(x.overview?'<h3 class=\"section\">Synopsis</h3><div class=\"muted\">'+E(x.overview)+'</div>':'')+'<div class=\"spacer\"></div><div class=\"muted\">TMDB · JustWatch · '+(x.verified?\"Verified runtime\":\"Estimated runtime\")+'</div></div></div>';}\nfunction closeDetail(){active=null;$(\"modal\").innerHTML=\"\";document.body.style.overflow=\"\";detailTrigger?.focus({preventScroll:true});detailTrigger=null;}\ndocument.addEventListener(\"keydown\",event=>{\n const player=document.getElementById(\"cinelitePlayer\");\n if(player){if(event.key===\"Escape\")closePlayer();return;}\n const sheet=document.querySelector(\".sheet\");\n if(!sheet)return;\n if(event.key===\"Escape\"){closeDetail();return;}\n if(event.key!==\"Tab\")return;\n const controls=Array.from(sheet.querySelectorAll(\"button:not(:disabled),input,select,a[href]\"));\n const first=controls[0],last=controls[controls.length-1];\n if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}\n else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}\n});\nObject.assign(window,{go,browse,changeCat,changeUniverse,changeStatus,changeSort,search,showDetail,closeDetail,openPlayer,send});\nObject.defineProperties(window,{marvelUniverse:{set(v){universe=v}},marvelCategory:{set(v){cat=v}}});\ntry{render();window.__ready=true;}catch(e){window.__startupError=String(e);document.getElementById(\"app\").textContent=\"Dashboard could not start: \"+String(e);}\n})();\n</script></body></html>";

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
    const loading='<div id="app"><div class="hero"><div class="caps">MARVEL // LATVERIA</div><h1>Loading your multiverse</h1><p class="muted">Preparing your local watch history…</p></div></div>';
    const fallback='<div id="app"><div class="hero"><div class="caps">MARVEL // LATVERIA V8.2.6</div><h1>Your multiverse</h1><p>Essentials: '+e.percent+'% · '+a.count+'/'+a.length+' titles watched</p><p class="muted">If this remains visible without navigation tabs, HTML rendered but dashboard JavaScript did not start.</p></div></div>';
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
              const newer=version[1].split(".").reduce((value,n)=>value*1000+Number(n),0)>8002006;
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
    function build(){table.removeAllRows();const all=stats(titles),e=stats(essentials);header("MARVEL // "+theme.toUpperCase()+" V8.2.6",all.count+"/"+all.length+" watched · "+hours(all.seen));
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
  const daily=Math.ceil(ess.left/Math.max(days,1));
  const family=ctx.family||"extraLargePortrait";
  const tall=family==="extraLargePortrait",small=family==="small";
  const large=tall||family==="large"||family==="extraLarge";
  const width=small?112:Math.floor(Math.min(Device.screenSize().width,Device.screenSize().height)*.85-26);
  const ink="#F5F5F7",muted="#BDC3CB",panel="#20242A";
  const w=new ListWidget();
  w.setPadding(12,12,12,12);
  w.spacing=0;
  w.url=ctx.openURL;
  const background=new LinearGradient();
  background.colors=[new Color(T.bg[1]),new Color("#111419"),new Color("#171C22")];
  background.locations=[0,.42,1];
  background.startPoint=new Point(0,0);
  background.endPoint=new Point(1,1);
  w.backgroundGradient=background;
  function text(parent,value,size,color=ink,bold=false){
    const node=parent.addText(String(value));
    node.font=bold?Font.boldSystemFont(size):Font.mediumSystemFont(size);
    node.textColor=new Color(color);
    node.lineLimit=1;
    node.minimumScaleFactor=.8;
    node.leftAlignText();
    return node;
  }
  function progressBar(ratio){
    const drawing=new DrawContext();
    drawing.size=new Size(width,5);
    drawing.opaque=false;
    drawing.respectScreenScale=true;
    function fill(length,color){
      if(length<=0)return;
      const path=new Path();
      path.addRoundedRect(new Rect(0,0,length,5),2.5,2.5);
      drawing.setFillColor(new Color(color));
      drawing.addPath(path);
      drawing.fillPath();
    }
    fill(width,"#384049");
    fill(width*Math.max(0,Math.min(1,ratio)),T.accent);
    w.addImage(drawing.getImage()).imageSize=new Size(width,5);
  }
  function historyButton(parent,id,label,enabled){
    const button=parent.addStack();
    button.centerAlignContent();
    button.backgroundColor=new Color(enabled?T.accent:panel,enabled?.16:1);
    button.cornerRadius=8;
    button.setPadding(5,8,5,8);
    text(button,label,9,enabled?T.accent:muted,true);
    if(enabled&&typeof button.setAction==="function")button.setAction(label,{id});
    else button.url=ctx.openURL;
  }
  function cachedCover(title){
    if(!widgetPosters)return null;
    const path=metadata[title.t]?.poster;
    if(!path||!/^\/[a-z0-9_.-]+$/i.test(path))return null;
    try{
      const fm=FileManager.local();
      const directory=fm.joinPath(fm.documentsDirectory(),"MarvelTrackerPosters");
      const file=fm.joinPath(directory,path.slice(1));
      return fm.fileExists(file)?fm.readImage(file):null;
    }catch(error){return null;}
  }
  const header=w.addStack();
  header.centerAlignContent();
  const brand=header.addStack();
  brand.layoutVertically();
  const logo=brand.addStack();
  logo.backgroundColor=new Color("#D91C2C");
  logo.cornerRadius=2;
  logo.setPadding(1,4,1,4);
  text(logo,"MARVEL",small?9:10,"#FFFFFF",true);
  brand.addSpacer(4);
  text(brand,"Secret Wars",small?15:25,ink,true);
  header.addSpacer();
  const countdown=header.addStack();
  countdown.layoutVertically();
  text(countdown,days,small?26:33,T.accent,true).rightAlignText();
  text(countdown,"days left",9,muted).rightAlignText();
  w.addSpacer(10);
  const readiness=w.addStack();
  readiness.centerAlignContent();
  text(readiness,"Essentials",small?10:11,ink,true);
  readiness.addSpacer();
  text(readiness,ess.percent+"%",small?13:16,T.accent,true);
  w.addSpacer(5);
  progressBar(ess.ratio);
  w.addSpacer(5);
  text(w,hours(ess.left)+" left · "+duration(daily)+" / day",small?9:10,muted);
  if(small){
    w.addSpacer();
    text(w,upcoming(essentials,1)[0]?.t||"Essentials complete",10,ink,true).lineLimit=2;
  }else{
    w.addSpacer(10);
    const summary=w.addStack();
    summary.backgroundColor=new Color(panel);
    summary.cornerRadius=10;
    summary.setPadding(7,9,7,9);
    const metrics=[[hours(all.seen),"watched"],[all.count+" / "+all.length,"titles complete"],[all.percent+"%","all Marvel"]];
    metrics.forEach(([value,label],index)=>{
      if(index)summary.addSpacer();
      const item=summary.addStack();
      item.layoutVertically();
      text(item,value,15,ink,true);
      text(item,label,9,muted);
    });
  }
  if(large){
    w.addSpacer(9);
    const universes=[
      ["Infinity","Infinity Saga"],["Multiverse","Multiverse Saga"],
      ["Defenders","Defenders Saga"],["Marvel TV","Marvel Television"],
      ["X-Men","X-Men Universe"],["Spider-Man","Spider-Man Universe"],
      ["Fantastic Four","Fantastic Four"],["Legacy","Legacy Films"]
    ];
    for(let i=0;i<universes.length;i+=2){
      const row=w.addStack();
      for(let j=0;j<2;j++){
        if(j)row.addSpacer(12);
        const [label,group]=universes[i+j];
        const metric=stats(titles.filter(title=>title.g===group));
        const cell=row.addStack();
        cell.size=new Size((width-12)/2,0);
        text(cell,label,tall?9:8,muted);
        cell.addSpacer();
        text(cell,metric.percent+"%",tall?9:8,ink,true);
      }
      w.addSpacer(tall?3:1);
    }
  }
  function collection(label,list,count){
    w.addSpacer(tall?8:5);
    const heading=w.addStack();
    heading.centerAlignContent();
    text(heading,label,tall?11:10,ink,true);
    heading.addSpacer();
    text(heading,list.filter(title=>!completed(title)).length+" left",9,muted);
    w.addSpacer(4);
    const queue=upcoming(list,count);
    if(!queue.length){text(w,"All complete",10,T.accent);return;}
    queue.forEach((title,index)=>{
      if(index)w.addSpacer(4);
      const row=w.addStack();
      row.centerAlignContent();
      row.backgroundColor=new Color(panel,.85);
      row.cornerRadius=9;
      row.setPadding(3,4,3,7);
      const coverWidth=tall?29:19,coverHeight=tall?43:28;
      const cover=row.addStack();
      cover.size=new Size(coverWidth,coverHeight);
      cover.cornerRadius=5;
      cover.backgroundColor=new Color("#343B44");
      const artwork=cachedCover(title);
      if(artwork){
        const image=cover.addImage(artwork);
        image.imageSize=new Size(coverWidth,coverHeight);
        image.cornerRadius=5;
      }else{
        cover.centerAlignContent();
        cover.addSpacer();
        const image=cover.addImage(SFSymbol.named(title.n?"tv":"film").image);
        image.imageSize=new Size(tall?15:11,tall?15:11);
        image.tintColor=new Color(muted);
        cover.addSpacer();
      }
      row.addSpacer(8);
      const copy=row.addStack();
      copy.layoutVertically();
      copy.size=new Size(width-coverWidth-8-45,0);
      text(copy,title.t,tall?11:9,ink,true).lineLimit=tall?2:1;
      copy.addSpacer(3);
      const year=metadata[title.t]?.year;
      const remaining=title.n&&watched(title)>0?epCount(title)+"/"+title.n+" episodes":duration(title.m-watched(title));
      text(copy,(year?year+" · ":"")+remaining,tall?9:8,muted);
      row.addSpacer();
      const button=row.addStack();
      button.size=new Size(tall?25:21,tall?29:23);
      button.centerAlignContent();
      button.backgroundColor=new Color(T.accent,.15);
      button.cornerRadius=7;
      button.addSpacer();
      const symbol=SFSymbol.named("checkmark");
      symbol.applyFont(Font.boldSystemFont(11));
      const image=button.addImage(symbol.image);
      image.imageSize=new Size(11,11);
      image.tintColor=new Color(T.accent);
      button.addSpacer();
      if(typeof button.setAction==="function")button.setAction("Complete "+title.t,{id:"complete:"+title.t});
      else button.url=ctx.openURL;
    });
  }
  if(large){
    collection("Essential viewing",essentials,tall?2:1);
    collection("Recommended",recommended,1);
    collection("MCU movies",films,1);
    if(tall)collection("TV series",series,1);
    w.addSpacer();
    w.addSpacer(7);
    const footer=w.addStack();
    footer.centerAlignContent();
    historyButton(footer,"undo","↶ Undo",history.length>0);
    footer.addSpacer(6);
    historyButton(footer,"redo","↷ Redo",redoHistory.length>0);
    footer.addSpacer();
    text(footer,"8.2.6",8,muted);
  }else if(!small){
    collection("Up next",ess.left?essentials:recommended,1);
  }
  w.refreshAfterDate=new Date(Date.now()+15*60000);
  return w;
};
