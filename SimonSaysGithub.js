let gameSeq = []
let userSeq = []
let highScore = 0
let button = ["pink","orange","teal","blue"]

let started = false;
let level = 0;

let hed2 = document.querySelector("h2")
document.addEventListener("keypress",function() {
    if(started==false){
        console.log("clicked")
        started = true;
        levell()
    }
})

function btnflash(btn){
    btn.classList.add("flash")
    setTimeout(function(){
        btn.classList.remove("flash")
    }, 100);
}

function userFlash(btns){
    btns.classList.add("userFlash")
    setTimeout(function(){
        btns.classList.remove("userFlash")
    }, 100)
}

function levell(){
    level++;
    hed2.innerText = `Level ${level}`
    userSeq=[]

    let randIndx = Math.floor(Math.random()*4)
    let randColor = button[randIndx]
    let randBtn = document.querySelector(`.${randColor}`)
    gameSeq.push(randColor)
    console.log(gameSeq)

    btnflash(randBtn)
}

function checkAns(indx){
    if(userSeq[indx]==gameSeq[indx]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levell,250)
        }
    }
    else{
        let score = level - 1
        highScore = Math.max(highScore,score);
        hed2.innerHTML = `Game Over! at level <b>${level}</b> </br> </b>Highest Score = ${highScore}</b> </br> press any key to restart the game`
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150)
        reset()
    }
}

function BtnPress(){
    let btn = this
    userFlash(btn)
    let userColor = btn.getAttribute("id")
    console.log(userColor)
    userSeq.push(userColor)

    checkAns(userSeq.length-1)
}

let AllBtns = document.querySelectorAll(".btn");
for(btn of AllBtns){
    btn.addEventListener("click",BtnPress)
}

function reset(){
    started=false;
    gameSeq=[]
    userSeq=[]
    level =0;
}
