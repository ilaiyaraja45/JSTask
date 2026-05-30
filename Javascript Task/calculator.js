const display = document.querySelector(".display input");
const buttons = document.querySelectorAll("input[type='button']");
const operators = {
  "+": (a,b) => a + b,
  "-": (a,b) => a - b,
  "*": (a,b) => a * b,
  "/": (a,b) => a / b,
  "%": (a,b) => a % b
};
buttons.forEach((button)=>{
  button.addEventListener("click", ()=>{
    const value = button.value;
    const array=["+","-","*","/","%"];
    const last=display.value.slice(-1);
    switch(value){
      /*case "DEL":
        display.value=display.value.slice(0, -1);
        break;*/
      case "AC":
        display.value = "";
        break;
      case "=":
        calculate();
        break;
      default:
        if(display.value==="" && array.includes(value)){
          return;
        }
        if(array.includes(last) && array.includes(value)){
          return;
        }
        display.value += value;
    }
  });
});

function calculate(){
  let expression = display.value;
  let numbers = expression.split(/[\+\-\*\/%]/);
  let num1=Number(numbers[0]);
  //console.log(typeof(num1));
  let num2=Number(numbers[1]);
  let operator = expression.match(/[\+\-\*\/%]/)[0];
  let result = operators[operator](num1,num2);
  display.value = result;
}