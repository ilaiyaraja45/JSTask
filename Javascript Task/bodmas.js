/*const display = document.querySelector(".display input");
//console.log(display);
const buttons = document.querySelectorAll("input[type='button']");
//console.log(buttons)
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.value;
    const operators = ["+", "-", "*", "/", "%"];
    const last = display.value.slice(-1);
    //console.log(value);
    if (value === "AC") {
      display.value = "";
    }
    /*else if (value === "DEL") {
      display.value = display.value.slice(0, -1);
    }
      
    else if (value === "=") {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    }
    else {
      if(display.value==="" && operators.includes(value)){
        return;
      }
      if(operators.includes(last) && operators.includes(value)){
        return;
      }
            display.value += value;
    }
  });
});*/

$(document).ready(function () {
  const display = $(".display input");
  const buttons = $("input[type='button']");
  buttons.click(function () {
    const value = $(this).val();
    const operator = ["+", "-", "*", "/", "%"];
    const last = display.val().slice(-1);
    if (value === "AC") {
      display.val("");
    }
    else if (value === "=") {
      try {
        display.val(eval(display.val()));
      }
      catch {
        display.val("Error");
      }
    }
    else {
      if(display.val() === "" && operator.includes(value)){
        return;
      }
      if(operator.includes(last) && operator.includes(value)){
        return;
      }
      display.val(display.val() + value);
    }
  });
});