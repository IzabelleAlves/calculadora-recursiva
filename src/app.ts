function factorial(n: number): number {
  if (n <= 1) {
    return 1;
  }
  return n * factorial(n - 1);
}

function fibonacci(n: number): number {
  if (n <= 1) {
    return n;
  }
  return fibonacci(n - 1) + fibonacci(n - 2);
}

const numberInput = document.getElementById("numberInput") as HTMLInputElement;
const factorialBtn = document.getElementById("factorialBtn") as HTMLButtonElement;
const fibonacciBtn = document.getElementById("fibonacciBtn") as HTMLButtonElement;
const resultOutput = document.getElementById("resultOutput") as HTMLParagraphElement;

factorialBtn.addEventListener("click", () => {
  handleCalculation(factorial);
});

fibonacciBtn.addEventListener("click", () => {
  handleCalculation(fibonacci);
});

function handleCalculation(calculationFn: (n: number) => number) {
  const value = numberInput.value;

  if (value === "" || isNaN(parseInt(value))) {
    resultOutput.textContent = "Por favor, digite um número válido.";
    return;
  }

  const num = parseInt(value, 10);

  if (num < 0) {
    resultOutput.textContent = "O número deve ser não negativo.";
    return;
  }

  if (calculationFn === fibonacci && num > 40) {
    resultOutput.textContent = "Fibonacci recursivo é muito lento para n > 40.";
    return;
  }

  if (calculationFn === factorial && num > 170) {
    resultOutput.textContent = "O resultado do fatorial é grande demais (Infinity).";
    return;
  }

  const result = calculationFn(num);
  resultOutput.textContent = result.toString();
}
