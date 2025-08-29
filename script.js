let userScore = 0;
let compScore = 0;

const userScoreText = document.querySelector("#user-score");
const compScoreText = document.querySelector("#comp-score");

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const genCompChoice = () => {
  const options = ["Rock", "Paper", "Scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const playGame = (userChoice) => {
  console.log(userChoice);
};

const showWinner = (userWin) => {
  if (userWin == true) {
    userScore++;
    msg.innerText = "You Win!!!!";
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    msg.innerText = "You Lose";
    msg.style.backgroundColor = "red";
  }
};

const updateScore = () => {
  compScoreText.innerText = compScore;
  userScoreText.innerText = userScore;
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
      console.log("Game was Drawn");
      msg.innerText = "Game Drawn! Play again";
      msg.style.backgroundColor = "#081b31";
    } else {
      let userWin = true;

      if (userChoice == "Rock") {
        userWin = compChoice == "Paper" ? false : true;
      } else if (userChoice == "Paper") {
        userWin = compChoice == "Scissors" ? false : true;
      } else if (userChoice == "Scissors") {
        userWin = compChoice == "Rock" ? false : true;
      }
      showWinner(userWin);
    }
    updateScore();
  });
});
