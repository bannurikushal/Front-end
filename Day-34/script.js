let winningpatterns = [
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 4, 8],
  [2, 4, 6],
];
let boxes = [...document.querySelectorAll(".box")];
let winnerMessageContainer = document.getElementById("winner-message");

let turnO = true;

boxes.forEach((box) => {
  box.addEventListener("click", function () {
    if (turnO) {
      box.innerText = "O";
      box.classList.add("disable-box");
      checkWinner();
      turnO = false;
    } else {
      box.innerText = "X";
      box.classList.add("disable-box");
      checkWinner();
      turnO = true;
    }
  });
});

function checkWinner() {
  let isWon = false;
  for (let pattern of winningpatterns) {
    let firstPositionValue = boxes[pattern[0]].innerText;
    let secondPositionValue = boxes[pattern[1]].innerText;
    let thirdPositionValue = boxes[pattern[2]].innerText;

    if (
      firstPositionValue != "" &&
      secondPositionValue != "" &&
      thirdPositionValue != "" &&
      firstPositionValue == secondPositionValue &&
      secondPositionValue == thirdPositionValue &&
      thirdPositionValue == firstPositionValue
    ) {
      let winner = turnO ? "O" : "X";
      winnerMessageContainer.innerText =
        winner + " has won the Game. Congratulations!!";
      isWon = true;
    }
  }

  if (!isWon) {
    let isDraw = true;
    for (let i = 0; i < boxes.length; i++) {
      if (boxes[i].innerText == "") {
        isDraw = false;
      }
    }

    if (isDraw) {
      winnerMessageContainer.innerText = "Game has Drawn!";
    }
  }
}

function resetGame() {
  boxes.forEach((box) => {
    box.innerText = "";
    box.classList.remove("disable-box");
  });
  turnO = true;
  winnerMessageContainer.innerText = "";
}
