const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const questionScreen = document.getElementById("question-screen");
const loveScreen = document.getElementById("love-screen");

yesBtn.addEventListener("click", () => {

questionScreen.classList.remove("active");

setTimeout(() => {

loveScreen.classList.add("active");

},500);

});

function moveButton(){

const maxX = window.innerWidth - 150;
const maxY = window.innerHeight - 100;

const randomX = Math.random() * maxX;
const randomY = Math.random() * maxY;

noBtn.style.position = "fixed";
noBtn.style.left = randomX + "px";
noBtn.style.top = randomY + "px";

}

noBtn.addEventListener("mouseenter", moveButton);

function createHeart(){

const heart = document.createElement("div");

heart.classList.add("heart");

heart.innerHTML = "❤️";

heart.style.left = Math.random() * 100 + "vw";

heart.style.fontSize =
(Math.random() * 20 + 15) + "px";

document.body.appendChild(heart);

setTimeout(() => {

heart.remove();

},8000);

}

setInterval(createHeart,300);
