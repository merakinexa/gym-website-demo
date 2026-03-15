/*import { auth } from "./firebase.js"
import { signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js"

import { db } from "./firebase.js"
import {
collection,
getDocs,
doc,
updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js"


// logout
document.getElementById("logoutBtn").addEventListener("click",()=>{

signOut(auth).then(()=>{
window.location.href="login.html"
})

})


// load pending payments
async function loadPendingPayments(){

const querySnapshot = await getDocs(collection(db,"users"))

const container = document.getElementById("paymentList")

container.innerHTML=""

querySnapshot.forEach((docSnap)=>{

const data = docSnap.data()

if(data.paymentPending){

container.innerHTML += `

<div class="payment-card">

<div>
<h4>${data.name}</h4>
<p>Plan : ${data.plan}</p>
<a href="${data.paymentScreenshot}" target="_blank">View Screenshot</a>
</div>

<div>
<button class="approve" onclick="approvePayment('${docSnap.id}')">Approve</button>
<button class="reject" onclick="rejectPayment('${docSnap.id}')">Reject</button>
</div>

</div>

`

}

})

}

loadPendingPayments()


// approve payment
window.approvePayment = async(uid)=>{

const userRef = doc(db,"users",uid)

await updateDoc(userRef,{
membershipStatus:"active",
membershipDays:30,
membershipStart: Date.now(),
paymentPending:false
})

alert("Membership Activated")

loadPendingPayments()

}


// reject payment
window.rejectPayment = async(uid)=>{

const userRef = doc(db,"users",uid)

await updateDoc(userRef,{

paymentPending:false

})

alert("Payment Rejected")

loadPendingPayments()

}

async function loadStats(){

const querySnapshot = await getDocs(collection(db,"users"))

let totalUsers = 0
let activeMembers = 0
let pendingPayments = 0
let revenue = 0

querySnapshot.forEach((docSnap)=>{

const data = docSnap.data()

totalUsers++

if(data.membershipStatus === "active"){

activeMembers++

if(data.price){
revenue += Number(data.price)
}

}

if(data.paymentPending){
pendingPayments++
}

})

document.getElementById("totalMembers").innerText = totalUsers
document.getElementById("activeMembers").innerText = activeMembers
document.getElementById("pendingPayments").innerText = pendingPayments
document.getElementById("revenue").innerText = "₹" + revenue

}

loadStats()

const menuBtn = document.getElementById("menuBtn")
const sidebar = document.getElementById("sidebar")

menuBtn.onclick = () => {

sidebar.classList.toggle("active")

}

const links = document.querySelectorAll(".sidebar a")

links.forEach(link => {
  link.onclick = () => {
    sidebar.classList.remove("active")
  }
})*/

// Sidebar toggle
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


// Logout button
const logoutBtn = document.getElementById('logoutBtn');
logoutBtn.addEventListener('click', ()=>{
    alert("Admin Logged Out");
});

// Dummy data for demo
const membersData = [
    {name:"John", active:true, paymentPending:false, paidAmount:1000, pendingAmount:0},
    {name:"Mary", active:false, paymentPending:true, paidAmount:500, pendingAmount:500},
    {name:"Alex", active:true, paymentPending:true, paidAmount:800, pendingAmount:200},
    {name:"Sara", active:true, paymentPending:false, paidAmount:1200, pendingAmount:0}
];

// Populate overview cards
document.getElementById('totalMembers').textContent = membersData.length;
document.getElementById('activeMembers').textContent = membersData.filter(m=>m.active).length;
document.getElementById('pendingPayments').textContent = membersData.filter(m=>m.paymentPending).length;
document.getElementById('revenue').textContent = `₹${membersData.reduce((sum,m)=>sum+m.paidAmount,0)}`;

// Populate members list
const membersList = document.getElementById('membersList');
membersList.innerHTML = '';
membersData.forEach(m=>{
    membersList.innerHTML += `<p>${m.name} - ${m.active? 'Active':'Inactive'}</p>`;
});

// Populate pending payments
const paymentList = document.getElementById('paymentList');
paymentList.innerHTML = '';
membersData.forEach(m=>{
    if(m.paymentPending){
        paymentList.innerHTML += `<p>${m.name} - ₹${m.pendingAmount}</p>`;
    }
});



