
let score = JSON.parse(localStorage.getItem('score')) || {
        wins: 0,
        losses: 0,
        ties: 0
    }

    update();
/*
if (score ===null) {
    score = {
        wins: 0,
        losses: 0,
        ties: 0
    }
}
    */

function playGame(playerMove) {
    const computerMove = pickComputerMove();

    let result = '';

    if (playerMove === 'Scissors') {
        if (computerMove === 'Rock') {
            result = 'you lose.';
        } else if(computerMove === 'Paper') {
            result = 'you win.';
        } else {
            result = 'Tie.';
        }
    } else if (playerMove === 'Paper'){
        if (computerMove === 'Rock') {
            result = 'you win.';
        } else if(computerMove === 'Paper') {
            result = 'Tie.';
        } else {
            result = 'you lose.';
        }
    } else  {
        if (computerMove === 'Rock') {
            result = 'Tie.';
        } else if(computerMove === 'Paper') {
            result = 'you lose.';
        } else {
            result = 'you win.';
        }

    }

    if (result === 'you win.') {
        score.wins += 1;
    } else if ( result === 'you lose.') {
        score.losses += 1;
    } else if (result === 'Tie.') {
        score.ties += 1
    }

    localStorage.setItem('score' , JSON.stringify(score));

    update();

    document.querySelector('.js-result').innerHTML = result;


    document.querySelector('.js-move').innerHTML = `you 
        <img src="images/${playerMove}-emoji.png" class="move-icon">
        <img src="images/${computerMove}-emoji.png" class="move-icon"> computer`

    
}

function update() {
    document.querySelector('.js-score').innerHTML = `Wins : ${score.wins}, losses : ${score.losses}, ties : ${score.ties}`;
}

function pickComputerMove() {
    const randomNumber = Math.random();
    let computerMove = '';

    if(randomNumber >= 0 && randomNumber < 1/3) {
        computerMove = 'Rock';
    } else if (randomNumber >= 1/3 && randomNumber < 2/3) {
        computerMove = 'Paper';
    } else {
        computerMove = 'Scissors';
    }
    return computerMove;
}