let btnList = Array.from(document.querySelectorAll(".num-op"));
let opBtnList = Array.from(document.querySelectorAll(".operator"));
let input = document.querySelector("#input-container");
let answer = document.querySelector("#ans-container");
let clearBtn = document.querySelector("#clear");
let evalBtn = document.querySelector("#eval");

let add = (num1, num2) => num1 + num2;
let subtract = (num1, num2) => num1 - num2;
let multiply = (num1, num2) => num1 * num2;
let divide = (num1, num2) => num1 / num2;

function operate(num1, operator, num2) {
  switch (operator) {
    case "+":
      return add(num1, num2);
      break;
    case "-":
      return subtract(num1, num2);
      break;
    case "x":
      return multiply(num1, num2);
      break;
    case "÷":
      if (num2 != 0) {
        return divide(num1, num2);
      } else {
        alert("Cannot divide a number by 0. (^_^)");
        return "";
      }
      break;
  }
}

function evaluateExpression() {
  if (input.value) {
    let [firstNum, operator, secondNum] = input.value.split(" ");
    if (firstNum && operator && secondNum) {
      return operate(Number(firstNum), operator, Number(secondNum));
    }
  }
  return firstNum;
}

function clearInputs() {
  input.value = "";
  answer.value = "";
}

if (clearBtn) {
  clearBtn.addEventListener("click", clearInputs);
}

if (opBtnList) {
  opBtnList.forEach((button) => {
    button.addEventListener("click", (e) => {
      if (answer.value) {
        input.value = answer.value;
        answer.value = "";
      } else {
        if (input.value.split(" ").length == 3) {
          input.value = evaluateExpression();
        }
      }
    });
  });
}

if (btnList) {
  btnList.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (answer.value && !opBtnList.includes(e.target)) {
        clearInputs();
      }
      input.value += opBtnList.includes(e.target)
        ? ` ${e.target.textContent} `
        : e.target.textContent;
    });
  });
}

if (evalBtn) {
  evalBtn.addEventListener("click", (e) => {
    answer.value = evaluateExpression();
  });
}
