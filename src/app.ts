// --- Funções Recursivas ---

/**
 * Calcula o fatorial de um número usando recursividade.
 * Fatorial de n (n!) = n * (n-1) * (n-2) * ... * 1
 * @param n O número para calcular o fatorial.
 * @returns O resultado do fatorial.
 */
function factorial(n: number): number {
  // Caso base: Fatorial de 0 ou 1 é 1.
  if (n <= 1) {
    return 1;
  }
  // Passo recursivo: n * fatorial(n-1)
  return n * factorial(n - 1);
}

/**
 * Calcula o n-ésimo termo da sequência de Fibonacci usando recursividade.
 * Fibonacci: F(n) = F(n-1) + F(n-2), com F(0)=0 e F(1)=1.
 * @param n A posição na sequência de Fibonacci.
 * @returns O número de Fibonacci na posição n.
 */
function fibonacci(n: number): number {
  // Casos base:
  if (n <= 1) {
    return n;
  }
  // Passo recursivo:
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// --- Manipulação do DOM ---

// Seleciona os elementos da interface (HTML)
const numberInput = document.getElementById("numberInput") as HTMLInputElement;
const factorialBtn = document.getElementById(
  "factorialBtn"
) as HTMLButtonElement;
const fibonacciBtn = document.getElementById(
  "fibonacciBtn"
) as HTMLButtonElement;
const resultOutput = document.getElementById(
  "resultOutput"
) as HTMLParagraphElement;

// Adiciona o "escutador de eventos" para o botão de Fatorial
factorialBtn.addEventListener("click", () => {
  handleCalculation(factorial);
});

// Adiciona o "escutador de eventos" para o botão de Fibonacci
fibonacciBtn.addEventListener("click", () => {
  handleCalculation(fibonacci);
});

/**
 * Função genérica para lidar com o cálculo e a exibição do resultado.
 * @param calculationFn A função de cálculo a ser executada (factorial ou fibonacci).
 */
function handleCalculation(calculationFn: (n: number) => number) {
  const value = numberInput.value;

  // Validação da entrada
  if (value === "" || isNaN(parseInt(value))) {
    resultOutput.textContent = "Por favor, digite um número válido.";
    return;
  }

  const num = parseInt(value, 10);

  if (num < 0) {
    resultOutput.textContent = "O número deve ser não negativo.";
    return;
  }

  // ATENÇÃO: Fibonacci recursivo é muito lento para números > 40
  // Fatorial cresce muito rápido e pode estourar o limite numérico do JS (Infinity)
  if (calculationFn === fibonacci && num > 40) {
    resultOutput.textContent = "Fibonacci recursivo é muito lento para n > 40.";
    return;
  }

  if (calculationFn === factorial && num > 170) {
    resultOutput.textContent =
      "O resultado do fatorial é grande demais (Infinity).";
    return;
  }

  // Executa o cálculo e exibe o resultado
  const result = calculationFn(num);
  resultOutput.textContent = result.toString();
}
