userScore = 0;
let compScore = 0;
let winningScore = 5;

const choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#computer-score");




const setScoreButton = document.querySelector("button");
setScoreButton.addEventListener("click", setWinningScore);

function setWinningScore() {
    const input = document.querySelector("#winningScoreInput");
    const newWinningScore = parseInt(input.value);
    if (newWinningScore > 0) {
        winningScore= newWinningScore;
         msg.innerText =`Winning Score set to ${winningScore}. Play the Game!`;
         msg.style.backgroundColor="Yellow";
        
        
    } else {
        alert("Please Enter a Valid Score");
    }
}

function resetGame() {
    userScore = 0;
    compScore = 0;

    userScorePara.innerText = userScore;
    compScorePara.innerText = compScore;
    msg.innerText = "Game Reset! Let's play again!";
    msg.style.backgroundColor = "black";
    enableChoices();
}

function disableChoices() {
    choices.forEach(choice => choice.removeEventListener("click", handleChoiceClick));
}

function enableChoices() {
    choices.forEach(choice => choice.addEventListener("click", handleChoiceClick));
}

function handleChoiceClick(event) {
    const userChoice = event.currentTarget.getAttribute("id");
    playGame(userChoice);
}

const genCompChoice = () => {
    const options = ["Rock", "Paper", "Scissors"];
    const randidx = Math.floor(Math.random() * 3);
    return options[randidx];
};

const drawGame = () => {
    msg.innerText = "Game Draw! Try Again";
    
    msg.style.backgroundColor="gray";

};

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.style.transform="scale(1.2)";
        setTimeout(()=>{
            userScorePara.style.transform="scale(1)";
        },500);

        
        userScorePara.innerText = userScore;
        msg.innerText =`Congratulations! You Win, Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
        if (userScore >= winningScore) {
            msg.innerText = "You Won the Game!";
            disableChoices();
            return;
        }}
    
    
    else {
        compScore++;
        compScorePara.style.transform="scale(1.2)";
        setTimeout(() =>{
                            userScorePara.style.transform ="scale(1)";
        },500);

        compScorePara.innerText = compScore;
        msg.innerText =`You Lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";

        
     
    

        if (compScore >= winningScore) {
            msg.innerText = "Computer Won the Game!";
            disableChoices();
            return;
        }
    }
};

const playGame = (userChoice) => {
    const compChoice = genCompChoice();
    if (userChoice === compChoice) {
        drawGame();
    } else {
        
        const winCondititons={
            Rock:"Scissors",
            Paper:"Rock",
            Scissors:"Paper"
        };
        const userWin =winCondititons[userChoice] === compChoice;
        showWinner(userWin, userChoice, compChoice);
    }
};



enableChoices();
