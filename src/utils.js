const standardizeMove = (input) => {
  const cleaned = input.trim().toLowerCase();

  const moveMap = {
    rock: "rock",
    rocks: "rock",
    r: "rock",

    paper: "paper",
    papers: "paper",
    p: "paper",

    scissors: "scissors",
    scissor: "scissors",
    s: "scissors",
  };

  return moveMap[cleaned] || null;
};

module.exports = { standardizeMove };
