console.log("script.js connected!");

let userAnswers = [];

const questionBlocks = document.querySelectorAll(".question-block");

questionBlocks.forEach((block, index) => {
  const buttons = block.querySelectorAll(".answer-btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {

      buttons.forEach(b => {
        b.classList.remove("selected");
        b.classList.remove("btn-primary");
        b.classList.add("btn-outline-primary");
      });

      btn.classList.add("selected");
      btn.classList.remove("btn-outline-primary");
      btn.classList.add("btn-primary");

      const points = parseInt(btn.getAttribute("data-points"));
      userAnswers[index] = points;

      console.log(`Question ${index + 1}: ${points} points`);
    });
  });
});

function displayResult() {
  if (userAnswers.length < questionBlocks.length) {
    document.getElementById("result-container").innerHTML =
      "Please answer all the questions first!";
    return;
  }

  let totalPoints = userAnswers.reduce((sum, val) => sum + val, 0);
  let resultText = "";

  if (totalPoints <= 5) {
    resultText = "You’re <strong>Ross</strong> — smart, loyal, and a bit of a perfectionist!";
  } else if (totalPoints <= 8) {
    resultText = "You’re <strong>Rachel</strong> — stylish, confident, and full of ambition!";
  } else if (totalPoints <= 11) {
    resultText = "You’re <strong>Joey</strong> — fun-loving, loyal, and always up for a laugh!";
  } else {
    resultText = "You’re <strong>Chandler</strong> — witty, sarcastic, and secretly sentimental!";
  }

  document.getElementById("result-container").innerHTML = resultText;
}

document.getElementById("result-btn").addEventListener("click", displayResult)