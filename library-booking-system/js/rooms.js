let rooms=[
{name:"Room A",capacity:6},
{name:"Room B",capacity:4},
{name:"Room C",capacity:10}
]

let container=document.getElementById("rooms")

rooms.forEach(room=>{

let card=document.createElement("div")
card.className="card"

card.innerHTML=`
<h3>${room.name}</h3>
<p>Capacity: ${room.capacity}</p>
<button onclick="location.href='resource.html'">View</button>
`

container.appendChild(card)

})