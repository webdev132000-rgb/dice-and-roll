let btnNew = document.querySelector(".btn-new");
let btnRoll = document.querySelector(".btn-roll");
let btnHold = document.querySelector(".btn-hold");
let finalScore = document.querySelector(".final-score");
let dice = document.querySelector(".dice");

let score = [0, 0];
let currentScore = 0;
let activePlayer = 0;
let activePlayerPanel = document.querySelector(".player-0-panel");

let next = function () {
  currentScore = 0;
  activePlayerPanel.querySelector(".player-current-score").textContent = 0;
  activePlayerPanel.classList.remove("active");
  activePlayer = activePlayer === 1 ? 0 : 1;
  activePlayerPanel = document.querySelector(
    ".player-" + activePlayer + "-panel",
  );
  activePlayerPanel.classList.add("active");
  dice.style.display = "none";
};

btnRoll.addEventListener("click", function () {
  if (finalScore.value) {
    finalScore.disabled = true;
    let randomNum = Math.floor(Math.random() * 6) + 1;
    dice.src = "img/dice-" + randomNum + ".png";
    dice.style.display = "block";

    if (randomNum !== 1) {
      currentScore += randomNum;
      activePlayerPanel.querySelector(".player-current-score").textContent =
        currentScore;
    } else {
      next();
    }
  } else {
    finalScore.focus();
    finalScore.placeholder = "Please Insert Winner Score";
  }
});

btnHold.addEventListener("click", function () {
  let endGameScore = finalScore.value;
  score[activePlayer] += currentScore;
  activePlayerPanel.querySelector(".player-score").textContent =
    score[activePlayer];

  if (score[activePlayer] >= endGameScore) {
    activePlayerPanel.classList.remove("active");
    activePlayerPanel.classList.add("winner");
    activePlayerPanel.querySelector(".player-name").textContent = "Winner!";
    dice.style.display = "none";
  } else {
    next();
  }
});

btnNew.addEventListener("click", function () {
  window.location.reload();
});
