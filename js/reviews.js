import { db } from "./firebase.js"

import { collection, addDoc, getDocs }

from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js"

window.addReview = async function(){

let name = document.getElementById("name").value

let review = document.getElementById("review").value

await addDoc(collection(db,"reviews"),{

name:name,

review:review

})

alert("Review added")

loadReviews()

}

async function loadReviews(){

let container = document.getElementById("reviewContainer")

container.innerHTML=""

const querySnapshot = await getDocs(collection(db,"reviews"))

querySnapshot.forEach((doc)=>{

container.innerHTML += `

<div class="card">

<h3>${doc.data().name}</h3>

<p>${doc.data().review}</p>

</div>

`

})

}

loadReviews()

collection(db,"reviews")