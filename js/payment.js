import { auth, db } from "./firebase.js"

import { 
onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js"

import { 
doc,
getDoc,
updateDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js"


let membershipStatus = "none"
let selectedPlan = null
let price = 0

// CHECK USER LOGIN
onAuthStateChanged(auth, async(user)=>{

if(!user){

window.location.href = "login.html"
return

}

try{

const snap = await getDoc(doc(db,"users",user.uid))

if(snap.exists()){

const data = snap.data()

membershipStatus = data.membershipStatus || "none"

}

}

catch(error){

console.log(error)

}

})



// BUY PLAN BUTTON
window.buyPlan = function(plan,amount){

if(membershipStatus === "active"){

alert("Your membership is already active")
return

}

if(membershipStatus === "pending"){

alert("Your payment is waiting for admin approval")
return

}

selectedPlan = plan
price = amount

document.getElementById("paymentBox").style.display = "block"

}



// SUBMIT PAYMENT
window.submitPayment = async function(){

const screenshot = document.getElementById("screenshot").files[0]

if(!screenshot){
alert("Please upload payment screenshot")
return
}

const user = auth.currentUser

if(!user){
alert("User not logged in")
return
}

const userRef = doc(db,"users",user.uid)

try{

// demo ke liye fake screenshot url
const screenshotUrl = "demo-payment-proof.png"

await updateDoc(userRef,{
plan: selectedPlan,
price: price,
paymentScreenshot: screenshotUrl,
membershipStatus: "pending"
})

alert("Payment submitted. Wait for admin approval")

location.reload()

}

catch(err){
console.log(err)
alert("Error submitting payment")
}

}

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
})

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