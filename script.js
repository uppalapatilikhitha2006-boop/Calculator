const screen = document.getElementById("screen");
const historyText = document.getElementById("history");

const buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach((button) => {

  button.addEventListener("click", () => {

    const value = button.dataset.value;
    const action = button.dataset.action;

    // Add values
    if (value) {
      expression += value;
      screen.innerText = expression;
    }

    // Clear all
    if (action === "clear") {
      expression = "";
      historyText.innerText = "";
      screen.innerText = "0";
    }

    // Delete one character
    if (action === "delete") {
      expression = expression.slice(0, -1);
      screen.innerText = expression || "0";
    }

    // Calculate result
    if (action === "equal") {

      try {
        historyText.innerText = expression + " =";

        expression = eval(expression).toString();

        screen.innerText = expression;

      } catch {

        screen.innerText = "Error";
        expression = "";
      }
    }

  });

});