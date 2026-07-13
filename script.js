let people=JSON.parse(localStorage.getItem("people"))||[
"최미숙","공두혁(최정인)","홍창성","최정성","정서윤","정송화","양필승","최보윤"
];

function savePeople(){localStorage.setItem("people",JSON.stringify(people));}

function renderPeople(){
const list=document.getElementById("personList");
list.innerHTML="";
people.forEach((p,i)=>{
list.innerHTML+=`<div class="person">${p}<button onclick="delPerson(${i})">삭제</button></div>`;
});
updateSelects();
savePeople();
}

function addPerson(){
let v=document.getElementById("newPerson").value.trim();
if(!v)return;
people.push(v);
document.getElementById("newPerson").value="";
renderPeople();
}
function delPerson(i){
if(confirm("삭제하시겠습니까?")){
people.splice(i,1);
renderPeople();
}
}
function updateSelects(){
document.querySelectorAll(".personSelect").forEach(s=>{
let cur=s.value;
s.innerHTML="";
people.forEach(p=>s.innerHTML+=`<option>${p}</option>`);
if(people.includes(cur))s.value=cur;
});
}
function addRow(){
let t=document.getElementById("table");
let r=t.insertRow();
let opts=people.map(p=>`<option>${p}</option>`).join("");
r.innerHTML=`
<td><input type="date"></td>
<td><input type="time"></td>
<td><input type="date"></td>
<td><input type="time"></td>
<td><select class="personSelect">${opts}</select></td>
<td><input placeholder="메모"></td>
<td><button onclick="this.closest('tr').remove()">삭제</button></td>`;
}
renderPeople();
addRow();
