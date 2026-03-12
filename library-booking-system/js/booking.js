function saveBooking(){

let name = document.getElementById("name").value
let email = document.getElementById("email").value
let room = document.getElementById("room").value
let date = document.getElementById("date").value

if(name === "" || email === "" || room === "" || date === ""){
alert("Please fill in all fields")
return
}

let booking = {name, email, room, date}

let bookings = JSON.parse(localStorage.getItem("bookings")) || []

bookings.push(booking)

localStorage.setItem("bookings", JSON.stringify(bookings))

alert("Booking confirmed!")

}