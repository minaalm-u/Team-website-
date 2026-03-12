let user = localStorage.getItem("libraryUser")

if(user){
document.getElementById("welcomeUser").innerText = "Welcome " + user
}