let gameSeg = [];
let userSeg = [];
let btns = ['yellow', 'red', 'purple', 'green'];
let started = false;
let level = 0;
let highScore = 0;
let h3 = document.querySelector('#highScore');

let h2 = document.querySelector('h2');

document.addEventListener('keypress', function() {
    if (started == false) {
        console.log('game is started');
        started = true;

        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add('flash');
    setTimeout(function() {
        btn.classList.remove('flash');
    }, 1000);
}

function userFlash(btn) {
    btn.classList.add('userflash');
    setTimeout(function() {
        btn.classList.remove('userflash');
    }, 1000);
}




function levelUp() {
    userSeg = [];
    level++;
    h2.innerText = `level ${level}`;
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randbtn = document.querySelector(`.${randColor}`);
    gameSeg.push(randColor);
    console.log(gameSeg);
    gameFlash(randbtn);
}

function checkAns(idx) {


    if (userSeg[idx] === gameSeg[idx]) {
        if (userSeg.length == gameSeg.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        if (level > highScore) {
            highScore = level;
            h3.innerText = `highScore: ${highScore}`;
        }
        h2.innerHTML = `Game Over! <b>score</b> ${level}<br> press any key to restart<br> `;
        // document.querySelector('body').style.backgroundColor = 'red';
        // setTimeout(function() {
        //     document.querySelector('body').style.backgroundColor = 'white';

        // }, 150);
        // Add animation class
        document.body.classList.add('game-over');
        setTimeout(() => {
            document.body.classList.remove('game-over');
        }, 500);

        reset();

    }


}





function btnPress() {
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute('id');
    userSeg.push(userColor);

    checkAns(userSeg.length - 1);

}

let allBtns = document.querySelectorAll('.btn');

for (btn of allBtns) {
    btn.addEventListener('click', btnPress);
}

function reset() {
    started = false;
    gameSeg = [];
    userSeg = [];
    level = 0;
}