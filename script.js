let users = [
"Ali",
"Vali",
"Sardor",
"Jasmin",
"Aziza",
"Bekzod",
"Diyor"
]

let list = document.getElementById("list")
let search = document.getElementById("search")

function showUsers(arr){

list.innerHTML = ""

arr.forEach(user => {

let div = document.createElement("div")
div.className = "user"
div.textContent = user

list.appendChild(div)

})

}

showUsers(users)

search.addEventListener("input",function(){

let value = search.value.toLowerCase()

let filtered = users.filter(user =>
user.toLowerCase().includes(value)
)

showUsers(filtered)

})