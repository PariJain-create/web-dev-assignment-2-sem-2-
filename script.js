const apiKey = "YOUR_API_KEY"

const cityInput = document.getElementById("cityInput")
const searchBtn = document.getElementById("searchBtn")
const weatherResult = document.getElementById("weatherResult")
const historyList = document.getElementById("historyList")
const consoleLog = document.getElementById("consoleLog")

searchBtn.addEventListener("click", () => {
let city = cityInput.value
getWeather(city)
saveHistory(city)
})

async function getWeather(city){

log("Start Fetch")

try{

let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)

if(!response.ok){
throw new Error("City not found")
}

let data = await response.json()

weatherResult.innerHTML = `
<p>City: ${data.name}</p>
<p>Temperature: ${data.main.temp} °C</p>
<p>Weather: ${data.weather[0].main}</p>
`

log("Fetch Success")

}catch(error){

weatherResult.innerHTML = "Error: Invalid city or network problem"

log("Fetch Error")

}

log("End Fetch")

}

function saveHistory(city){

let history = JSON.parse(localStorage.getItem("cities")) || []

if(!history.includes(city)){
history.push(city)
localStorage.setItem("cities",JSON.stringify(history))
}

displayHistory()

}

function displayHistory(){

historyList.innerHTML=""

let history = JSON.parse(localStorage.getItem("cities")) || []

history.forEach(city=>{
let li = document.createElement("li")
li.textContent = city

li.addEventListener("click",()=>{
getWeather(city)
})

historyList.appendChild(li)

})

}

function log(message){
consoleLog.textContent += message + "\n"
console.log(message)
}

displayHistory()