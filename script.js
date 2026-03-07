function login(){

let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

if(email=="admin@classroom.com" && password=="1234"){

document.getElementById("loginPage").classList.add("hidden");
document.getElementById("dashboard").classList.remove("hidden");

}

else{

document.getElementById("error").innerText="Invalid Login";

}

}

function logout(){

document.getElementById("dashboard").classList.add("hidden");
document.getElementById("loginPage").classList.remove("hidden");

}

function showPage(page){

let pages=document.querySelectorAll(".page");

pages.forEach(p=>{
p.classList.add("hidden")
})

document.getElementById(page).classList.remove("hidden")

}