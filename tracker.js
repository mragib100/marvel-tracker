// MARVEL_TRACKER_MODULE_V1
// V7.3 — poster library, resumable full-catalog sync and watch planning.
module.exports = async function run(ctx) {
  const KEY="marvel-protocol-v6-fresh", RELEASE="2026-12-16T00:00:00+04:00";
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
  const counts={"WandaVision":9,"The Falcon and the Winter Soldier":6,"Loki – Season 1":6,"What If...? S1":9,"Hawkeye":6,"Moon Knight":6,"Ms. Marvel":6,"I Am Groot S1":5,"She-Hulk: Attorney at Law":9,"Secret Invasion":6,"I Am Groot S2":5,"Loki – Season 2":6,"What If...? S2":9,"Echo":5,"Agatha All Along":9,"What If...? S3":8,"Your Friendly Neighborhood Spider-Man S1":10,"Daredevil: Born Again S1":9,"Ironheart":6,"Eyes of Wakanda":4,"Marvel Zombies":4,"Wonder Man":8,"Daredevil: Born Again S2":8,"VisionQuest":8,"Daredevil S1":13,"Jessica Jones S1":13,"Daredevil S2":13,"Luke Cage S1":13,"Iron Fist S1":13,"The Defenders":8,"The Punisher S1":13,"Jessica Jones S2":13,"Luke Cage S2":13,"Iron Fist S2":10,"Daredevil S3":13,"The Punisher S2":13,"Jessica Jones S3":13,"Agent Carter S1":8,"Agent Carter S2":10,"Agents of SHIELD S1":22,"Agents of SHIELD S2":22,"Agents of SHIELD S3":22,"Agents of SHIELD S4":22,"Agents of SHIELD S5":22,"Agents of SHIELD S6":13,"Agents of SHIELD S7":13,"Agents of SHIELD: Slingshot":6,"Inhumans":8,"Runaways S1":10,"Runaways S2":13,"Runaways S3":10,"Cloak & Dagger S1":10,"Cloak & Dagger S2":10,"Legion S1":8,"Legion S2":11,"Legion S3":8,"The Gifted S1":13,"The Gifted S2":16,"Helstrom":10,"X-Men ’97 S1":10,"X-Men ’97 S2":9};
  titles.forEach((x,i)=>{x.id=i;x.n=counts[x.t]||0;});
  const shorts=new Set(["The Consultant","A Funny Thing Happened on the Way to Thor’s Hammer","Item 47","Agent Carter (One-Shot)","All Hail the King","Werewolf by Night","Guardians of the Galaxy Holiday Special","The Punisher: One Last Kill"]);

  if(new Set(titles.map(x=>x.t)).size!==titles.length||titles.some(x=>!Number.isFinite(x.m)||x.m<=0))throw Error("Invalid catalog");
  if(ctx.testCatalog)return {count:titles.length,minutes:titles.reduce((a,x)=>a+x.m,0),essentials:titles.filter(x=>x.p===0).reduce((a,x)=>a+x.m,0)};
  const defaults={group:"All",priority:-1,status:"All",sort:"Smart viewing order",search:"",kind:""};
  const saved=Keychain.contains(KEY)?JSON.parse(Keychain.get(KEY)):{};
  let progress={...(saved.progress||{})}, episodes={...(saved.episodes||{})}, committed={...progress}, committedEpisodes=JSON.parse(JSON.stringify(episodes));
  const TMDB_KEY="marvel-tmdb-read-token-v1";
  const metadata={...(saved.metadata||{})},metadataFailures={...(saved.metadataFailures||{})};
  const originalBasis={};
  for(const x of titles){originalBasis[x.t]={m:x.m,n:x.n};const md=metadata[x.t];if(md&&Number.isFinite(md.runtime)&&md.runtime>0){x.m=md.runtime;if(Array.isArray(md.episodes)&&md.episodes.length&&md.episodes.every(e=>Number.isFinite(e.minutes)&&e.minutes>0)){x.n=md.episodes.length;}}}
  let filters={...defaults,...saved.filters},history=Array.isArray(saved.history)?saved.history:[],redoHistory=Array.isArray(saved.redoHistory)?saved.redoHistory:[];
  if(!saved.theme&&filters.sort==="Priority + viewing order")filters.sort="Smart viewing order";
  let dailyBudget=Math.max(0,Math.min(1440,Math.round(Number(saved.dailyBudget)||0))),widgetPosters=saved.widgetPosters!==false,autoMetadataRefresh=saved.autoMetadataRefresh===true;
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
    Keychain.set(KEY,JSON.stringify({ ...saved,progress,episodes,filters,history,redoHistory,theme,autoBackup,metadata,metadataFailures,dailyBudget,widgetPosters,autoMetadataRefresh,lastBackupStatus:backupStatus}));committed={...progress};committedEpisodes=JSON.parse(JSON.stringify(episodes));
    if(changed||forceBackup){if(deferBackup){backupDirty=true;}else{backupFile();Keychain.set(KEY,JSON.stringify({...saved,progress,episodes,filters,history,redoHistory,theme,autoBackup,metadata,metadataFailures,dailyBudget,widgetPosters,autoMetadataRefresh,lastBackupStatus:backupStatus}));}}
  }
  function setMinutes(x,m){const v=Math.max(0,Math.min(x.m,Math.round(Number(m)||0)));if(v)progress[x.t]=v;else delete progress[x.t];delete episodes[x.t];save();}
  function setEpisode(x,i){const a=epState(x),limits=allocations(x);a[i]=a[i]===limits[i]?0:limits[i];episodes[x.t]=a;const n=a.reduce((s,v)=>s+v,0);if(n)progress[x.t]=n;else delete progress[x.t];save();}
  function reverse(from,to){if(!from.length)return;const h=from.pop(),changes={},epChanges={};for(const [k,v] of Object.entries(h.changes||{})){changes[k]=Number(progress[k])||0;epChanges[k]=episodes[k]||null;if(v>0)progress[k]=v;else delete progress[k];if(h.epChanges&&Array.isArray(h.epChanges[k]))episodes[k]=h.epChanges[k];else delete episodes[k];}to.push({changes,epChanges,date:new Date().toISOString()});save(false);}
  function undo(){reverse(history,redoHistory);}
  function redo(){reverse(redoHistory,history);}
  function stats(list){const total=list.reduce((s,x)=>s+x.m,0),seen=list.reduce((s,x)=>s+watched(x),0);return {total,seen,left:total-seen,ratio:total?seen/total:0,percent:total?Math.round(seen/total*100):0,count:list.filter(completed).length,length:list.length};}
  const hours=m=>(m/60).toFixed(1).replace(/\.0$/,"")+"h";
  function duration(m){m=Math.max(0,Math.round(m));return m>=60?Math.floor(m/60)+"h "+m%60+"m":m+"m";}
  const order=["X-Men Universe","Spider-Man Universe","Fantastic Four","Infinity Saga","Defenders Saga","Multiverse Saga","Marvel Television","Legacy Films"];
  const sequence=(a,b)=>order.indexOf(a.g)-order.indexOf(b.g)||a.id-b.id;
  const essentials=titles.filter(x=>x.p===0),recommended=titles.filter(x=>x.p===1),mcu=titles.filter(x=>x.p===2&&["Infinity Saga","Multiverse Saga","Defenders Saga"].includes(x.g));
  const dependencies={"X2: X-Men United":["X-Men"],"X-Men: The Last Stand":["X2: X-Men United"],"X-Men: Days of Future Past":["X-Men: First Class","X-Men: The Last Stand"],"X-Men: Apocalypse":["X-Men: Days of Future Past"],"Dark Phoenix":["X-Men: Apocalypse"],"Deadpool 2":["Deadpool"],"Logan":["The Wolverine"],"Deadpool & Wolverine":["Deadpool 2","Logan","Loki – Season 2"],"Spider-Man 2":["Spider-Man (2002)"],"Spider-Man 3":["Spider-Man 2"],"The Amazing Spider-Man 2":["The Amazing Spider-Man"],"Spider-Man: Across the Spider-Verse":["Spider-Man: Into the Spider-Verse"],"Venom: Let There Be Carnage":["Venom"],"Venom: The Last Dance":["Venom: Let There Be Carnage"],"Fantastic Four: Rise of the Silver Surfer":["Fantastic Four (2005)"],"Iron Man 2":["Iron Man"],"Iron Man 3":["The Avengers"],"Thor: The Dark World":["Thor","The Avengers"],"Captain America: The Winter Soldier":["Captain America: The First Avenger","The Avengers"],"Avengers: Age of Ultron":["The Avengers","Captain America: The Winter Soldier"],"Captain America: Civil War":["Avengers: Age of Ultron"],"Thor: Ragnarok":["Thor: The Dark World","Avengers: Age of Ultron"],"Guardians of the Galaxy Vol. 2":["Guardians of the Galaxy"],"Avengers: Infinity War":["Captain America: Civil War","Thor: Ragnarok","Guardians of the Galaxy Vol. 2","Doctor Strange","Black Panther"],"Avengers: Endgame":["Avengers: Infinity War","Ant-Man and the Wasp","Captain Marvel"],"Ant-Man and the Wasp":["Ant-Man","Captain America: Civil War"],"Spider-Man: Homecoming":["Captain America: Civil War"],"Spider-Man: Far From Home":["Spider-Man: Homecoming","Avengers: Endgame"],"Loki – Season 1":["Avengers: Endgame"],"Loki – Season 2":["Loki – Season 1"],"WandaVision":["Avengers: Endgame"],"The Falcon and the Winter Soldier":["Avengers: Endgame"],"Doctor Strange in the Multiverse of Madness":["Doctor Strange","WandaVision","Spider-Man: No Way Home"],"Spider-Man: No Way Home":["Spider-Man: Far From Home","Spider-Man 3","The Amazing Spider-Man 2"],"Black Panther: Wakanda Forever":["Black Panther","Avengers: Endgame"],"Captain America: Brave New World":["The Falcon and the Winter Soldier","The Incredible Hulk"],"Thunderbolts*":["Black Widow","The Falcon and the Winter Soldier","Captain America: Brave New World"],"Agatha All Along":["WandaVision"],"VisionQuest":["WandaVision","Agatha All Along"],"The Marvels":["Captain Marvel","Ms. Marvel","WandaVision"],"Ant-Man and the Wasp: Quantumania":["Ant-Man and the Wasp","Avengers: Endgame"],"Guardians of the Galaxy Holiday Special":["Avengers: Endgame","Guardians of the Galaxy Vol. 2"],"Guardians of the Galaxy Vol. 3":["Guardians of the Galaxy Holiday Special"],"Daredevil S2":["Daredevil S1"],"The Defenders":["Daredevil S2","Jessica Jones S1","Luke Cage S1","Iron Fist S1"],"Daredevil S3":["The Defenders"],"The Punisher S1":["Daredevil S2"],"The Punisher S2":["The Punisher S1"],"Daredevil: Born Again S1":["Daredevil S3","The Punisher S2"],"Daredevil: Born Again S2":["Daredevil: Born Again S1"],"The Punisher: One Last Kill":["Daredevil: Born Again S1"],"Spider-Man: Brand New Day":["Spider-Man: No Way Home"],"X-Men ’97 S2":["X-Men ’97 S1"]};
  const byName=new Map(titles.map(x=>[x.t,x]));
  function missing(x){return (dependencies[x.t]||[]).map(t=>byName.get(t)).filter(y=>y&&!completed(y));}
  function smart(a,b){return Number(missing(a).length>0)-Number(missing(b).length>0)||Number(watched(b)>0)-Number(watched(a)>0)||a.p-b.p||sequence(a,b);}
  function upcoming(list,n){return list.filter(x=>!completed(x)).sort(smart).slice(0,n);}
  const films=mcu.filter(x=>!x.n&&!shorts.has(x.t)),series=titles.filter(x=>x.n&&x.p>=2);
  function route(targets){const result=[],seen=new Set(),visiting=new Set();function visit(x){if(!x||completed(x)||seen.has(x.t)||visiting.has(x.t))return;visiting.add(x.t);for(const name of dependencies[x.t]||[])visit(byName.get(name));visiting.delete(x.t);seen.add(x.t);result.push(x);}targets.slice().sort(sequence).forEach(visit);return result;}
  function dailyPlan(){const list=route(essentials),days=Math.max(1,Math.ceil((new Date(RELEASE)-new Date())/86400000)),minutes=stats(list).left,required=Math.ceil(minutes/days),target=dailyBudget||required;let day=1,left=target,lines=["Includes selected storyline prerequisites, not just essentials.","Remaining: "+duration(minutes)+" • Required: "+duration(required)+"/day","Your plan: "+duration(target)+"/day • "+Math.ceil(minutes/Math.max(1,target))+" viewing days",dailyBudget&&dailyBudget<required?"Warning: your budget will not finish by the deadline.":"On pace for the deadline.",""];if(!minutes)return "Doomsday ready!";for(const x of list){let rem=x.m-watched(x);while(rem>0){if(left<=0){day++;left=target;}const use=Math.min(rem,left);lines.push("Day "+day+" · "+x.t+" — "+duration(use));rem-=use;left-=use;}}return lines.join("\n");}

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
  const yearHints={"X-Men":2000,"X2: X-Men United":2003,"The Avengers":2012,"Fantastic Four: Rise of the Silver Surfer":2007,"The Incredible Hulk":2008,"Blade":1998,"Elektra":2005,"Daredevil":2015,"The Punisher":2017,"Jessica Jones":2015,"Luke Cage":2016,"Iron Fist":2017,"The Defenders":2017,"Agent Carter":2015,"Legion":2017,"The Gifted":2017,"Loki":2021,"Spider-Man 2":2004,"Spider-Man 3":2007,"Iron Man":2008,"Thor":2011,"Black Panther":2018,"The Wolverine":2013,"Logan":2017,"VisionQuest":2026};
  const norm=v=>String(v||"").toLowerCase().replace(/[^a-z0-9]/g,"").replace(/^marvels/,"").replace(/^marveloneshot/,"");
  function spec(x){let q=x.t,season=1,year=0;const sm=q.match(/(?:\s+[–-]\s+Season\s+|\s+S)(\d+)$/i);if(sm){season=Number(sm[1]);q=q.slice(0,sm.index);}const ym=q.match(/\s+\((\d{4})\)$/);if(ym){year=Number(ym[1]);q=q.slice(0,ym.index);}year=year||yearHints[q]||0;return {q:aliases[x.t]||aliases[q]||q,season,year,type:x.n?"tv":"movie"};}
  async function api(path,token){token=token|| (Keychain.contains(TMDB_KEY)?Keychain.get(TMDB_KEY):"");if(!token)throw Error("Set your TMDB credential first.");const isKey=/^[a-f0-9]{32}$/i.test(token);const url="https://api.themoviedb.org/3"+path+(isKey?(path.includes("?")?"&":"?")+"api_key="+encodeURIComponent(token):"");const r=new Request(url);r.timeoutInterval=12;r.headers=isKey?{accept:"application/json"}:{accept:"application/json",Authorization:"Bearer "+token};let d;try{d=await r.loadJSON();}catch(e){throw Error("TMDB request failed. Check connection or credential.");}const code=r.response.statusCode;if(code!==200)throw Error("TMDB HTTP "+code+(code===401?" — check your credential":code===429?" — try again later":""));return d;}
  async function msg(title,message){const a=new Alert();a.title=title;a.message=message;a.addAction("OK");await a.presentAlert();}
  async function tmdbCredits(){try{const view=new WebView();await view.loadHTML('<html><meta name="viewport" content="width=device-width, initial-scale=1"><body style="background:#111820;color:#e9f4ef;font:17px -apple-system;padding:24px"><h1>Credits</h1><a href="https://www.themoviedb.org"><img width="125" alt="TMDB" src="https://www.themoviedb.org/assets/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg"></a><p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p><p>Watch provider data is powered by JustWatch.</p><p>Movie and series details are cached locally. Availability can change.</p></body></html>');await view.present();}catch(e){await msg("Credits","This product uses the TMDB API but is not endorsed or certified by TMDB. Watch provider data is powered by JustWatch.");}}
  async function configureTMDB(){const a=new Alert();a.title="TMDB API credential";a.message="Paste your API Read Access Token (recommended), or v3 API key. Saved only in this phone's Keychain, never exported.";a.addSecureTextField("Read access token or v3 key","");a.addAction("Connect");a.addAction("Open TMDB settings");a.addDestructiveAction("Disconnect");a.addCancelAction("Cancel");const i=await a.presentAlert();if(i===1){Safari.open("https://www.themoviedb.org/settings/api");return;}if(i===2){if(Keychain.contains(TMDB_KEY))Keychain.remove(TMDB_KEY);return;}if(i!==0)return;const t=a.textFieldValue(0).trim().replace(/^Bearer\s+/i,"");if(!t)return;try{await api("/configuration",t);Keychain.set(TMDB_KEY,t);await msg("Connected","Run Sync TMDB metadata to populate the catalog.");}catch(e){await msg("Not connected",String(e));}}
  function migration(x,newM,newLimits){const oldM=x.m,oldLimits=allocations(x);function convert(v,ep){v=Math.max(0,Number(v)||0);if(v>=oldM)return {m:newM,ep:null};if(!v)return {m:0,ep:null};if(Array.isArray(ep)&&oldLimits.length===newLimits.length&&ep.length===oldLimits.length&&ep.reduce((a,b)=>a+b,0)===v){const a=ep.map((n,i)=>n>=oldLimits[i]?newLimits[i]:Math.min(newLimits[i]-1,n));return {m:a.reduce((a,b)=>a+b,0),ep:a};}return {m:Math.min(newM-1,Math.round(v)),ep:null};}function assign(obj,epObj,k,v){if(v.m)obj[k]=v.m;else delete obj[k];if(v.ep)epObj[k]=v.ep;else delete epObj[k];}const k=x.t;assign(progress,episodes,k,convert(progress[k],episodes[k]));assign(committed,committedEpisodes,k,convert(committed[k],committedEpisodes[k]));for(const h of [...history,...redoHistory]){if(!h.changes||!Object.prototype.hasOwnProperty.call(h.changes,k))continue;if(!h.epChanges)h.epChanges={};const c=convert(h.changes[k],h.epChanges[k]);h.changes[k]=c.m;h.epChanges[k]=c.ep;}}
  async function fetchMeta(x,manual=false){const sp=spec(x),old=metadata[x.t];let id=old&&old.id;if(manual||!id){const result=await api("/search/"+sp.type+"?query="+encodeURIComponent(sp.q)+"&language=en-US&include_adult=false");const hits=(result.results||[]).filter(v=>!v.adult);const yr=v=>Number(String(v.release_date||v.first_air_date||"").slice(0,4));const exact=hits.filter(v=>(norm(v.title||v.name)===norm(sp.q)||norm(v.original_title||v.original_name)===norm(sp.q))&&(!sp.year||yr(v)===sp.year));if(manual){const list=(exact.length?exact:hits).slice(0,10);if(!list.length)throw Error("No TMDB results");const i=await choose("Match "+x.t,list.map(v=>(v.title||v.name)+" ("+(yr(v)||"?")+") • #"+v.id));if(i<0)return false;id=list[i].id;}else{if(exact.length!==1)return false;id=exact[0].id;}}
    const d=await api("/"+sp.type+"/"+id+"?language=en-US&append_to_response=watch%2Fproviders");const provider=d["watch/providers"]&&d["watch/providers"].results&&d["watch/providers"].results.AE;let m={id,type:sp.type,season:sp.season,year:Number(String(d.release_date||d.first_air_date||"").slice(0,4))||null,poster:d.poster_path||null,rating:d.vote_count>0?d.vote_average:null,overview:String(d.overview||"").slice(0,600),providers:provider?{link:provider.link,stream:(provider.flatrate||[]).map(v=>v.provider_name),rent:(provider.rent||[]).map(v=>v.provider_name),buy:(provider.buy||[]).map(v=>v.provider_name)}:null,updated:new Date().toISOString(),runtime:x.m,runtimeVerified:false};
    let limits=allocations(x);
    if(sp.type==="movie"&&Number.isFinite(d.runtime)&&d.runtime>0){m.runtime=d.runtime;m.runtimeVerified=true;}
    if(sp.type==="tv"){const season=await api("/tv/"+id+"/season/"+sp.season+"?language=en-US");m.poster=season.poster_path||m.poster;m.year=Number(String(season.air_date||"").slice(0,4))||m.year;const ep=(season.episodes||[]).slice().sort((a,b)=>a.episode_number-b.episode_number);if(ep.length&&ep.every((e,i)=>e.episode_number===i+1&&Number.isFinite(e.runtime)&&e.runtime>0&&e.air_date&&e.air_date<=new Date().toISOString().slice(0,10))){m.episodes=ep.map(e=>({name:String(e.name||"Episode "+e.episode_number),minutes:e.runtime}));limits=m.episodes.map(e=>e.minutes);m.runtime=limits.reduce((a,b)=>a+b,0);m.runtimeVerified=true;}else if(old&&old.episodes&&old.id===id){m.episodes=old.episodes;m.runtime=old.runtime;m.runtimeVerified=old.runtimeVerified===true;}}
    migration(x,m.runtime,limits);metadata[x.t]=m;delete metadataFailures[x.t];x.m=m.runtime;if(m.episodes)x.n=m.episodes.length;save(false,true);return true;
  }
  function syncCandidates(mode){const pending=titles.filter(x=>!metadata[x.t]&&!metadataFailures[x.t]);if(mode==="essentials")return pending.filter(x=>x.p===0);if(mode==="filtered"){const ids=new Set(getList().map(x=>x.t));return pending.filter(x=>ids.has(x.t));}if(mode==="refresh")return titles.filter(x=>metadata[x.t]).sort((a,b)=>String(metadata[a.t].updated||"").localeCompare(String(metadata[b.t].updated||"")));return pending.sort((a,b)=>a.p-b.p||sequence(a,b));}
  async function syncBatch(list,notify){let ok=0,failed=0,error="",processed=0;deferBackup=true;try{for(const x of list){try{if(await fetchMeta(x)){ok++;}else{failed++;metadataFailures[x.t]="Ambiguous or missing";save(false);}}catch(e){error=String(e);if(/401|403|429|connection|request failed|HTTP 5/.test(error))break;failed++;metadataFailures[x.t]="Needs review";save(false);}processed++;if(notify)await notify(processed,list.length,x.t,ok,failed);}}finally{deferBackup=false;if(backupDirty){backupDirty=false;save(false,true);}else save(false);}return {ok,failed,processed,error};}
  async function syncTMDB(){if(!Keychain.contains(TMDB_KEY)){await configureTMDB();if(!Keychain.contains(TMDB_KEY))return;}const opts=["Sync / resume entire catalog","Doomsday essentials","Current filtered list","Refresh 20 oldest cached titles","Retry unresolved matches"];const pick=await choose("TMDB metadata",opts);if(pick<0)return;if(pick===4){for(const k of Object.keys(metadataFailures))delete metadataFailures[k];save(false);}const mode=pick===1?"essentials":pick===2?"filtered":pick===3?"refresh":"all",list=syncCandidates(mode);if(mode==="refresh")list.splice(20);if(!list.length){await msg("Nothing to sync",Object.keys(metadata).length+"/"+titles.length+" cached • "+Object.keys(metadataFailures).length+" need manual review.");return;}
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

  if(!ctx.runsInWidget&&!action){
    const table=new UITable();table.showSeparators=true;
    function header(t,s=""){const r=new UITableRow();r.isHeader=true;r.height=42;r.addText(t,s);table.addRow(r);}
    function control(t,s,fn){const r=new UITableRow();r.height=48;r.dismissOnSelect=false;r.addText(t,s);r.onSelect=async()=>{try{await fn();save();}catch(e){const a=new Alert();a.title="Error";a.message=String(e);a.addAction("OK");await a.presentAlert();}build();table.reload();};table.addRow(r);}
    function build(){table.removeAllRows();const all=stats(titles),e=stats(essentials);header("MARVEL // "+theme.toUpperCase()+" V7.3",all.count+"/"+all.length+" watched · "+hours(all.seen));
      control("Poster library","Browse covers, ratings, episodes and progress",()=>posterLibrary());
      control("Continue in poster library","Resume partly watched movies and series",()=>posterLibrary("continue"));
      control("Doomsday essentials",e.percent+"% · "+hours(e.left)+" left",()=>{filters={...defaults,priority:0,status:"Unfinished"};});
      control("Recommended missions",stats(recommended).percent+"% complete",()=>{filters={...defaults,priority:1,status:"Unfinished"};});
      control("Continue watching","Partly watched titles",()=>{filters={...defaults,status:"In progress"};});
      control("Daily viewing budget",dailyBudget?duration(dailyBudget)+" per day":"Automatic deadline pace",async()=>{const a=new Alert();a.title="Available viewing time";a.message="Enter minutes available per day. Zero means automatically calculate the pace needed to finish by Doomsday.";a.addTextField("Minutes per day",String(dailyBudget));a.addAction("Save");a.addCancelAction("Cancel");if(await a.presentAlert()===0){const raw=a.textFieldValue(0).trim(),n=Number(raw);if(raw&&Number.isFinite(n)&&n>=0&&n<=1440){dailyBudget=Math.round(n);save();}}});
      control("Achievements","Universe completion and runtime milestones",async()=>{const a=stats(titles),e=stats(essentials);let lines=["MISSION READINESS: "+e.percent+"%","WATCHED: "+hours(a.seen),"TITLES: "+a.count+"/"+titles.length,""];for(const [g] of groups){const v=stats(titles.filter(x=>x.g===g));lines.push((v.percent===100?"🏆 ":v.percent>=50?"◐ ":"○ ")+g+" — "+v.percent+"%");}for(const h of [10,25,50,100,200,400])lines.push((a.seen>=h*60?"✓ ":"○ ")+h+" hours watched");await msg("Achievements",lines.join("\n"));});
      control("Widget thumbnails",widgetPosters?"On — cache upcoming covers":"Off",async()=>{const i=await choose("Widget thumbnails",["Cache upcoming posters","Enable thumbnails","Disable thumbnails"]);if(i===0){const q=[...upcoming(essentials,2),...upcoming(recommended,2),...upcoming(films,2),...upcoming(series,2)];const im=await Promise.all(q.map(x=>posterImage(x,true)));await msg("Widget posters",im.filter(Boolean).length+"/"+q.length+" covers cached.");}if(i===1)widgetPosters=true;if(i===2)widgetPosters=false;save();});
      control("Watch plan","Daily schedule to Doomsday • includes prerequisites",async()=>{const a=new Alert();a.title="Doomsday watch plan";a.message=dailyPlan().split("\n").slice(0,20).join("\n");a.addAction("Copy full schedule");a.addCancelAction("Close");if(await a.presentAlert()===0)Pasteboard.copyString(dailyPlan());});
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
    }if(!saved.theme){save(false,Object.keys(progress).length>0);}if(autoMetadataRefresh&&Keychain.contains(TMDB_KEY)){const cutoff=Date.now()-14*86400000;const stale=syncCandidates("refresh").filter(x=>Date.parse(metadata[x.t].updated||"1970-01-01")<cutoff).slice(0,2);if(stale.length)await syncBatch(stale);}build();await table.present();
  }
  const all=stats(titles),e=stats(essentials),days=Math.max(0,Math.ceil((new Date(RELEASE)-new Date())/86400000)),daily=Math.ceil(e.left/Math.max(days,1));
  const family=ctx.family||"extraLargePortrait", tall=family==="extraLargePortrait",large=tall||family==="large"||family==="extraLarge",small=family==="small";
  const fullWidth=small?112:Math.floor(Math.min(Device.screenSize().width,Device.screenSize().height)*0.85-26),miniWidth=Math.floor((fullWidth-12)/2);
  const w=new ListWidget();w.setPadding(tall?12:10,12,tall?12:10,12);w.spacing=0;w.url=ctx.openURL;
  const gradient=new LinearGradient();gradient.colors=T.bg.map(c=>new Color(c));gradient.locations=[0,.15,.35,.78,1];gradient.startPoint=new Point(0,0);gradient.endPoint=new Point(1,1);w.backgroundGradient=gradient;
  function tx(parent,value,size,color,bold=false,condensed=false){const t=parent.addText(String(value));t.font=condensed?new Font("AvenirNextCondensed-Heavy",size):bold?Font.boldSystemFont(size):Font.mediumSystemFont(size);t.textColor=new Color(color);t.lineLimit=1;t.minimumScaleFactor=.55;return t;}
  function bar(parent,ratio,color,width,height){const d=new DrawContext();d.size=new Size(width,height);d.opaque=false;d.respectScreenScale=true;function draw(ww,col){if(ww<=0)return;const p=new Path(),r=Math.min(height/2,ww/2);p.addRoundedRect(new Rect(0,0,ww,height),r,r);d.setFillColor(new Color(col));d.addPath(p);d.fillPath();}draw(width,C.track);draw(Math.min(width,Math.max(0,width*ratio)),color);parent.addImage(d.getImage()).imageSize=new Size(width,height);}
  function line(){const l=w.addStack();l.size=new Size(fullWidth,.7);l.backgroundColor=new Color("#354052");}
  function metric(label,s,color){const r=w.addStack();r.centerAlignContent();tx(r,label,tall?11:9,C.white,true);r.addSpacer();tx(r,hours(s.seen)+"/"+hours(s.total)+" · "+s.percent+"%",tall?11:9,color,true);w.addSpacer(3);bar(w,s.ratio,color,fullWidth,tall?5:4);}
  const h=w.addStack();h.centerAlignContent();const brand=h.addStack();brand.layoutVertically();const lr=brand.addStack(),logo=lr.addStack();logo.backgroundColor=new Color("#E62429");logo.cornerRadius=2;logo.setPadding(0,5,0,5);tx(logo,"MARVEL",tall?14:12,C.white,true,true);lr.addSpacer();tx(brand,"DOOMSDAY",tall?29:small?16:23,T.silver,true,true);if(!small)tx(brand,T.tag,8,T.accent,true);h.addSpacer();const timer=h.addStack();timer.layoutVertically();tx(timer,days,tall?36:small?22:27,T.accent,true,true).centerAlignText();tx(timer,"DAYS LEFT",8,C.grey,true).centerAlignText();w.addSpacer(tall?7:5);
  metric("ESSENTIALS",e,C.red);w.addSpacer(5);metric("ALL MARVEL",all,C.blue);w.addSpacer(6);
  if(tall){const row=w.addStack();const items=[[hours(e.left),"ESSENTIALS LEFT",C.red],[e.left===0?"READY":days===0?"TODAY":duration(daily),"DAILY TARGET",C.gold],[hours(all.seen),"TIME WATCHED",C.blue]];items.forEach(([v,l,c],i)=>{if(i)row.addSpacer(6);const b=row.addStack();b.layoutVertically();b.size=new Size(Math.floor((fullWidth-12)/3),0);b.backgroundColor=new Color(C.panel);b.cornerRadius=6;b.setPadding(4,6,4,6);tx(b,v,17,c,true,true);tx(b,l,7,C.grey,true);});}else if(!small)tx(w,e.left===0?"DOOMSDAY READY":hours(e.left)+" left / "+duration(daily)+" per day",9,C.gold,true);
  if(large){w.addSpacer(6);line();w.addSpacer(5);tx(w,"01 // UNIVERSE STATUS",tall?11:9,C.grey,true,true);w.addSpacer(4);const list=[["Infinity Saga","Infinity Saga",C.blue],["Multiverse Saga","Multiverse Saga",C.red],["Defenders","Defenders Saga",C.gold],["Marvel TV","Marvel Television",C.grey],["X-Men","X-Men Universe",C.purple],["Spider-Man","Spider-Man Universe",C.red],["Fantastic Four","Fantastic Four",C.blue],["Legacy Films","Legacy Films",C.grey]];for(let i=0;i<list.length;i+=2){const r=w.addStack();for(let j=0;j<2;j++){if(j)r.addSpacer(12);const [label,g,c]=list[i+j],s=stats(titles.filter(x=>x.g===g)),b=r.addStack();b.layoutVertically();b.size=new Size(miniWidth,0);const rr=b.addStack();tx(rr,label,tall?10:9,C.white);rr.addSpacer();tx(rr,s.percent+"%",tall?10:9,c,true);b.addSpacer(2);bar(b,s.ratio,c,miniWidth,3);}w.addSpacer(tall?4:3);}line();w.addSpacer(5);}
  function button(parent,id,color,label,symbolName){const b=parent.addStack();b.size=new Size(tall?23:21,tall?23:21);b.centerAlignContent();b.backgroundColor=new Color(color,.13);b.borderColor=new Color(color,.45);b.borderWidth=.6;b.cornerRadius=6;b.addSpacer();const s=SFSymbol.named(symbolName);s.applyFont(Font.boldSystemFont(11));const im=b.addImage(s.image);im.imageSize=new Size(11,11);im.tintColor=new Color(color);b.addSpacer();if(typeof b.setAction==="function")b.setAction(label,{id});else b.url=ctx.openURL;}
  function cachedPoster(x){if(!widgetPosters||!tall)return null;const md=metadata[x.t];if(!md||!md.poster||!/^\/[a-z0-9_.-]+$/i.test(md.poster))return null;try{const fm=FileManager.local(),p=fm.joinPath(fm.joinPath(fm.documentsDirectory(),"MarvelTrackerPosters"),md.poster.slice(1));return fm.fileExists(p)?fm.readImage(p):null;}catch(e){return null;}}
  function mission(label,list,color,n){const head=w.addStack();head.size=new Size(fullWidth,0);head.centerAlignContent();tx(head,label,tall?11:10,color,true,true);head.addSpacer();tx(head,list.filter(x=>!completed(x)).length+" LEFT",8,C.grey,true);w.addSpacer(3);const queue=upcoming(list,n);if(!queue.length){tx(w,"✓ ALL COMPLETE",10,C.green,true);return;}queue.forEach((x,i)=>{const r=w.addStack();r.size=new Size(fullWidth,tall?23:21);r.centerAlignContent();const poster=cachedPoster(x);if(poster){const im=r.addImage(poster);im.imageSize=new Size(13,20);im.cornerRadius=2;r.addSpacer(4);}const name=r.addStack();name.size=new Size(fullWidth-80-(poster?17:0),0);tx(name,(missing(x).length?"· ":"") + x.t+(metadata[x.t]&&metadata[x.t].year?" ("+metadata[x.t].year+")":""),tall?10:9,C.white,true);r.addSpacer();const time=r.addStack();time.size=new Size(43,0);time.addSpacer();tx(time,x.n&&watched(x)>0?epCount(x)+"/"+x.n+" ep":duration(x.m-watched(x)),8,C.grey);r.addSpacer(6);button(r,"complete:"+x.t,color,"Complete "+x.t,"checkmark");if(i<queue.length-1)w.addSpacer(2);});}
  if(large){const n=tall?2:1;mission("02 // ESSENTIAL MISSIONS",essentials,C.red,n);w.addSpacer(4);mission("03 // RECOMMENDED",recommended,C.gold,n);w.addSpacer(4);mission("04 // MCU MOVIES",films,C.blue,n);if(tall){w.addSpacer(4);mission("05 // TV SERIES",series,C.purple,2);}w.addSpacer();line();w.addSpacer(4);const foot=w.addStack();foot.size=new Size(fullWidth,0);foot.centerAlignContent();tx(foot,all.count+"/"+all.length+" TITLES",8,C.grey,true);foot.addSpacer();const u=foot.addStack();u.centerAlignContent();u.backgroundColor=new Color(history.length?"#322B20":"#202631");u.cornerRadius=5;u.setPadding(3,6,3,6);tx(u,"↶ UNDO",8,history.length?C.gold:C.grey,true);if(history.length&&typeof u.setAction==="function")u.setAction("Undo last progress change",{id:"undo"});foot.addSpacer();const redoButton=foot.addStack();redoButton.setPadding(3,4,3,4);tx(redoButton,"↷ REDO",8,redoHistory.length?C.gold:C.grey,true);if(redoHistory.length&&typeof redoButton.setAction==="function")redoButton.setAction("Redo last progress change",{id:"redo"});foot.addSpacer();tx(foot,e.left===0?"READY":"V7.3",9,T.accent,true,true);}else if(!small){w.addSpacer();mission("NEXT MISSION",e.left?essentials:recommended,C.red,1);}else{w.addSpacer();tx(w,upcoming(essentials,1)[0]?.t||"Essentials complete",9,C.white,true);}
  w.refreshAfterDate=new Date(Date.now()+15*60000);return w;
};
