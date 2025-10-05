const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");
const rockBtn = document.getElementById("rock");
const btns = document.querySelectorAll(".game-btn")
const choices = document.getElementById("choices")
const display = document.getElementById("display");
const resetBtn = document.getElementById("reset-btn");
const game = document.getElementById("game");
const gameResult = document.getElementById("game-result");
const gameChoices = ["rock", "paper", "scissors"];
const player = document.getElementById("player");
const computer = document.getElementById("computer");
const scoreResult = document.getElementById("score-result");
const rules = document.getElementById("rules");
let score = 0;
let playerChoice;
let computerChoice;


function getChoice(btn){
    game.style.display = "none";
    choices.style.display = "flex";
    gameResult.style.display = "none";
    playerChoice = btn;
    player.innerHTML = `<div class="${btn} btn">
            <div class="game-btn" id="${btn}">
              <img src="images/icon-${btn}.svg" />
            </div>
          </div>`;
    getComputerChoice()
}
function getComputerChoice(){
    const gameChoicesIndex = Math.floor(Math.random() * gameChoices.length);
    computerChoice = gameChoices[gameChoicesIndex];
    game.style.display = "none";
    choices.style.display = "flex";
    gameResult.style.display = "none";
    computer.innerHTML = `<div class="${computerChoice} btn">
            <div class="game-btn" id="${computerChoice}">
                <img src="images/icon-${computerChoice}.svg" />
            </div>
            </div>`;
    showResult();
}
function showResult(){
    gameResult.style.display = "flex";
    if(playerChoice === computerChoice){
        display.innerText = "IT'S A TIE!";
    } else if((playerChoice === "rock" && computerChoice === "paper") || (playerChoice === "paper" && computerChoice === "scissors") || (playerChoice === "scissors" && computerChoice === "rock")){
        display.innerText = "YOU LOSE!";
    } else {
        display.innerText = "YOU WIN!";
        scoreResult.innerText ++;
    }
}
btns.forEach(btn => {
    btn.addEventListener("click", () => {
        getChoice(btn.id)
    })
})
resetBtn.addEventListener("click", () => {
    game.style.display = "flex";
    choices.style.display = "none";
    gameResult.style.display = "none";
    computerChoice = '';
    playerChoice = '';
})

