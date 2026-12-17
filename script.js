let students = JSON.parse(localStorage.getItem('ct_students')||'[]');
let assigns = JSON.parse(localStorage.getItem('ct_assigns')||'[]');
let notes = JSON.parse(localStorage.getItem('ct_notes')||'[]');
let today = new Date().toISOString().split('T')[0];
document.addEventListener('DOMContentLoaded',()=>{let d=document.getElementById('assignDate'); if(d) d.value=today; render();});
function showToast(msg){let t=document.getElementById('toast'); t.textContent=msg; t.style.display='block'; setTimeout(()=>t.style.display='none',2000);}
function save(){localStorage.setItem('ct_students',JSON.stringify(students)); localStorage.setItem('ct_assigns',JSON.stringify(assigns)); localStorage.setItem('ct_notes',JSON.stringify(notes)); render();}
function showTab(id,btn){document.querySelectorAll('.tab').forEach(e=>e.classList.remove('active')); document.getElementById(id).classList.add('active'); document.querySelectorAll('.nav').forEach(e=>e.classList.remove('active')); btn.classList.add('active');}
function addStudent(){let n=document.getElementById('studentName').value.trim(); let c=document.getElementById('studentClass').value; if(!n){alert('Pehle student ka naam likho'); return;} students.push({name:n,cls:c,present:0,absent:0}); document.getElementById('studentName').value=''; save(); showToast('Student add ho gaya');}
function deleteStudent(i){if(confirm('Is student ko delete kare?')){students.splice(i,1); save(); showToast('Student hat gaya');}}
function mark(i,type){if(type=='p') students[i].present++; else students[i].absent++; save();}
function addAssignment(){let t=document.getElementById('assignTitle').value.trim(); let s=document.getElementById('assignSubject').value; let d=document.getElementById('assignDate').value; if(!t){alert('Assignment ka naam likho'); return;} if(!d){alert('Calendar se tarikh chuno'); return;} assigns.push({title:t,subject:s,date:d,done:false}); document.getElementById('assignTitle').value=''; save(); showToast('Assignment add ho gaya');}
function toggleAssign(i){assigns[i].done=!assigns[i].done; save();}
function deleteAssign(i){if(confirm('Is assignment ko delete kare?')){assigns.splice(i,1); save(); showToast('Assignment hat gaya');}}
function addNote(){let t=document.getElementById('noteText').value.trim(); if(!t) return; notes.push(t); document.getElementById('noteText').value=''; save();}
function fmt(d){let p=d.split('-'); return p[2]+'/'+p[1]+'/'+p[0];}
function render(){
  let total=0, pres=0, ab=0;
  students.forEach(s=>{total++; pres+=s.present; ab+=s.absent;});
  let per=(pres+ab)>0?Math.round(pres/(pres+ab)*100):0;
  document.getElementById('totalStudents').textContent=students.length;
  document.getElementById('attPer').textContent=per+'%';
  document.getElementById('pendingCount').textContent=assigns.filter(a=>!a.done).length;
  let list=document.getElementById('studentList');
  list.innerHTML = students.length? students.map((s,i)=>`<div class="row"><div><b>${s.name}</b><small>${s.cls} | Present: ${s.present} | Absent: ${s.absent}</small></div><div class="btns"><button class="small" onclick="mark(${i},'p')">Present</button><button class="small" onclick="mark(${i},'a')">Absent</button><button class="del" onclick="deleteStudent(${i})">Delete</button></div></div>`).join('') : '<p style="text-align:center;color:#666">Koi student nahi hai. Upar se pehla student add karo.</p>';
  document.getElementById('recentList').innerHTML = students.length? students.slice(-3).reverse().map(s=>`<div class="row"><b>${s.name}</b><small>${s.cls}</small></div>`).join('') : '<p style="text-align:center;color:#666">Koi student nahi hai.</p>';
  document.getElementById('assignList').innerHTML = assigns.length? assigns.map((a,i)=>`<div class="row"><div><b>${a.title}</b><small>${a.subject} | Jama karne ki tarikh: ${fmt(a.date)}</small></div><div class="btns"><button class="small ${a.done?'done':''}" onclick="toggleAssign(${i})">${a.done?'Done ✓':'Pending'}</button><button class="del" onclick="deleteAssign(${i})">Delete</button></div></div>`).join('') : '<p style="text-align:center;color:#666">Koi assignment nahi hai.</p>';
  document.getElementById('noteList').innerHTML = notes.length? notes.map(n=>`<div class="row"><span>${n}</span></div>`).join('') : '<p style="text-align:center;color:#666">Koi note nahi hai.</p>';
}
