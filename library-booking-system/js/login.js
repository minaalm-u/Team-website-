function login(){

let username = document.getElementById("username").value
let password = document.getElementById("password").value

if(username === "" || password === ""){
alert("Please enter username and password")
return
}

/* save user */

localStorage.setItem("libraryUser", username)

/* go to dashboard */

window.location.href = "dashboard.html"

}