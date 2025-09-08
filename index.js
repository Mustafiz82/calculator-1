const expression = document.getElementById("expression")
const result = document.getElementById("result")
const buttons = [...document.getElementsByTagName("button")]

let exp = ""
const operator = ["+", "-", "*", "x", "/", "%", "."]


buttons.map(item => {
    const key = item.innerText;


    item.addEventListener("click", () => {
        if (key == "AC") {
            expression.innerText = ""
            result.innerText = 0
            exp = ""
        }
        else if (key == "De") {
            exp = exp.slice(0, -1)
            expression.innerText = exp

        }
        else if (key == "=") {
            let lastIndex = exp.slice(-1)
            let replacedExpression = exp.replaceAll("x", "*").replaceAll("%" , "/100*").replaceAll("(" , "*(")

            if (operator.includes(lastIndex)) {
                exp = replacedExpression.slice(0, -1)
                result.innerText = eval(exp)
            }
            else {

                result.innerText = eval(replacedExpression)
            }

        }

        else {

            let lastIndex = exp.slice(-1)

            if (operator.includes(key) && operator.includes(lastIndex)) {
                return
            }
            console.log(lastIndex)
            exp = exp + key
            expression.innerText = exp
        }

    })
})
