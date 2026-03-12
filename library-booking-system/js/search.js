let resources = [

{name:"Study Room A", type:"room", capacity:4},
{name:"Study Room B", type:"room", capacity:8},
{name:"Projector", type:"equipment", capacity:1},
{name:"Whiteboard", type:"equipment", capacity:1},
{name:"Database Book", type:"book", capacity:1}

]

function filterResources(){

let type = document.getElementById("typeFilter").value

let results = resources.filter(r => r.type === type)

let list = document.getElementById("results")

list.innerHTML = ""

results.forEach(r => {

let item = document.createElement("li")

item.innerText = r.name + " (capacity " + r.capacity + ")"

list.appendChild(item)

})

}