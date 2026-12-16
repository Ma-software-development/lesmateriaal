const opgave = document.getElementById("opgave");
const button = document.getElementById("button");

const result = document.getElementById("result");
const nextButton = document.getElementById("next");

result.style.display = "none";


let a,b;

maakOpgave();

button.addEventListener("click", () => {
  result.style.display = "block";
  button.style.display = "none";
  if(parseInt(document.getElementById("answer").value) == a * b) {
    feedback.textContent = "Correct!";
  } else {
    feedback.textContent = "Incorrect. Try next.";
  }
  nextButton.addEventListener("click", () => {
    result.style.display = "none";
    document.getElementById("answer").value = "";
    button.style.display = "block";
    maakOpgave();
  })
});


function maakOpgave() {

    a = Math.floor(Math.random() * 10) + 1;
    b = Math.floor(Math.random() * 10) + 1;
    opgave.textContent = `${a} * ${b} = `;
    answer.focus()
}