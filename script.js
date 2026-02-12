const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("resetBtn");

let count = 0;

increaseBtn.addEventListener("click", () => {
  count = count + 1;
  countDisplay.innerText = count;
});

decreaseBtn.addEventListener("click", () => {
    if (count > 0) {
    count = count - 1;
    countDisplay.innerText = count;
    }
});

resetBtn.addEventListener("click", () => {
    count = 0;
    countDisplay.innerText = count;
});