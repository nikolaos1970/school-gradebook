/* Σχολικό Βαθμολόγιο - τοπική κρυπτογραφημένη αποθήκευση */
const $ = id => document.getElementById(id);
const DB_NAME = "school-gradebook-secure";
const DB_VERSION = 1;
const STORE = "vault";
const META_KEY = "gradebook-meta-v1";
const DEFAULT_FIELDS = ["ΤΕΣΤ 1","ΤΕΣΤ 2","ΔΙΑΓΩΝΙΣΜΑ 1","ΤΕΣΤ 3","ΤΕΣΤ 4","ΔΙΑΓΩΝΙΣΜΑ 2","Α΄ ΤΕΤΡΑΜΗΝΟ","Β΄ ΤΕΤΡΑΜΗΝΟ"];
let db, state, cryptoKey, currentStudentId = null, isSetup = false, toastTimer;

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36)+Math.random().toString(36).slice(2));
const enc = new TextEncoder(), dec = new TextDecoder();
function openDb(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>req.result.createObjectStore(STORE);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
function dbGet(key){return new Promise((resolve,reject)=>{const r=db.transaction(STORE).objectStore(STORE).get(key);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
function dbPut(key,value){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).put(value,key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}
function dbDelete(key){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).delete(key);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});}
function bytesToB64(bytes){let s="";bytes.forEach(b=>s+=String.fromCharCode(b));return btoa(s);}
function b64ToBytes(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0));}
async function deriveKey(pin,salt){const material=await crypto.subtle.importKey("raw",enc.encode(pin),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:310000,hash:"SHA-256"},material,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);}
async function encryptObject(obj,key){const iv=crypto.getRandomValues(new Uint8Array(12));const data=enc.encode(JSON.stringify(obj));const cipher=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,data);return {iv:bytesToB64(iv),cipher:bytesToB64(new Uint8Array(cipher))};}
async function decryptObject(payload,key){const plain=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64ToBytes(payload.iv)},key,b64ToBytes(payload.cipher));return JSON.parse(dec.decode(plain));}
function defaultState(){const year=new Date().getFullYear();const y=`${year}-${year+1}`;return {version:1,years:[{id:uid(),name:y,classes:[{id:uid(),name:"Α΄ Λυκείου – Α1",subjects:[{id:uid(),name:"Μάθημα",fields:DEFAULT_FIELDS.map((name,i)=>({id:uid(),name,order:i}))}]}]}],activeYear:null,activeClass:null,activeSubject:null,students:[]};}
function activeObjects(){const y=state.years.find(x=>x.id===state.activeYear)||state.years[0];const c=y?.classes.find(x=>x.id===state.activeClass)||y?.classes[0];const s=c?.subjects.find(x=>x.id===state.activeSubject)||c?.subjects[0];return {y,c,s};}
function ensureActive(){const {y,c,s}=activeObjects();state.activeYear=y?.id||null;state.activeClass=c?.id||null;state.activeSubject=s?.id||null;}
async function save(){const payload=await encryptObject(state,cryptoKey);await dbPut("data",payload);renderStats();}
function notify(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600);}
function showError(id,msg){$(id).textContent=msg;}
function showApp(){ $("lockScreen").hidden=true;$("app").hidden=false;renderAll(); }
async function setupOrUnlock(){
  db=await openDb();const meta=await dbGet(META_KEY);isSetup=!!meta;
  $("lockTitle").textContent=meta?"Ξεκλείδωμα εφαρμογής":"Καλώς ήρθες";
  $("lockHelp").textContent=meta?"Πληκτρολόγησε το PIN σου για να αποκτήσεις πρόσβαση.":"Δημιούργησε έναν προσωπικό κωδικό PIN για την προστασία των δεδομένων.";
  $("lockSubmit").textContent=meta?"Ξεκλείδωμα":"Δημιουργία PIN";
  $("pinConfirm").hidden=!!meta;$("pinConfirmLabel").hidden=!!meta;
  $("lockForm").addEventListener("submit",unlockHandler);
  if(!meta && !window.isSecureContext){$("lockHelp").textContent="Για ασφαλή κρυπτογράφηση χρειάζεται HTTPS ή localhost. Άνοιξε την εφαρμογή από τον σύνδεσμο HTTPS που θα δημιουργήσεις.";$("lockSubmit").disabled=true;}
}
async function unlockHandler(e){
 e.preventDefault();showError("lockError","");const pin=$("pinInput").value;
 if(!/^\d{6,32}$/.test(pin)){showError("lockError","Το PIN πρέπει να έχει 6–32 ψηφία.");return;}
 try{
  if(!isSetup){
   if(pin!==$("pinConfirm").value){showError("lockError","Τα PIN δεν ταιριάζουν.");return;}
   const salt=crypto.getRandomValues(new Uint8Array(16));cryptoKey=await deriveKey(pin,salt);
   state=defaultState();ensureActive();
   const payload=await encryptObject(state,cryptoKey);
   await dbPut(META_KEY,{salt:bytesToB64(salt),check:await encryptObject({ok:"gradebook"},cryptoKey)});
   await dbPut("data",payload);
  }else{
   const meta=await dbGet(META_KEY);cryptoKey=await deriveKey(pin,b64ToBytes(meta.salt));
   try{const check=await decryptObject(meta.check,cryptoKey);if(check.ok!=="gradebook")throw Error();}
   catch{showError("lockError","Λάθος PIN. Δοκίμασε ξανά.");return;}
   const payload=await dbGet("data");state=payload?await decryptObject(payload,cryptoKey):defaultState();ensureActive();
  }
  $("pinInput").value="";$("pinConfirm").value="";showApp();
 }catch(err){console.error(err);showError("lockError","Δεν ήταν δυνατή η ανάγνωση των δεδομένων. Έλεγξε το PIN ή το αντίγραφο ασφαλείας.");}
}
function lockApp(){cryptoKey=null;state=null;$("app").hidden=true;$("lockScreen").hidden=false;$("lockTitle").textContent="Η εφαρμογή κλειδώθηκε";$("lockHelp").textContent="Πληκτρολόγησε το PIN σου για να συνεχίσεις.";$("pinConfirm").hidden=true;$("pinConfirmLabel").hidden=true;$("lockSubmit").textContent="Ξεκλείδωμα";isSetup=true;}
function renderAll(){ensureActive();renderSelectors();renderStudents();renderFields();renderStats();const {y,c,s}=activeObjects();$("activeContext").textContent=[y?.name,c?.name,s?.name].filter(Boolean).join(" · ");}
function renderSelectors(){
 const {y,c,s}=activeObjects();
 fillSelect("yearSelect",state.years,y?.id);
 fillSelect("classSelect",y?.classes||[],c?.id);
 fillSelect("subjectSelect",c?.subjects||[],s?.id);
}
function fillSelect(id,items,selected){$(id).innerHTML=items.map(x=>`<option value="${x.id}" ${x.id===selected?"selected":""}>${escapeHtml(x.name)}</option>`).join("");$(id).disabled=!items.length;}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function studentsForContext(){return state.students.filter(x=>x.yearId===state.activeYear&&x.classId===state.activeClass).sort((a,b)=>(a.number||9999)-(b.number||9999)||a.surname.localeCompare(b.surname,"el"));}
function renderStudents(){
 const q=$("studentSearch").value.trim().toLocaleLowerCase("el");const list=studentsForContext().filter(x=>`${x.surname} ${x.name} ${x.am}`.toLocaleLowerCase("el").includes(q));
 $("studentList").innerHTML=list.map(st=>`<div class="student-row"><div class="student-index">${escapeHtml(st.number||"–")}</div><div class="student-main" data-grades="${st.id}"><strong>${escapeHtml(st.surname)} ${escapeHtml(st.name)}</strong><small>${st.am?"Α.Μ. "+escapeHtml(st.am):"Χωρίς αριθμό μητρώου"}</small></div><div class="row-actions"><button class="mini-button" data-edit="${st.id}">Επεξ.</button><button class="mini-button" data-grades="${st.id}">Βαθμοί</button></div></div>`).join("");
 $("emptyStudents").hidden=list.length>0;
}
function renderFields(){const {s}=activeObjects();const fields=(s?.fields||[]).slice().sort((a,b)=>a.order-b.order);$("fieldList").innerHTML=fields.map((f,i)=>`<div class="grade-field-row"><span class="field-order">${i+1}.</span><span class="field-name">${escapeHtml(f.name)}</span><button class="mini-button" data-rename-field="${f.id}">Μετονομασία</button><button class="mini-button" data-delete-field="${f.id}">×</button></div>`).join("")||'<p class="muted compact">Δεν υπάρχουν πεδία. Πρόσθεσε ένα νέο.</p>';}
function renderStats(){if(!state)return;const {s}=activeObjects();$("studentCount").textContent=studentsForContext().length;$("fieldCount").textContent=s?.fields.length||0;const ids=new Set((s?.fields||[]).map(f=>f.id));let n=0;studentsForContext().forEach(st=>ids.forEach(id=>{if(st.grades?.[id]!==undefined&&st.grades[id]!=="")n++;}));$("gradeCount").textContent=n;}
function openStudent(id=null){
 const st=state.students.find(x=>x.id===id);$("studentForm").reset();$("studentId").value=st?.id||"";$("studentDialogTitle").textContent=st?"Επεξεργασία μαθητή":"Νέος μαθητής";
 $("studentNumber").value=st?.number??(studentsForContext().length+1);$("studentAm").value=st?.am||"";$("studentSurname").value=st?.surname||"";$("studentName").value=st?.name||"";$("studentFather").value=st?.father||"";$("studentMother").value=st?.mother||"";$("studentNotes").value=st?.notes||"";$("studentOther").value=st?.other||"";$("studentDialog").showModal();
}
async function saveStudent(e){e.preventDefault();const id=$("studentId").value;const existing=state.students.find(x=>x.id===id);const obj={id:id||uid(),yearId:state.activeYear,classId:state.activeClass,number:Number($("studentNumber").value)||null,am:$("studentAm").value.trim(),surname:$("studentSurname").value.trim(),name:$("studentName").value.trim(),father:$("studentFather").value.trim(),mother:$("studentMother").value.trim(),notes:$("studentNotes").value.trim(),other:$("studentOther").value.trim(),grades:existing?.grades||{}};if(existing)Object.assign(existing,obj);else state.students.push(obj);await save();$("studentDialog").close();renderStudents();notify("Τα στοιχεία του μαθητή αποθηκεύτηκαν.");}
function openGrades(id){const st=state.students.find(x=>x.id===id);if(!st)return;currentStudentId=id;const {s}=activeObjects();$("gradesStudentName").textContent=`${st.surname} ${st.name}`;$("gradesStudentMeta").textContent=`Α/Α ${st.number||"–"} · Α.Μ. ${st.am||"–"}`;$("gradesEditor").innerHTML=(s?.fields||[]).slice().sort((a,b)=>a.order-b.order).map(f=>`<div class="grade-input-card"><label for="grade-${f.id}">${escapeHtml(f.name)}</label><input id="grade-${f.id}" data-grade="${f.id}" type="number" min="0" max="20" step="0.1" inputmode="decimal" placeholder="—" value="${escapeHtml(st.grades?.[f.id]??"")}"><small>Βαθμός 0–20 · επιτρέπονται δεκαδικά</small></div>`).join("")||'<p class="muted">Δεν έχουν οριστεί βαθμολογικά πεδία.</p>';$("gradesDialog").showModal();}
async function saveGradeInput(input){const st=state.students.find(x=>x.id===currentStudentId);if(!st)return;const val=input.value.trim();if(val!==""&&(Number(val)<0||Number(val)>20||!Number.isFinite(Number(val)))){input.setCustomValidity("Εισήγαγε βαθμό από 0 έως 20.");input.reportValidity();return;}input.setCustomValidity("");st.grades=st.grades||{};if(val==="")delete st.grades[input.dataset.grade];else st.grades[input.dataset.grade]=Number(val);await save();notify("Ο βαθμός αποθηκεύτηκε.");}
async function addYear(){const name=prompt("Σχολικό έτος (π.χ. 2026-2027):");if(!name?.trim())return;const y={id:uid(),name:name.trim(),classes:[]};state.years.push(y);state.activeYear=y.id;state.activeClass=null;state.activeSubject=null;await save();renderAll();notify("Το σχολικό έτος προστέθηκε.");}
async function addClass(){const {y}=activeObjects();if(!y)return;const name=prompt("Όνομα τάξης / τμήματος (π.χ. Β΄ Λυκείου – Β1):");if(!name?.trim())return;const c={id:uid(),name:name.trim(),subjects:[]};y.classes.push(c);state.activeClass=c.id;state.activeSubject=null;await save();renderAll();notify("Το τμήμα προστέθηκε.");}
async function addSubject(){const {c}=activeObjects();if(!c)return;const name=prompt("Όνομα μαθήματος:");if(!name?.trim())return;const s={id:uid(),name:name.trim(),fields:DEFAULT_FIELDS.map((n,i)=>({id:uid(),name:n,order:i}))};c.subjects.push(s);state.activeSubject=s.id;await save();renderAll();notify("Το μάθημα προστέθηκε.");}
async function addField(){const {s}=activeObjects();if(!s)return;const name=prompt("Ονομασία νέου βαθμολογικού πεδίου:");if(!name?.trim())return;s.fields.push({id:uid(),name:name.trim(),order:s.fields.length});await save();renderAll();notify("Το πεδίο προστέθηκε.");}
async function renameField(id){const {s}=activeObjects();const f=s.fields.find(x=>x.id===id);if(!f)return;const name=prompt("Νέα ονομασία:",f.name);if(!name?.trim())return;f.name=name.trim();await save();renderAll();if(currentStudentId)openGrades(currentStudentId);notify("Η ονομασία άλλαξε.");}
async function deleteField(id){const {s}=activeObjects();const f=s.fields.find(x=>x.id===id);if(!f)return;if(!confirm(`Να αφαιρεθεί το πεδίο «${f.name}»; Οι βαθμοί αυτού του πεδίου θα διαγραφούν από όλους τους μαθητές του τμήματος.`))return;s.fields=s.fields.filter(x=>x.id!==id);studentsForContext().forEach(st=>{if(st.grades)delete st.grades[id];});await save();renderAll();notify("Το πεδίο αφαιρέθηκε.");}
async function restoreFields(){const {s}=activeObjects();if(!s||!confirm("Να προστεθούν ξανά τα αρχικά πεδία; Τα υπάρχοντα πεδία δεν θα διαγραφούν."))return;DEFAULT_FIELDS.forEach((name,i)=>{if(!s.fields.some(f=>f.name===name))s.fields.push({id:uid(),name,order:s.fields.length+i});});await save();renderAll();}
function downloadBlob(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
async function exportBackup(){const meta=await dbGet(META_KEY);const payload=await dbGet("data");const bundle={format:"SCHOOL-GRADEBOOK-BACKUP",version:1,created:new Date().toISOString(),salt:meta.salt,check:meta.check,data:payload};downloadBlob(new Blob([JSON.stringify(bundle)],{type:"application/json"}),`school-gradebook-backup-${new Date().toISOString().slice(0,10)}.sgb`);notify("Το κρυπτογραφημένο backup δημιουργήθηκε.");}
async function importBackup(file){try{const bundle=JSON.parse(await file.text());if(bundle.format!=="SCHOOL-GRADEBOOK-BACKUP"||!bundle.data||!bundle.salt)throw Error("Μη έγκυρο αρχείο backup.");const pin=prompt("Πληκτρολόγησε το PIN με το οποίο δημιουργήθηκε το backup:");if(!pin)return;const key=await deriveKey(pin,b64ToBytes(bundle.salt));const check=await decryptObject(bundle.check,key);if(check.ok!=="gradebook")throw Error("Λάθος PIN.");const imported=await decryptObject(bundle.data,key);if(!confirm("Η επαναφορά θα αντικαταστήσει όλα τα τρέχοντα δεδομένα αυτής της συσκευής. Συνέχεια;"))return;cryptoKey=key;state=imported;await dbPut(META_KEY,{salt:bundle.salt,check:bundle.check});await save();renderAll();notify("Η επαναφορά ολοκληρώθηκε.");}catch(e){alert(e.message==="The operation failed for an operation-specific reason"?"Δεν ήταν δυνατή η αποκρυπτογράφηση. Έλεγξε το PIN.":e.message||"Αποτυχία επαναφοράς.");}}
function csvEscape(v){return `"${String(v??"").replace(/"/g,'""')}"`;}
function exportCsv(){const {s}=activeObjects();if(!s)return;const fields=s.fields.slice().sort((a,b)=>a.order-b.order);const rows=[["Α/Α","Α.Μ.","Επώνυμο","Όνομα","Πατέρας","Μητέρα",...fields.map(f=>f.name),"Παρατηρήσεις","Άλλο"]];studentsForContext().forEach(st=>rows.push([st.number,st.am,st.surname,st.name,st.father,st.mother,...fields.map(f=>st.grades?.[f.id]??""),st.notes,st.other]));const csv="\uFEFF"+rows.map(r=>r.map(csvEscape).join(";")).join("\r\n");downloadBlob(new Blob([csv],{type:"text/csv;charset=utf-8"}),`vathmologia-${new Date().toISOString().slice(0,10)}.csv`);}
async function changePin(e){e.preventDefault();showError("pinError","");const old=$("oldPin").value,np=$("newPin").value;if(np!==$("newPinConfirm").value){showError("pinError","Τα νέα PIN δεν ταιριάζουν.");return;}if(!/^\d{6,32}$/.test(np)){showError("pinError","Το νέο PIN πρέπει να έχει 6–32 ψηφία.");return;}const meta=await dbGet(META_KEY);try{const oldKey=await deriveKey(old,b64ToBytes(meta.salt));await decryptObject(meta.check,oldKey);const salt=crypto.getRandomValues(new Uint8Array(16));const newKey=await deriveKey(np,salt);const data=await encryptObject(state,newKey);const check=await encryptObject({ok:"gradebook"},newKey);await dbPut(META_KEY,{salt:bytesToB64(salt),check});await dbPut("data",data);cryptoKey=newKey;$("pinDialog").close();$("pinForm").reset();notify("Το PIN άλλαξε επιτυχώς.");}catch{showError("pinError","Το τρέχον PIN δεν είναι σωστό.");}}
function bindEvents(){
 $("yearSelect").addEventListener("change",async e=>{state.activeYear=e.target.value;const {y}=activeObjects();state.activeClass=y?.classes[0]?.id||null;state.activeSubject=y?.classes[0]?.subjects[0]?.id||null;await save();renderAll();});
 $("classSelect").addEventListener("change",async e=>{state.activeClass=e.target.value;const {c}=activeObjects();state.activeSubject=c?.subjects[0]?.id||null;await save();renderAll();});
 $("subjectSelect").addEventListener("change",async e=>{state.activeSubject=e.target.value;await save();renderAll();});
 $("addYear").onclick=addYear;$("addClass").onclick=addClass;$("addSubject").onclick=addSubject;$("addStudent").onclick=()=>openStudent();$("addGradeField").onclick=addField;$("restoreFields").onclick=restoreFields;
 $("studentSearch").addEventListener("input",renderStudents);$("studentForm").addEventListener("submit",saveStudent);$("pinForm").addEventListener("submit",changePin);
 $("studentList").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]");const grades=e.target.closest("[data-grades]");if(edit)openStudent(edit.dataset.edit);else if(grades)openGrades(grades.dataset.grades);});
 $("fieldList").addEventListener("click",e=>{const ren=e.target.closest("[data-rename-field]");const del=e.target.closest("[data-delete-field]");if(ren)renameField(ren.dataset.renameField);if(del)deleteField(del.dataset.deleteField);});
 $("gradesEditor").addEventListener("change",e=>{if(e.target.matches("[data-grade]"))saveGradeInput(e.target);});
 $("gradesEditor").addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches("[data-grade]")){e.preventDefault();e.target.blur();}});
 document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>$(b.dataset.close).close()));
 $("lockNow").onclick=lockApp;$("exportBackup").onclick=exportBackup;$("importBackup").onclick=()=>$("backupFile").click();$("backupFile").onchange=e=>{if(e.target.files[0])importBackup(e.target.files[0]);e.target.value="";};$("exportCsv").onclick=exportCsv;$("editPin").onclick=()=>$("pinDialog").showModal();
 document.addEventListener("visibilitychange",()=>{if(document.hidden&&cryptoKey)setTimeout(()=>{if(document.hidden)lockApp();},60000);});
}
(async()=>{try{await setupOrUnlock();bindEvents();if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(console.warn);}catch(e){console.error(e);$("lockHelp").textContent="Αδυναμία αρχικοποίησης. Άνοιξε την εφαρμογή από σύγχρονο browser με HTTPS.";}})();
