const squares = document.querySelectorAll(".square");
const mole = document.querySelector(".mole");
const score = document.querySelector("#score");
const timeLeft = document.querySelector("#time-left");

let hitPosition;
let timeId = null;
let result = 0;
let currentTime = 60;

function randomSquare() {
    squares.forEach((square) => {
        square.classList.remove("mole"); // 그림 지우기
    });
    let randomSquare = squares[Math.floor(Math.random()*9)]; // 랜덤으로 나타내기, 그림이 9장이니까 *9
    randomSquare.classList.add("mole");
    hitPosition = randomSquare.id;
}

squares.forEach((square) => {
    square.addEventListener("click", () => {
        if(square.id == hitPosition) {
            result++;
            score.textContent = result;
            hitPosition = null;
        }
    })
})

function moveMole() {
    timeId = setInterval(randomSquare,500);
}
// 0.5초 마다 랜덤으로 부름

moveMole();

function countDown() {
    currentTime--;
    timeLeft.textContent = currentTime;
    if(currentTime == 0) {
        clearInterval(countDownTimeId);
        clearInterval(timeId);
        alert(" Game Over! Your final score is " + result);
    }
}



let countDownTimeId = setInterval(countDown, 1000);