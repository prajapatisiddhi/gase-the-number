let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const guess = parseInt(document.getElementById("guessInput").value);
  const message = document.getElementById("message");
  const attemptsDisplay = document.getElementById("attempts");

  if (isNaN(guess) || guess < 1 || guess > 100) {
    message.innerHTML = "🚫 Please enter a valid number between 1 and 100.";
    return;
  }

  attempts++;
  attemptsDisplay.textContent = attempts;

  if (guess === secretNumber) {
    message.innerHTML = `🎉 Congratulations! You guessed it right in ${attempts} attempts!`;
    message.style.color = "limegreen";
  } else if (guess < secretNumber) {
    message.innerHTML = "📉 Too low! Try again.";
    message.style.color = "orange";
  } else {
    message.innerHTML = "📈 Too high! Try again.";
    message.style.color = "orange";
  }
}

function resetGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById("guessInput").value = "";
  document.getElementById("message").textContent = "";
  document.getElementById("attempts").textContent = attempts;
}
