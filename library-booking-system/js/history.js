let bookings = JSON.parse(localStorage.getItem("bookings")) || []

let table = document.getElementById("bookingTable")

bookings.forEach(b => {

let row = table.insertRow()

row.insertCell(0).innerText = b.name
row.insertCell(1).innerText = b.room
row.insertCell(2).innerText = b.date

})