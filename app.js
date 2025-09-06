const adviceId = document.getElementById("id");
const adviceText = document.querySelector(".advice-text"); // class in HTML
const diceBtn = document.getElementById("dice-btn");

async function adviceGenerator() {
  try {
    const response = await fetch(`https://api.adviceslip.com/advice?timestamp=${new Date().getTime()}`);
    const data = await response.json();

    adviceId.textContent = `#${data.slip.id}`;
    adviceText.textContent = `"${data.slip.advice}"`;
  } catch (err) {
    adviceText.textContent = "Oops! Something went wrong.";
  }
}


diceBtn.addEventListener("click", adviceGenerator);
adviceGenerator(); // run once on reload or just start the page 
