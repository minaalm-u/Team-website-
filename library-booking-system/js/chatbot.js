function sendMessage(){

let input = document.getElementById("chatInput").value
let chat = document.getElementById("chatMessages")

if(input === ""){
return
}

/* show user message */

let userMessage = document.createElement("p")
userMessage.innerHTML = "<b>You:</b> " + input
chat.appendChild(userMessage)

/* bot response */

let response = ""

if(input.toLowerCase().includes("room")){
response = "You can book study rooms from the search page."
}

else if(input.toLowerCase().includes("book")){
response = "Books can be searched in the resource section."
}

else if(input.toLowerCase().includes("hello")){
response = "Hello! How can I help you today?"
}

else{
response = "Try asking about rooms, bookings, or library services."
}

/* show bot message */

let botMessage = document.createElement("p")
botMessage.innerHTML = "<b>Bot:</b> " + response
chat.appendChild(botMessage)

/* clear input */

document.getElementById("chatInput").value = ""

}