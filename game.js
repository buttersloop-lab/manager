/* «Μην είσαι μέρος του προβλήματος. Γίνε ο Λίσι» – Looper5 · μηχανή v2 */
(function(){
'use strict';
var S=window.SEASON,DK=window.DECK,$=function(i){return document.getElementById(i)},M=$('main');
var CARDS_PER_WEEK=4,SAVE='lisi_v2_save';
var BARS=[['k','ΚΟΣΜΟΣ'],['a','ΑΠΟΔΥΤΗΡΙΑ'],['p','ΔΙΟΙΚΗΣΗ'],['t','ΤΑΜΕΙΟ']];
var ICON={k:'M23 4c-4 0-7 3-7 7s3 7 7 7 7-3 7-7-3-7-7-7zM9 44c0-9 6-16 14-16s14 7 14 16z',a:'M14 6l-9 6 4 9 5-3v24h18V18l5 3 4-9-9-6c-1 3-4 5-9 5s-8-2-9-5z',p:'M23 3l-6 7 6 6 6-6zM17 12l-8 32h28l-8-32-6 6z',t:'M23 3a20 20 0 1 0 0.01 0z'};
var TACT={T01:'ΟΛΟΙ ΜΠΡΟΣΤΑ',T02:'ΜΕΙΝΕΤΕ ΠΙΣΩ',T03:'ΣΤΑ ΜΝΗΜΑΤΑ Η ΜΠΑΛΑ',T04:'ΦΑΤΕ ΤΟΥΣ',T05:'ΓΙΟΜΟ',T06:'ΠΡΕΣΙΝΓΚ ΨΗΛΑ',T07:'ΚΡΑΤΑ ΤΗΝ ΜΠΑΛΑ',T08:'ΠΑΝΩ ΣΤΟΝ ΔΙΑΙΤΗΤΗ',T09:'3-5-2',T10:'ΣΤΗΝ ΚΟΝΤΡΑ',T11:'ΠΕΝΤΑΔΑ ΑΛΛΑΓΩΝ',T12:'ΞΕΣΗΚΩΝΟΥΜΕ ΤΗΝ ΚΕΡΚΙΔΑ'};
var GOODJ=['J01','J02','J03','J04','J10'],BADJ=['J05','J06','J07','J09'];
/* τζόκερ με πρωταγωνιστή παίκτη: παίζονται μόνο αν ο παίκτης είναι στην ενδεκάδα */
var JDESC={J01:'Ο Τσάλοφ βάζει τρία γκολ.',J02:'Γκολ με το ξεκίνημα του δεύτερου ημιχρόνου.',J03:'Πέναλτι υπέρ μας στο 90΄, το εκτελεί ο Ζίβκοβιτς.',J04:'Για δύο δεκάλεπτα πολύ περισσότερες πιθανότητες να βάλουμε γκολ.',J05:'Αυτογκόλ.',J06:'Γκολ του αντιπάλου.',J07:'Τραυματισμός βασικού.',J09:'Γκολ του αντιπάλου από απίθανη τύχη.',J10:'Ο Ντεσπόντοφ σκοράρει απευθείας από κόρνερ.',J11:'Το VAR ακυρώνει γκολ μας.',J12:'Σε αυτό το ματς το VAR δεν ακυρώνει κανένα γκολ μας.'};
var JPRO={J01:'chalov',J02:'ndiaye',J03:'zivko',J10:'despodov'};
var JNAME={J01:'Χατ τρικ',J02:'Γκολ από τα αποδυτήρια',J03:'Πέναλτι στο 90\'',J04:'Η Παναγιά μαζί μας',J05:'Αυτογκόλ',J06:'Κοιμήθηκε η άμυνα',J07:'Τραυματισμός',J08:'Δεν ήθελε η Παναγιά',J09:'Η μπάλα χτυπούσε στα καλώδια κι έμπαινε γκολ',J10:'Γκολ απευθείας από κόρνερ',J11:'Πήγε στο μόνιτορ',J12:'Το VAR είχε κόλλημα'};
var GOALR={ndiaye:'R01',despodov:'R02',zivko:'R03',banza:'R19',baba:'R20',pelkas:'R21',mythou:'R22',kamara:'R23',kenny:'R24'};
var BY={};DK.forEach(function(c){BY[c.id]=c});
var RS={};S.roster.forEach(function(p){RS[p[0]]=p});
/* σκιλς FC 27: [θέση, overall, αντοχή, ταχύτητα, τάκλιν, τελείωμα, εκτίμηση] */
var SK=window.SKILLS||{};
function natL(p){return p==='GK'?'Τ':/^(CB|LB|RB|LWB|RWB)$/.test(p)?'Α':/^(ST|CF|LW|RW)$/.test(p)?'Ε':'Μ'}
Object.keys(SK).forEach(function(n){if(RS[n]){RS[n][3]=SK[n][1];RS[n][1]=natL(SK[n][0])}});
function skOf(n){var s=SK[n];if(s)return s;var p=RS[n],l=p[1],o=p[3];return [l==='Τ'?'GK':l==='Α'?'CB':l==='Ε'?'ST':'CM',o,68,70,l==='Α'?o-2:l==='Μ'?60:35,l==='Ε'?o-2:l==='Μ'?60:40,1]}
function rat(n){return RS[n][3]+((G&&G.boost&&G.boost[n])||0)}
// θέσεις διατάξεων (με τη σειρά που φαίνονται)
var SLOTS={'4-4-2':['GK','RB','CB','CB','LB','RW','CM','CM','LW','ST','ST'],'4-2-3-1':['GK','RB','CB','CB','LB','DM','DM','RW','AM','LW','ST'],
 '4-3-3':['GK','RB','CB','CB','LB','DM','CM','CM','RW','LW','ST'],'3-5-2':['GK','CB','CB','CB','RWB','DM','CM','CM','LWB','ST','ST'],'5-3-2':['GK','RWB','CB','CB','CB','LWB','CM','CM','CM','ST','ST']};
var SLN={GK:'Τερματοφύλακας',CB:'Στόπερ',RB:'Δεξί μπακ',LB:'Αριστερό μπακ',RWB:'Δεξιά πτέρυγα',LWB:'Αριστερή πτέρυγα',DM:'Αμυντικός χαφ',CM:'Κεντρικός χαφ',AM:'Δεκάρι',RW:'Δεξί εξτρέμ',LW:'Αριστερό εξτρέμ',ST:'Φορ'};
var SLS={GK:'ΤΕΡ',CB:'ΣΤΟ',RB:'ΔΜΠ',LB:'ΑΜΠ',RWB:'ΔΠΤ',LWB:'ΑΠΤ',DM:'ΑΧ',CM:'ΚΧ',AM:'10',RW:'ΔΕΞ',LW:'ΑΡΙ',ST:'ΦΟΡ'};
var SLL={GK:'Τ',CB:'Α',RB:'Α',LB:'Α',RWB:'Α',LWB:'Α',DM:'Μ',CM:'Μ',AM:'Μ',RW:'Ε',LW:'Ε',ST:'Ε'};
// θέση στο γήπεδο: [πλευρά 0 αριστερά-2 δεξιά, βάθος]
var PG={GK:[1,0],CB:[1,2],RB:[2,3],LB:[0,3],RWB:[2,4],LWB:[0,4],DM:[1,5],CM:[1,6],AM:[1,7],RW:[2,8],LW:[0,8],ST:[1,9]};
// εξαιρέσεις του χρήστη (θέση: ποινή στο rating)
var POSX={52:{LW:0},23:{LW:0,CM:0},32:{DM:1},20:{DM:0,CM:0,AM:0},14:{RW:0,RWB:0,CM:3,LW:12},77:{RW:0,ST:0,LW:12},13:{LWB:0},47:{LW:0,RW:0,AM:0},11:{LW:0,AM:0},10:{RW:0,LW:0}};
function natS(n){var p=skOf(n)[0];return {RM:'RW',LM:'LW',CAM:'AM',CDM:'DM',CF:'ST'}[p]||(PG[p]?p:({Τ:'GK',Α:'CB',Μ:'CM',Ε:'ST'})[RS[n][1]])}
function penAt(n,sl){var x=POSX[n];if(x&&x[sl]!=null)return x[sl];var a=natS(n);if(a===sl)return 0;var alt=(SK[n]||[])[7];if(alt&&alt.indexOf(sl)>=0)return 0;if(a==='GK'||sl==='GK')return 25;
 var A=PG[a],B=PG[sl];return Math.min(18,Math.round(Math.abs(A[1]-B[1])*2.2+Math.abs(A[0]-B[0])*4))}
function slotOf(n){return (G.slot&&G.slot[n])||natS(n)}
function lineOf(n){return SLL[slotOf(n)]||RS[n][1]}
// ανάθεση θέσεων: κάθε φορά το ζευγάρι παίκτη-θέσης με τη μικρότερη ποινή (και μεγαλύτερο rating)
function assign(pl,slots){var P=pl.slice(),S2=slots.slice();G.slot=G.slot||{};
 while(P.length&&S2.length){var best=null;P.forEach(function(n){S2.forEach(function(sl,i){var v=penAt(n,sl)*100-rat(n);if(!best||v<best.v)best={n:n,i:i,v:v}})});
  G.slot[best.n]=S2[best.i];S2.splice(best.i,1);P.splice(P.indexOf(best.n),1)}}
function skl(n){var k=skOf(n),l=RS[n][1];if(l==='Τ')return 'ΑΝΤ '+k[2];return 'ΑΝΤ '+k[2]+' · ΤΑΧ '+k[3]+(l==='Α'?' · ΤΑΚ '+k[4]:l==='Ε'?' · ΤΕΛ '+k[5]:' · ΤΑΚ '+k[4]+' · ΤΕΛ '+k[5])}
// μέσος όρος της καλύτερης ενδεκάδας στην αρχή: από εκεί μετράει πάνω-κάτω η δύναμη της ομάδας
var Q0=75;
var LINES='ΑΜΕ';
function posPen(n){return penAt(n,slotOf(n))}
function eff(n){var e=MT&&MT.en&&MT.en[n]!=null?MT.en[n]:100;return rat(n)-posPen(n)-Math.max(0,50-e)*.15}
function teamQ(){return G.xi.reduce(function(s,n){return s+eff(n)},0)/11}
function attDef(){var av=function(a,i){return a.length?a.reduce(function(s,n){return s+skOf(n)[i]},0)/a.length:45};
 var E=G.xi.filter(function(n){return lineOf(n)==='Ε'}),A=G.xi.filter(function(n){return lineOf(n)==='Α'}),O=G.xi.filter(function(n){return lineOf(n)!=='Τ'});
 return {att:av(E,5),def:av(A,4),spd:av(O,3)}}
function R(){return Math.random()}
function gauss(){return Math.sqrt(-2*Math.log(1-R()))*Math.cos(2*Math.PI*R())}
function pick(a){return a[Math.floor(R()*a.length)]}
function clamp(x,a,b){return Math.max(a,Math.min(b,x))}
function tn(k){return S.teams[k][0]}
var FEM={aek:1,kif:1,kal:1,ael:1,nik:1};function tna(k){return (FEM[k]?'η ':'ο ')+tn(k)}
function up(s){return s.toUpperCase().normalize('NFD').replace(/[\u0301\u0308]/g,'').normalize('NFC')}
function fmtD(s){var p=s.split('-');return p[2]+'.'+p[1]+'.'+p[0]}
function el(h){M.innerHTML=h;window.scrollTo(0,0);var b=$('bars');if(b)b.style.display='';fitPaper()}
// πρωτοσέλιδο: η λωρίδα του σκορ γεμίζει το πλάτος σε μία γραμμή, οι σκόρερ επίσης όσο χωράνε, ο τίτλος δεν ξεχειλίζει ποτέ
function fitPaper(){requestAnimationFrame(function(){
 [].forEach.call(M.querySelectorAll('.lp-strip'),function(e){var top=e.classList.contains('top'),mx=top?36:22,mn=top?16:15,fs=mx;e.style.whiteSpace='nowrap';e.style.fontSize=fs+'px';
  while(e.scrollWidth>e.clientWidth&&fs>mn){fs--;e.style.fontSize=fs+'px'}
  if(e.scrollWidth>e.clientWidth){e.style.whiteSpace='';e.style.fontSize=(top?22:17)+'px'}});
 [].forEach.call(M.querySelectorAll('.lp-ph h2'),function(e){var fs=parseFloat(getComputedStyle(e).fontSize),w=e.parentNode.clientWidth-16;
  var ws=e.textContent.split(/\s+/),sp=document.createElement('span');sp.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font:inherit;-webkit-text-stroke:inherit';e.appendChild(sp);
  var widest=function(){var m=0;ws.forEach(function(x){sp.textContent=x;m=Math.max(m,sp.offsetWidth)});return m};
  while(widest()>w&&fs>22){fs-=2;e.style.fontSize=fs+'px'}sp.remove()})})}

/* ---------- ήχος ---------- */
var SND={},muted=false,bg=null;
/* σύντομα εφέ: φορτωμένα από πριν στη μνήμη (Web Audio), ώστε να ακούγονται τη στιγμή που γίνεται η φάση */
var SFX=['gkol_megalo_gipedo','gkol_mikro_gipedo','giouxa_7s','ooh_xameni','sfyrixtra_arxi','sfyrixtra_telos','var_siopi','karta_swipe','paschalis_protathlima'],BUF={},AC=null;
try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){AC=null}
if(AC){SFX.forEach(function(n){fetch('snd/'+n+'.mp3').then(function(r){return r.arrayBuffer()}).then(function(b){return new Promise(function(ok,ko){AC.decodeAudioData(b,ok,ko)})}).then(function(d){BUF[n]=d}).catch(function(){})});
 var unlock=function(){if(AC.state!=='running')AC.resume().catch(function(){})};document.addEventListener('touchstart',unlock,true);document.addEventListener('click',unlock,true)}
function snd(n,vol,loop){if(muted)return null;
 if(!loop&&AC&&BUF[n]){try{if(AC.state!=='running')AC.resume();var src=AC.createBufferSource(),g=AC.createGain();src.buffer=BUF[n];g.gain.value=vol==null?1:vol;src.connect(g);g.connect(AC.destination);src.start(0);return null}catch(e){}}
 try{var a=new Audio('snd/'+n+'.mp3');a.volume=vol==null?1:vol;a.loop=!!loop;a.play().catch(function(){});AUD.push(a);if(AUD.length>40)AUD.shift();return a}catch(e){return null}}
var AUD=[];
function allStop(ms){var l=AUD.splice(0);bg=null;l.forEach(function(a){fade(a,0,ms||800);setTimeout(function(){try{a.pause()}catch(e){}},(ms||800)+60)})}
function bgStart(n,vol){bgStop();bg=snd(n,vol||.25,true)}
/* συνθήματα της κερκίδας μας: εναλλάσσονται στη διάρκεια του ματς */
var HOMEC=['kerkida_paok_ole_107s','kerkida_megale_paok','kerkida_paok_ole_68s'];
function chant(loud){if(muted||!MT||MT.dead)return;if(!MT.home&&!loud)return;
 if(!MT.home){// γκολ μας εκτός: νεκρική σιγή ή μακρόσυρτο γιουχάισμα
  if(bg)fade(bg,.02,500);var cur=bg;setTimeout(function(){if(bg===cur&&bg)fade(bg,.22,2500)},7000);
  if(R()<.5){var x=snd('giouxa',.75);if(x){setTimeout(function(){fade(x,0,3000)},6000);setTimeout(function(){try{x.pause()}catch(e){}},9200)}}return}
 MT.ci=(MT.ci+1)%HOMEC.length;var old=bg;bg=null;if(old){fade(old,0,1500);setTimeout(function(){try{old.pause()}catch(e){}},1600)}
 bg=snd(HOMEC[MT.ci],loud?.95:.05,true);if(bg)fade(bg,.22,loud?7000:1800)}
function bgStop(){if(bg){try{bg.pause()}catch(e){}bg=null}}
function fade(a,to,ms){if(!a)return;var f=a.volume,t0=Date.now();var iv=setInterval(function(){var k=Math.min(1,(Date.now()-t0)/ms);a.volume=clamp(f+(to-f)*k,0,1);if(k>=1)clearInterval(iv)},60)}
var SONGS=['Είμαστε τρελοί misfits','Μα μη σε νοιάζει','Όλοι οι Πόντιοι μαζί','Ντίρλα ντα','Ντροπή και ξεφτίλα','Megaμαγκιά μου',"Made in Romania RC 10's",'Κάτσε 2','Μπλαγκαραζούμιο'],mus=null,mi=Math.floor(Math.random()*9);
function musicOn(){if(muted||mus)return;mi=(mi+1)%SONGS.length;try{mus=new Audio('snd/m/m'+(mi+1)+'.mp3');mus.volume=.45;mus.onended=function(){mus=null;musicOn()};mus.play().catch(function(){mus=null});$('np').textContent='♪ '+SONGS[mi]}catch(e){mus=null}}
function musicOff(){if(mus){var a=mus;mus=null;fade(a,0,700);setTimeout(function(){try{a.pause()}catch(e){}},750)}$('np').textContent=''}
$('snd').onclick=function(){muted=!muted;this.textContent=muted?'🔇':'🔊';if(muted){bgStop();musicOff()}else if(!MT||MT.ph>=8)musicOn()};

/* ---------- κατάσταση ---------- */
var G,MT=null;
// εκτός από την αρχή, διαθέσιμοι από τον Φεβρουάριο: Παβλένκα, Μεϊτέ, Τάχα Αλί
var LONG={1:'2027-02-01',8:'2027-02-01',22:'2027-02-01'};
function longOut(n){var f=fixture();return !!(LONG[n]&&f&&f[0]<LONG[n])}
// διατάξεις: [αμυντικοί, μέσοι, επιθετικοί, συντελεστής γκολ υπέρ, συντελεστής γκολ κατά]
var FORMS={'4-4-2':[4,4,2,1.03,1],'4-2-3-1':[4,5,1,1,1],'4-3-3':[4,3,3,1.08,1.06],'3-5-2':[3,5,2,1.06,1.08],'5-3-2':[5,3,2,.88,.85]};
var FDESC={'4-4-2':'Δύο φορ μπροστά, δύο γραμμές των τεσσάρων πίσω τους.','4-2-3-1':'Ισορροπία: δύο κόφτες, τρεις πίσω από τον φορ.','4-3-3':'Τρεις μπροστά: περισσότερα γκολ, αλλά ανοιγόμαστε πίσω.','3-5-2':'Τρεις στόπερ, γεμάτη μεσαία γραμμή, ρίσκο στα άκρα.','5-3-2':'Πούλμαν: δεχόμαστε λίγα, σκοράρουμε λίγα.'};
function form(){return G.form&&FORMS[G.form]?G.form:'4-4-2'}
function fresh(){
 var hand={};Object.keys(TACT).forEach(function(k){hand[k]=1});
 G={bars:{k:50,a:50,p:50,t:50},fi:0,wk:0,done:[],queue:[],cnt:0,hand:hand,good:0,bad:0,jok:[],fl:{},inj:{},susp:{},sold:{},
  table:S.table.map(function(r){return r.slice()}),cup:S.cupTable.map(function(r){return r.slice()}),cupAlive:true,cupStage:0,
  fixtures:S.fixtures.map(function(f){return f.slice()}),last:null,form:'4-4-2',xi:S.xi.slice(),bench:S.bench.slice(),trophy:{},res:[]};
}
function save(){try{localStorage.setItem(SAVE,JSON.stringify(G))}catch(e){}}
function load(){try{var s=localStorage.getItem(SAVE);if(s){G=JSON.parse(s);return true}}catch(e){}return false}
function wipe(){try{localStorage.removeItem(SAVE)}catch(e){}}

/* ---------- μπάρες ---------- */
function drawBars(){
 $('bars').innerHTML=BARS.map(function(b){return '<div class="bar" id="b_'+b[0]+'"><span class="dot" id="d_'+b[0]+'"></span><svg viewBox="0 0 46 46"><clipPath id="c_'+b[0]+'"><rect id="r_'+b[0]+'" x="0" y="0" width="46" height="46"/></clipPath><path class="bg" d="'+ICON[b[0]]+'"/><path class="fl" clip-path="url(#c_'+b[0]+')" d="'+ICON[b[0]]+'"/></svg><b>'+b[1]+'</b></div>'}).join('');
 setBars();
}
function setBars(){BARS.forEach(function(b){var v=G.bars[b[0]],r=$('r_'+b[0]);if(r){r.setAttribute('y',46-46*v/100);r.setAttribute('height',46*v/100)}})}
function preview(fx){BARS.forEach(function(b){var d=$('d_'+b[0]);if(!d)return;var v=fx?fx[b[0]]||0:0;d.className='dot'+(v?(Math.abs(v)>=15?' s2':' s1'):'')})}
function apply(fx){var good=0;BARS.forEach(function(b){var v=fx[b[0]]||0;if(!v)return;good+=v;G.bars[b[0]]=clamp(G.bars[b[0]]+v,0,100);var e=$('b_'+b[0]);e.classList.add(v>0?'up':'dn');setTimeout(function(){e.classList.remove('up','dn')},700)});setBars();return good}
function firedBy(){for(var i=0;i<BARS.length;i++)if(G.bars[BARS[i][0]]<=0)return BARS[i][0];return null}

/* ---------- πρόγραμμα ---------- */
function fixture(){return G.fixtures[G.fi]}
function isHome(f){return f[3]==='paok'}
function opp(f){return isHome(f)?f[4]:f[3]}
function isDerby(f){return S.derby.indexOf(opp(f))>=0}
function sub(){var f=fixture();$('sub').textContent=f?(fmtD(f[0])+' · '+(f[1]==='lg'?f[2]+'η αγωνιστική':f[2])):''}
function isLg(f){return f[1]==='lg'||f[1]==='po'}

/* ---------- κάρτες εβδομάδας ---------- */
function eligible(c){
 if(c.follow||G.done.indexOf(c.id)>=0)return false;
 var f=fixture();
 if(c.cond==='afterwin')return G.last==='W';
 if(c.cond==='afterloss')return G.last==='L';
 if(c.cond==='cup')return f&&(f[1]==='cup'||f[1]==='ko');
 // «Έτσι το είδαμε, έτσι το σφυρίξαμε»: μόνο μετά από ματς με διαιτητικό θέμα
 if(c.cond==='afterref')return !!G.refBad;
 if(c.who==='taison'&&G.sold.taison)return false;
 return true;
}
function nextCard(){
 for(var i=0;i<G.queue.length;i++){var q=G.queue[i];if(q.at<=G.cnt){G.queue.splice(i,1);return q}}
 // μετά από νίκη/ήττα πρώτα ο Μίνος / ο ρεπόρτερ
 var pool=DK.filter(eligible);if(!pool.length){G.done=G.done.filter(function(id){return BY[id].cond});pool=DK.filter(eligible)}
 var pri=pool.filter(function(c){return c.cond==='afterwin'||c.cond==='afterloss'||c.cond==='afterref'});
 if(G.wk===0&&pri.length)return {id:pick(pri).id};
 return {id:pick(pool).id};
}
function week(){
 // αποκλεισμός από το Κύπελλο: τα επόμενα νοκ άουτ δεν παίζονται
 while(G.fixtures[G.fi]&&G.fixtures[G.fi][1]==='ko'&&!G.cupAlive)G.fi++;
 sub();save();musicOn();
 if(G.poNews)return poScreen();
 var f=fixture();if(!f)return seasonEnd();
 if(G.wk>=CARDS_PER_WEEK){G.wk=0;return training()}
 var q=nextCard();G.cnt++;
 if(q.post)return showPost(q);
 showCard(BY[q.id]);
}
function head(){var f=fixture();return '<div class="fx"><div><small>'+(f[1]==='lg'?'STOIXIMAN SUPER LEAGUE':f[1]==='po'?'SUPER LEAGUE · ΠΛΕΪ ΟΦ':'ΚΥΠΕΛΛΟ ΕΛΛΑΔΑΣ')+'</small>'+tn(f[3])+' – '+tn(f[4])+'</div><div class="left">ΩΣ ΤΟ ΜΑΤΣ<b>'+(CARDS_PER_WEEK-G.wk)+'</b></div></div>'}
function showCard(c){
 G.done.push(c.id);
 var img=c.who==='paschalis'?'paschalis':c.who;
 el(head()+'<div class="txt">'+c.t+'</div><div class="stage"><div class="card" id="cd"><div class="ch" id="chL"></div><div class="ch r" id="chR"></div><img src="img/c/'+img+'.webp" alt=""><div class="nm">'+c.name+'</div></div></div><div class="ans"><button id="aL">'+c.a.l+'</button><button id="aR">'+c.b.l+'</button></div>');
 if(c.who==='paschalis')snd('paschalis_protathlima',1);
 snd('karta_swipe',.5);
 $('chL').textContent=c.a.l;$('chR').textContent=c.b.l;
 var cd=$('cd'),x0=null,dx=0;
 function choose(side){if(cd.dataset.d)return;cd.dataset.d=1;cd.classList.add('anim');cd.style.transform='translateX('+(side==='a'?-420:420)+'px) rotate('+(side==='a'?-25:25)+'deg)';cd.style.opacity=0;preview(null);setTimeout(function(){answer(c,c[side])},300)}
 $('aL').onclick=function(){choose('a')};$('aR').onclick=function(){choose('b')};
 $('aL').onmouseenter=function(){preview(c.a.fx)};$('aR').onmouseenter=function(){preview(c.b.fx)};
 $('aL').onmouseleave=$('aR').onmouseleave=function(){preview(null)};
 cd.onpointerdown=function(e){x0=e.clientX;cd.classList.remove('anim');cd.setPointerCapture(e.pointerId)};
 cd.onpointermove=function(e){if(x0==null)return;dx=e.clientX-x0;cd.style.transform='translateX('+dx+'px) rotate('+dx/18+'deg)';$('chL').style.opacity=dx<-30?1:0;$('chR').style.opacity=dx>30?1:0;preview(dx<-30?c.a.fx:dx>30?c.b.fx:null)};
 cd.onpointerup=cd.onpointercancel=function(){if(x0==null)return;x0=null;if(dx<-90)choose('a');else if(dx>90)choose('b');else{cd.classList.add('anim');cd.style.transform='';$('chL').style.opacity=$('chR').style.opacity=0;preview(null)}dx=0};
}
function toast(t,ms,cb){var d=document.createElement('div');d.className='toast';d.innerHTML=t;M.appendChild(d);setTimeout(function(){d.remove();cb&&cb()},ms||1600)}
function answer(c,ans){
 var g=apply(ans.fx);if(g>0)G.good++;else if(g<0)G.bad++;
 var msg=[];
 ans.sp.forEach(function(s){var p=s.split(':'),k=p[0],v=p.slice(1).join(':');
  if(k==='gain'){G.cool=G.cool||[];var cw=G.cool.filter(function(c){return c.k===v})[0];
   if(cw){G.cool.splice(G.cool.indexOf(cw),1);G.hand[v]=(G.hand[v]||0)+cw.c;msg.push('Η κάρτα <b>'+TACT[v]+'</b> γυρίζει νωρίτερα στο χέρι σου!')}
   else if((G.hand[v]||0)<2){G.hand[v]=(G.hand[v]||0)+1;msg.push('Δεύτερη κάρτα <b>'+TACT[v]+'</b>: αν τις ρίξεις μαζί, σίγουρο γκολ!')}
   else msg.push('Έχεις ήδη δύο κάρτες <b>'+TACT[v]+'</b>.')}
  else if(k==='hidinj')G.fl.hidinj=1;
  else if(k==='joker'){G.jok.push(v);msg.push('Κάτι σου λέει ότι την Κυριακή κάποιος θα βάλει το χέρι του…')}
  else if(k==='noj')G.fl.noJ09=1;
  else if(k==='next')G.fl.force=v;
  else if(k==='score')G.fl.score=v;
  else if(k==='chance')G.fl.chance=v;
  else if(k==='fk')G.fl.fk=v;
  else if(k==='kenny')G.fl['kenny_'+v]=1;
  else if(k==='chain')G.queue.push({id:v,at:G.cnt+2});
  else if(k==='post'){var pp=v.split('|');G.queue.push({post:pp[0],kind:pp[1],at:G.cnt+2})}
  else if(k==='var')G.fl.var=v;
  else if(k==='refbad')G.fl.refbad=1;
  else if(k==='gk')G.fl.gk=v;
  else if(k==='susp')G.fl.susp=v;
  else if(k==='inj'){var pl=S.roster.filter(function(r){return r[4]===v})[0];if(pl)G.inj[pl[0]]=1}
  else if(k==='sold'){G.sold[v]=1;msg.push('Ο Τάισον πουλήθηκε.')}
  else if(k==='say')msg.push('«'+v+'»');
  else if(k==='face')msg.push('<img src="img/c/zivko_angry.webp" style="width:160px;display:block;margin:0 auto 6px">Ο Ζίβκοβιτς θύμωσε, αλλά το δέχτηκε.');
 });
 // 3 καλές / 3 κακές αποφάσεις → κρυφό τζόκερ
 if(G.good>=3){G.good=0;G.jok.push(pick(GOODJ))}
 if(G.bad>=3){G.bad=0;G.jok.push(pick(BADJ))}
 G.wk++;save();
 var fb=firedBy();if(fb)return fired(fb);
 if(msg.length)toast(msg.join('<br>'),2200,week);else week();
}
function showPost(q){
 var n=200+Math.floor(R()*900);
 var FBI={promise:1,taison:1,ziv:1};
 var body=FBI[q.kind]?'<img class="fbshot" src="img/fb/'+q.kind+'.webp" alt="">':'<div class="post"><div class="hd"><img src="img/c/paoktsaki.webp"><div>Το ΠΑΟΚτσάκι<small>μόλις τώρα · Facebook</small></div></div><p>'+q.post+'</p><div class="rx"><span>👍❤️😆 '+n+'</span><span>'+Math.floor(n/4)+' σχόλια · '+Math.floor(n/9)+' κοινοποιήσεις</span></div></div>';
 el(head()+body+'<div class="ans one" style="margin-top:14px"><button id="ok">Συνέχεια</button></div>');
 if(q.kind==='promise')G.fl.promise=1;
 if(q.kind==='taison'){apply({k:15,p:-8});G.queue.push({id:'gon2',at:G.cnt+1})}
 if(q.kind==='ziv'){apply({a:-15,k:-8})}
 $('ok').onclick=function(){var fb=firedBy();if(fb)return fired(fb);week()};
}

/* ---------- προπόνηση / αγορά / συνέντευξη ---------- */
var TRAIN=[['tac','Τακτική','Πίνακας, βελάκια, βίντεο. Δεχόμαστε λιγότερα.'],['fit','Φυσική κατάσταση','Ανηφόρες μέχρι να βγάλουν την ψυχή τους. Δυνατό τελευταίο τέταρτο.'],['set','Στημένα','Ο Ντεσπόντοφ σεντράρει, ο Ζίβκοβιτς εκτελεί, οι άλλοι κοιτάνε. Περισσότερα γκολ από κόρνερ και φάουλ.'],['rest','Ξεκούραση','Σάουνα και τάβλι. Γυρίζει ένας τραυματίας νωρίτερα, τα αποδυτήρια χαίρονται.'],
 ['press','Πρέσινγκ ψηλά','Κλέβουμε την μπάλα στο μισό τους. Περισσότερες φάσεις μπροστά, λίγο πιο ανοιχτοί πίσω.'],['fin','Τελειώματα','Σουτ μέχρι να σκοτεινιάσει. Οι επιθετικοί πιο εύστοχοι.'],
 ['vid','Ανάλυση αντιπάλου','Δύο ώρες βίντεο με τον αντίπαλο. Κάποιοι κοιμήθηκαν, οι υπόλοιποι ξέρουν τι θα κάνει. Λίγο καλύτεροι παντού.'],
 ['open','Ανοιχτή προπόνηση στην Τούμπα','Ο κόσμος στις κερκίδες, αυτόγραφα και καπνογόνα. Ανεβαίνει ο κόσμος, βαραίνουν λίγο τα πόδια.'],
 ['din','Τραπέζι στα αποδυτήρια','Σουβλάκια για όλους, πληρώνει ο σύλλογος. Τα αποδυτήρια δένουν, το ταμείο ελαφραίνει.'],
 ['b','Μέρα με τη Β΄ ομάδα','Οι μικροί προπονούνται με τους μεγάλους. Η διοίκηση το εκτιμά, ο κόσμος επίσης.'],
 ['ctr','Αντεπιθέσεις','Μαζευόμαστε και φεύγουμε στον χώρο. Καλύτεροι εκτός έδρας.'],
 ['pen','Πέναλτι','Ένας ένας στην άσπρη βούλα, με σφυρίγματα από τα μεγάφωνα. Πιο εύστοχοι στα πέναλτι, και στη ρώσικη ρουλέτα του Κυπέλλου.']];
var TFX={rest:{a:5},open:{k:6,t:2},din:{a:7,t:-4},b:{p:5,k:2}};
// επιλογές: όσες δεν εμφανίστηκαν την προηγούμενη φορά έχουν προτεραιότητα
function rot(all,last,n){var fr=all.filter(function(x){return (last||[]).indexOf(x)<0}),old=all.filter(function(x){return (last||[]).indexOf(x)>=0});
 var sh=function(a){return a.sort(function(){return R()-.5})};return sh(fr).concat(sh(old)).slice(0,n)}
// επίδραση διάταξης, προπόνησης και συνέντευξης στις πιθανότητες γκολ
function mods(pF,pA,ph,home){var t=G.train,fm=FORMS[(MT&&!MT.dead&&MT.fm)||form()];pF*=fm[3];pA*=fm[4];
 if(t==='tac')pA*=.88;if(t==='fit'&&ph>=5)pF+=.05;if(t==='rest')pF*=.96;
 if(t==='press'){pF*=1.07;pA*=1.05}if(t==='fin')pF*=1.07;if(t==='vid'){pF*=1.03;pA*=.94}if(t==='open')pF*=.97;
 if(t==='ctr'&&!home){pF*=1.08;pA*=.95}
 if(G.press==='tac')pA*=.95;
 return [pF,pA]}
function screen(img,title,text,opts,cb){
 // στατική οθόνη επιλογής: μικρή εικόνα δίπλα στο κείμενο, ώστε οι επιλογές να φαίνονται χωρίς σκρολάρισμα
 el(head().replace(/ΩΣ ΤΟ ΜΑΤΣ<b>\d+<\/b>/,'ΠΡΙΝ ΤΟ ΜΑΤΣ')+'<div class="scr"><img src="img/c/'+img+'.webp" alt=""><div><b>'+title+'</b><p>'+text+'</p></div></div><div class="opts">'+opts.map(function(o,i){return '<button data-i="'+i+'"><b>'+o[0]+'</b>'+(o[1]?'<small>'+o[1]+'</small>':'')+'</button>'}).join('')+'</div>');
 var done=false;
 [].forEach.call(M.querySelectorAll('.opts button'),function(b){b.onclick=function(){if(done)return;done=true;snd('karta_swipe',.5);cb(+b.dataset.i)}});
}
function training(){
 var ks=rot(TRAIN.map(function(t){return t[0]}),G.trLast,4);G.trLast=ks;
 var opts=ks.map(function(k){return TRAIN.filter(function(t){return t[0]===k})[0]});
 screen('lisi_proponisi','ΠΡΟΠΟΝΗΣΗ','Τι δουλεύουμε αυτή τη βδομάδα, κόουτς;',opts.map(function(t){return [t[1],t[2]]}),function(i){
  G.train=opts[i][0];
  if(TFX[G.train])apply(TFX[G.train]);
  if(G.train==='rest'){var inj=Object.keys(G.inj);if(inj.length)delete G.inj[inj[0]]}
  save();personal()});
}
// προσωπική δουλειά με έναν παίκτη: +1 στο rating κάθε φορά, ως +5 συνολικά
function personal(){
 var c=G.xi.filter(function(n){return avail(n)&&((G.boost||{})[n]||0)<5});
 var opts=c.map(function(n){var b=(G.boost||{})[n]||0;return [RS[n][2]+' · '+rat(n)+(b?' (+'+b+')':''),skl(n)]}).concat([['Κανέναν αυτή τη βδομάδα','']]);
 screen('lisi_proponisi','ΠΡΟΣΩΠΙΚΗ ΔΟΥΛΕΙΑ','Με ποιον δουλεύεις μόνος σου αυτή τη βδομάδα, κόουτς;',opts,function(i){
  if(i<c.length){var n=c[i];G.boost=G.boost||{};G.boost[n]=(G.boost[n]||0)+1;save();return toast('Ο '+RS[n][2]+' ανέβηκε στο '+rat(n)+'!',1500,afterTraining)}
  save();afterTraining()});
}
function afterTraining(){
 var f=fixture();
 if(!G.janDone&&f[0]>='2027-01-01')return market();
 if(isDerby(f))return press();
 lineup();
}
var POOL={vryzas:[['Ντανίλο Καταλντί','Μ',78],['Αντρέα Πινάμοντι','Ε',75]],
 atzentis:[['Γκαμπριέλ Βερόν','Ε',0],['Ρόνι','Ε',0],['Ματέους Μάρτινς','Ε',0],['Ζούνιορ Σάντος','Ε',0]],
 giorgakis:[['Νικολάς Φονσέκα','Μ',72],['Λουσιάνο Ροντρίγκες','Ε',67]]};
var OFFX={vryzas:['Ζήσης Βρύζας',function(n){return 'Buongiorno, κόουτς! Σου έχω τον '+n+'. Τον ξέρω από την Ιταλία, και τον ατζέντη του ακόμα καλύτερα.'},{t:-15,p:5}],
 atzentis:['Ο ατζέντης',function(n){return 'Ο '+n+'. Τον έχει δει όλη η Ευρώπη. Σε βίντεο. Που το μόνταρα εγώ.'},{t:-10,k:5}],
 giorgakis:['Γιωργάκης',function(n){return 'Ο '+n+'! Στο Football Manager έχει potential 180. Τον πήραμε ήδη, απλά σου το λέω.'},{t:-20,p:10,a:-5}]};
function market(){
 G.janDone=1;var used={};S.roster.forEach(function(r){used[r[0]]=1});
 var offs=['vryzas','atzentis','giorgakis'].map(function(k){var pl=pick(POOL[k]),no=[30,70,17,15,25,29,88].filter(function(x){return !used[x]})[0];used[no]=1;return [k,[no,pl[1],pl[0],pl[2]]]});
 var opts=offs.map(function(o){var x=OFFX[o[0]];return [x[0]+': '+o[1][2]+' ('+(o[1][1]==='Ε'?'φορ':'χαφ')+')',x[1](o[1][2])]}).concat([['Δεν παίρνουμε κανέναν','Τα αποδυτήρια μένουν όπως είναι.']]);
 screen('gontzareva','ΑΓΟΡΑ ΙΑΝΟΥΑΡΙΟΥ','Άνοιξε η μεταγραφική περίοδος. Έχουμε τρεις προτάσεις στο τραπέζι και η κυρία Γκοντζάρεβα κρατάει το κομπιουτεράκι.',opts,function(i){
  var go=function(){isDerby(fixture())?press():lineup()};
  if(i<3){var o=offs[i],pl=o[1].slice();if(!pl[3])pl[3]=R()<.5?80:63;S.roster.push(pl);RS[pl[0]]=pl;G.signed=pl;G.newSign=pl[0];apply(OFFX[o[0]][2]);
   // άμεσα διαθέσιμος: παίρνει τη θέση του πιο αδύναμου βασικού της θέσης του, αλλιώς πάει στον πάγκο
   var wk=G.xi.filter(function(n){return RS[n][1]===pl[1]}).sort(function(a,b){return rat(a)-rat(b)})[0];
   if(wk!=null&&rat(wk)<=pl[3]){G.xi[G.xi.indexOf(wk)]=pl[0];G.bench.unshift(wk)}else G.bench.unshift(pl[0]);
   var gkb=G.bench.filter(function(n){return RS[n][1]==='Τ'})[0];G.bench=G.bench.filter(function(n){return n!==gkb}).slice(0,gkb!=null?6:7);if(gkb!=null)G.bench.unshift(gkb);
   toast('Υπέγραψε ο '+pl[2]+'!'+(o[0]==='atzentis'?(pl[3]>70?' Και παίζει μπάλα!':' Το βίντεο είχε καλό μοντάζ…'):''),2400,go)}
  else{apply({a:5});go()}
  save()});
}
var PRESS=[['Σεβόμαστε τον αντίπαλο','Ήρεμα, χωρίς δηλώσεις για πρωτοσέλιδα.',{a:4,p:4}],
 ['Πάμε για τη νίκη','Ο κόσμος ανεβαίνει στα κάγκελα. Αν δεν έρθει όμως η νίκη, θα σου το θυμίζουν.',{k:8},'win'],
 ['Δεν μιλάω','Σηκώνεσαι και φεύγεις. Η διοίκηση δεν το χάρηκε, τα αποδυτήρια το εκτίμησαν.',{p:-6,a:6}],
 ['Μιλάω για τη διαιτησία','Δυο κουβέντες για τα σφυρίγματα της προηγούμενης φοράς. Ο κόσμος χειροκροτεί, η διοίκηση μετράει ήδη το πρόστιμο.',{k:6,p:-4,t:-2}],
 ['Το αφιερώνουμε στον κόσμο','Το ματς είναι για όσους θα είναι στην κερκίδα. Ο κόσμος ανεβαίνει, στα αποδυτήρια κάποιοι αναρωτιούνται ποιος παίζει τελικά.',{k:6,a:-2}],
 ['Απαντάς στα ιταλικά','Ο μεταφραστής ιδρώνει, οι δημοσιογράφοι γράφουν ό,τι κατάλαβαν. Κανείς δεν θυμώνει, κανείς δεν καταλαβαίνει.',{a:2,p:2}],
 ['Παινεύεις τους παίκτες','Τους λες έναν έναν με το όνομα. Τα αποδυτήρια πετάνε, αλλά αν χάσουμε θα σου πουν ότι τους φόρτωσες.',{a:7},'praise'],
 ['Ευχαριστείς τον Πρόεδρο','Για όλα όσα κάνει για την ομάδα. Η διοίκηση χαμογελάει, η κερκίδα λιγότερο.',{p:8,k:-3}],
 ['Μόνο για το ποδόσφαιρο','Τακτική, αποστάσεις, πρέσινγκ. Οι δημοσιογράφοι βαριούνται, οι παίκτες ξέρουν τι θέλεις. Δεχόμαστε λίγο λιγότερα.',{a:3},'tac']];
function accO(k){return (FEM[k]?'την ':'τον ')+tn(k).replace(/ς$/,'')}
function press(){
 var o=opp(fixture()),qs=['Κόουτς, ντέρμπι με '+(tn(o).replace(/ς$/,''))+'. Ένα σχόλιο για το αυριανό ματς;','Κόουτς, όλη η πόλη μιλάει για το ντέρμπι με '+accO(o)+'. Τι έχεις να πεις;','Κόουτς, μία ερώτηση, αυτή που μετράει: τι θα γίνει αύριο με '+accO(o)+';'];
 var ks=rot(PRESS.map(function(x,i){return i}),G.prLast,4);G.prLast=ks;
 screen('lisi_synenteuxi','ΣΥΝΕΝΤΕΥΞΗ ΤΥΠΟΥ',pick(qs),ks.map(function(i){return PRESS[i]}),function(j){var x=PRESS[ks[j]];
  apply(x[2]);G.press=x[3]||null;save();lineup()});
}

/* ---------- αποστολή ---------- */
function avail(n){return !longOut(n)&&!G.inj[n]&&!(G.susp[n])&&!(RS[n][4]&&G.sold[RS[n][4]])}
function lineup(){
 var lost=G.xi.filter(function(n){return !avail(n)});G.xi=G.xi.filter(avail);G.bench=G.bench.filter(avail);
 var f=fixture();
 var h='<div class="lu">'+head().replace(/ΩΣ ΤΟ ΜΑΤΣ<b>\d+<\/b>/,'ΑΠΟΣΤΟΛΗ')+'<h3>ΣΤΗΣΕ ΤΗΝ ΑΠΟΣΤΟΛΗ</h3><div class="fm">'+Object.keys(FORMS).map(function(k){return '<button data-f="'+k+'">'+k+'</button>'}).join('')+'</div><p class="fmd" id="fmd"></p><div class="cnt" id="cnt"></div><div class="row lu-go"><button class="go w" id="auto">ΠΡΟΤΑΣΗ</button><button class="go" id="play">ΠΑΙΞΕ ΤΟ ΜΑΤΣ</button><button class="go k" id="simb">ΠΡΟΣΟΜΟΙΩΣΗ</button></div>';
 [['Τ','ΤΕΡΜΑΤΟΦΥΛΑΚΕΣ'],['Α','ΑΜΥΝΤΙΚΟΙ'],['Μ','ΜΕΣΟΙ'],['Ε','ΕΠΙΘΕΤΙΚΟΙ']].forEach(function(pg){
  h+='<div class="pos">'+pg[1]+'</div>';
  S.roster.filter(function(p){return p[1]===pg[0]}).forEach(function(p){var ok=avail(p[0]);
   h+='<div class="pl'+(ok?'':' inj')+'"><span class="n">'+p[0]+'</span><span class="nm2">'+p[2]+(ok?'':(longOut(p[0])?' · τραυματίας ως τον Φεβρουάριο':G.inj[p[0]]?' · τραυματίας':G.susp[p[0]]?' · τιμωρία':' · πουλήθηκε'))+'<small>'+skl(p[0])+(((G.boost||{})[p[0]])?' · προσωπική +'+G.boost[p[0]]:'')+'</small></span><span class="r" data-r="'+p[0]+'">'+rat(p[0])+'</span><select class="sl" data-s="'+p[0]+'"></select><button data-n="'+p[0]+'"></button></div>'})});
 el(h+'</div>');
 if(lost.length){var why=function(n){return longOut(n)||G.inj[n]?'τραυματίας':G.susp[n]?'τιμωρημένος':'πουλήθηκε'};var tx=lost.length===1?'Ο '+RS[lost[0]][2]+' είναι '+why(lost[0])+'. Διάλεξε ποιος θα πάρει τη θέση του στην ενδεκάδα.':'Εκτός: '+lost.map(function(n){return RS[n][2]+' ('+why(n)+')'}).join(', ')+'. Διάλεξε ποιοι θα πάρουν τις θέσεις τους στην ενδεκάδα.';
  var w=document.createElement('div');w.className='luw';w.textContent=tx;var hh=M.querySelector('.lu h3');hh.parentNode.insertBefore(w,hh.nextSibling)}
 var note=[];
 if(G.newSign&&RS[G.newSign]){note.push('Ο '+RS[G.newSign][2]+' υπέγραψε και είναι '+(G.xi.indexOf(G.newSign)>=0?'στην ενδεκάδα':'στον πάγκο')+' από αυτό κιόλας το ματς.');G.newSign=null}
 if(!G.backShown&&f[0]>='2027-02-01'){G.backShown=1;note.push('Επέστρεψαν από τραυματισμό: '+Object.keys(LONG).map(function(n){return RS[n][2]}).join(', ')+'. Είναι διαθέσιμοι.')}
 if(note.length){var w2=document.createElement('div');w2.className='luw ok';w2.textContent=note.join(' ');var h2=M.querySelector('.lu h3');h2.parentNode.insertBefore(w2,h2.nextSibling)}
 function paint(){
  [].forEach.call(M.querySelectorAll('.pl button'),function(b){var n=+b.dataset.n;b.className=G.xi.indexOf(n)>=0?'s':G.bench.indexOf(n)>=0?'b':'';b.textContent=G.xi.indexOf(n)>=0?'ΒΑΣΙΚΟΣ':G.bench.indexOf(n)>=0?'ΠΑΓΚΟΣ':'—'});
  if(G.xi.length===11&&!G.xi.every(function(n){return G.slot&&G.slot[n]&&SLOTS[form()].indexOf(G.slot[n])>=0}))assign(G.xi,SLOTS[form()]);
  var ok=G.xi.length===11&&G.bench.length<=7,offp=G.xi.filter(function(n){return posPen(n)>0});
  $('cnt').innerHTML='Βασικοί <b>'+G.xi.length+'/11</b> · Πάγκος <b>'+G.bench.length+'/7</b>'+(offp.length?'<br><span class="bad">Εκτός θέσης: '+offp.map(function(n){return RS[n][2]+' −'+posPen(n)}).join(', ')+'</span>':'');
  var sl=SLOTS[form()],uq=sl.filter(function(x,i){return sl.indexOf(x)===i});
  [].forEach.call(M.querySelectorAll('.pl .sl'),function(c){var n=+c.dataset.s,on=G.xi.indexOf(n)>=0&&G.xi.length===11;c.style.visibility=on?'':'hidden';
   if(on){c.innerHTML=uq.map(function(x){return '<option value="'+x+'"'+(slotOf(n)===x?' selected':'')+'>'+SLS[x]+'</option>'}).join('');c.className='sl'+(posPen(n)?' off':'');c.title=SLN[slotOf(n)]}
   var r=M.querySelector('[data-r="'+n+'"]');if(r)r.innerHTML=on&&posPen(n)?rat(n)+'<em>−'+posPen(n)+'</em>':rat(n)});
  [].forEach.call(M.querySelectorAll('.fm button'),function(b){b.className=b.dataset.f===form()?'on':''});$('fmd').textContent=FDESC[form()];
  $('play').disabled=!ok;$('simb').disabled=!ok;
 }
 [].forEach.call(M.querySelectorAll('.pl button'),function(b){b.onclick=function(){var n=+b.dataset.n,i=G.xi.indexOf(n),j=G.bench.indexOf(n);
  if(i>=0){G.xi.splice(i,1);if(G.bench.length<7)G.bench.push(n)}else if(j>=0){G.bench.splice(j,1);if(G.xi.length<11)G.xi.push(n)}else if(G.xi.length<11)G.xi.push(n);if(G.xi.length===11)assign(G.xi,SLOTS[form()]);else if(G.bench.length<7)G.bench.push(n);paint()}});
 $('auto').onclick=function(){autoXI();paint()};
 // αλλαγή θέσης: ανταλλαγή με όποιον βρίσκεται στη θέση που διάλεξες
 [].forEach.call(M.querySelectorAll('.pl .sl'),function(c){c.onclick=function(e){e.stopPropagation()};c.onchange=function(){var n=+c.dataset.s,to=c.value,from=slotOf(n),o=G.xi.filter(function(x){return x!==n&&slotOf(x)===to})[0];G.slot[n]=to;if(o!=null)G.slot[o]=from;paint()}});
 $('play').onclick=function(){save();pickCards()};
 $('simb').onclick=function(){save();simMatch()};
 [].forEach.call(M.querySelectorAll('.fm button'),function(b){b.onclick=function(){if(G.form===b.dataset.f)return;G.form=b.dataset.f;autoXI();snd('karta_swipe',.4);paint()}});
 paint();
}
function autoXI(){
 var sl=SLOTS[form()],pool=S.roster.filter(function(p){return avail(p[0])}).map(function(p){return p[0]}),xi=[];
 sl.forEach(function(x){var b=pool.filter(function(n){return xi.indexOf(n)<0}).sort(function(a,c){return (rat(c)-penAt(c,x))-(rat(a)-penAt(a,x))})[0];if(b!=null)xi.push(b)});
 G.xi=xi;G.slot={};assign(G.xi,sl);
 var rest=pool.filter(function(n){return G.xi.indexOf(n)<0}).sort(function(a,b){return rat(b)-rat(a)});
 G.bench=[rest.filter(function(n){return RS[n][1]==='Τ'})[0]].concat(rest.filter(function(n){return RS[n][1]!=='Τ'}).slice(0,6)).filter(function(x){return x!=null});
 // η μεταγραφή του Ιανουαρίου είναι πάντα στην αποστολή, τουλάχιστον στον πάγκο
 var sg=G.signed&&G.signed[0];if(sg!=null&&RS[sg]&&avail(sg)&&G.xi.indexOf(sg)<0&&G.bench.indexOf(sg)<0){if(G.bench.length>=7)G.bench.pop();G.bench.push(sg)}
}

/* ---------- ματς ---------- */
function strength(home){var q=teamQ();
 return S.teams.paok[1]+(q-Q0)*.6+(G.bars.a-50)/13+(G.bars.p-50)/25+(home?3+(G.bars.k-50)/17:(G.bars.k-50)/30)+(G.press==='win'?2:0)}
function inXI(key){return G.xi.some(function(n){return RS[n][4]===key})}
function match(){
 musicOff();
 var f=fixture(),home=isHome(f),o=opp(f),der=isDerby(f);
 var str=strength(home)+gauss()*6;
 MT={f:f,home:home,o:o,der:der,ph:0,min:0,mom:0,hist:[],poss:0,possN:0,us:0,them:0,str:str,os:S.teams[o][1],mods:[],form:null,tact:null,red:false,subs:true,ten:false,log:[],hid:G.jok.splice(0),jok:[],jsel:-1,av:JSON.parse(JSON.stringify(G.sel||{})),played:[],fails:[],used:{},scorers:[],busy:0};
 // τζόκερ: παίρνεις μαζί σου όσα διάλεξες· τα κακά που κουβαλάς 5 ματς σκάνε μόνα τους στο 6ο
 var jall=MT.hid,jag=(G.jokA||[]).slice(0,jall.length);while(jag.length<jall.length)jag.push(0);G.jokA=[];
 if(G.fl.noJ09){jag=jag.filter(function(a,i){return jall[i]!=='J09'});jall=jall.filter(function(j){return j!=='J09'})}
 var jtk=G.jsel||[];G.jsel=[];MT.hid=[];MT.hage=[];MT.auto=[];
 jall.forEach(function(j,i){if(BADJ.indexOf(j)>=0&&jag[i]>=5){MT.auto.push(j);return}if(jtk.indexOf(i)>=0){MT.hid.push(j);MT.hage.push(jag[i])}else{G.jok.push(j);G.jokA.push(jag[i])}});
 // τζόκερ με χρόνο στο όνομα σκάνε στην ώρα τους: «Πέναλτι στο 90'» στο τελευταίο δεκάλεπτο, «Γκολ από τα αποδυτήρια» στο 46'
 MT.jt={};if(G.fl.hidinj){MT.jt.J07=2+Math.floor(R()*6);MT.jok.push('J07')}
 MT.noise=MT.str-strength(home);MT.en={};G.xi.concat(G.bench).forEach(function(n){MT.en[n]=100});MT.subN=0;MT.win=0;MT.outs=[];MT.off=[];MT.reds=[];
 G.xi0=G.xi.slice();G.bench0=G.bench.slice();G.slot0=JSON.parse(JSON.stringify(G.slot||{}));
 MT.hid=MT.hid.map(fitJ);MT.auto.forEach(function(j){if(!MT.jt[j]){MT.jt[j]=1+Math.floor(R()*8);MT.jok.push(j)}});
 // εκτός έδρας: ποτέ συνθήματα του ΠΑΟΚ, μόνο ο ουδέτερος κόσμος του γηπέδου
 if(home)snd(der?(o==='pao'?'kerkida_touba_pao':o==='ari'?'kerkida_palataki_aris':'kerkida_palataki_ifaisteio'):'kerkida_palataki_ifaisteio',.8);
 drawMatch();if(MT.auto.length)jokReveal();
 status('Οι ομάδες βγαίνουν στον αγωνιστικό χώρο, ο ΠΑΟΚ με '+form()+'. Παίξε μια κάρτα, ή πάτα κατευθείαν σέντρα.');
 MT.ci=Math.floor(R()*HOMEC.length);
 setTimeout(function(){snd('sfyrixtra_arxi',.9);bgStart(home?HOMEC[MT.ci]:'kerkida_antipaloi',.22)},1800);
}

/* ---------- αλλαγές και διάταξη μέσα στο ματς ---------- */
function restoreXI(){(MT.reds||[]).forEach(function(n){G.susp[n]=1});if(G.xi0){G.xi=G.xi0;G.bench=G.bench0;G.slot=G.slot0}G.xi0=G.bench0=G.slot0=null;save()}
function subsLeft(){return MT.subs===false?0:Math.max(0,5-MT.subN)}
function halfT(){return MT.ph===4&&!MT.busy}
function canSub(){return subsLeft()>0&&G.bench.length>0&&(MT.winOpen||MT.win<3||halfT())}
function updSubB(){var b=$('sbb');if(b)b.textContent='ΑΛΛΑΓΕΣ '+MT.subN+'/5'}
function reslot(fm){assign(G.xi,SLOTS[fm]||SLOTS[form()])}
function freeze(cb){MT.changed=false;subsPanel(true,cb)}
function subsPanel(forced,cb){
 var o=document.createElement('div');o.className='ov subs';document.body.appendChild(o);var sel=null;MT.fm=MT.fm||form();
 function resolved(){if(!MT.need)return true;
  if(MT.need.k==='inj'){var n=MT.need.n;if(G.xi.indexOf(n)<0)return true;
   if(!canSub()){G.xi.splice(G.xi.indexOf(n),1);MT.off.push(n);lg('Δεν έχουμε άλλη αλλαγή: ο '+RS[n][2]+' βγαίνει και παίζουμε με δέκα.');return true}return false}
  return !!MT.changed||!canSub()}
 function doSub(out,inn){if(!canSub()){toastIn('Δεν έχεις άλλες αλλαγές.');return}
  if(!MT.winOpen){MT.winOpen=true;if(!halfT())MT.win++}
  G.xi[G.xi.indexOf(out)]=inn;G.bench.splice(G.bench.indexOf(inn),1);MT.outs.push(out);G.slot=G.slot||{};G.slot[inn]=slotOf(out);MT.en[inn]=100;MT.subN++;MT.changed=true;
  lg((MT.min||0)+"' Αλλαγή: μπαίνει ο "+RS[inn][2]+', βγαίνει ο '+RS[out][2]+'.');snd('karta_swipe',.5);sel=null;draw()}
 function toastIn(t){var w=o.querySelector('.sb-msg');if(w){w.textContent=t;w.classList.add('err')}}
 function uqS(){var sl=SLOTS[MT.fm]||SLOTS[form()];return sl.filter(function(x,i){return sl.indexOf(x)===i})}
 function row(n,pitch){var e=MT.en[n]==null?100:MT.en[n],inj=MT.need&&MT.need.k==='inj'&&MT.need.n===n,pp=posPen(n);
  return '<div class="sb-r'+(sel===n?' on':'')+(inj?' inj':'')+'" data-n="'+n+'" data-p="'+(pitch?1:0)+'"><span class="n">'+n+'</span><span class="nm">'+RS[n][2]+'<small>'+skl(n)+(pp&&pitch?' · <em>εκτός θέσης −'+pp+'</em>':'')+'</small></span>'+
   (pitch?'<select class="sl'+(pp?' off':'')+'" data-s="'+n+'">'+uqS().map(function(x){return '<option value="'+x+'"'+(slotOf(n)===x?' selected':'')+'>'+SLS[x]+'</option>'}).join('')+'</select>':'<i class="sl nat">'+SLS[natS(n)]+'</i>')+'<b>'+Math.round(pitch?eff(n):rat(n))+'</b><span class="en"><em style="width:'+e+'%" class="'+(e<35?'lo':e<60?'md':'')+'"></em></span></div>'}
 function draw(){
  var need=MT.need?(MT.need.k==='inj'?'Τραυματίστηκε ο '+RS[MT.need.n][2]+': διάλεξε ποιος μπαίνει στη θέση του.':'Κόκκινη κάρτα: παίζουμε με δέκα. Κάνε αλλαγή ή άλλαξε διάταξη για να συνεχίσει το ματς.'):'';
  var h='<div class="sb-box"><h3>ΑΛΛΑΓΕΣ</h3><p class="sb-c">Αλλαγές <b>'+MT.subN+'/5</b> · Διαλείμματα <b>'+MT.win+'/3</b>'+(halfT()?' · το ημίχρονο δεν μετράει':'')+(MT.subs===false?' · καμία αλλαγή (πεντάδα αλλαγών)':'')+'</p>'+
   '<p class="sb-msg">'+(need||'Πάτα παίκτη στο γήπεδο και μετά παίκτη από τον πάγκο. Άλλαξε θέση από τη λίστα δίπλα στο όνομα.')+'</p>'+
   '<div class="fm">'+Object.keys(FORMS).map(function(k){return '<button data-f="'+k+'" class="'+(MT.fm===k?'on':'')+'">'+k+'</button>'}).join('')+'</div>'+
   '<h4>ΣΤΟ ΓΗΠΕΔΟ ('+G.xi.length+')</h4>'+G.xi.slice().sort(function(a,b){return PG[slotOf(a)][1]-PG[slotOf(b)][1]}).map(function(n){return row(n,1)}).join('')+
   '<h4>ΠΑΓΚΟΣ</h4>'+(G.bench.length?G.bench.map(function(n){return row(n,0)}).join(''):'<p class="sb-c">Κανείς στον πάγκο.</p>')+
   '<div class="row"><button class="go" id="sbx"'+(forced&&!resolved()?' disabled':'')+'>'+(forced?'ΣΥΝΕΧΕΙΑ ΤΟΥ ΜΑΤΣ':'ΤΕΛΟΣ')+'</button></div></div>';
  o.innerHTML=h;
  [].forEach.call(o.querySelectorAll('.sb-r'),function(r){r.onclick=function(ev){if(ev.target.tagName==='SELECT'||ev.target.tagName==='OPTION')return;var n=+r.dataset.n;
   if(r.dataset.p==='1'){sel=sel===n?null:n;draw()}else if(sel!=null)doSub(sel,n);else toastIn('Διάλεξε πρώτα ποιος βγαίνει από το γήπεδο.')}});
  [].forEach.call(o.querySelectorAll('select.sl'),function(c){c.onclick=function(e){e.stopPropagation()};c.onchange=function(){var n=+c.dataset.s,to=c.value,from=slotOf(n),x=G.xi.filter(function(y){return y!==n&&slotOf(y)===to})[0];G.slot[n]=to;if(x!=null)G.slot[x]=from;MT.changed=true;draw()}});
  [].forEach.call(o.querySelectorAll('.fm button'),function(b){b.onclick=function(){MT.fm=b.dataset.f;reslot(MT.fm);MT.changed=true;lg((MT.min||0)+"' Αλλαγή διάταξης: "+MT.fm+'.');draw()}});
  $('sbx').onclick=function(){if(forced&&!resolved())return;if(MT.need&&resolved())MT.need=null;MT.winOpen=false;o.remove();updSB();updLog();updSubB();
   if(teamQ()<Q0-3||MT.off.length)status('Η ομάδα παραμένει αδύναμη: ο αντίπαλος θα πιέσει.');else status('Συνεχίζουμε.');cb&&cb()};
 }
 draw();
}
function badDone(){var now=G.res.length;G.badP=(G.badP||[]).filter(function(x){return x>=now-1});G.badP.push(now);
 if(G.badP.length>=2){G.badP=[];var g=pick(GOODJ);G.jok.push(g);G.jokA=G.jokA||[];G.jokA.push(0);lg('Ξεφορτώθηκες δύο κακά τζόκερ σε δύο ματς: κέρδισες ένα καλό, το «'+JNAME[g]+'».')}}
function jokReveal(){
 var o=document.createElement('div');o.className='ov';
 var it=[].map(function(j,i){var bad=BADJ.indexOf(j)>=0;return '<div class="jr"><img src="img/k/'+j+'.webp" alt=""><span><b>'+JNAME[j]+'</b>'+(JDESC[j]||'')+(bad?'<em>Κακό: '+(jLeft(i)>1?jLeft(i)+' ματς για να το ξεφορτωθείς':'σκάει σήμερα αν δεν το παίξεις')+'</em>':'')+'</span></div>'}).join('')+
  MT.auto.map(function(j){return '<div class="jr"><img src="img/k/'+j+'.webp" alt=""><span><b>'+JNAME[j]+'</b>'+(JDESC[j]||'')+'<em>Το κουβάλησες 5 ματς χωρίς να το παίξεις: σκάει μόνο του κάποια στιγμή σήμερα.</em></span></div>'}).join('');
 o.innerHTML='<div class="sb-box"><h3>ΚΑΚΟ ΤΖΟΚΕΡ</h3><p class="sb-c">Δεν το ξεφορτώθηκες στην ώρα του.</p>'+it+'<div class="row"><button class="go" id="jrx">ΣΤΟ ΓΗΠΕΔΟ</button></div></div>';
 document.body.appendChild(o);$('jrx').onclick=function(){o.remove()};
}
/* όρια δεκαλέπτων: 8 φάσεις ως το 90' */
function phStart(p){return Math.round(p*11.25)}
function drawMatch(){
 var f=MT.f,on=up(tn(MT.o));
 var h='<div class="comp">'+(f[1]==='lg'?'STOIXIMAN SUPER LEAGUE · '+f[2]+'η ΑΓΩΝΙΣΤΙΚΗ':f[1]==='po'?'SUPER LEAGUE · '+up(f[2]):up(f[2]))+'</div>'+
  '<div id="drop"><div class="dzt">ΡΙΞΕ ΤΗΝ ΚΑΡΤΑ ΣΤΟ ΓΗΠΕΔΟ</div><div class="sb"><div class="tm">'+tn(f[3])+'</div><div class="sc" id="msc"></div><div class="tm">'+tn(f[4])+'</div><div class="mn" id="mmn"></div></div>'+
  '<div class="mom"><div class="mtop"><span>ΠΑΟΚ</span><b id="mtx">ΣΕΝΤΡΑ</b><span>'+on+'</span></div>'+
  '<div class="pitch"><i class="pl1"></i><i class="pl2"></i><i class="pl3"></i><div class="pfill" id="mfl"></div><div class="pball" id="mbl"></div></div>'+
  '<svg class="mhist" id="mhs" viewBox="0 0 90 30" preserveAspectRatio="none"><line x1="0" y1="15" x2="90" y2="15"/></svg>'+
  '<div class="mposs"><span id="mpu">50%</span><small>ΚΑΤΟΧΗ</small><span id="mpt">50%</span></div><div class="mq" id="mq"></div></div></div>'+
  '<div class="mst"><img src="img/c/lisi.webp" alt=""><p id="mst"></p></div>'+
  '<div class="hand" id="hand"></div><div class="row" id="mrow"><button class="go w" id="sbb">ΑΛΛΑΓΕΣ</button><button class="go" id="nx">ΣΕΝΤΡΑ</button></div>'+
  '<div class="log" id="mlg"></div>';
 el(h);$('bars').style.display='none';
 $('nx').onclick=phase;$('sbb').onclick=function(){if(MT.busy)return;MT.changed=false;subsPanel(false,function(){updHand();updSB()})};updSubB();
 updSB();updHand();updLog();
}
function updSB(){var a=MT.home?MT.us:MT.them,b=MT.home?MT.them:MT.us;if($('msc'))$('msc').textContent=a+' – '+b;
 if($('mmn'))$('mmn').textContent=MT.ph>=8&&!MT.busy?'ΤΕΛΟΣ':MT.min+"'"}
function updLog(){var l=$('mlg');if(!l)return;l.innerHTML=MT.log.slice().reverse().map(function(t){return '<div>'+t+'</div>'}).join('');l.style.display=MT.log.length?'':'none'}
function status(t){var p=$('mst');if(p)p.textContent=t}
var TDESC={T01:'75% γκολ στο δεκάλεπτο, αλλά ανοιγόμαστε πίσω (στα ντέρμπι πολύ περισσότερο).',T02:'Κρατάμε το μηδέν κατά 80%, αλλά δεν απειλούμε μπροστά.',T03:'Μόνο όταν προηγούμαστε: καθυστερήσεις για να κρατηθεί το σκορ.',T04:'Δυνατά στις μονομαχίες: κρατάμε το μηδέν και σκοράρουμε πιο εύκολα, αλλά τον τραυματισμό δεν τον γλιτώνουμε.',T05:'Βαθιές μπαλιές στον επιθετικό. Με τον Μιχαηλίδη μέσα, πολύ πιο επικίνδυνο.',T06:'Περισσότερα γκολ για δύο δεκάλεπτα, μετά λαχανιάζουμε και δεχόμαστε.',T07:'Δεχόμαστε πολύ λιγότερα ως το τέλος, αλλά ο κόσμος γιουχάρει.',T08:'30% πέναλτι υπέρ μας, 30% κόκκινη στον Λίσι.',T09:'Λιγότερα γκολ πίσω, λιγότερες φάσεις μπροστά, ως το τέλος.',T10:'Στα ντέρμπι, ή όταν προηγούμαστε στο τέλος.',T11:'Φρέσκα πόδια ως το τέλος, αλλά δεν μένει αλλαγή για τραυματία.',T12:'Μόνο στην έδρα: η κερκίδα σπρώχνει για δύο δεκάλεπτα.'};
/* ---------- κάρτες τακτικής: διαλέγεις 5 πριν από κάθε ματς ---------- */
var TSPAN={T01:1,T02:1,T03:2,T04:1,T05:1,T06:2,T07:8,T08:1,T09:8,T10:8,T11:8,T12:2};
var TGOAL={T01:'score',T02:'clean',T03:'clean',T04:'clean',T05:'score',T06:'score',T07:'clean',T08:'pen',T09:'clean',T10:'score',T11:'score',T12:'score'};
var TWIN={score:'πετυχαίνει αν βάλουμε γκολ',clean:'πετυχαίνει αν δεν φάμε γκολ',pen:'πετυχαίνει αν πάρουμε πέναλτι'};
function coolOf(k){return (G.cool||[]).filter(function(c){return c.k===k}).sort(function(a,b){return a.n-b.n})[0]}
function pickCards(){
 G.cool=G.cool||[];var sel={},tot=0;
 var own=Object.keys(TACT).reduce(function(s,k){return s+(G.hand[k]||0)},0),need=Math.min(5,own);
 // πρόταση: οι προηγούμενες επιλογές, όσες υπάρχουν ακόμα
 Object.keys(G.lastSel||{}).forEach(function(k){var n=Math.min(G.lastSel[k],G.hand[k]||0);for(var i=0;i<n&&tot<need;i++){sel[k]=(sel[k]||0)+1;tot++}});
 function draw(){
  var h=head().replace(/ΩΣ ΤΟ ΜΑΤΣ<b>\d+<\/b>/,'ΚΑΡΤΕΣ')+'<div class="pk-h"><b>ΔΙΑΛΕΞΕ ΤΙΣ ΚΑΡΤΕΣ ΓΙΑ ΤΟ ΜΑΤΣ</b><span id="pkc">'+tot+' / '+need+'</span></div>'+
      '<p class="pk-r">Παίρνεις '+need+' κάρτες στο ματς. Αν μια κάρτα πετύχει, γυρίζει στο χέρι σου. Αν δεν πετύχει, μένει εκτός για 3 ματς.</p><div class="pk">';
  Object.keys(TACT).forEach(function(k){var own=G.hand[k]||0,c=coolOf(k),n=sel[k]||0;
   var fx0=fixture(),nop=k==='T12'&&!isHome(fx0)?'Εκτός έδρας: δεν παίζεται σε αυτό το ματς.':'';
   var lock=!own,note=lock?(c?'Ξανά διαθέσιμη σε '+c.n+' '+(c.n===1?'ματς':'ματς'):'Δεν την έχεις'):(TWIN[TGOAL[k]]+(own>1?' · έχεις '+own:''))+(nop&&!lock?'</small><small class="nop">'+nop:'');
   h+='<button class="pk-c'+(n?' on':'')+(lock?' lock':'')+'" data-k="'+k+'"><img src="img/k/'+k+'.webp" alt=""><span><b>'+TACT[k]+'</b><i>'+TDESC[k]+'</i><small>'+note+'</small></span>'+(n?'<em>'+(n>1?'×'+n:'✓')+'</em>':'')+'</button>'});
  h+='</div>'+(G.jok.length?'<div class="pk-h" style="margin-top:6px"><b>ΤΖΟΚΕΡ: ΠΟΙΑ ΠΑΙΡΝΕΙΣ ΜΑΖΙ ΣΟΥ;</b></div><div class="pk">'+G.jok.map(function(j,i){var bad=BADJ.indexOf(j)>=0,on=(G.jsel||[]).indexOf(i)>=0,l=jLeftG(i);return '<button class="pk-c pk-jk'+(on?' on':'')+'" data-j="'+i+'"><img src="img/k/'+j+'.webp" alt=""><span><b>'+JNAME[j]+'</b><i>'+(JDESC[j]||'')+'</i><small'+(bad?' class="nop"':'')+'>'+(bad?'Κακό: '+(l>1?'παίξ\' το μέσα σε '+l+' ματς':'τελευταίο ματς για να το ξεφορτωθείς')+', αλλιώς σκάει μόνο του. Δύο κακά σε δύο ματς φέρνουν ένα καλό.':'Καλό τζόκερ.')+'</small></span>'+(on?'<em>✓</em>':'')+'</button>'}).join('')+'</div>':'');
  el(h+'<div class="row"><button class="go" id="pkgo"'+(tot<need?' disabled':'')+'>ΣΤΟ ΓΗΠΕΔΟ</button></div>');
  [].forEach.call(M.querySelectorAll('.pk-jk'),function(b){b.onclick=function(){var i=+b.dataset.j;G.jsel=G.jsel||[];var x=G.jsel.indexOf(i);if(x>=0)G.jsel.splice(x,1);else G.jsel.push(i);var y=window.scrollY;draw();window.scrollTo(0,y)}});
  [].forEach.call(M.querySelectorAll('.pk-c:not(.pk-jk)'),function(b){b.onclick=function(){var k=b.dataset.k,own=G.hand[k]||0;if(!own)return;var n=sel[k]||0;
   if(n<own&&tot<need){sel[k]=n+1;tot++}else if(n){tot-=n;delete sel[k]}
   var y=window.scrollY;draw();window.scrollTo(0,y)}});
  $('pkgo').onclick=function(){if(tot<need)return;G.lastSel=sel;G.sel=sel;save();match()};
 }
 draw();
}
function tWhy(k){return MT.red?'Ο Λίσι είναι στην κερκίδα.':k==='T12'&&!MT.home?'Παίζεται μόνο στην έδρα.':k==='T11'&&!MT.subs?'Έχεις κάνει ήδη τις αλλαγές.':k==='T03'&&!(MT.us>MT.them)?'Παίζεται μόνο όταν προηγούμαστε.':k==='T10'&&!(MT.der||(MT.us>MT.them&&MT.ph>=6))?'Παίζεται στα ντέρμπι, ή όταν προηγούμαστε στο τελευταίο μισάωρο.':''}
function tOk(k){return !MT.busy&&!tWhy(k)}
function handCards(){
 var cards=[];
 MT.hid.forEach(function(j,i){if(MT.jsel!==i)cards.push({t:'j',i:i})});
 Object.keys(TACT).forEach(function(k){var n=(MT.av[k]||0)-(MT.tact===k?1:0)-(MT.dbl===k?1:0);if(n>0)cards.push({t:'t',k:k,n:n})});
 return cards;
}
function updHand(){
 var hd=$('hand');if(!hd)return;hd.innerHTML='';updQueue();
 if(MT.ph>=8){hd.style.display='none';return}
 var cards=handCards();
 if(!cards.length){hd.className='hand';hd.innerHTML='<p class="hint">'+(MT.red?'Ο Λίσι είναι στην κερκίδα.':'Δεν σου έμειναν κάρτες για αυτό το ματς.')+'</p>';return}
 hd.className='hand grid';hd.style.gridTemplateColumns='repeat('+Math.max(5,Math.min(cards.length,7))+',1fr)';
 cards.forEach(function(c){var ok=c.t==='j'?!MT.busy:tOk(c.k);
  var d=document.createElement('div');d.className='gc'+(ok?'':' off')+(c.t==='j'?' jk':'');
  d.innerHTML='<img src="'+(c.t==='j'?'img/k/'+MT.hid[c.i]+'.webp':'img/k/'+c.k+'.webp')+'" alt="" draggable="false">'+(c.n>1?'<b>×'+c.n+'</b>':'');
  d.onmouseenter=function(){hoverInfo(c,ok)};d.onmouseleave=function(){hoverInfo(null)};
  drag(d,c,ok);hd.appendChild(d)});
 var pv=document.createElement('div');pv.className='gpv';pv.id='gpv';pv.textContent='Πέρνα το ποντίκι ή πάτα μια κάρτα για να δεις τι κάνει. Σύρε την στο γήπεδο για να την παίξεις.';hd.insertBefore(pv,hd.firstChild);
}
function jLeft(i){return 5-(MT.hage[i]||0)}
function jLeftG(i){return 5-((G.jokA||[])[i]||0)}
function cInfo(c){if(c.t==='j'){var j=MT.hid[c.i],bad=BADJ.indexOf(j)>=0;return ['ΤΖΟΚΕΡ: '+JNAME[j],(JDESC[j]||'')+(bad?' Κακό τζόκερ: '+(jLeft(c.i)>1?'έχεις '+jLeft(c.i)+' ματς για να το ξεφορτωθείς σε εύκολο παιχνίδι, μετά σκάει μόνο του.':'αν δεν το παίξεις σήμερα, σκάει μόνο του.'):'')]}return [TACT[c.k],TDESC[c.k]+' Η κάρτα '+TWIN[TGOAL[c.k]]+'.']}
function hoverInfo(c,ok){var p=$('gpv');if(!p)return;if(!c){p.classList.remove('on');return}var i=cInfo(c);p.innerHTML='<b>'+i[0]+'</b>'+i[1]+(ok?'':' <i>'+(c.t==='t'&&tWhy(c.k)||'Περίμενε να τελειώσει το δεκάλεπτο.')+'</i>');p.classList.add('on')}
function updQueue(){
 var q=$('mq');if(!q)return;var h='';
 if(MT.tact)h+='<div class="qc" data-q="t"><img src="img/k/'+MT.tact+'.webp" alt="">'+(MT.dbl?'<b>×2</b>':'')+'</div>';
 if(MT.jsel>=0)h+='<div class="qc" data-q="j"><img src="img/k/'+MT.hid[MT.jsel]+'.webp" alt=""></div>';
 q.innerHTML=h?'<span>ΣΤΟ ΕΠΟΜΕΝΟ ΔΕΚΑΛΕΠΤΟ</span>'+h+'<small>πάτα μια κάρτα για να την πάρεις πίσω</small>':'';
 q.style.display=h?'':'none';
 [].forEach.call(q.querySelectorAll('.qc'),function(c){c.onclick=function(){if(MT.busy)return;if(c.dataset.q==='t'){if(MT.dbl)MT.dbl=null;else MT.tact=null}else MT.jsel=-1;status('Η κάρτα γύρισε στο χέρι σου.');updHand()}});
}
function playCard(c){
 if(c.t==='j'){if(MT.jsel>=0){status('Ένα τζόκερ σε κάθε δεκάλεπτο.');return}MT.jsel=c.i;status('Τζόκερ «'+JNAME[MT.hid[c.i]]+'» για το επόμενο δεκάλεπτο.')}
 else{var k=c.k;if(MT.tact===k&&MT.av[k]>=2&&!MT.dbl){MT.dbl=k;status('Κάρτα πάνω σε κάρτα: '+TACT[k]+'! Σίγουρο γκολ στο επόμενο δεκάλεπτο.')}
  else if(MT.tact===k){status('Δεν έχεις δεύτερη «'+TACT[k]+'».');return}
  else{MT.tact=k;MT.dbl=null;status('Επόμενο δεκάλεπτο: '+TACT[k]+'.')}}
 snd('karta_swipe',.6);updHand();
}
function cardView(c,ok){
 var i=cInfo(c),img=c.t==='j'?'img/k/'+MT.hid[c.i]+'.webp':'img/k/'+c.k+'.webp';
 var o=document.createElement('div');o.className='ov';o.innerHTML='<img src="'+img+'" alt=""><div class="ovc pv"><b>'+i[0]+'</b>'+i[1]+(ok?'':' <i>'+(c.t==='t'&&tWhy(c.k)||'Περίμενε να τελειώσει το δεκάλεπτο.')+'</i>')+'</div><div class="row">'+(ok?'<button class="go" id="cvp">ΠΑΙΞΕ ΤΗΝ</button>':'')+'<button class="go w" id="cvx">ΚΛΕΙΣΙΜΟ</button></div>';
 document.body.appendChild(o);
 o.onclick=function(e){if(e.target===o||e.target.id==='cvx')o.remove()};
 if(ok)$('cvp').onclick=function(){o.remove();playCard(c)};
}
/* σύρσιμο στο γήπεδο (δάχτυλο ή ποντίκι) · πάτημα = προβολή με «ΠΑΙΞΕ ΤΗΝ» */
function drag(d,c,ok){
 var sx,sy,gh=null,mv=false,dz=$('drop');
 d.ondragstart=function(e){e.preventDefault()};
 d.onpointerdown=function(e){e.preventDefault();sx=e.clientX;sy=e.clientY;mv=false;try{d.setPointerCapture(e.pointerId)}catch(x){}};
 d.onpointermove=function(e){if(sx==null)return;var dx=e.clientX-sx,dy=e.clientY-sy;
  if(!mv&&Math.abs(dx)+Math.abs(dy)>10){if(!ok)return;mv=true;gh=d.cloneNode(true);gh.className='gc ghost';document.body.appendChild(gh);d.style.opacity=.25;dz.classList.add('dz')}
  if(mv){gh.style.left=(e.clientX-40)+'px';gh.style.top=(e.clientY-54)+'px';var r=dz.getBoundingClientRect();dz.classList.toggle('over',e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom)}};
 d.onpointerup=d.onpointercancel=function(e){if(sx==null)return;sx=null;
  if(!mv){if(e.type==='pointerup')cardView(c,ok);return}
  var over=dz.classList.contains('over');dz.classList.remove('dz','over');if(gh)gh.remove();gh=null;d.style.opacity='';
  if(over)playCard(c)};
}
/* αποτίμηση καρτών: πέτυχε → γυρίζει στο χέρι · δεν πέτυχε → εκτός για 3 ματς */
function cardEval(final){
 (MT.played||[]).forEach(function(p){if(p.done)return;
  var over=final||MT.ph>=p.ph+TSPAN[p.k],g=p.sure?'score':TGOAL[p.k],ok=null;
  if(g==='score'){if(MT.us>p.us0)ok=true;else if(over)ok=false}
  else if(g==='clean'){if(MT.them>p.th0)ok=false;else if(over)ok=true}
  else if(over)ok=!!p.pen;
  if(ok===null)return;p.done=1;
  var why=ok?(g==='score'?'βάλαμε γκολ':g==='clean'?'δεν δεχτήκαμε γκολ':'πήραμε πέναλτι'):(g==='score'?'δεν βάλαμε γκολ':g==='clean'?'δεχτήκαμε γκολ':'δεν πήραμε πέναλτι');
  if(ok){G.hand[p.k]=(G.hand[p.k]||0)+p.cnt;lg('Η κάρτα «'+TACT[p.k]+'» έπιασε ('+why+'): γυρίζει στο χέρι σου.'+(p.k==='T04'?' Ο τραυματισμός είναι το τίμημά της.':''))}
  else{MT.fails.push({k:p.k,n:3,c:p.cnt});lg('Η κάρτα «'+TACT[p.k]+'» δεν έπιασε ('+why+'): εκτός για 3 ματς.')}});
 updLog();
}
/* μπάρα πίεσης: mom από -100 (πιέζει ο αντίπαλος) ως 100 (πιέζει ο ΠΑΟΚ) */
function drawMom(){
 var m=MT.mom,fl=$('mfl'),bl=$('mbl'),tx=$('mtx');if(!fl)return;
 var x=50+m*.46;bl.style.left=x+'%';
 if(m>=0){fl.style.left='50%';fl.style.width=(m*.46)+'%';fl.className='pfill us'}else{fl.style.left=x+'%';fl.style.width=(-m*.46)+'%';fl.className='pfill th'}
 tx.textContent=m>55?'ΠΙΕΖΕΙ Ο ΠΑΟΚ':m>20?'ΕΠΙΘΕΣΗ ΠΑΟΚ':m<-55?'ΠΙΕΖΕΙ Ο ΑΝΤΙΠΑΛΟΣ':m<-20?'ΕΠΙΘΕΣΗ ΑΝΤΙΠΑΛΟΥ':'ΜΠΑΛΑ ΣΤΗ ΜΕΣΗ';
 var hs=$('mhs');if(hs){hs.innerHTML='<line x1="0" y1="15" x2="90" y2="15"/>'+MT.hist.map(function(v,i){var hgt=Math.abs(v)/100*14;return '<rect x="'+i+'" width=".8" y="'+(v>=0?15-hgt:15)+'" height="'+hgt+'" class="'+(v>=0?'u':'t')+'"/>'}).join('')}
 var pu=MT.possN?Math.round(MT.poss/MT.possN):50;if($('mpu')){$('mpu').textContent=pu+'%';$('mpt').textContent=(100-pu)+'%'}
}
function phase(){
 if(MT.busy||MT.ph>=8)return;MT.busy=1;
 var t=MT.tact,ev=[],sure=false;MT.tact=null;
 if(t){var cn=MT.dbl===t?2:1;G.hand[t]=Math.max(0,(G.hand[t]||0)-cn);MT.av[t]-=cn;MT.played.push({k:t,ph:MT.ph,cnt:cn,us0:MT.us,th0:MT.them,sure:MT.dbl===t});lg(phStart(MT.ph)+1+"' Κάρτα: "+TACT[t]+'!');tactic(t);if(MT.dbl===t){sure=true;lg('Κάρτα πάνω σε κάρτα! Σίγουρο γκολ.')}MT.dbl=null}
 if(MT.jsel>=0){MT.hage.splice(MT.jsel,1);var jj=fitJ(MT.hid.splice(MT.jsel,1)[0]);if(BADJ.indexOf(jj)>=0)badDone();MT.jsel=-1;MT.jok.push(jj);MT.jt[jj]=jj==='J03'?8:jj==='J02'&&MT.ph<4?5:MT.ph+1;MT.jflip=jj}
 MT.str=strength(MT.home)+MT.noise;var d=(MT.str-MT.os);if(d>15)d=15+(d-15)*.4;
 var pF=clamp(.10+d*.004,.05,.22),pA=clamp(.10-d*.0025,.055,.2);
 if(G.fl.force==='win'){pF=.45;pA=.02}if(G.fl.force==='loss'){pF=.03;pA=.42}
 MT.mods=MT.mods.filter(function(m){if(m.f)pF=m.f(pF,'F');if(m.a)pA=m.a(pA,'A');m.n--;return m.n>0||m.n<-50});
 if(MT.form==='T09'){pA*=.6;pF*=.7}
 var md=mods(pF,pA,MT.ph,MT.home);pF=md[0];pA=md[1];
 var ad=attDef();pF*=1+(ad.att-68)*.008+(ad.spd-70)*.004;pA*=1-(ad.def-68)*.008;
 // πολιορκία: η ομάδα αδυνάτισε (χαμηλά ratings, εκτός θέσης, κούραση, δέκα παίκτες)
 MT.siege=teamQ()<Q0-3||MT.off.length>0;if(MT.siege)pA*=1.25;
 if(MT.ten)pA*=1.2;
 var s0=phStart(MT.ph),s1=phStart(MT.ph+1),len=s1-s0,rm=function(){return s0+2+Math.floor(R()*(len-2))};
 var jhere=Object.keys(MT.jt).filter(function(j){return MT.jt[j]===MT.ph+1});
 jhere.forEach(function(j){delete MT.jt[j];ev.push({j:j,m:j==='J02'&&MT.ph===4?46:j==='J03'?90:rm()})});
 if(sure)ev.push({us:1,m:rm()});
 else if(!jhere.length&&G.train==='set'&&R()<.05)ev.push({us:1,m:rm(),set:1});
 else if(!jhere.length){if(R()<pF)ev.push({us:1,m:rm()});else if(R()<.25)ev.push({miss:1,m:rm()});if(R()<pA)ev.push({them:1,m:rm()});else if(R()<.2)ev.push({tmiss:1,m:rm()})}
 if(MT.pen){MT.pen=0;ev.push({pen:1,m:rm()})}
 if(!sure&&!jhere.length){if(R()<.04)ev.push({inj:1,m:rm()});if(R()<.015)ev.push({red:1,m:rm()})}
 ev.sort(function(a,b){return a.m-b.m});
 MT.pF=pF;MT.pA=pA;MT.ev=ev;
 $('nx').disabled=true;$('nx').textContent='ΠΑΙΖΕΤΑΙ…';updHand();
 status(MT.ph===0?'Σέντρα!':MT.ph===4?'Ξεκινάει το δεύτερο ημίχρονο.':'Συνεχίζουμε.');
 if(MT.jflip){var jf=MT.jflip;MT.jflip=null;MT.rev=MT.rev||{};MT.rev[jf]=1;lg((s0+1)+"' ΤΖΟΚΕΡ: "+JNAME[jf]+'!');updLog();
  return show('img/k/'+jf+'.webp|flip','ΤΖΟΚΕΡ: '+JNAME[jf]+'! '+(JDESC[jf]||''),(GOODJ.indexOf(jf)>=0||jf==='J12')?'gkol_mikro_gipedo':'ooh_xameni',4500,function(){tick(s0,s1)})}
 tick(s0,s1);
}
function tick(mn,end){
 if(MT.dead)return;
 if(mn>=end)return phaseEnd();
 MT.min=mn+1;updSB();
 // στόχος της μπάρας: ισορροπία δυνάμεων + θόρυβος, και πίεση προς την περιοχή λίγο πριν από κάθε φάση
 var base=clamp((MT.pF-MT.pA)*260,-55,55),tg=base+(R()-.5)*110;
 var nxt=MT.ev[0];
 if(nxt&&nxt.m-MT.min<=2&&nxt.m>=MT.min){var good=nxt.us||nxt.pen||nxt.miss||(nxt.j&&GOODJ.indexOf(nxt.j)>=0);var bad=nxt.them||nxt.tmiss||(nxt.j&&BADJ.indexOf(nxt.j)>=0);if(good)tg=75+R()*25;if(bad)tg=-75-R()*25}
 MT.mom=clamp(MT.mom+(tg-MT.mom)*.6,-100,100);MT.hist.push(Math.round(MT.mom));MT.poss+=clamp(50+MT.mom*.22,25,75);MT.possN++;
 drawMom();
 var now=[];while(MT.ev.length&&MT.ev[0].m<=MT.min)now.push(MT.ev.shift());
 var go=function(){if(MT.need&&!MT.dead)return freeze(function(){setTimeout(function(){tick(mn+1,end)},300)});setTimeout(function(){tick(mn+1,end)},620)};
 if(now.length)run(now,function(){updSB();updLog();go()});else go();
}
function phaseEnd(){
 MT.ph++;cardEval(false);
 G.xi.forEach(function(n){var st=skOf(n)[2];MT.en[n]=Math.max(0,(MT.en[n]==null?100:MT.en[n])-Math.max(2,5+(75-st)*.2))});
 if(MT.t12!=null){MT.t12--;if(MT.t12<=0){MT.t12=null;apply({k:MT.t12goal?8:-8})}}
 MT.busy=0;updSB();updLog();
 if(MT.ph>=8)return endMatch();
 if(MT.ph%2===0)chant(false);
 if(MT.ph===4){snd('sfyrixtra_arxi',.6);status('Ημίχρονο: '+(MT.home?MT.us+'-'+MT.them:MT.them+'-'+MT.us)+'. Κάρτα τακτικής για το δεύτερο ημίχρονο;')}
 else status('Ως το '+phStart(MT.ph)+"'. Κάρτα τακτικής για το επόμενο δεκάλεπτο, ή συνέχεια χωρίς κάρτα.");
 if(teamQ()<Q0-3||MT.off.length)status('Ο αντίπαλος μάς έχει κλείσει στην περιοχή μας. Η ομάδα δεν βγαίνει: κάνε αλλαγή ή άλλαξε διάταξη.');
 else{var tired=G.xi.filter(function(n){return MT.en[n]<35});if(tired.length)status('Κουρασμένοι: '+tired.map(function(n){return RS[n][2]}).join(', ')+'. Ώρα για αλλαγή;')}
 $('nx').disabled=false;$('nx').textContent=MT.ph===4?'ΔΕΥΤΕΡΟ ΗΜΙΧΡΟΝΟ':'ΕΠΟΜΕΝΟ ΔΕΚΑΛΕΠΤΟ';updHand();updSubB();
}
function lg(t){MT.log.push(t)}
// καμία σκηνή δύο φορές στο ίδιο ματς (εκτός από τον έλεγχο VAR)
function seen(im){MT.seen=MT.seen||{};if(MT.seen[im])return true;MT.seen[im]=1;return false}
// αν ο πρωταγωνιστής του τζόκερ δεν παίζει, το κλειστό φύλλο γίνεται άλλο τζόκερ ίδιου είδους (καλό/κακό)
function fitJ(j){var pk=JPRO[j];if(!pk||inXI(pk))return j;var good=GOODJ.indexOf(j)>=0;
 var alt=(good?GOODJ.concat(['J12']):BADJ.concat(['J11'])).filter(function(x){return x!==j&&(!JPRO[x]||inXI(JPRO[x]))&&MT.jok.indexOf(x)<0});return alt.length?pick(alt):(good?'J04':'J06')}
window._dbg=function(){return{G:G,MT:MT,RS:RS,memeFor:memeFor,makePaper:makePaper,paperHTML:paperHTML,setMT:function(x){MT=x},fitPaper:fitPaper,showPost:showPost,fired:fired}};
function scorer(){
 if(G.fl.score&&inXI(G.fl.score)&&!MT.usedScore){MT.usedScore=1;return G.xi.filter(function(n){return RS[n][4]===G.fl.score})[0]}
 var pool=[];G.xi.forEach(function(n){var p=RS[n],w=p[1]==='Ε'?6:p[1]==='Μ'?3:p[1]==='Α'?.3:0;if(p[4]==='kenny')w=0;if(G.fl.chance&&p[4]===G.fl.chance)w+=5;if(p[4]==='baba')w=1.2;for(var i=0;i<w*10;i++)pool.push(n)});
 return pick(pool);
}
function xiKey(k){return G.xi.filter(function(n){return RS[n][4]===k})[0]}
function gkIs(k){return G.xi.some(function(n){return RS[n][1]==='Τ'&&RS[n][4]===k})}
function tactic(t){
 var der=MT.der;
 if(t==='T01')MT.mods.push({n:1,f:function(){return .75},a:function(){return der?.5:.25}});
 if(t==='T02')MT.mods.push({n:1,f:function(){return .03},a:function(p){return p*.2}});
 if(t==='T03'){if(MT.us>MT.them){MT.mods.push({n:2,f:function(){return .02},a:function(p){return p*.4}});lg('Καθυστερήσεις. Κίτρινη για αντιαθλητική συμπεριφορά.')}else lg('Στα μνήματα, αλλά δεν προηγούμαστε…')}
 if(t==='T04'){MT.mods.push({n:1,f:function(){return .45},a:function(){return .02}});MT.jt.J07=MT.ph+1;MT.jok.push('J07')}
 if(t==='T05'){var mi=inXI('michailidis');MT.mods.push({n:1,f:function(){return mi?.8:.35}})}
 if(t==='T06'){MT.mods.push({n:2,f:function(p){return p+.25}});var c6=0;MT.mods.push({n:4,a:function(p){return c6++<2?p:p+.25}})}
 if(t==='T07'){MT.mods.push({n:-99,f:function(p){return p*.3},a:function(p){return p*.5}});MT.boo=1}
 if(t==='T08'){var r=R();if(r<.3){lg('Κόκκινη στον Λίσι! Στην κερκίδα.');MT.red=true}else if(r<.6&&!G.fl.refbad){MT.pen=1;var lp=MT.played[MT.played.length-1];if(lp)lp.pen=1}else lg('Ο διαιτητής δεν μασάει.')}
 if(t==='T09'){MT.form='T09';lg('Αλλαγή σε 3-5-2.')}
 if(t==='T10'){if(MT.der)MT.mods.push({n:-99,f:function(p){return p*1.15},a:function(p){return p*.9}});else if(MT.us>MT.them&&MT.ph>=6)MT.mods.push({n:-99,f:function(p){return p*.2},a:function(p){return p*.65}});else lg('Ο αντίπαλος δεν ανοίγεται, η κόντρα δεν βγαίνει.')}
 if(t==='T11'){MT.subs=false;MT.mods.push({n:-99,f:function(p){return p*1.12}});lg('Πέντε αλλαγές μαζί!')}
 if(t==='T12'){MT.mods.push({n:2,f:function(p){return p+.08}});MT.t12=2;var a=snd('kerkida_paok_ole_68s',.15);if(a)fade(a,1,6000)}
}
/* αναδυόμενη σκηνή: μένει ~4,5″ ή μέχρι να την πατήσεις */
function show(img,cap,sound,ms,cb){
 if(sound)snd(sound,1);
 var o=document.createElement('div');o.className='ov';
 var fl=img&&img.indexOf('|flip')>0;if(fl)img=img.split('|')[0];
 o.innerHTML=(img?'<img src="'+(fl?'img/k/BACK_TZOKER.webp':img)+'" alt="">':'')+'<div class="ovc">'+(fl?'Τζόκερ…':cap)+'</div><small>πάτα για συνέχεια</small>';
 var ready=!fl;
 if(fl){var im=o.querySelector('img');setTimeout(function(){im.classList.add('flip');setTimeout(function(){im.src=img;o.querySelector('.ovc').textContent=cap.replace(/<[^>]+>/g,'');ready=true;setTimeout(close,Math.max(ms||0,4500))},250)},700)}
 document.body.appendChild(o);var done=false;
 var close=function(){if(done||!ready)return;done=true;o.classList.add('out');setTimeout(function(){o.remove();cb&&cb()},220)};
 o.onclick=close;if(!fl)setTimeout(close,Math.max(ms||0,4500));
}
/* καρτέλα γκολ χωρίς εικόνα */
/* αντίδραση κόσμου: good=καλό για εμάς. Έδρα: ιαχή/γιούχα δικών μας. Εκτός: γιούχα/πανηγυρισμός των γηπεδούχων */
function crowd(good,ourGoal){if(MT.home)snd(good?'gkol_megalo_gipedo':'giouxa_7s',1);else if(ourGoal){if(bg)fade(bg,.02,300)}else snd(good?'giouxa_7s':'gkol_mikro_gipedo',good?.7:1)}
function goalCard(us,nm,m,cb,extra){
 crowd(us,us);
 var o=document.createElement('div');o.className='ov';
 o.innerHTML='<div class="gcard '+(us?'u':'t')+'"><small>'+m+"'</small><h2>ΓΚΟΛ</h2><b>"+nm+'</b>'+(extra?'<i>'+extra+'</i>':'')+'</div><small>πάτα για συνέχεια</small>';
 document.body.appendChild(o);var done=false;
 var close=function(){if(done)return;done=true;o.classList.add('out');setTimeout(function(){o.remove();cb&&cb()},220)};
 o.onclick=close;setTimeout(close,3800);
}
function penTaker(){if(inXI('chalov')&&R()<.35)return xiKey('chalov');return xiKey('zivko')||xiKey('despodov')||scorer()}
function run(ev,cb){
 if(!ev.length)return cb();
 var e=ev.shift(),next=function(){updSB();updLog();run(ev,cb)};
 if(e.us||e.miss||e.pen)MT.ch=(MT.ch||0)+1;if(e.them||e.tmiss)MT.tch=(MT.tch||0)+1;
 if(e.j)return joker(e.j,e.m,next);
 if(e.pen){var tk=G.fl.kenny_pen&&inXI('kenny');lg(e.m+"' Πέναλτι για τον ΠΑΟΚ!");MT.mom=95;drawMom();
  if(tk){G.fl.kenny_pen=0;if(R()<.5){lg(e.m+"' Ο Κένι το χάνει!");apply({k:-15});return show('','Ο Κένι πήρε την μπάλα για το πέναλτι και την έστειλε στην κερκίδα.','ooh_xameni',3000,next)}return kennyEnd()}
  var pt=(e.tk&&xiKey(e.tk))||penTaker(),pk=RS[pt][4]||'';
  if(R()<(G.train==='pen'?.9:.78))return goalUs(pk,e.m,next,RS[pt][2]+' (πέναλτι)');
  lg(e.m+"' Ο "+RS[pt][2]+' χάνει το πέναλτι!');
  if(pk==='chalov'&&!seen('R04'))return show('img/r/R04.webp','Ο Τσάλοφ χάνει το πέναλτι.','ooh_xameni',4500,next);
  snd('ooh_xameni',1);status('Ο '+RS[pt][2]+' χάνει το πέναλτι.');return next()}
 if(e.us){var n=scorer(),key=RS[n][4]||'',nm=RS[n][2];if(e.set){var sp=G.xi.filter(function(x){return RS[x][4]==='despodov'||RS[x][4]==='zivko'||RS[x][4]==='michailidis'});if(sp.length){n=pick(sp);key=RS[n][4];nm=RS[n][2]+' (στημένο)'}}
  if(G.fl.kenny_start&&inXI('kenny')&&R()<.08)return kennyEnd();
  return goalUs(key,e.m,next,nm)}
 if(e.miss){
  if(inXI('ndiaye')&&R()<.35&&!seen('R05')){lg(e.m+"' Ο Εντιαγέ το χάνει από ένα μέτρο!");return show('img/r/R05.webp','Ο Εντιαγέ το χάνει από ένα μέτρο. Πώς;','ooh_xameni',4500,next)}
  var mn2=RS[scorer()][2];lg(e.m+"' Ευκαιρία: "+mn2+', άουτ.');snd('ooh_xameni',.7);status(e.m+"' Ευκαιρία για τον ΠΑΟΚ, ο "+mn2+' τη στέλνει άουτ.');return next()}
 if(e.tmiss){var gs=gkIs('monastirlis')?'Ο Μοναστηρλής':G.xi.filter(function(n){return RS[n][1]==='Τ'}).map(function(n){return 'Ο '+RS[n][2]})[0]||'Ο τερματοφύλακάς μας';
  lg(e.m+"' Φάση στην περιοχή μας, "+gs.replace('Ο ','ο ')+' σώζει.');status(e.m+"' "+gs+' σώζει.');return next()}
 if(e.inj){var ip=G.xi.filter(function(n){return RS[n][1]!=='Τ'});if(!ip.length)return next();var v=pick(ip);G.inj[v]=2+Math.floor(R()*3);
  lg(e.m+"' Τραυματισμός: "+RS[v][2]+'.');MT.need={k:'inj',n:v};snd('ooh_xameni',.8);status(e.m+"' Ο "+RS[v][2]+' πέφτει και δεν συνεχίζει. Το ματς σταματά μέχρι να κάνεις αλλαγή.');
  return show('','ΤΡΑΥΜΑΤΙΣΜΟΣ στο '+e.m+"': ο "+RS[v][2]+' δεν μπορεί να συνεχίσει.','',2600,next)}
 if(e.red){var rp=G.xi.filter(function(n){return RS[n][1]!=='Τ'});if(!rp.length)return next();var v2=pick(rp);G.xi.splice(G.xi.indexOf(v2),1);MT.off.push(v2);MT.reds.push(v2);
  lg(e.m+"' Κόκκινη κάρτα: "+RS[v2][2]+'!');MT.need={k:'red'};snd('ooh_xameni',1);status(e.m+"' Κόκκινη στον "+RS[v2][2]+'. Παίζουμε με δέκα: ξαναστήσε την ομάδα.');
  return show('','ΚΟΚΚΙΝΗ στον '+RS[v2][2]+' ('+e.m+"'). Παίζουμε με δέκα: κάνε αλλαγή ή άλλαξε διάταξη.",'',2800,next)}
 if(e.them)return goalThem(e.m,next);
 next();
}
function varCheck(ours,cb){
 if(MT.jok.indexOf('J12')>=0&&ours)return cb(false);
 if(R()>.25)return cb(false);
 if(bg)fade(bg,.05,400);
 show('img/r/R27.webp','Έλεγχος VAR…','var_siopi',4500,function(){
  var p=.35+(G.fl.var==='bad'?.25:0)-(G.fl.var==='good'?.2:0);if(!ours)p=.35-(G.fl.var==='bad'?.2:0);
  var off=R()<p;if(off&&ours)MT.refBad=1;if(bg)fade(bg,.22,400);crowd(ours!==off);
  show('img/r/R28.webp',off?'Το γκολ ακυρώνεται!':'Το γκολ μετράει!','',4500,function(){cb(off)})});
}
function goalUs(key,m,cb,nm){
 nm=nm||(S.roster.filter(function(r){return r[4]===key})[0]||[0,0,'ΠΑΟΚ'])[2];
 MT.us++;lg(m+"' ΓΚΟΛ! "+nm);if(MT.t12!=null)MT.t12goal=1;MT.mom=100;drawMom();updSB();
 if(key==='kenny')return kennyEnd();
 var after=function(){varCheck(true,function(off){if(off){MT.us--;lg('VAR: ακυρώνεται το γκολ ('+nm.replace(/ \(.*\)/,'')+').');status('Το VAR ακύρωσε το γκολ.')}else{chant(true);MT.scorers.push(nm.replace(/ \(.*\)/,''));status(m+"' Γκολ ο "+nm.replace(/ \(.*\)/,'')+'!')}cb()})};
 var img=GOALR[key];var spec=/\((πέναλτι|κόρνερ)\)/.test(nm);
 if(key==='despodov')img=(/στημένο/.test(nm)||(G.fl.fk&&!spec&&R()<.5))?'R02':null;
 if(spec&&img==='R23')img=null;
 if(img&&!seen(img)){MT.lastGoalImg='img/r/'+img+'.webp';crowd(true,true);return show('img/r/'+img+'.webp','ΓΚΟΛ! '+nm+' στο '+m+"'",'',4500,after)}
 goalCard(true,nm,m,after);
}
function goalThem(m,cb){
 MT.them++;lg(m+"' Γκολ "+tna(MT.o)+'.');MT.mom=-100;drawMom();updSB();
 if(bg)fade(bg,.05,300);
 var after=function(){if(bg)fade(bg,.22,800);
  varCheck(false,function(off){if(off){MT.them--;lg('VAR: ακυρώνεται το γκολ τους!');status('Το VAR ακύρωσε το γκολ τους!')}else status(m+"' Γκολ "+tna(MT.o)+'.');
   if(!off&&MT.jok.indexOf('J04')>=0&&!MT.j08){MT.j08=1;return show('img/k/J08.webp','«Δεν ήθελε η Παναγιά»','',4500,cb)}cb()})};
 // σκηνή μόνο με όσους είναι σίγουρα παρόντες, και όχι σε κάθε γκολ
 var opts=['R09'];if(gkIs('monastirlis'))opts.push('R10');if(inXI('zivko'))opts.push('R11');if(inXI('baba'))opts.push('R25');
 opts=opts.filter(function(x){return !(MT.seen||{})[x]});
 if(opts.length&&R()<.4){var oi=pick(opts);seen(oi);return show('img/r/'+oi+'.webp','Γκολ '+tna(MT.o)+' στο '+m+"'.",MT.home?'giouxa_7s':'gkol_mikro_gipedo',4500,after)}
 goalCard(false,up(tn(MT.o)),m,after);
}
function joker(j,m,cb){
 var body=function(){
  if(j==='J01'){var n=xiKey('chalov')||scorer();var k=RS[n][4],nm=RS[n][2];return goalUs(k,m,function(){goalUs(k,Math.min(90,m+3),function(){goalUs(k,Math.min(90,m+8),cb,nm)},nm)},nm)}
  if(j==='J02'){var s2=xiKey('ndiaye')||scorer();return goalUs(RS[s2][4]||'',m,cb,RS[s2][2])}
  if(j==='J03')return run([{pen:1,m:90,tk:'zivko'}],cb);
  if(j==='J04'){MT.mods.push({n:2,f:function(p){return Math.min(.6,p+.25)}});return cb()}
  if(j==='J10'){var cn=xiKey('despodov')||scorer();return goalUs(RS[cn][4]||'',m,cb,RS[cn][2]+' (κόρνερ)')}
  if(j==='J05'){MT.them++;updSB();var og=inXI('kamara');lg(m+"' Αυτογκόλ"+(og?' του Καμαρά':'')+'.');if(og&&!seen('R06'))return show('img/r/R06.webp','Αυτογκόλ του Καμαρά.','giouxa_7s',4500,cb);return goalCard(false,'ΑΥΤΟΓΚΟΛ',m,cb)}
  if(j==='J06'||j==='J09')return goalThem(m,cb);
  if(j==='J07'){var st=G.xi.filter(function(n){return RS[n][1]!=='Τ'});var v=pick(st),key=RS[v][4];G.inj[v]=2;lg(m+"' Τραυματισμός: "+RS[v][2]+'.');MT.need={k:'inj',n:v};status('Τραυματισμός: '+RS[v][2]+'.');
   if(key==='meite'&&!seen('R07'))return show('img/r/R07.webp','Ο Μεϊτέ πιάνει τον μηρό του.','ooh_xameni',4500,cb);
   if(key==='michailidis'&&!seen('R26'))return show('img/r/R26.webp','Ο Μιχαηλίδης πιάνει το πίσω μέρος του ποδιού.','ooh_xameni',4500,cb);
   return cb()}
  if(j==='J11'){if(MT.us>0){MT.us--;updSB();lg('VAR: ακυρώνεται γκολ μας.')}return cb()}
  cb()};
 if(MT.rev&&MT.rev[j])return body();
 lg(m+"' ΤΖΟΚΕΡ: "+JNAME[j]+'!');
 show('img/k/'+j+'.webp'+(j==='J07'||j==='J08'?'':'|flip'),'ΤΖΟΚΕΡ: '+JNAME[j]+'!',(GOODJ.indexOf(j)>=0||j==='J12')?'gkol_mikro_gipedo':'ooh_xameni',4500,body);
}
function kennyEnd(){MT.dead=1;allStop(400);snd('gkol_megalo_gipedo',1);setTimeout(function(){snd('kerkida_megale_paok',.9)},2500);MT.us++;wipe();
 gc('kenny','Σκόραρε ο Κένι');endPaper('img/r0/R24.webp','Σκόραρε ο Κένι!','Ο Κένι σκόραρε. Μετά από αυτό δεν έχει νόημα να παίξει κανείς τίποτα άλλο. Η μάνα του κλείνει ήδη εισιτήριο για το επόμενο.','ΕΙΔΙΚΗ ΕΚΔΟΣΗ','Τα κατάφερες, Λίσι. Το παιχνίδι τελείωσε εδώ.','ΞΑΝΑ ΑΠΟ ΤΗΝ ΑΡΧΗ',start)}
function endMatch(){
 var pu0=MT.possN?MT.poss/MT.possN:50;MT.dom=(MT.ch||0)-(MT.tch||0)>=2&&pu0>=52;
 cardEval(true);G.cool=(G.cool||[]).filter(function(c){c.n--;if(c.n<=0){G.hand[c.k]=(G.hand[c.k]||0)+c.c;return false}return true}).concat(MT.fails);
 G.jokA=(G.jokA||[]).map(function(a){return a+1}).concat(MT.hage.map(function(a){return a+1}));G.jok=G.jok.concat(MT.hid);MT.hid=[];MT.hage=[];MT.dead=1;allStop(900);$('bars').style.display='';snd('sfyrixtra_telos',.9);
 var o=settle(),f=MT.f,res=o.res,cupko=o.cupko,img=o.img,cap=o.cap,pp=o.pp;
 restoreXI();
 MT.ph=8;MT.busy=0;updSB();$('hand').style.display='none';$('mrow').remove();var sc2=document.querySelector('.mst');sc2.className='mst fin';sc2.innerHTML='<img src="img/'+((cupko&&img==='R08')||res==='D'?'r0':'r')+'/'+img+'.webp" alt=""><p>'+cap+'</p>';sc2.insertAdjacentHTML('afterend',roundHTML());updLog();
 var fb=firedBy();
 var r=document.createElement('div');r.className='row';r.innerHTML=fb?'<button class="go k" id="nxt">ΣΥΝΕΧΕΙΑ</button>':'<button class="go w" id="tbl">ΒΑΘΜΟΛΟΓΙΑ</button><button class="go w" id="fpb">ΠΡΩΤΟΣΕΛΙΔΟ</button><button class="go" id="nxt">ΣΥΝΕΧΕΙΑ</button>';M.appendChild(r);
 if($('tbl'))$('tbl').onclick=table;
 if($('fpb'))$('fpb').onclick=function(){musicOn();paper(pp,week)};
 save();
 $('nxt').onclick=function(){if(fb)return fired(fb);if(cupko&&G.trophy.cup&&!G.cupShown){G.cupShown=1;return trophy('cup')}week()};
}
// αποτέλεσμα, μπάρες, βαθμολογία, κύπελλο, πρωτοσέλιδο: κοινό για ματς και προσομοίωση
// στατιστικά GoatCounter (χωρίς cookies)
function gc(p,t){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:'ev/'+p,title:t||p,event:true})}catch(e){}}
window._gcStar=function(){gc('star-click','Πάτησε ΑΣΤΕΡΑΚΙΑ FB')};
function settle(){
 var f=MT.f,res=MT.us>MT.them?'W':MT.us<MT.them?'L':'D',cupko=f[1]==='ko';
 if(cupko&&res==='D'){var win=R()<(G.fl.gk==='monastirlis'?.68:.5)+(G.train==='pen'?.1:0);res=win?'W':'L';lg('Πέναλτι: '+(win?'ο ΠΑΟΚ προκρίνεται!':'αποκλεισμός.'));if(win&&G.fl.gk)setTimeout(function(){},0)}
 G.round=null;G.last=res;gc('match-'+(MT.sim?'sim':'play'),'Ματς '+(MT.sim?'προσομοίωση':'παίχτηκε'));if(!G.res.length)gc('first-match','Πρώτο ματς');G.refBad=!!(MT.refBad||(MT.reds&&MT.reds.length));G.res.push([f[0],tn(f[3]),tn(f[4]),MT.home?MT.us+'-'+MT.them:MT.them+'-'+MT.us,res]);
 var fx=res==='W'?{k:5,a:3,p:3,t:2}:res==='D'?{k:-3,p:-1}:{k:-8,p:-6,a:-3,t:-2};if(f[1]==='lg'){var ps=G.table.map(function(r){return r[0]}).indexOf('paok');}
 if(MT.boo)fx.k=(fx.k||0)-8;
 if(G.fl.promise&&res!=='W')fx.k=(fx.k||0)-15;
 if(G.press==='win'&&res!=='W')fx.k=(fx.k||0)-12;if(G.press==='praise'&&res==='L')fx.a=(fx.a||0)-8;G.press=null;G.train=null;
 apply(fx);
 // πρωτάθλημα / κύπελλο
 if(isLg(f)){var g0=gapTop();if(f[1]==='po')updPO(f,res);else updTable(f,res);var g1=gapTop();MT.gapRed=res==='W'&&g0>0&&g1<g0;
  var rem=G.fixtures.slice(G.fi+1).filter(function(x){return isLg(x)}).length+(G.po?0:6);
  if(f[1]==='lg'&&!G.fixtures.slice(G.fi+1).some(function(x){return x[1]==='lg'}))buildPO();
  if(!G.outShown&&g1>3*rem){G.outShown=1;MT.outNow=1}}
 if(f[1]==='cup')updCup(res);
 if(cupko){if(res==='W'){G.cupStage++;if(G.cupStage>=3)G.trophy.cup=1}else G.cupAlive=false}
 // καθαρισμός σημαιών
 Object.keys(G.inj).forEach(function(n){G.inj[n]--;if(G.inj[n]<=0)delete G.inj[n]});G.susp={};
 if(G.fl.susp==='kamara'&&MT.der===false){var km=S.roster.filter(function(r){return r[4]==='kamara'})[0];var nx=G.fixtures[G.fi+1];if(nx&&S.derby.indexOf(nx[3]==='paok'?nx[4]:nx[3])>=0)G.susp[km[0]]=1}
 G.fl={};G.fi++;G.wk=0;
 var img=res==='W'?'R08':res==='L'?(MT.home?'R16':'R17'):'R17';
 var cap=(res==='W'?'Νίκη!':res==='D'?'Ισοπαλία.':'Ήττα.')+(MT.scorers.length?' Σκόρερ: '+MT.scorers.join(', ')+'.':'');
 var pimg=MT.scorers.length&&res!=='L'?(MT.lastGoalImg||'img/r/'+img+'.webp'):'img/r/'+img+'.webp';var pp=makePaper(f,res,pimg);
 return {res:res,cupko:cupko,img:img,cap:cap,pp:pp};
}

/* ---------- προσομοίωση: το ματς παίζεται χωρίς εσένα, βλέπεις αποτέλεσμα και στατιστικά ---------- */
function simMatch(){
 musicOff();
 var f=fixture(),home=isHome(f),o=opp(f);
 MT={f:f,home:home,o:o,der:isDerby(f),ph:8,min:90,us:0,them:0,str:strength(home)+gauss()*6,os:S.teams[o][1],mods:[],log:[],played:[],fails:[],scorers:[],dead:1,sim:1};
 var ev=[],sF=0,sA=0;
 for(var ph=0;ph<8;ph++){
  var d=MT.str-MT.os;if(d>15)d=15+(d-15)*.4;
  var pF=clamp(.10+d*.004,.05,.22),pA=clamp(.10-d*.0025,.055,.2);
  if(G.fl.force==='win'){pF=.45;pA=.02}if(G.fl.force==='loss'){pF=.03;pA=.42}
  var md=mods(pF,pA,ph,home);pF=md[0];pA=md[1];sF+=pF;sA+=pA;
  var s0=phStart(ph),len=phStart(ph+1)-s0,mn=function(){return s0+1+Math.floor(R()*len)};
  if(R()<pF||(G.train==='set'&&R()<.05)){var n=scorer(),pen=R()<.1;
   if(pen&&R()>(G.train==='pen'?.9:.78))ev.push({m:mn(),pm:RS[penTaker()][2]});
   else ev.push({m:mn(),us:1,nm:RS[n][2]+(pen?' (πέν.)':'')})}
  if(R()<pA)ev.push({m:mn(),them:1})}
 // τα κακά τζόκερ μετράνε και στην προσομοίωση: όποιο κουβαλάς 5 ματς σκάει στο 6ο
 var ja=(G.jokA||[]).slice(0,G.jok.length);while(ja.length<G.jok.length)ja.push(0);
 for(var q=G.jok.length-1;q>=0;q--){if(BADJ.indexOf(G.jok[q])>=0&&ja[q]>=5){var jq=G.jok.splice(q,1)[0];ja.splice(q,1);
  if(jq==='J07'){var vq=pick(G.xi.filter(function(n){return RS[n][1]!=='Τ'}));G.inj[vq]=2;lg('Τζόκερ «'+JNAME[jq]+'»: τραυματισμός του '+RS[vq][2]+'.')}else if(jq!=='J11')ev.push({m:1+Math.floor(R()*89),them:1})}}
 G.jokA=ja.map(function(a){return a+1});G.jsel=[];
 ev.sort(function(a,b){return a.m-b.m});
 ev.forEach(function(e){if(e.us){MT.us++;MT.scorers.push(e.nm.replace(/ \(.*\)/,''));lg(e.m+"' ΓΚΟΛ! "+e.nm)}else if(e.them){MT.them++;lg(e.m+"' Γκολ "+tna(o)+'.')}else lg(e.m+"' Ο "+e.pm+' χάνει πέναλτι.')});
 // στατιστικά: [ΠΑΟΚ, αντίπαλος]
 var sh=[MT.us+Math.round(Math.min(sF,1.6)*9+R()*4),MT.them+Math.round(Math.min(sA,1.6)*8+R()*3)],on=[0,1].map(function(i){var g=i?MT.them:MT.us;return g+Math.round((sh[i]-g)*(.25+R()*.15))});
 var xg=[0,1].map(function(i){var g=i?MT.them:MT.us;return Math.max(.1,g*.32+(sh[i]-g)*.075+(R()-.5)*.4)});
 var pu=Math.round(clamp(50+(Math.min(sF,1.6)-Math.min(sA,1.6))/8*70+gauss()*4,32,68));
 var st=[['Κατοχή',pu+'%',(100-pu)+'%',pu,100-pu],['xGoals',xg[0].toFixed(2),xg[1].toFixed(2),xg[0],xg[1]],['Τελικές',sh[0],sh[1]],['Στην εστία',on[0],on[1]],
  ['Κόρνερ',Math.round(sh[0]*.38+R()*3),Math.round(sh[1]*.38+R()*3)],['Οφσάιντ',Math.floor(R()*4),Math.floor(R()*4)],['Φάουλ',9+Math.floor(R()*8),9+Math.floor(R()*8)],['Κίτρινες',Math.floor(R()*4),Math.floor(R()*4)]];
 // κάρτες: δεν παίχτηκαν, απλώς μετράνε τα ματς των τιμωρημένων καρτών
 G.cool=(G.cool||[]).filter(function(c){c.n--;if(c.n<=0){G.hand[c.k]=(G.hand[c.k]||0)+c.c;return false}return true});
 MT.dom=xg[0]-xg[1]>=.6;
 var hd=head().replace(/ΩΣ ΤΟ ΜΑΤΣ<b>\d+<\/b>/,'ΠΡΟΣΟΜΟΙΩΣΗ');
 var r=settle(),res=r.res;
 allStop(500);snd('sfyrixtra_telos',.9);
 var L=home?'ΠΑΟΚ':up(tn(f[3])),Rt=home?up(tn(f[4])):'ΠΑΟΚ',a=home?MT.us:MT.them,b=home?MT.them:MT.us;
 var gl=function(side){return ev.filter(function(e){return side?e.them:e.us}).map(function(e){return '<div>'+(side?up(tn(o)):e.nm)+' '+e.m+"'</div>"}).join('')||'<div>—</div>'};
 var h='<div class="smx">'+hd+'<div class="sm-sb"><small>ΤΕΛΙΚΟ · ΠΡΟΣΟΜΟΙΩΣΗ</small><div class="sm-t"><b>'+L+'</b><span>'+a+' – '+b+'</span><b>'+Rt+'</b></div>'+
  '<div class="sm-g"><div>'+(home?gl(0):gl(1))+'</div><div>'+(home?gl(1):gl(0))+'</div></div></div>'+
  (ev.some(function(e){return e.pm})?'<p class="sm-n">'+ev.filter(function(e){return e.pm}).map(function(e){return e.m+"' Ο "+e.pm+' χάνει πέναλτι.'}).join(' ')+'</p>':'')+
  (r.cupko&&MT.us===MT.them?'<p class="sm-n">'+MT.log[MT.log.length-1]+'</p>':'')+
  '<div class="sm-st"><h4>ΣΤΑΤΙΣΤΙΚΑ</h4>'+st.map(function(x){var u=x[3]!=null?x[3]:+x[1],t=x[4]!=null?x[4]:+x[2],tot=u+t||1,l=home?u:t,rr=home?t:u,lv=home?x[1]:x[2],rv=home?x[2]:x[1];
   return '<div class="sm-r"><span>'+lv+'</span><i>'+x[0]+'</i><span>'+rv+'</span><div class="sm-b"><em class="'+(home?'u':'t')+'" style="width:'+(l/tot*100)+'%"></em><em class="'+(home?'t':'u')+'" style="width:'+(rr/tot*100)+'%"></em></div></div>'}).join('')+'</div>'+
  '<div class="mst fin"><img src="img/'+((r.cupko&&r.img==='R08')||res==='D'?'r0':'r')+'/'+r.img+'.webp" alt=""><p>'+r.cap+'</p></div>'+roundHTML();
 var fb=firedBy();
 h+='<div class="row">'+(fb?'<button class="go k" id="nxt">ΣΥΝΕΧΕΙΑ</button>':'<button class="go w" id="tbl">ΒΑΘΜΟΛΟΓΙΑ</button><button class="go w" id="fpb">ΠΡΩΤΟΣΕΛΙΔΟ</button><button class="go" id="nxt">ΣΥΝΕΧΕΙΑ</button>')+'</div></div>';
 el(h);
 if($('tbl'))$('tbl').onclick=table;
 if($('fpb'))$('fpb').onclick=function(){musicOn();paper(r.pp,week)};
 save();
 $('nxt').onclick=function(){if(fb)return fired(fb);if(r.cupko&&G.trophy.cup&&!G.cupShown){G.cupShown=1;return trophy('cup')}week()};
}

/* ---------- πλέι οφ: μετά την κανονική διάρκεια, οι 4 πρώτοι (ή οι 5-8) όλοι με όλους εντός-εκτός, με τους βαθμούς που τερμάτισαν ---------- */
var PODATES=['2027-04-04','2027-04-11','2027-04-18','2027-05-02','2027-05-09','2027-05-16'];
// τα άλλα αποτελέσματα της αγωνιστικής
function roundHTML(){if(!G.round||!G.round.length)return '';return '<div class="rnd"><h4>ΤΑ ΑΛΛΑ ΑΠΟΤΕΛΕΣΜΑΤΑ</h4>'+G.round.map(function(m){return '<div><span>'+tn(m[0])+'</span><b>'+m[2]+' – '+m[3]+'</b><span>'+tn(m[1])+'</span></div>'}).join('')+'</div>'}
function curTable(){return G.po?G.po.t:G.table}
function buildPO(){
 var pos=G.table.map(function(r){return r[0]}).indexOf('paok');G.regPos=pos+1;
 if(pos>7){G.poNews={none:1};return}
 var top=pos<4,grp=G.table.slice(top?0:4,top?4:8).map(function(r){return r[0]});
 G.po={top:top,teams:grp,t:G.table.filter(function(r){return grp.indexOf(r[0])>=0}).map(function(r){var x=r.slice();if(!top)x[7]=Math.ceil(x[7]/2);return x})};
 // κυκλικό πρόγραμμα 4 ομάδων: 3 αγωνιστικές και οι ρεβάνς
 var A=grp,RR=[[[0,3],[1,2]],[[2,0],[3,1]],[[0,1],[2,3]]];RR=RR.concat(RR.map(function(r){return r.map(function(x){return [x[1],x[0]]})}));
 G.po.rounds=RR.map(function(r){return r.map(function(x){return [A[x[0]],A[x[1]]]})});
 G.po.rounds.forEach(function(r,i){r.forEach(function(m){if(m[0]==='paok'||m[1]==='paok')G.fixtures.push([PODATES[i],'po','Πλέι οφ '+(top?'1-4':'5-8')+' · '+(i+1)+'η αγωνιστική',m[0],m[1],i])})});
 G.fixtures.sort(function(a,b){return a[0]<b[0]?-1:a[0]>b[0]?1:0});
 G.poNews={top:top,pos:pos+1};
}
function poRow(k){return G.po.t.filter(function(r){return r[0]===k})[0]}
function poAdd(k,gf,ga){var r=poRow(k);r[1]++;r[5]+=gf;r[6]+=ga;if(gf>ga){r[2]++;r[7]+=3}else if(gf===ga){r[3]++;r[7]++}else r[4]++}
function updPO(f,res){
 poAdd('paok',MT.us,MT.them);poAdd(opp(f),MT.them,MT.us);
 G.round=[];(G.po.rounds[f[5]]||[]).forEach(function(m){if(m[0]!=='paok'&&m[1]!=='paok'){var x=sim(m[0],m[1]);poAdd(m[0],x[0],x[1]);poAdd(m[1],x[1],x[0]);G.round.push([m[0],m[1],x[0],x[1]])}});
 G.po.t.sort(function(a,b){return b[7]-a[7]||(b[5]-b[6])-(a[5]-a[6])||b[5]-a[5]});
}
function poScreen(){
 var n=G.poNews;G.poNews=null;save();
 if(n.none)return week();
 var txt=n.top?'Τελείωσε η κανονική διάρκεια: ο ΠΑΟΚ τερμάτισε '+n.pos+'ος και παίζει στα πλέι οφ 1-4. Όλοι με όλους, εντός και εκτός, με τους βαθμούς της κανονικής διάρκειας. Η πρώτη θέση είναι το πρωτάθλημα, η δεύτερη τα προκριματικά του Champions League.':
  'Τελείωσε η κανονική διάρκεια: ο ΠΑΟΚ τερμάτισε '+n.pos+'ος και παίζει στα πλέι οφ 5-8. Όλοι με όλους, εντός και εκτός, με τους μισούς βαθμούς της κανονικής διάρκειας. Ο πρώτος (5η θέση) παίρνει θέση στα προκριματικά του Conference League.';
 screen('lisi','ΠΛΕΪ ΟΦ',txt,[['Πάμε','']],function(){week()});
}
function sim(a,b){var d=S.teams[a][1]-S.teams[b][1]+3,ga=0,gb=0;for(var i=0;i<8;i++){if(R()<clamp(.15+d*.007,.04,.4))ga++;if(R()<clamp(.13-d*.006,.03,.35))gb++}return[ga,gb]}
function row(k){return G.table.filter(function(r){return r[0]===k})[0]}
function addRes(k,gf,ga){var r=row(k);r[1]++;r[5]+=gf;r[6]+=ga;if(gf>ga){r[2]++;r[7]+=3}else if(gf===ga){r[3]++;r[7]++}else r[4]++}
function updTable(f,res){
 addRes('paok',MT.us,MT.them);addRes(opp(f),MT.them,MT.us);
 var rest=G.table.map(function(r){return r[0]}).filter(function(k){return k!=='paok'&&k!==opp(f)});
 for(var i=rest.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=rest[i];rest[i]=rest[j];rest[j]=t}
 G.round=[];for(var i=0;i+1<rest.length;i+=2){var s=sim(rest[i],rest[i+1]);addRes(rest[i],s[0],s[1]);addRes(rest[i+1],s[1],s[0]);G.round.push([rest[i],rest[i+1],s[0],s[1]])}
 G.table.sort(function(a,b){return b[7]-a[7]||(b[5]-b[6])-(a[5]-a[6])||b[5]-a[5]});
}
function updCup(res){
 var me=G.cup.filter(function(r){return r[0]==='paok'})[0];me[1]+=res==='W'?3:res==='D'?1:0;
 G.cup.forEach(function(r){if(r[0]!=='paok'){var x=R();r[1]+=x<.4?3:x<.65?1:0}});
 G.cup.sort(function(a,b){return b[1]-a[1]});
 var pos=G.cup.map(function(r){return r[0]}).indexOf('paok');
 if(pos<8){var tops=G.cup.slice(0,8).map(function(r){return r[0]}).filter(function(k){return k!=='paok'});
  var ko=tops.slice().sort(function(){return R()-.5});S.cupKO.forEach(function(k,i){var o=ko[i%ko.length];G.fixtures.push([k[0],'ko',k[1],i%2?o:'paok',i%2?'paok':o])});
  G.fixtures.sort(function(a,b){return a[0]<b[0]?-1:1});
  toast('Ο ΠΑΟΚ πέρασε '+(pos+1)+'ος στα νοκ άουτ του Κυπέλλου!',2200)}
 else{G.cupAlive=false;toast('Αποκλεισμός από το Κύπελλο ('+(pos+1)+'η θέση).',2200)}
}
function table(){
 musicOn();
 var tr=function(r,i){return '<tr'+(r[0]==='paok'?' class="me"':'')+'><td>'+(i+1+(G.po&&!G.po.top&&r.po?4:0))+'</td><td>'+tn(r[0])+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td>'+r[4]+'</td><td>'+r[5]+':'+r[6]+'</td><td>'+r[7]+'</td></tr>'};
 var h='<div class="tb">'+roundHTML()+(G.po?'<h3>ΠΛΕΪ ΟΦ '+(G.po.top?'1-4':'5-8')+'</h3><table><tr><th>#</th><th>ΟΜΑΔΑ</th><th>Α</th><th>Ν</th><th>Ι</th><th>Η</th><th>ΓΚΟΛ</th><th>Β</th></tr>'+G.po.t.map(function(r,i){return tr(r,i+(G.po.top?0:4)-(0))}).join('')+'</table><h3>ΚΑΝΟΝΙΚΗ ΔΙΑΡΚΕΙΑ</h3>':'<h3>ΒΑΘΜΟΛΟΓΙΑ</h3>')+'<table><tr><th>#</th><th>ΟΜΑΔΑ</th><th>Α</th><th>Ν</th><th>Ι</th><th>Η</th><th>ΓΚΟΛ</th><th>Β</th></tr>'+
  G.table.map(function(r,i){return '<tr'+(r[0]==='paok'?' class="me"':'')+'><td>'+(i+1)+'</td><td>'+tn(r[0])+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td>'+r[4]+'</td><td>'+r[5]+':'+r[6]+'</td><td>'+r[7]+'</td></tr>'}).join('')+'</table>';
 if(G.res.length)h+='<h3>ΤΑ ΜΑΤΣ ΣΟΥ</h3><table>'+G.res.slice().reverse().map(function(x){return '<tr><td>'+x[4]+'</td><td>'+x[1]+' – '+x[2]+'</td><td>'+x[3]+'</td></tr>'}).join('')+'</table>';
 el(h+'<div class="row">'+((G.papers||[]).length?'<button class="go w" id="pap">ΤΑ ΦΥΛΛΑ ΣΟΥ</button>':'')+'<button class="go" id="bk">ΣΥΝΕΧΕΙΑ</button></div></div>');$('bk').onclick=week;if($('pap'))$('pap').onclick=function(){papers(week)};
}

/* ---------- πρωτοσέλιδο (στο ύφος των πρωτοσέλιδων Looper5) ---------- */
var DAB=['ΚΥΡ.','ΔΕΥ.','ΤΡΙ.','ΤΕΤ.','ΠΕΜ.','ΠΑΡ.','ΣΑΒ.'];
var HW=['Λίσι, είμαστε μαζί σου!','Έτσι σε θέλουμε, Λίσι','Ο {S} τους τελείωσε','Κι άλλο τρίποντο στην τσέπη'],
 HWS=['Δεν κρατιέται ο {S}!!!'],
 HWB=['Σκούπα!!!','Περίπατος'],
 HD=['Κόουτς, έχουμε δρόμο ακόμα','Μισή χαρά','Πάλι μοιραστήκαμε'],
 HL=['Πάλι τα ίδια','Κλασικός ΠΑΟΚ','Ποιος φταίει;','Ξύπνα, Λίσι'],
 HLB=['Ντροπή και ξεφτίλα','Γ@μώ το κέρατό μας'];
var SW=['Ούτε ιώσεις, ούτε ενοχλήσεις, ούτε τίποτα. Ο {S} σκόραρε, και κάποιοι στην Αθήνα ψάχνουν ήδη φωτογραφίες, για να έχουν κάτι να κλαίνε όλη τη βδομάδα.',
 'Όσοι έγραφαν ότι ο Λίσι δεν βγάζει τη σεζόν, ας κάνουν λίγη υπομονή ακόμα. Το τρίποντο μπήκε στην τσέπη και η εβδομάδα θα είναι ήσυχη, μέχρι να βρει ο ρεπόρτερ κάτι καινούριο.',
 'Ο Νικόλας κερνάει στο καφενείο, ο Γιωργάκης λέει ότι το είχε δει από πριν στο Football Manager, και ο {S} δεν χρειάζεται να πει κουβέντα.'],
 SD=['Σπαταλήσαμε ευκαιρίες για δύο ματς και φύγαμε με έναν βαθμό. Ο Νικόλας ζητάει εξηγήσεις, ο κόσμος ζητάει τον Τάισον, και ο Λίσι ζητάει λίγη ησυχία.',
 'Ένας βαθμός που δεν τον χαίρεται κανείς, εκτός από τον Μίνο, που θα βρει πάλι κάτι θετικό να πει, χωρίς να καταλάβουμε τι.'],
 SL=['Σπατάλησε ένα ΣΚΑΣΜΟ ευκαιρίες, και επειδή κλασικός ΠΑΟΚ, σε μία στιγμή που κοιμήθηκαν ΟΛΟΙ, ήρθε η ήττα. Ο ρεπόρτερ ακονίζει ήδη τις ερωτήσεις για τον Τάισον.',
 'Ο πρόεδρος είχε το κινητό στο χέρι όλο το ματς, και η κυρία Γκοντζάρεβα μετράει ήδη τα εισιτήρια που δεν θα κοπούν την επόμενη φορά.',
 'Το ψάρι βρωμάει από το κεφάλι, λένε. Αυτή τη φορά βρωμούσε ολόκληρο, και ο Λίσι θα έχει να δώσει πολλές εξηγήσεις τη Δευτέρα.'];
function fill(t,S1){return t.replace(/\{S\}/g,S1||'Λίσι')}
var CARI=['anastasiadis','baba','banza','bataoulas','chalov','chatsidis','despodov','kamara','kenny','meite','michailidis','monastirlis','mythou','ndiaye','pelkas','taison','zafeiris','zivko'];
function nrep(a,k){var l=(G.lastP||{})[k],c=a.filter(function(x){return x!==l});var x=pick(c.length?c:a);G.lastP=G.lastP||{};G.lastP[k]=x;return x}

/* ---------- πρωτοσέλιδα Looper5 memes μετά το ματς ---------- */
// [εικόνα(ες) στο img/p, κεντρικός τίτλος, υπότιτλος]
var PPM={tsapou:['tsapou','Καλησπέρα από Τσαπού Ευβοίας','Πέρασε από πάνω του ο μεγάλος ΠΑΟΚ.'],
 ntoumla:['ntoumla','Ντα ντουμλα ντουμλα ντα','Μαντ Ιν Ιτάλια. Προπονητικό masterclass από τον Αλέσιο Λίσι.'],
 vand:['vandalismoi','Βανδαλισμοί!','Ούτε κανίβαλοι στη ζούγκλα δεν ορμάνε έτσι.'],
 kerasoume:['kerasoume','Να κεράσουμε;',''],tourkos:['tourkos','Τούρκος είναι.',''],
 prot:['protathlima','Πρωτάθλημα φέτος ο ΠΑΟΚ',''],
 fob:['fobero','Είναι φοβερό αυτό που συμβαίνει',''],arr:['arrosta','Άρρωστα όλα εκεί μέσα',''],puc:['puccia','ΘΠΝΕΜ',''],
 dyn:['dynato','Εμείς, για να ξέρετε, τον ΠΑΟΚ τον θέλουμε δυνατό',''],
 eti:['eti','Ε τι να κάνουμε',''],
 xyp:['xypniste2','Ξυπνήστε',''],
 xypd:['xypniste','Ξυπνήστε',''],
 mpl:['mplagkara','Μπλαγκαραζούμιο','Αυτή η στάνη, αυτό το τυρί βγάζει.'],
 stam:['stamata','Σταματααα','Ευκαιρίες, κόντρα ευκαιρίες, αλλά η π@τνα δεν έμπαινε με τίποτα.'],
 parte:['drama','Πάρτε το αλλιώς','Τον ΠΑΟΚ θέλουμε πρώτο, βρείτε τρόπο.'],
 tha:['thathatha','Θα θα θα θα...','Είπαν, είπαν, είπαν όλη τη βδομάδα, τελικά ο μεγάλος ΠΑΟΚ δε χάνει με τίποτα.'],
 ath:['athniani','Ωωω Ατηνιάνι.','Έχουμε δρόμο ακόμα να διαβούμε, ενίσχυση στο ρόστερ ΑΜΕΣΑ.'],
 ker:['kerase','Κέρασέ τον να σταματήσει','Φλύαρος ο ΠΑΟΚ, φοβήθηκε υπερβολικά τον αντίπαλο, μπορούσε άνετη νίκη.'],
 edo:['edo','Εδώ είμαστε',''],
 // γκέλες με μικρότερους: η εικόνα λέει το αστείο μόνη της, χωρίς τίτλο
 ntemek:['ntemek','',''],kalokairi:['kalokairi','',''],doxa:['doxa','',''],
 drama:['drama','Τόσο καλοί άνθρωποι, με τόσο μεγάλο δράμα',''],
 maio:['maio','Τον Μάιο θα \'μαστε καλά','']};
// βαθμοί που μας χωρίζουν από την κορυφή (0 αν είμαστε πρώτοι)
function gapTop(){var T=curTable(),me=T.filter(function(r){return r[0]==='paok'})[0];if(!me)return 0;me=me[7];var top=T.filter(function(r){return r[0]!=='paok'}).reduce(function(m,r){return Math.max(m,r[7])},0);return Math.max(0,top-me)}
function memeFor(f,res){
 if(MT.outNow)return 'maio';
 // όμιλος Κυπέλλου: ήττα ή ισοπαλία μπορεί να φέρει ακόμα πρόκριση
 if(f[1]==='cup'&&res!=='W')return null;
 var o=opp(f),der=isDerby(f),home=isHome(f);
 if(res==='W'){var pool=der?['tsapou','ntoumla','vand']:[];
  if(o==='ari')pool=pool.concat(['kerasoume','tourkos','kerasoume','tourkos']);
  if(o==='aek')pool=pool.concat(['fob','arr','puc','fob','arr','puc']);
  if(o==='oly')pool=pool.concat(['dyn','dyn','dyn']);
  // επί μικρότερου: πάντα το τρολάρισμα «Πρωτάθλημα φέτος», που και που το «Εδώ είμαστε»
  if(!der)pool=pool.concat(['prot','prot','edo']);else if(MT.gapRed)pool.push('prot');
  return pool.length?nrep(pool,'meme'):null}
 // ήττες, και τα στραβά αποτελέσματα (ισοπαλίες με μικρότερο χωρίς να κυριαρχήσουμε) παίρνουν τα memes της ήττας
 var gk=['ntemek','kalokairi','doxa'],lossHome=['xyp','drama'].concat(gk),lossAway=['mpl','drama'].concat(gk);
 if(res==='L')return nrep(der?(home?['eti','xypd','drama']:['eti','drama']):home?lossHome:lossAway,'memeL');
 if(der)return home?nrep(['ath','ker'],'memeD'):'tha';
 if(MT.dom)return nrep(['stam','stam','stam'].concat(gk),'memeL');
 return nrep(home?['parte'].concat(lossHome):lossAway,'memeL');
}
function makePaper(f,res,img){
 // μόνο σκορ και σκόρερ
 var cnt={},ord=[];MT.scorers.forEach(function(x){x=x.replace(/ \(.*\)/,'');if(!cnt[x]){cnt[x]=0;ord.push(x)}cnt[x]++});
 ord.sort(function(a,b){return cnt[b]-cnt[a]});
 var keyOf=function(nm){var r=S.roster.filter(function(p){return p[2]===nm})[0];return r&&r[4]};
 var top=ord[0],tk=top&&keyOf(top);
 var im=tk&&GOALR[tk]&&tk!=='kenny'?'img/r0/'+GOALR[tk]+'.webp':tk&&CARI.indexOf(tk)>=0?'img/c/'+tk+'.webp':'img/r0/'+(res==='W'?'R08':'R17')+'.webp';
 G.papers=G.papers||[];var no=String(G.papers.length+1).padStart(3,'0'),dt=new Date(f[0]);
 var sc=ord.map(function(x){return cnt[x]>1?x+' ('+cnt[x]+')':x});
 var pp={no:no,cap:'Φύλλο Νο '+no+' · '+DAYS[dt.getDay()]+' '+fmtD(f[0]),day:DAB[dt.getDay()]+' '+fmtD(f[0]),simple:1,img:im,
  h:tn(f[3])+'&nbsp;– '+tn(f[4])+' <span class="nw">'+(MT.home?MT.us+'-'+MT.them:MT.them+'-'+MT.us)+'</span>',
  bt:(f[1]==='lg'?f[2]+'η αγωνιστική':f[2]),bs:sc.length?'Σκόρερ: '+sc.join(', '):'Κανένα γκολ για τον ΠΑΟΚ'};
 var mk=memeFor(f,res);
 if(mk){var m=PPM[mk],ims=m[0]?m[0].split('|'):[];pp.meme=mk;pp.h=m[1];pp.sub=m[2];
  pp.img=ims.length?'img/p/'+pick(ims)+'.webp':'img/r0/'+(res==='W'?'R08':'R17')+'.webp';
  pp.top=up(tn(f[3]))+' – '+up(tn(f[4]))+' <span class="nw">'+(MT.home?MT.us+'-'+MT.them:MT.them+'-'+MT.us)+'</span>';
  pp.sc=sc.length?'Σκόρερ ΠΑΟΚ: '+sc.join(', '):''}
 G.papers.push(pp);return pp;
}
var DAYS=['Κυριακή','Δευτέρα','Τρίτη','Τετάρτη','Πέμπτη','Παρασκευή','Σάββατο'];
function paperHTML(pp){
 var h='<div class="lp"><div class="lp-mh"><div class="lp-l"><div class="lp-t">LOOPER<b>5</b></div><div class="lp-u">Η εφημερίδα που γκρέμισε τον τραντελληνισμό</div></div><img src="img/logo.webp" alt=""></div>'+
 '<div class="lp-s"><span>ΦΥΛΛΟ '+pp.no+' · '+(pp.day||'')+'</span><i>ΟΡΓΑΝΟ ΤΗΣ ΚΕΝΤΡΙΚΗΣ ΕΠΙΤΡΟΠΗΣ ΤΗΣ ΑΝΑΡΧΟΑΥΤΟΝΟΜΗΣ ΚΟΛΕΚΤΙΒΑΣ ΛΟΥΠΕΡ 5</i><span>ΤΙΜΗ 1 € Ή ΜΙΑ ΤΥΡΟΠΙΤΑ</span></div>'+
 (pp.meme?'<div class="lp-strip top">'+pp.top+'</div>':'')+
 '<div class="lp-ph'+(pp.img.indexOf('img/c/')>=0&&!/protathlitis|kypello/.test(pp.img)?' w':'')+(/img\/p\/(tourkos|ntemek|kalokairi|doxa)/.test(pp.img)?' whole':'')+'"><img src="'+pp.img+'" alt=""><h2'+(pp.meme&&pp.h.length>24?' class="lg"':'')+'>'+(pp.h||'')+'</h2></div>'+(pp.sub?'<p class="lp-sub">'+pp.sub+'</p>':'');
 if(pp.meme){if(pp.sc)h+='<div class="lp-strip bot">'+pp.sc+'</div>'}
 else if(pp.simple)h+='<div class="lp-bx"><b>'+pp.bt+'</b><span>'+pp.bs+'</span></div>';
 else if(pp.ct){h+='<div class="lp-two"><div class="lp-st"><div class="lp-si"><img src="'+pp.bi+'" alt=""></div><div class="lp-bx"><b>'+pp.bt.replace(/ (\d+-\d+)$/,' <span class="nw">$1</span>')+'</b><span>'+pp.bs+'</span></div></div>'+
  '<div class="lp-st"><div class="lp-si w"><img src="'+pp.ci+'" alt=""></div><div class="lp-bx"><b class="lb">'+pp.ct+'</b><span>'+pp.cs+'</span></div></div></div>'}
 else h+='<div class="lp-bx"><b>'+(pp.bt||'')+'</b><span>'+(pp.bs||pp.line||'')+'</span></div>';
 return h+'</div>';
}
function paper(pp,back){
 el(paperHTML(pp)+'<div class="cap2">'+pp.cap+'</div><div class="row"><button class="go w" id="all">ΤΑ ΦΥΛΛΑ ΣΟΥ</button><button class="go" id="bk2">ΣΥΝΕΧΕΙΑ</button></div>');
 $('bk2').onclick=back;$('all').onclick=function(){papers(back)};
}
function papers(back){
 el('<div class="tb"><h3>ΤΑ ΦΥΛΛΑ ΣΟΥ</h3><div class="pps">'+(G.papers||[]).slice().reverse().map(function(p,i){return '<button data-i="'+(G.papers.length-1-i)+'"><img src="'+p.img+'"><b>'+p.h+'</b><small>'+p.cap+'</small></button>'}).join('')+'</div><div class="row"><button class="go" id="bk3">ΣΥΝΕΧΕΙΑ</button></div></div>');
 [].forEach.call(M.querySelectorAll('.pps button'),function(b){b.onclick=function(){paper(G.papers[+b.dataset.i],back)}});$('bk3').onclick=back;
}

/* ---------- τέλη ---------- */
function endPaper(img,h,sub,bt,bs,btn,cb){var f=fixture()||G.fixtures[G.fixtures.length-1],dt=new Date(f[0]);
 el(paperHTML({no:'ΕΙΔ.',day:DAB[dt.getDay()]+' '+fmtD(f[0]),h:h,sub:sub,img:img,bt:bt,bs:bs})+'<div class="row"><button class="go" id="again">'+btn+'</button></div>'+(cb===start?supportHTML():''));$('again').onclick=cb}
// στήριξη: όταν μπει σύνδεσμος, εμφανίζεται κουμπί
var SUPPORT_URL='https://buymeacoffee.com/looper5',FB_POST='https://www.facebook.com/share/1G5J7VFHDY/';
function supportHTML(){return '<div class="sup"><b>Σας άρεσε;</b><span>Ενισχύστε την προσπάθεια για δεύτερη (και τρίτη και εικοστή τέταρτη) σεζόν</span><a class="go" href="'+FB_POST+'" target="_blank" rel="noopener" onclick="window._gcStar()">★ ΣΤΕΙΛΕ ΑΣΤΕΡΑΚΙΑ ΣΤΟ FACEBOOK</a><small>Πάτα το ★ κάτω από το πόστ του παιχνιδιού</small></div>'}

var WHY={k:'Ο κόσμος δεν σε θέλει άλλο. Το ΠΑΟΚτσάκι έγραψε το τελευταίο του πόστ για σένα, και δεν ήταν καλό.',a:'Τα αποδυτήρια σε έφαγαν. Ο αρχηγός ζήτησε συνάντηση χωρίς εσένα.',p:'Ο πρόεδρος πήρε τηλέφωνο, και η κουβέντα δεν κράτησε πολύ.',t:'Το ταμείο άδειασε. Η κυρία Γκοντζάρεβα έστειλε τιμολόγιο και για το γραφείο σου.'};
function fired(bar){gc('fired-'+bar,'Απόλυση: '+bar);
 bgStop();musicOn();snd('sfyrixtra_telos',.8);wipe();
 endPaper('img/c/lisi_box.webp','Καληνύχτα παπατζή!',WHY[bar],'ΑΠΟΛΥΣΗ','Έφτασες ως την '+G.res.length+'η σου αγωνιστική στον πάγκο.','ΞΑΝΑ ΣΤΟΝ ΠΑΓΚΟ',start);
}
function trophy(k){gc('trophy-'+k,k==='cup'?'Κύπελλο':'Πρωτάθλημα');
 snd('kerkida_megale_paok',.8);
 endPaper(k==='cup'?'img/c/lisi_kypello.webp':'img/c/lisi_protathlitis.webp',k==='cup'?'ΚΦΟΠ':'ΠΦΟΠ',k==='cup'?'Ο Λίσι σήκωσε την κούπα. Όσοι τον έλεγαν μέρος του προβλήματος, μπορούν να αρχίσουν να γράφουν τις συγγνώμες τους.':'Μαθηματικά γινόταν, και τελικά έγινε. Τα υπόλοιπα θα τα γράψουμε όταν συνέλθουμε.',k==='cup'?'ΚΥΠΕΛΛΟ ΕΛΛΑΔΑΣ':'STOIXIMAN SUPER LEAGUE',k==='cup'?(G.fixtures[G.fi]?'Το Κύπελλο ήρθε, η σεζόν συνεχίζεται.':'Το Κύπελλο ήρθε και κλείνει τη σεζόν.'):(G.po?'Πρώτη θέση στα πλέι οφ.':'Πρώτη θέση στο τέλος της κανονικής περιόδου.')+(G.trophy.cup?' Και Κυπελλούχος.':''),k==='cup'?'ΣΥΝΕΧΕΙΑ':'ΞΑΝΑ ΑΠΟ ΤΗΝ ΑΡΧΗ',k==='cup'?week:start);
}
function seasonEnd(){gc('season-end','Τέλος σεζόν');
 wipe();musicOn();var T=curTable(),pos=T.map(function(r){return r[0]}).indexOf('paok')+1,cup=G.trophy.cup;
 if(G.po&&G.po.top&&pos===1)return trophy('league');
 // Ευρώπη: 2ος προκριματικά Champions League, 3ος ή Κυπελλούχος Europa League, 4ος ή 5ος Conference League
 var eu=G.po&&G.po.top?(pos===2?3:pos===3?2:1):(G.po&&pos===1?1:0);if(cup&&eu<2)eu=2;
 var plc=G.po?(G.po.top?pos:pos+4):(G.regPos||pos),pl=plc+'η θέση'+(G.po?' στα πλέι οφ':'')+'.';
 if(eu===3){gc('end-cl','Champions League')}if(eu===2)gc('end-el','Europa League');if(eu===1)gc('end-ecl','Conference');if(!eu)gc('end-survived','Επέζησε');
 if(eu===3)return endPaper('img/c/lisi.webp','Champions League!','Δεύτερη θέση στα πλέι οφ και η σεζόν κλείνει με επιτυχία: ο ΠΑΟΚ παίζει στα προκριματικά του Champions League.','2η ΘΕΣΗ','Έξοδος στα προκριματικά του Champions League.'+(cup?' Και Κυπελλούχος.':''),'ΞΑΝΑ ΑΠΟ ΤΗΝ ΑΡΧΗ',start);
 if(eu===2)return endPaper('img/c/lisi.webp','Not great, not terrible','','EUROPA LEAGUE',(cup&&plc>3?'Κυπελλούχος: έξοδος στα πλέι οφ του Europa League. ':'Έξοδος στα προκριματικά του Europa League. ')+pl,'ΞΑΝΑ ΑΠΟ ΤΗΝ ΑΡΧΗ',start);
 if(eu===1)return endPaper('img/c/paschalis.webp','Πρωτάθλημα του χρόνου ο ΠΑΟΚ','','CONFERENCE LEAGUE','Έξοδος στα προκριματικά του Conference League. '+pl,'ΞΑΝΑ ΑΠΟ ΤΗΝ ΑΡΧΗ',start);
 endPaper('img/c/lisi.webp','Επέζησε!','Ο Λίσι τελείωσε τη σεζόν στον πάγκο, αλλά χωρίς Ευρώπη.',plc+'η ΘΕΣΗ',G.po?pl:'Εκτός πλέι οφ.','ΞΑΝΑ ΑΠΟ ΤΗΝ ΑΡΧΗ',start);
}

/* ---------- αρχή ---------- */
function intro(){
 var has=load();
 drawBars();sub();
 el('<div class="intro"><img src="img/c/lisi.webp" alt=""><h1>ΜΗΝ ΕΙΣΑΙ ΜΕΡΟΣ ΤΟΥ ΠΡΟΒΛΗΜΑΤΟΣ.</h1><h2>ΓΙΝΕ Ο ΛΙΣΙ</h2><p>Ο ΠΑΟΚ είναι 4ος με 22 βαθμούς, έντεκα πίσω από την κορυφή. Σέρνε τις κάρτες αριστερά ή δεξιά (ή πάτα τις απαντήσεις), στήσε την αποστολή, παίξε τις κάρτες τακτικής μέσα στο ματς. Αν αδειάσει κάποια μπάρα, πας σπίτι σου.</p><div class="row">'+(has?'<button class="go w" id="cont">ΣΥΝΕΧΕΙΑ</button>':'')+'<button class="go" id="new">ΣΤΟΝ ΠΑΓΚΟ</button></div></div>');
 if(has&&G.signed&&!RS[G.signed[0]]){S.roster.push(G.signed);RS[G.signed[0]]=G.signed}
 if(has)$('cont').onclick=function(){gc('continue','Συνέχεια αποθηκευμένης');drawBars();week()};
 $('new').onclick=start;
}
function start(){gc('start','Νέα καριέρα');wipe();fresh();autoXI();drawBars();snd('karta_swipe',.6);week()}
fresh();intro();
})();
