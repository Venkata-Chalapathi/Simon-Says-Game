// SIMON

let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "green", "yellow"];

let h2 = document.querySelector("h2");
let h3 = document.querySelector("h3");

let started = false;
let level = 0;
let highestScore = 0;

document.addEventListener("keypress" , function () {
    // console.log("Game Started...");
    if(started == false){
        console.log("game started");
        started = true;

        levelUp();
    }
})

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
};

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
};

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    if (level > highestScore) {
        highestScore = level;
        h3.innerText = `Highest Score = ${highestScore}`;
    }

    let randIdx = Math.floor(Math.random() * 3);
    let randColor = btns[randIdx];
    gameSeq.push(randColor);
    let randBtn = document.querySelector(`.${randColor}`);
    gameFlash(randBtn);
}

function checkAns(idx) {
    if(userSeq[idx] === gameSeq[idx]){
        // console.log("same");
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }

        h3.innerText = `Highest Score = ${idx}`;
    }else{
        h2.innerHTML = `Game Over! Your Score was <b>${level}</b> <br>Press any key to restart`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        reset();
    }
}

function btnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset() {
    level = 0;
    userSeq = [];
    gameSeq = [];
    started = false;
}