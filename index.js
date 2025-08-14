// 1: SELECTING ELEMENTS
const para = document.querySelector("#contentText");
const bgDiv = document.querySelector("#contentContainer");

// Select paragraph buttons
const paraBtn = document.querySelectorAll("div#paragraphColors button");

// Select background buttons
const bgBtn = document.querySelectorAll("div#backgroundColors button");

// 2: HANDLERS

// Change paragraph color
function paraColor(event) {
  const color = event.target.innerText;
  para.style.color = color;
}

// Change background color
function divColor(event) {
  const color = event.target.innerText;
  bgDiv.style.backgroundColor = color;
}

// 3: ATTACH EVENT LISTENERS
bgBtn.forEach(button => {
  button.addEventListener("click", divColor);
});

paraBtn.forEach(button => {
  button.addEventListener("click", paraColor);
});
