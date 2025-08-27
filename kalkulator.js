document.addEventListener("DOMContentLoaded", function () {
    const display = document.querySelector(".display");
    const buttons = document.querySelectorAll("button");
    let expression = "";

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const value = button.getAttribute("data-velue");

            if (value === "C") {
                expression = "";
                display.value = "";
            } else if (value === "=") {
                try {
                    expression = eval(expression);
                    display.value = expression;
                } catch {
                    display.value = "Error";
                }
            } else {
                expression += value;
                display.value = expression;
            }
        });
    });
});
