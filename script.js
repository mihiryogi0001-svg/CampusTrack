let students = JSON.parse(localStorage.getItem('ct_students')||'[]');
let assigns = JSON.parse(localStorage.getItem('ct_assigns')||'[]');
function save(){localStorage.setItem('ct_students',JSON.stringify(students));localStorage.setItem('ct_assigns',JSON.stringify(assigns));render();}
function addStudent(){let n=document.getElementById('sName').value;let r=document.getElementById('sRoll').value;let s=document.getElementById('sSem').value;if(!n||!r){alert('Name aur Roll No bharo');return;}students.push({name:n,roll:r,sem:s,present:0,total:0});save();}
function addAssignment(){let t=document.getElementById('aTitle').value;let sb=document.getElementById('aSub').value;let d=document.getElementById('aDate').value;if(!t){alert('Title bharo');return;}assigns.push({title:t,sub:sb,date:d,done:false});save();}
function render(){document.getElementById('total').innerText=students.length;document.getElementById('pending').innerText=assigns.filter(a=>!a.done).length;
document.getElementById('list').innerHTML=students.map((st,i)=>`<div class="row"><span>${st.name} (${st.roll}) - ${st.sem} | Present: ${st.present}/${st.total}</span><span><button onclick="mark(${i},1)">Present</button> <button onclick="mark(${i},0)">Absent</button></span></div>`).join('')||'Koi student nahi hai';
document.getElementById('alist').innerHTML=assigns.map((a,i)=>`<div class="row"><span>${a.title} - ${a.sub} - ${a.date}</span><button onclick="assigns[${i}].done=!assigns[${i}].done;save()">${a.done?'Done':'Pending'}</button></div>`).join('');}
function mark(i,p){students[i].total++;if(p)students[i].present++;save();}
render();