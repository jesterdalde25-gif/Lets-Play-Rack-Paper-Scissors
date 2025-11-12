
const choices = [ "rock", "paper", "scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");
let playerScore = 0;
let computerScore = 0;

function playGame(playersChoices) {

  const computerChoice = choices[Math.floor(Math.random() * 3)];
  let result = "";

  if(playersChoices === computerChoice) {
    result = "It's a tie!";

  }
    else {
      switch (playersChoices) {
        case "rock":
          result = (computerChoice === "scissors") ? "You won!": "You lose!";
          break;
        case "paper":
          result = (computerChoice === "rock") ? "You won!": "You lose!";
          break;
        case "scissors":
          result = (computerChoice === "paper") ? "You won!": "You lose!";
          break;
          
      }
      
    }
    playerDisplay.textContent = `Player: ${playersChoices}`;
    computerDisplay.textContent = `Computer: ${computerChoice}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("greenText","redText")

    switch(result){
      case"You won!":
                    resultDisplay.classList.add("greenText");
                    playerScore++;
                    playerScoreDisplay.textContent = playerScore; 
                    break;
      case"You lose!":
                      resultDisplay.classList.add("redText");
                      computerScore++;
                      computerScoreDisplay.textContent = computerScore;
                      break;       
                            
    }
    
} 
function resetScore() {
    // 1. Reset the score variables to 0
    playerScore = 0;
    computerScore = 0;

    // 2. Update the score display elements
    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
    
    // Optional: Reset the game outcome displays
    playerDisplay.textContent = "Player: ";
    computerDisplay.textContent = "Computer: ";
    resultDisplay.textContent = "Ready?";
    resultDisplay.classList.remove("greenText", "redText"); // Clear result colors
}

