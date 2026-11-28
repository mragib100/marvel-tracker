// MARVEL_TRACKER_MODULE_V1
// V7 hosted baseline; personal progress stays local.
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
  titles.forEach((x,i)=>x.id=i);
  if(new Set(titles.map(x=>x.t)).size!==titles.length||titles.some(x=>!Number.isFinite(x.m)||x.m<=0))throw Error("Invalid catalog");
  if(ctx.testCatalog)return {count:titles.length,minutes:titles.reduce((a,x)=>a+x.m,0),essentials:titles.filter(x=>x.p===0).reduce((a,x)=>a+x.m,0)};
  const defaults={group:"All",priority:-1,status:"All",sort:"Priority + viewing order",search:""};
  const saved=Keychain.contains(KEY)?JSON.parse(Keychain.get(KEY)):{};
  let progress={...(saved.progress||{})}, committed={...progress};
  let filters={...defaults,...saved.filters}, history=Array.isArray(saved.history)?saved.history:[];
  function save(record=true){
    if(record){const changes={};for(const k of new Set([...Object.keys(committed),...Object.keys(progress)])){const before=Number(committed[k])||0,after=Number(progress[k])||0;if(before!==after)changes[k]=before;}if(Object.keys(changes).length){history.push({changes,date:new Date().toISOString()});history=history.slice(-30);}}
    Keychain.set(KEY,JSON.stringify({progress,filters,history}));committed={...progress};
  }
  const watched=x=>Math.max(0,Math.min(x.m,Number(progress[x.t])||0)), completed=x=>watched(x)>=x.m;
  function setMinutes(x,m){const v=Math.max(0,Math.min(x.m,Math.round(Number(m)||0)));if(v)progress[x.t]=v;else delete progress[x.t];save();}
  function undo(){if(!history.length)return;const h=history.pop();for(const [k,v] of Object.entries(h.changes||{})){if(v>0)progress[k]=v;else delete progress[k];}save(false);}
  function stats(list){const total=list.reduce((s,x)=>s+x.m,0),seen=list.reduce((s,x)=>s+watched(x),0);return {total,seen,left:total-seen,ratio:total?seen/total:0,percent:total?Math.round(seen/total*100):0,count:list.filter(completed).length,length:list.length};}
  const hours=m=>(m/60).toFixed(1).replace(/\.0$/,"")+"h";
  function duration(m){m=Math.max(0,Math.round(m));return m>=60?Math.floor(m/60)+"h "+m%60+"m":m+"m";}
  const order=["X-Men Universe","Spider-Man Universe","Fantastic Four","Infinity Saga","Defenders Saga","Multiverse Saga","Marvel Television","Legacy Films"];
  const sequence=(a,b)=>order.indexOf(a.g)-order.indexOf(b.g)||a.id-b.id;
  const essentials=titles.filter(x=>x.p===0),recommended=titles.filter(x=>x.p===1),mcu=titles.filter(x=>x.p===2&&["Infinity Saga","Multiverse Saga","Defenders Saga"].includes(x.g));
  function upcoming(list,n){return list.filter(x=>!completed(x)).sort((a,b)=>Number(watched(b)>0)-Number(watched(a)>0)||sequence(a,b)).slice(0,n);}
  const action=ctx.action;
  if(action&&action.id==="undo")undo();
  if(action&&String(action.id).startsWith("complete:")){const x=titles.find(x=>x.t===String(action.id).slice(9));if(x&&!completed(x))setMinutes(x,x.m);}
  async function choose(title,options){const a=new Alert();a.title=title;options.forEach(x=>a.addAction(x));a.addCancelAction("Cancel");return await a.presentSheet();}
  async function confirm(title,message,button="Confirm"){const a=new Alert();a.title=title;a.message=message;a.addDestructiveAction(button);a.addCancelAction("Cancel");return await a.presentAlert()===0;}
  async function edit(x){const a=new Alert();a.title=x.t;a.message="Runtime: "+duration(x.m)+"\nEnter total watched minutes.";a.addTextField("Minutes",String(watched(x)));a.addAction("Save");a.addAction("Complete");a.addDestructiveAction("Reset");a.addCancelAction("Cancel");const r=await a.presentAlert();if(r===0){const n=Number(a.textFieldValue(0));if(Number.isFinite(n))setMinutes(x,n);}else if(r===1)setMinutes(x,x.m);else if(r===2)setMinutes(x,0);}
  function backup(){return JSON.stringify({format:"MarvelMultiverseBackup",version:1,exportedAt:new Date().toISOString(),progress,statistics:{completed:stats(titles).count,totalTitles:titles.length,minutesWatched:stats(titles).seen}},null,2);}
  async function exportProgress(){const n=await choose("Export progress",["Save JSON to Files","Copy JSON","Copy readable history","Save CSV to Files"]);const date=new Date().toISOString().slice(0,10);if(n===0)await DocumentPicker.exportString(backup(),"Marvel-Backup-"+date+".json");if(n===1)Pasteboard.copyString(backup());if(n===2)Pasteboard.copyString("MARVEL WATCH HISTORY\n"+titles.map(x=>(completed(x)?"✓":watched(x)?"◐":"○")+" "+x.t+" — "+watched(x)+"/"+x.m+" min").join("\n"));if(n===3){const rows=[["Title","Universe","Priority","Runtime","Watched","Remaining","Completed"],...titles.map(x=>[x.t,x.g,labels[x.p],x.m,watched(x),x.m-watched(x),completed(x)?"Yes":"No"])];await DocumentPicker.exportString(rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n"),"Marvel-Progress-"+date+".csv");}}
  async function restore(){const n=await choose("Restore backup",["Files","Clipboard"]);if(n<0)return;try{const raw=n===0?FileManager.local().readString(await DocumentPicker.openFile()):Pasteboard.pasteString();const data=JSON.parse(raw);if(data.format!=="MarvelMultiverseBackup"||!data.progress||typeof data.progress!=="object"||Array.isArray(data.progress))throw Error("Invalid backup");const restored={};let matched=0;for(const x of titles){if(!Object.prototype.hasOwnProperty.call(data.progress,x.t))continue;matched++;const v=Number(data.progress[x.t]);if(!Number.isFinite(v)||v<0)throw Error("Invalid runtime");if(v>0)restored[x.t]=Math.min(x.m,Math.round(v));}if(Object.keys(data.progress).length&&!matched)throw Error("No matching titles");const choice=await choose("Restore "+Object.keys(restored).length+" titles",["Merge (keep highest minutes)","Replace current progress"]);if(choice===0){for(const [k,v] of Object.entries(restored))progress[k]=Math.max(Number(progress[k])||0,v);save();}if(choice===1){progress=restored;save();}}catch(e){const a=new Alert();a.title="Import unsuccessful";a.message=String(e);a.addAction("OK");await a.presentAlert();}}
  function getList(){const list=titles.filter(x=>(filters.group==="All"||x.g===filters.group)&&(filters.priority<0||x.p===filters.priority)&&(!filters.search||x.t.toLowerCase().includes(filters.search.toLowerCase()))&&(filters.status==="All"||filters.status==="Unfinished"&&!completed(x)||filters.status==="Completed"&&completed(x)||filters.status==="In progress"&&watched(x)>0&&!completed(x)||filters.status==="Not started"&&!watched(x)));switch(filters.sort){case "Universe viewing order":return list.sort(sequence);case "Shortest remaining":return list.sort((a,b)=>a.m-watched(a)-b.m+watched(b));case "Longest remaining":return list.sort((a,b)=>b.m-watched(b)-a.m+watched(a));case "Alphabetical":return list.sort((a,b)=>a.t.localeCompare(b.t));case "Continue watching":return list.sort((a,b)=>watched(b)/b.m-watched(a)/a.m);default:return list.sort((a,b)=>a.p-b.p||sequence(a,b));}}
  if(!ctx.runsInWidget&&!action){
    const table=new UITable();table.showSeparators=true;
    function header(t,s=""){const r=new UITableRow();r.isHeader=true;r.height=42;r.addText(t,s);table.addRow(r);}
    function control(t,s,fn){const r=new UITableRow();r.height=48;r.dismissOnSelect=false;r.addText(t,s);r.onSelect=async()=>{try{await fn();save();}catch(e){const a=new Alert();a.title="Error";a.message=String(e);a.addAction("OK");await a.presentAlert();}build();table.reload();};table.addRow(r);}
    function build(){table.removeAllRows();const all=stats(titles),e=stats(essentials);header("MARVEL // MULTIVERSE",all.count+"/"+all.length+" watched · "+hours(all.seen));
      control("Doomsday essentials",e.percent+"% · "+hours(e.left)+" left",()=>{filters={...defaults,priority:0,status:"Unfinished"};});
      control("Recommended missions",stats(recommended).percent+"% complete",()=>{filters={...defaults,priority:1,status:"Unfinished"};});
      control("Continue watching","Partly watched titles",()=>{filters={...defaults,status:"In progress"};});
      control("Undo last change",history.length+" changes available",()=>undo());
      control("Export progress","JSON, CSV or readable history",exportProgress);
      control("Import / restore progress","Files or clipboard",restore);
      header("SEARCH & FILTERS");
      control("Search",filters.search||"Any title",async()=>{const a=new Alert();a.title="Search";a.addTextField("Title",filters.search);a.addAction("Search");a.addAction("Clear");a.addCancelAction("Cancel");const n=await a.presentAlert();if(n===0)filters={...defaults,search:a.textFieldValue(0)};if(n===1)filters.search="";});
      for(const [name,key,options] of [["Universe","group",["All",...groups.map(g=>g[0])]],["Priority","priority",["All priorities",...labels]],["Watch status","status",["All","Unfinished","Completed","In progress","Not started"]],["Sort","sort",["Priority + viewing order","Universe viewing order","Shortest remaining","Longest remaining","Alphabetical","Continue watching"]]])control(name,key==="priority"?labels[filters[key]]||"All":filters[key],async()=>{const n=await choose(name,options);if(n>=0)filters[key]=key==="priority"?n-1:options[n];});
      control("Reset filters","Show all titles",()=>{filters={...defaults};});
      const list=getList();control("Mark filtered titles complete",list.filter(x=>!completed(x)).length+" unfinished",async()=>{const target=getList().filter(x=>!completed(x));if(target.length&&await confirm("Bulk completion","Mark "+target.length+" matching titles complete?")){target.forEach(x=>progress[x.t]=x.m);save();}});
      header(list.length+" TITLES",hours(stats(list).left)+" remaining");let last="";
      for(const x of list){const section=filters.sort==="Priority + viewing order"?labels[x.p]:filters.sort==="Universe viewing order"?x.g:"";if(section&&section!==last){header(section);last=section;}const r=new UITableRow();r.height=64;r.dismissOnSelect=false;const cell=r.addText((completed(x)?"✓ ":watched(x)?"◐ ":"○ ")+x.t,x.g+" · "+duration(x.m)+"\n"+duration(watched(x))+" watched");cell.titleColor=new Color(completed(x)?C.grey:colors[x.p]);cell.widthWeight=82;const b=r.addButton("Edit");b.widthWeight=18;b.dismissOnTap=false;b.onTap=async()=>{await edit(x);build();table.reload();};r.onSelect=()=>{setMinutes(x,completed(x)?0:x.m);build();table.reload();};table.addRow(r);}
      header("DATA MANAGEMENT");control("Reset all progress","Only this tracker",async()=>{if(await confirm("Reset progress?","All current progress will be reset. Undo can restore it.","Reset")){progress={};save();}});
    }build();await table.present();
  }
  const all=stats(titles),e=stats(essentials),days=Math.max(0,Math.ceil((new Date(RELEASE)-new Date())/86400000)),daily=Math.ceil(e.left/Math.max(days,1));
  const family=ctx.family||"extraLargePortrait", tall=family==="extraLargePortrait",large=tall||family==="large"||family==="extraLarge",small=family==="small";
  const fullWidth=small?112:Math.floor(Math.min(Device.screenSize().width,Device.screenSize().height)*0.85-26),miniWidth=Math.floor((fullWidth-12)/2);
  const w=new ListWidget();w.setPadding(tall?12:10,12,tall?12:10,12);w.spacing=0;w.url=ctx.openURL;
  const gradient=new LinearGradient();gradient.colors=["#460C16","#1C0C13","#090C13","#121B2A","#080A10"].map(c=>new Color(c));gradient.locations=[0,.15,.35,.78,1];gradient.startPoint=new Point(0,0);gradient.endPoint=new Point(1,1);w.backgroundGradient=gradient;
  function tx(parent,value,size,color,bold=false,condensed=false){const t=parent.addText(String(value));t.font=condensed?new Font("AvenirNextCondensed-Heavy",size):bold?Font.boldSystemFont(size):Font.mediumSystemFont(size);t.textColor=new Color(color);t.lineLimit=1;t.minimumScaleFactor=.55;return t;}
  function bar(parent,ratio,color,width,height){const d=new DrawContext();d.size=new Size(width,height);d.opaque=false;d.respectScreenScale=true;function draw(ww,col){if(ww<=0)return;const p=new Path(),r=Math.min(height/2,ww/2);p.addRoundedRect(new Rect(0,0,ww,height),r,r);d.setFillColor(new Color(col));d.addPath(p);d.fillPath();}draw(width,C.track);draw(Math.min(width,Math.max(0,width*ratio)),color);parent.addImage(d.getImage()).imageSize=new Size(width,height);}
  function line(){const l=w.addStack();l.size=new Size(fullWidth,.7);l.backgroundColor=new Color("#354052");}
  function metric(label,s,color){const r=w.addStack();r.centerAlignContent();tx(r,label,tall?11:9,C.white,true);r.addSpacer();tx(r,hours(s.seen)+"/"+hours(s.total)+" · "+s.percent+"%",tall?11:9,color,true);w.addSpacer(3);bar(w,s.ratio,color,fullWidth,tall?5:4);}
  const h=w.addStack();h.centerAlignContent();const brand=h.addStack();brand.layoutVertically();const lr=brand.addStack(),logo=lr.addStack();logo.backgroundColor=new Color("#E62429");logo.cornerRadius=2;logo.setPadding(0,5,0,5);tx(logo,"MARVEL",tall?14:12,C.white,true,true);lr.addSpacer();tx(brand,"DOOMSDAY",tall?29:small?16:23,C.white,true,true);if(!small)tx(brand,"MULTIVERSE PROTOCOL // EARTH-616",8,C.grey,true);h.addSpacer();const timer=h.addStack();timer.layoutVertically();tx(timer,days,tall?36:small?22:27,C.red,true,true).centerAlignText();tx(timer,"DAYS LEFT",8,C.grey,true).centerAlignText();w.addSpacer(tall?7:5);
  metric("ESSENTIALS",e,C.red);w.addSpacer(5);metric("ALL MARVEL",all,C.blue);w.addSpacer(6);
  if(tall){const row=w.addStack();const items=[[hours(e.left),"ESSENTIALS LEFT",C.red],[e.left===0?"READY":days===0?"TODAY":duration(daily),"DAILY TARGET",C.gold],[hours(all.seen),"TIME WATCHED",C.blue]];items.forEach(([v,l,c],i)=>{if(i)row.addSpacer(6);const b=row.addStack();b.layoutVertically();b.size=new Size(Math.floor((fullWidth-12)/3),0);b.backgroundColor=new Color(C.panel);b.cornerRadius=6;b.setPadding(4,6,4,6);tx(b,v,17,c,true,true);tx(b,l,7,C.grey,true);});}else if(!small)tx(w,e.left===0?"DOOMSDAY READY":hours(e.left)+" left / "+duration(daily)+" per day",9,C.gold,true);
  if(large){w.addSpacer(6);line();w.addSpacer(5);tx(w,"01 // UNIVERSE STATUS",tall?11:9,C.grey,true,true);w.addSpacer(4);const list=[["Infinity Saga","Infinity Saga",C.blue],["Multiverse Saga","Multiverse Saga",C.red],["Defenders","Defenders Saga",C.gold],["Marvel TV","Marvel Television",C.grey],["X-Men","X-Men Universe",C.purple],["Spider-Man","Spider-Man Universe",C.red],["Fantastic Four","Fantastic Four",C.blue],["Legacy Films","Legacy Films",C.grey]];for(let i=0;i<list.length;i+=2){const r=w.addStack();for(let j=0;j<2;j++){if(j)r.addSpacer(12);const [label,g,c]=list[i+j],s=stats(titles.filter(x=>x.g===g)),b=r.addStack();b.layoutVertically();b.size=new Size(miniWidth,0);const rr=b.addStack();tx(rr,label,tall?10:9,C.white);rr.addSpacer();tx(rr,s.percent+"%",tall?10:9,c,true);b.addSpacer(2);bar(b,s.ratio,c,miniWidth,3);}w.addSpacer(tall?4:3);}line();w.addSpacer(5);}
  function button(parent,id,color,label,symbolName){const b=parent.addStack();b.size=new Size(tall?23:21,tall?23:21);b.centerAlignContent();b.backgroundColor=new Color(color,.13);b.borderColor=new Color(color,.45);b.borderWidth=.6;b.cornerRadius=6;b.addSpacer();const s=SFSymbol.named(symbolName);s.applyFont(Font.boldSystemFont(11));const im=b.addImage(s.image);im.imageSize=new Size(11,11);im.tintColor=new Color(color);b.addSpacer();if(typeof b.setAction==="function")b.setAction(label,{id});else b.url=ctx.openURL;}
  function mission(label,list,color,n){const head=w.addStack();head.size=new Size(fullWidth,0);head.centerAlignContent();tx(head,label,tall?11:10,color,true,true);head.addSpacer();tx(head,list.filter(x=>!completed(x)).length+" LEFT",8,C.grey,true);w.addSpacer(3);const queue=upcoming(list,n);if(!queue.length){tx(w,"✓ ALL COMPLETE",10,C.green,true);return;}queue.forEach((x,i)=>{const r=w.addStack();r.size=new Size(fullWidth,tall?23:21);r.centerAlignContent();const name=r.addStack();name.size=new Size(fullWidth-80,0);tx(name,x.t,tall?10:9,C.white,true);r.addSpacer();const time=r.addStack();time.size=new Size(43,0);time.addSpacer();tx(time,duration(x.m-watched(x)),8,C.grey);r.addSpacer(6);button(r,"complete:"+x.t,color,"Complete "+x.t,"checkmark");if(i<queue.length-1)w.addSpacer(2);});}
  if(large){const n=tall?3:1;mission("02 // ESSENTIAL MISSIONS",essentials,C.red,n);w.addSpacer(5);mission("03 // HIGHLY RECOMMENDED",recommended,C.gold,n);w.addSpacer(5);mission("04 // MCU COMPLETION",mcu,C.blue,n);w.addSpacer();line();w.addSpacer(4);const foot=w.addStack();foot.size=new Size(fullWidth,0);foot.centerAlignContent();tx(foot,all.count+"/"+all.length+" TITLES",8,C.grey,true);foot.addSpacer();const u=foot.addStack();u.centerAlignContent();u.backgroundColor=new Color(history.length?"#322B20":"#202631");u.cornerRadius=5;u.setPadding(3,6,3,6);tx(u,"↶ UNDO",8,history.length?C.gold:C.grey,true);if(history.length&&typeof u.setAction==="function")u.setAction("Undo last progress change",{id:"undo"});foot.addSpacer();tx(foot,e.left===0?"DOOMSDAY READY":"ASSEMBLE",10,e.left===0?C.green:C.red,true,true);}else if(!small){w.addSpacer();mission("NEXT MISSION",e.left?essentials:recommended,C.red,1);}else{w.addSpacer();tx(w,upcoming(essentials,1)[0]?.t||"Essentials complete",9,C.white,true);}
  w.refreshAfterDate=new Date(Date.now()+15*60000);return w;
};
