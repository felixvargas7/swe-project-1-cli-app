const prompt = require("prompt-sync")();

const {
  playRound,
  getScore,
  resetScore,
  getTotalGames,
  getWinRate,
} = require("./gameData");

const showMenu = () => {
  console.log("\n=== Rock Paper Scissors ===");
  console.log("1. Play a round");
  console.log("2. View Score");
  console.log("3. Reset Score");
  console.log("4. Exit\n");
};

const startMenu = () => {
  let isRunning = true;

  while (isRunning) {
    showMenu();
    let userChoice = prompt("Choose an option: ").trim();

    if (userChoice === "1") {
      playRound();
      console.log("Round completed.");
    } else if (userChoice === "2") {
      const score = getScore();
      console.log("\nCurrent Score");
      console.log(`Wins: ${score.wins}`);
      console.log(`Losses: ${score.losses}`);
      console.log(`Ties: ${score.ties}`);
      console.log(`Total Games: ${getTotalGames()}`);
      console.log(`Win Rate: ${getWinRate()}%`);
    } else if (userChoice === "3") {
      resetScore();
      console.log("Score has been reset.");
    } else if (userChoice === "4") {
      console.log("Thanks for playing, bye!");
      isRunning = false;
    } else {
      console.log("Invalid input. Please try again.");
    }
  }
};

module.exports = startMenu;
