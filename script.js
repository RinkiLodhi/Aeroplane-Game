let skyArea = document.getElementById("skyArea")
let plane = document.getElementById("plane")
let scoreText = document.getElementById("score")
let gameOverText = document.getElementById("gameOver")

let planeX = 120
let planeY = 300
let score = 0
let gameRunning = true

/* BACKGROUND IMAGES */

let backgrounds = [
"1.jpg",
"2.jpg",
"3.jpg",
"4.jpg"
]

let bgIndex = 0

function changeBackground(){

skyArea.style.backgroundImage =
"url(" + backgrounds[bgIndex] + ")"

bgIndex++

if(bgIndex >= backgrounds.length){
bgIndex = 0
}

}

setInterval(changeBackground,5000)

changeBackground()

/* KEYBOARD CONTROL */

document.addEventListener("keydown",function(e){

if(!gameRunning) return

if(e.key==="ArrowUp") planeY -= 30
if(e.key==="ArrowDown") planeY += 30
if(e.key==="ArrowLeft") planeX -= 30
if(e.key==="ArrowRight") planeX += 30

plane.style.top = planeY + "px"
plane.style.left = planeX + "px"

})

/* CREATE BUBBLE */

function createBubble(){

if(!gameRunning) return

let bubble = document.createElement("div")
bubble.classList.add("bubble")

let number = Math.floor(Math.random()*151) - 50

bubble.innerText = number

bubble.style.top = Math.random()*500 + "px"
bubble.style.left = window.innerWidth + "px"

skyArea.appendChild(bubble)

let bubbleX = window.innerWidth

let move = setInterval(function(){

bubbleX -= 5
bubble.style.left = bubbleX + "px"

let planeRect = plane.getBoundingClientRect()
let bubbleRect = bubble.getBoundingClientRect()

if(
bubbleRect.left < planeRect.right &&
bubbleRect.right > planeRect.left &&
bubbleRect.top < planeRect.bottom &&
bubbleRect.bottom > planeRect.top
){

score += number
scoreText.innerText = "Score: " + score

bubble.remove()
clearInterval(move)

}

if(bubbleX < -100){
bubble.remove()
clearInterval(move)
}

if(planeY > window.innerHeight * 0.85 - 80){
gameOver()
}

},30)

}

function gameOver(){

gameRunning = false
gameOverText.style.display="block"

}

setInterval(createBubble,2000)