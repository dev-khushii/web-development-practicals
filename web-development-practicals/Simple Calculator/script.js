function calculate(operator) {

  let text1 = document.getElementById("num1").value;
  let text2 = document.getElementById("num2").value;
  let output = document.getElementById("result");


  if (text1 === "" || text2 === "") {
    output.textContent = "Please enter both numbers";
    return;
  }

 
  let a = Number(text1);
  let b = Number(text2);
  let answer;

  if (operator === "+") {
    answer = a + b;
  } else if (operator === "-") {
    answer = a - b;
  } else if (operator === "*") {
    answer = a * b;
  } else {
    if (b === 0) {
      output.textContent = "Cannot divide by zero";
      return;
    }
    answer = a / b;
  }

 
  output.textContent = "Result: " + answer;
}