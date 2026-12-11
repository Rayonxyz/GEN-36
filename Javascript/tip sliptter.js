// 1. Logic first
function calculateShare(bill, tipPercentage, people) {
  const total = bill + bill * (tipPercentage / 100);
  return total / people;
}

// Example: $50 bill + 20% tip split between 2 people = $30 each.
console.log(calculateShare(50, 20, 2));

// 2. Select the page elements
const billInput = document.querySelector("#bill");
const tipInput = document.querySelector("#tip");
const peopleInput = document.querySelector("#people");
const result = document.querySelector("#result");
const error = document.querySelector("#error");
const tipPresets = document.querySelector("#tip-presets");
const inputs = [billInput, tipInput, peopleInput];

function updateActivePreset() {
  tipPresets.querySelectorAll("[data-tip]").forEach((button) => {
    const isActive = button.dataset.tip === tipInput.value;
    button.classList.toggle("bg-blue-700", isActive);
    button.classList.toggle("text-white", isActive);
    button.classList.toggle("bg-slate-100", !isActive);
    button.classList.toggle("text-slate-700", !isActive);
  });
}

// 3. Update the result as the user types
function updateResult() {
  const bill = Number(billInput.value);
  const tip = Number(tipInput.value);
  const people = Number(peopleInput.value);

  // 4. Show an error instead of NaN when inputs are invalid.
  if (inputs.some((input) => input.value.trim() === "")) {
    result.textContent = "—";
    error.textContent = "Enter the bill, tip percentage, and number of people.";
    return;
  }

  if (!Number.isFinite(bill) || bill <= 0) {
    result.textContent = "—";
    error.textContent = "Bill amount must be greater than $0.";
    return;
  }

  if (!Number.isFinite(tip) || tip < 0) {
    result.textContent = "—";
    error.textContent = "Tip percentage must be 0 or more.";
    return;
  }

  if (!Number.isInteger(people) || people < 1) {
    result.textContent = "—";
    error.textContent = "Number of people must be a whole number of at least 1.";
    return;
  }

  const share = calculateShare(bill, tip, people);
  result.textContent = `$${share.toFixed(2)}`;
  error.textContent = "";
}

inputs.forEach((input) => input.addEventListener("input", updateResult));
tipInput.addEventListener("input", updateActivePreset);

tipPresets.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tip]");
  if (!button) return;

  tipInput.value = button.dataset.tip;
  updateActivePreset();
  updateResult();
});

updateResult();