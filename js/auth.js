// auth.js

import { auth , db } from "./firebase.js"

import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js"

import {
doc,
setDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js"

/* ================= LOGIN ================= */

const loginForm = document.getElementById("loginForm")

if(loginForm){

loginForm.addEventListener("submit",(e)=>{

e.preventDefault()

const email = document.getElementById("email").value.trim()
const password = document.getElementById("password").value.trim()

signInWithEmailAndPassword(auth,email,password)

.then((userCredential)=>{

const user = userCredential.user

console.log("Logged in:",user.email)

// ADMIN LOGIN
if(user.email === "admin@gmail.com"){

localStorage.setItem("role","admin")
window.location.href="admin.html"

}

// USER LOGIN
else{

localStorage.setItem("role","user")
window.location.href="dashboard.html"

}

})

.catch((error)=>{

alert(error.message)

})

})

}



/* ================= SIGNUP ================= */

console.log("DB:",db)
const signupForm = document.getElementById("signupForm")

if(signupForm){

signupForm.addEventListener("submit", async (e)=>{

e.preventDefault()

const name = document.getElementById("name").value
const email = document.getElementById("email").value
const phone = document.getElementById("phone").value
const age = document.getElementById("age").value
const gender = document.getElementById("gender").value
const goal = document.getElementById("goal").value
const password = document.getElementById("password").value

try{

const userCredential = await createUserWithEmailAndPassword(auth,email,password)

const user = userCredential.user

await setDoc(doc(db,"users",user.uid),{

name:name,
email:email,
phone:phone,
age:age,
gender:gender,
goal:goal

})

alert("Account created successfully")

window.location.href="login.html"

}

catch(error){

alert(error.message)

}

})

}

