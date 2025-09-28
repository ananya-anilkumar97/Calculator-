const input = document.getElementById("input");
const buttons = document.querySelectorAll("button");
const historyContent = document.getElementById("history-content");

function calculate(expr) 

{
    try 
    {
        expr = expr.replace(/√/g, "Math.sqrt");
        expr = expr.replace(/3√/g, "Math.cbrt");
        expr = expr.replace(/\^/g, "**");
        let result = eval(expr);
return result;
    }
     catch 
     {
        return "Error";
     }
}

buttons.forEach(button => 
    {
    button.addEventListener("click", () => 
        {
        const value = button.getAttribute("data-number") || button.getAttribute("data-value");

        if (button.id === "clear") 
            {
                input.value = "";
            } 
        else if (button.id === "erase") 
            {
            input.value = input.value.slice(0, -1);
            }
else if (button.id === "equal") 
    {
            if (input.value.trim() === "") return;
            let result = calculate(input.value);
            const p = document.createElement("p");
p.textContent = input.value + " = " + result;
            historyContent.prepend(p);
            input.value = result;
        } 
        else {
input.value += value;
        }
    });
});
