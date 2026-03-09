let issues=[]

async function loadIssues(){

document.getElementById("loader").style.display="block"

const res=await fetch(
"https://phi-lab-server.vercel.app/api/v1/lab/issues"
)

const data=await res.json()

issues=data.data

displayIssues(issues)

document.getElementById("loader").style.display="none"

}

loadIssues()


function displayIssues(list){

const container=document.getElementById("issuesContainer")

container.innerHTML=""

document.getElementById("issueCount").innerText=list.length

list.forEach(issue=>{

const card=document.createElement("div")

card.className="card"

if(issue.status==="open"){

card.style.borderTop="5px solid green"

}else{

card.style.borderTop="5px solid purple"

}

card.innerHTML=`

<h3>${issue.title}</h3>

<p>${issue.description}</p>

<p>Status: ${issue.status}</p>
<p>Author: ${issue.author}</p>
<p>Priority: ${issue.priority}</p>
<p>Label: ${issue.label}</p>
<p>${issue.createdAt}</p>

`

card.onclick=()=>showModal(issue.id)

container.appendChild(card)

})

}


function filterIssues(type,event){

document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"))

event.target.classList.add("active")

let filtered=issues

if(type==="open"){

filtered=issues.filter(i=>i.status==="open")

}

if(type==="closed"){

filtered=issues.filter(i=>i.status==="closed")

}

displayIssues(filtered)

}


async function showModal(id){

const res=await fetch(
`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`
)

const data=await res.json()

const issue=data.data

const modal=document.getElementById("modal")

const content=document.getElementById("modalContent")

content.innerHTML=`

<h2>${issue.title}</h2>

<p>${issue.description}</p>

<p>Author: ${issue.author}</p>
<p>Priority: ${issue.priority}</p>
<p>Label: ${issue.label}</p>
<p>${issue.createdAt}</p>

<button onclick="closeModal()">Close</button>

`

modal.style.display="flex"

}


function closeModal(){

document.getElementById("modal").style.display="none"

}