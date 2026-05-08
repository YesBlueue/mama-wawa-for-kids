var num1, num2, yourResult, correctResult, operator, multiplier;
var correct = 0;
var incorrect = 0;

function generateQuestion()
{
    document.getElementById("checkButton").disabled = false;
    document.getElementById("yourResult").value = "";
    document.getElementById("checkButton").innerText = ">> Check Your Answer <<";
    document.getElementById("checkButton").style.color = "#EAB710";
    document.getElementById("skipQuestion").innerText = "SKIP QUESTION";
    document.getElementById("skipQuestion").style.color = "#EAB710";
    operator = Math.floor(Math.random() * 4) + 1;
    switch(operator)
    {
        case 1:
            num1 = Math.floor(Math.random() * 31);
            num2 = Math.floor(Math.random() * 31);
            correctResult = num1 + num2;
            break;
        case 2:
            num1 = Math.floor(Math.random() * 31);
            num2 = Math.floor(Math.random() * 31);
            correctResult = num1 - num2;
            break;
        case 3:
            num1 = Math.floor(Math.random() * 16);
            num2 = Math.floor(Math.random() * 16);
            correctResult = num1 * num2;
            break;
        case 4:
            num2 = Math.floor(Math.random() * 12) + 1;
            multiplier = Math.floor(Math.random() * 10) + 1;
            num1 = num2 * multiplier;
            correctResult = num1 / num2;
            break;
    }
    document.getElementById("firstNum").innerText = num1;
    document.getElementById("secondNum").innerText = num2;
    switch(operator)
    {
        case 1:
            document.getElementById("operator").innerText = '+';
            break;
        case 2:
            document.getElementById("operator").innerText = '-';
            break;
        case 3:
            document.getElementById("operator").innerText = "x";
            break;
        case 4:
            document.getElementById("operator").innerText = '÷';
            break;
    }
}

function checkQuestion() 
{
    yourResult = document.getElementById("yourResult").value.trim();

    if (yourResult === "")
    {
        document.getElementById("checkButton").innerText = ">> Please Write Your Answer First! <<";
        document.getElementById("checkButton").style.color = "#8E9FE5";
        document.getElementById("skipQuestion").innerText = "SKIP QUESTION";
        document.getElementById("skipQuestion").style.color = "#EAB710";
        return;
    }

    yourResult = parseInt(yourResult);

    if (isNaN(yourResult) === true)
    {
        document.getElementById("checkButton").innerText = ">> Your Answer Must Be A Number! <<";
        document.getElementById("checkButton").style.color = "#8E9FE5";
        document.getElementById("skipQuestion").innerText = "SKIP QUESTION";
        document.getElementById("skipQuestion").style.color = "#EAB710";
        return;
    }

    if (yourResult === correctResult)
    {
        document.getElementById("checkButton").innerText = ">> Your Answer Is Correct! <<";
        document.getElementById("checkButton").style.color = "#67D869";
        document.getElementById("skipQuestion").innerText = "NEXT QUESTION";
        document.getElementById("skipQuestion").style.color = "#EAB710";
        correct++;
        document.getElementById("correctDisplay").innerText = correct;
        document.getElementById("checkButton").disabled = true;
    }
    else 
    {
        document.getElementById("checkButton").innerText = ">> Please Try Again! <<";
        document.getElementById("checkButton").style.color = "#E53D3D";
        document.getElementById("skipQuestion").innerText = "SKIP QUESTION";
        document.getElementById("skipQuestion").style.color = "#EAB710";
        incorrect++;
        document.getElementById("incorrectDisplay").innerText = incorrect;
    }
}
