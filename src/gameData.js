const prompt = require("prompt-sync")();

const { standardizeMove } = require("./utils");

const possibleMoves = ["rock", "paper", "scissors"];

const score = {
  wins: 0,
  losses: 0,
  ties: 0,
};

const getComputerAction = () => {
  const randomAction = Math.floor(Math.random() * possibleMoves.length);
  return possibleMoves[randomAction];
};

const gameResult = (playerAction, computerAction) => {
  if (playerAction === computerAction) {
    return "tie";
  } else if (
    (playerAction === "rock" && computerAction === "scissors") ||
    (playerAction === "paper" && computerAction === "rock") ||
    (playerAction === "scissors" && computerAction === "paper")
  ) {
    return "win";
  } else {
    return "loss";
  }
};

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
};

const getTotalGames = () => {
  return score.wins + score.losses + score.ties;
};

const getWinRate = () => {
  const totalGames = getTotalGames();

  if (totalGames === 0) {
    return 0;
  }

  return ((score.wins / totalGames) * 100).toFixed(2);
};

const playRound = () => {
  let playerAction = null;

  while (!playerAction) {
    const input = prompt("Choose rock, paper, or scissors: ");
    playerAction = standardizeMove(input);

    if (!playerAction) {
      console.log("Invalid move. Please try again. ");
    }
  }

  const computerAction = getComputerAction();
  const result = gameResult(playerAction, computerAction);

  scoreUpdate(result);

  console.log(`You chose: ${playerAction}`);
  console.log(`Computer chose: ${computerAction}`);
  console.log(`Result: ${result}`);
};

const getScore = () => {
  return score;
};

const resetScore = () => {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
};

module.exports = { playRound, getScore, resetScore, getTotalGames, getWinRate };
