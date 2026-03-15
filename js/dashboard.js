import { auth, db } from "../js/firebase.js"

import {
doc,
getDoc,
updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js"

import {
onAuthStateChanged,
signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js"


const nameEl = document.getElementById("name")
const emailEl = document.getElementById("email")
const goalEl = document.getElementById("goal")

const statusDiv = document.getElementById("membershipStatus")
const daysText = document.getElementById("daysLeft")

const logoutBtn = document.getElementById("logoutBtn")

const menuBtn = document.getElementById("menuBtn")
const sidebar = document.getElementById("sidebar")


/* =====================
   AUTH CHECK + DATA LOAD
===================== */

onAuthStateChanged(auth, async (user)=>{

if(!user){
window.location.href="login.html"
return
}

try{

const userRef = doc(db,"users",user.uid)

const snap = await getDoc(userRef)

if(!snap.exists()){
console.log("User data not found")
return
}

const data = snap.data()


/* USER INFO */

nameEl.innerText = data.name || "-"
emailEl.innerText = data.email || "-"
goalEl.innerText = data.goal || "-"



/* MEMBERSHIP STATUS */

if(data.membershipStatus === "pending"){
statusText.innerText = "Payment Pending Approval"
}

else if(data.membershipStatus === "active"){

const start = data.membershipStart
const days = data.membershipDays || 0

const end = start + (days * 86400000)

const now = Date.now()

const daysLeft = Math.floor((end - now)/86400000)


if(daysLeft <= 0){

statusDiv.innerHTML =
`<span class="badge expired">Membership Expired</span>`

daysText.innerText = "0 days remaining"

await updateDoc(userRef,{
membershipStatus:"expired"
})

}

else{

statusDiv.innerHTML =
`<span class="badge active">Membership Active</span>`

daysText.innerText =
daysLeft + " days remaining"

}

}


else{

statusDiv.innerHTML =
`<span class="badge none">No Membership</span>`

daysText.innerText =
"Buy a membership plan"

}

}

catch(err){

console.log(err)

}

})



/* =====================
   SIDEBAR TOGGLE
===================== */

if(menuBtn){

menuBtn.onclick = () => {

sidebar.classList.toggle("active")

}

}

const links = document.querySelectorAll(".sidebar a")

links.forEach(link => {

link.onclick = () => {

sidebar.classList.remove("active")

}

})



/* =====================
   LOGOUT
===================== */

if(logoutBtn){

logoutBtn.addEventListener("click",()=>{

signOut(auth)
.then(()=>{

localStorage.clear()

window.location.href="login.html"

})

.catch((err)=>{
console.log(err)
})

})

}