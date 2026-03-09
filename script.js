let ball = document.getElementById("ball");
let basket = document.getElementById("basket");
let score = document.getElementById("score");

let ballTop = 0;
let ballLeft = 200;
let basketLeft = 160;
let gameScore = 0;

document.addEventListener("keydown", moveBasket);

function moveBasket(e){

if(e.key === "ArrowLeft"){
basketLeft -= 20;
}

if(e.key === "ArrowRight"){
basketLeft += 20;
}

basket.style.left = basketLeft + "px";
}

function dropBall(){

ballTop += 5;
ball.style.top = ballTop + "px";

let ballRect = ball.getBoundingClientRect();
let basketRect = basket.getBoundingClientRect();

if(
ballRect.bottom >= basketRect.top &&
ballRect.left < basketRect.right &&
ballRect.right > basketRect.left
){
gameScore++;
score.innerText = gameScore;

ballTop = 0;
ballLeft = Math.random() * 350;
ball.style.left = ballLeft + "px";
}

if(ballTop > 480){
ballTop = 0;
ballLeft = Math.random() * 350;
ball.style.left = ballLeft + "px";
}

}

setInterval(dropBall,20);