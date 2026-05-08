// ====== SELECT ELEMENTS ======
const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const equalsButton = document.querySelector("[data-action='equals']");
const deleteButton = document.querySelector("[data-action='delete']");
const clearButton = document.querySelector("[data-action='clear']");
const decimalButton = document.querySelector("[data-decimal]");

const previousOperandText = document.getElementById("previous-operand");
const currentOperandText = document.getElementById("current-operand");

// ====== STATE ======
let currentOperand = "";
let previousOperand = "";
let currentOperation = null;

// ====== UPDATE DISPLAY ======
function updateDisplay() {
  currentOperandText.textContent = currentOperand || "0";
  previousOperandText.textContent = currentOperation
    ? `${previousOperand} ${currentOperation}`
    : "";
}

// ====== CLEAR ======
function clear() {
  currentOperand = "";
  previousOperand = "";
  currentOperation = null;
  updateDisplay();
}

// ====== DELETE ======
function deleteNumber() {
  currentOperand = currentOperand.toString().slice(0, -1);
  updateDisplay();
}

// ====== APPEND NUMBER ======
function appendNumber(number) {
  if (number === "." && currentOperand.includes(".")) return;
  currentOperand += number;
  updateDisplay();
}

// ====== CHOOSE OPERATION ======
function chooseOperation(operation) {
  if (currentOperand === "") return;

  if (previousOperand !== "") {
    compute();
  }

  currentOperation = operation;
  previousOperand = currentOperand;
  currentOperand = "";
  updateDisplay();
}

// ====== COMPUTE ======
function compute() {
  const prev = parseFloat(previousOperand);
  const curr = parseFloat(currentOperand);

  if (isNaN(prev) || isNaN(curr)) return;

  let result;

  switch (currentOperation) {
    case "add":
      result = prev + curr;
      break;
    case "subtract":
      result = prev - curr;
      break;
    case "multiply":
      result = prev * curr;
      break;
    case "divide":
      if (curr === 0) {
        alert("Cannot divide by zero");
        clear();
        return;
      }
      result = prev / curr;
      break;
    default:
      return;
  }

  currentOperand = result.toString();
  previousOperand = "";
  currentOperation = null;
  updateDisplay();
}

// ====== EVENT LISTENERS ======
numberButtons.forEach(button => {
  button.addEventListener("click", () => appendNumber(button.textContent));
});

decimalButton.addEventListener("click", () => appendNumber("."));

operationButtons.forEach(button => {
  button.addEventListener("click", () => chooseOperation(button.dataset.operation));
});

equalsButton.addEventListener("click", compute);
clearButton.addEventListener("click", clear);
deleteButton.addEventListener("click", deleteNumber);

// ====== INITIAL DISPLAY ======
updateDisplay();
