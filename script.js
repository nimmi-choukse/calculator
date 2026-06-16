const messages = [
    "Math never lies ! should i start interview prep now ?",
    "Another calculation conquered! should i start interview prep now ?",
    "Numbers are behaving today should i start interview prep now ?",
    "You just saved 5 seconds using a calculator !!should i start interview prep now ?",
    "Engineering skills +1 !should i start interview prep now ?",
    "Result verified by the Calculator Council !should i start interview prep now ?"
];
let expression = "";
function appendNumber(num){
    expression += num;
    document.getElementById("display").value = expression;
}
function appendOperator(op){
    expression += op;
    document.getElementById("display").value = expression;
}
function clearDisplay(){
    expression = "";
    document.getElementById("display").value = "";
    document.getElementById("message").innerText = "";
}
function calculateResult(){
    try{
        if(expression.includes("/0")){
            throw new Error();
        }
        let originalExpression = expression;
        let result = eval(expression);
        document.getElementById("display").value = result;
        addToHistory(originalExpression, result);
        let randomMessage =
        messages[Math.floor(Math.random() * messages.length)];
        document.getElementById("message").innerText =
        randomMessage;
        expression = result.toString();
    }
    catch(error){
    console.log(error);

    document.getElementById("display").value =
    "Error";

    document.getElementById("message").innerText =
    error.message;
}
}
function addToHistory(expression, result){

    let historyList =
    document.getElementById("historyList");

    let item =
    document.createElement("li");

    item.textContent =
    `${expression} = ${result}`;

    historyList.prepend(item);
}
function toggleTheme(){

    document.body.classList.toggle("darkmode");

    const button =
    document.getElementById("themeToggle");

    if(document.body.classList.contains("darkmode")){
        button.innerText = "☀️";
    }
    else{
        button.innerText = "🌙";
    }
}