const currentEl = document.querySelector("#current");
const previousEl = document.querySelector("#previous");
let current = "0";
let previous = "";
let operator = null;
let shouldReset = false;

function render() {
  currentEl.textContent = current;
  previousEl.textContent = previous && operator ? `${previous} ${operator}` : "";
}
function inputNumber(value) {
  if (shouldReset) { current = "0"; shouldReset = false; }
  if (value === "." && current.includes(".")) return;
  if (current === "0" && value !== ".") current = value;
  else current += value;
  render();
}
function chooseOperator(nextOperator) {
  if (operator && !shouldReset) calculate();
  previous = current;
  operator = nextOperator;
  shouldReset = true;
  render();
}
function calculate() {
  if (!operator || previous === "") return;
  const a = Number(previous), b = Number(current);
  let result;
  if (operator === "+") result = a + b;
  if (operator === "-") result = a - b;
  if (operator === "*") result = a * b;
  if (operator === "/") {
    if (b === 0) { current = "Cannot divide by zero"; previous = ""; operator = null; render(); shouldReset = true; return; }
    result = a / b;
  }
  current = String(Number(result.toFixed(10)));
  previous = "";
  operator = null;
  shouldReset = true;
  render();
}
function clearAll() { current = "0"; previous = ""; operator = null; shouldReset = false; render(); }
function deleteLast() {
  if (shouldReset || current.length <= 1 || current === "Cannot divide by zero") current = "0";
  else current = current.slice(0, -1);
  shouldReset = false; render();
}
document.querySelector(".keys").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.number !== undefined) inputNumber(button.dataset.number);
  if (button.dataset.operator) chooseOperator(button.dataset.operator);
  if (button.dataset.action === "clear") clearAll();
  if (button.dataset.action === "delete") deleteLast();
  if (button.dataset.action === "equals") calculate();
});
document.addEventListener("keydown", event => {
  if (/^[0-9.]$/.test(event.key)) inputNumber(event.key);
  else if (["+", "-", "*", "/"].includes(event.key)) chooseOperator(event.key);
  else if (event.key === "Enter" || event.key === "=") { event.preventDefault(); calculate(); }
  else if (event.key === "Backspace") deleteLast();
  else if (event.key === "Escape") clearAll();
});
render();
