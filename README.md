# Project Overview

This project is a simple command-line rock, paper, scissors game. The application stores its game data in a file, with various functions, each with their own purpose. The game runs with conditionals and keeps the game running with a while statement. The application uses an object to store the score of each match played. This also means that the application is able to track, wins, losses, ties, but also win rate, and total games played.

## Key Features & Usage Example

After running the application, the user is prompted with a menu of options. These options include:

1. Play a round
2. View the score (Along with win rate, and total games)
3. Reset the score
4. Exit the application.

Below is a screenshot that shows one simulated round of the game, with the result, as well as prompting a new option afterwards.

![A simple rock, paper, scissors game CLI application](asset/img:rock-paper-scissors-cli-app.png)

## Setup

Follow these steps to get started:

```sh
# Clone repo
git clone [repo_url]
cd [repo_name]

# Install dependencies
npm install

# Run the src/index.js file
node src/index.js

# Alternatively you may start the command shortcut
npm start

# Or, you can also run in developer mode using nodemon
npm run dev
```

## Key Technologies & Packages

- Node
- `prompt-sync`
- CommonJS Module
