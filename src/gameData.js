// Where the rules of the game will be held 


// First draft of code
const prompt  = require("prompt-sync")();

const possibleMoves = ["rock", "paper", "scissors"];

const score = {
    wins: 0,
    losses: 0,
    ties: 0
};

const getComputerAction = () => {
     const randomAction = Math.floor(Math.random() * possibleMoves.length);
     return possibleMoves[randomAction];
}

const gameResult = (playerAction, computerAction) => {
    if (playerAction === computerAction) {
        return "tie";
    } else if ((playerAction === "rock" && computerAction === "scissors") || (playerAction === "paper" && computerAction === "rock") || (playerAction === "scissors" && computerAction === "paper")) {
        return "win";
    } else {
        return "loss";
    }
}

const scoreUpdate = (result) => {
    if (result === "win") {
        score.wins++;
    }
    if (result === "loss") {
        score.losses++;
    }
    if (result === "tie") {
        score.ties++;
    }
}

const playRound = () => {
  let playerAction = prompt("Choose rock, paper, or scissors: ").trim().toLowerCase();

  if (!possibleMoves.includes(playerAction)) {
    console.log("Invalid move. Please try again. ");
    return;
  }

  const computerAction = getComputerAction();
  const result = gameResult(playerAction, computerAction);

  scoreUpdate(result);

  console.log(`You chose: ${playerAction}`);
  console.log(`Computer chose: ${computerAction}`);
  console.log(`Result: ${result}`);
}

const getResult = () => {
    return score;
}

const resetScore = () => {
    score.wins = 0;
    score.losses = 0;
    score.ties = 0;
}