let playerScore = 0;
let computerScore = 0;

const choices = ["Rock", "Paper", "Scissors"];

const emoji = {
    Rock: "🪨",
    Paper: "📄",
    Scissors: "✂️"
};

const result = document.getElementById("result");
const computerChoice = document.getElementById("computerChoice");
const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");

function playGame(playerChoice){

    const random = Math.floor(Math.random()*3);
    const computer = choices[random];

    computerChoice.innerHTML =
    `Computer Chose: <strong>${emoji[computer]} ${computer}</strong>`;

    if(playerChoice === computer){

        result.textContent = "🤝 It's a Draw!";
        result.style.color = "orange";

    }
    else if(
        (playerChoice==="Rock" && computer==="Scissors") ||
        (playerChoice==="Paper" && computer==="Rock") ||
        (playerChoice==="Scissors" && computer==="Paper")
    ){

        result.textContent = "🎉 You Win!";
        result.style.color = "green";
        playerScore++;

    }
    else{

        result.textContent = "😢 Computer Wins!";
        result.style.color = "red";
        computerScore++;

    }

    playerScoreText.textContent = playerScore;
    computerScoreText.textContent = computerScore;

}

document.getElementById("rock").addEventListener("click",function(){
    playGame("Rock");
});

document.getElementById("paper").addEventListener("click",function(){
    playGame("Paper");
});

document.getElementById("scissors").addEventListener("click",function(){
    playGame("Scissors");
});

document.getElementById("reset").addEventListener("click",function(){

    playerScore = 0;
    computerScore = 0;

    playerScoreText.textContent = 0;
    computerScoreText.textContent = 0;

    result.textContent = "Make your choice!";
    result.style.color = "black";

    computerChoice.textContent = "";

});