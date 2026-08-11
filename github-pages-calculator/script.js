(() => {
  const display = document.querySelector("#display");
  const expression = document.querySelector("#expression");
  let current = "0";
  let previous = null;
  let operator = null;
  let waitingForOperand = false;

  const format = (value) => {
    if (!Number.isFinite(value)) return "Error";
    const rounded = Math.round((value + Number.EPSILON) * 1e10) / 1e10;
    return String(rounded);
  };

  const update = () => {
    display.textContent = current;
    expression.textContent = previous !== null && operator ? `${previous} ${operator}` : "";
  };

  const inputNumber = (digit) => {
    if (current === "Error" || waitingForOperand) {
      current = digit;
      waitingForOperand = false;
    } else {
      current = current === "0" ? digit : current + digit;
    }
    update();
  };

  const decimal = () => {
    if (current === "Error" || waitingForOperand) {
      current = "0.";
      waitingForOperand = false;
    } else if (!current.includes(".")) {
      current += ".";
    }
    update();
  };

  const clear = () => {
    current = "0";
    previous = null;
    operator = null;
    waitingForOperand = false;
    update();
  };

  const del = () => {
    if (waitingForOperand || current === "Error") return;
    current = current.length > 1 ? current.slice(0, -1) : "0";
    update();
  };

  const percent = () => {
    const n = Number(current);
    if (!Number.isFinite(n)) return;
    current = format(n / 100);
    update();
  };

  const calculate = (a, b, op) => {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "×") return a * b;
    if (op === "÷") return b === 0 ? NaN : a / b;
    return b;
  };

  const chooseOperator = (nextOperator) => {
    const input = Number(current);
    if (!Number.isFinite(input)) return;

    if (operator && previous !== null && !waitingForOperand) {
      const result = calculate(previous, input, operator);
      current = format(result);
      previous = Number(current);
    } else {
      previous = input;
    }

    operator = nextOperator;
    waitingForOperand = true;
    update();
  };

  const equals = () => {
    if (operator === null || previous === null) return;
    const input = Number(current);
    const result = calculate(previous, input, operator);
    expression.textContent = `${previous} ${operator} ${input} =`;
    current = format(result);
    previous = null;
    operator = null;
    waitingForOperand = true;
    display.textContent = current;
  };

  document.querySelectorAll(".key").forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset.value;
      const action = button.dataset.action;

      if (value && /^[0-9]$/.test(value)) inputNumber(value);
      else if (value === ".") decimal();
      else if (value === "+" || value === "-" || value === "×" || value === "÷") chooseOperator(value);
      else if (action === "clear") clear();
      else if (action === "delete") del();
      else if (action === "percent") percent();
      else if (action === "decimal") decimal();
      else if (action === "equals") equals();
    });
  });

  document.addEventListener("keydown", (event) => {
    const key = event.key;
    if (/^[0-9]$/.test(key)) inputNumber(key);
    else if (key === ".") decimal();
    else if (key === "+") chooseOperator("+");
    else if (key === "-") chooseOperator("-");
    else if (key === "*") chooseOperator("×");
    else if (key === "/") {
      event.preventDefault();
      chooseOperator("÷");
    }
    else if (key === "%") percent();
    else if (key === "Enter" || key === "=") equals();
    else if (key === "Backspace") del();
    else if (key === "Escape") clear();
  });

  update();
})();
