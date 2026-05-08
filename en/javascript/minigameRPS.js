const choices = ["rock", "paper", "scissors"];

const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");

const playerScoreDisplay = document.getElementById("playerScoreDisplay");
const computerScoreDisplay = document.getElementById("computerScoreDisplay");

const rpsSound = new Audio("assets/audios/rps.ogg");
const winSound = new Audio("assets/audios/win.ogg");
const tieSound = new Audio("assets/audios/tie.ogg");
const loseSound = new Audio("assets/audios/lose.ogg");

const winSFX = new Audio("assets/audios/arcade_win.wav");
const loseSFX = new Audio("assets/audios/arcade_lose.mp3");
const tieSFX = new Audio("assets/audios/select.ogg");

winSFX.volume = 0.5;
loseSFX.volume = 0.75;
tieSFX.volume = 0.75;

let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {
    rpsSound.play();
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";

    if (playerChoice === computerChoice) {
        result = "IT'S A TIE!";
    } else {
        switch (playerChoice) {
            case "rock":
                result = (computerChoice === "scissors") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "paper":
                result = (computerChoice === "rock") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "scissors":
                result = (computerChoice === "paper") ? "YOU WIN!" : "YOU LOSE!";
                break;
        }
    }

    const handDisplay = document.querySelector(".handDisplay");
    document.getElementById("handYou").textContent = "✊";
    document.getElementById("handMaMa").textContent = "✊";

    handDisplay.classList.add("wiggle");

    setTimeout(() => {
        handDisplay.classList.remove("wiggle");

        const handMap = { rock: "✊", paper: "✋", scissors: "✌️" };
        document.getElementById("handYou").textContent = handMap[playerChoice];
        document.getElementById("handMaMa").textContent = handMap[computerChoice];

        const resultDisplay = document.getElementById("resultDisplay");
        resultDisplay.textContent = result;
        resultDisplay.classList.remove("greenText", "redText");

        switch (result) {
            case "YOU WIN!":
                resultDisplay.classList.add("greenText");
                playerScore++;
                playerScoreDisplay.textContent = playerScore;
                break;
            case "YOU LOSE!":
                resultDisplay.classList.add("redText");
                computerScore++;
                computerScoreDisplay.textContent = computerScore;
                break;
        }

        const mama = document.getElementById("expressionMaMa");

        if (result === "YOU WIN!") {
            mama.src = "assets/mama_wawa_logo_win.png";
            winSound.play();
            winSFX.play();
        } 
        else if (result === "YOU LOSE!") {
            mama.src = "assets/mama_wawa_logo.png";
            loseSound.play();
            loseSFX.play();
        } 
        else {
            mama.src = "assets/mama_wawa_logo_neutral.png"; 
            tieSound.play();
            tieSFX.play();
        }
    }, 600 * 3);
}
