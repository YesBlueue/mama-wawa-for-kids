var num1, num2, num3, yourResult, correctResult, operator, opr, multiplier, tof, integer;
var correct = 0;
var incorrect = 0;
var isTrue = true;

function setButtonColors() {
    const trueBtn = document.getElementById("trueButton");
    const falseBtn = document.getElementById("falseButton");

    trueBtn.classList.remove("correct", "incorrect");
    falseBtn.classList.remove("correct", "incorrect");

    if (isTrue) {
        trueBtn.classList.add("correct");
        falseBtn.classList.add("incorrect");
    } else {
        falseBtn.classList.add("correct");
        trueBtn.classList.add("incorrect");
    }
}

function resetButtonColors() 
{
    const trueBtn = document.getElementById("trueButton");
    const falseBtn = document.getElementById("falseButton");
    trueBtn.classList.remove("correct", "incorrect");
    falseBtn.classList.remove("correct", "incorrect");
}

function generateQuestion()
{
    resetButtonColors();
    document.getElementById("trueButton").disabled = false;
    document.getElementById("falseButton").disabled = false;
    document.getElementById("skipQuestion").innerText = "SKIP QUESTION";
    document.getElementById("skipQuestion").style.color = "#EAB710";
    operator = Math.floor(Math.random() * 4) + 1;
    switch(operator)
    {
        case 1:
            num1 = Math.floor(Math.random() * 28) + 2;
            num2 = Math.floor(Math.random() * 28) + 2;
            correctResult = num1 + num2;
            break;
        case 2:
            num1 = Math.floor(Math.random() * 28) + 2;
            num2 = Math.floor(Math.random() * 28) + 2;
            correctResult = num1 - num2;
            break;
        case 3:
            num1 = Math.floor(Math.random() * 28) + 2;
            num2 = Math.floor(Math.random() * 28) + 2;
            correctResult = num1 * num2;
            break;
        case 4:
            num2 = Math.floor(Math.random() * 12) + 2;
            multiplier = Math.floor(Math.random() * 10) + 2;
            num1 = num2 * multiplier;
            correctResult = num1 / num2;
            break;
    }
    switch(operator)
    {
        case 1:
            opr = '+';
            break;
        case 2:
            opr = '-';
            break;
        case 3:
            opr = "x";
            break;
        case 4:
            opr = '÷';
            break;
    }
    tof = Math.floor(Math.random() * 2);
    switch (tof) 
    {
        case 0:
            num3 = correctResult;
            integer = Math.floor(Math.random() * 5) + 1;
            let temp = Math.floor(Math.random() * 2);
            switch (temp)
            {
                case 0:
                    num3 += integer;
                    break;
                case 1:
                    num3 -= integer;
                    break;
            }
            document.getElementById("statement").innerText = `${num1} ${opr} ${num2} = ${num3}`;
            isTrue = false;
            break;
        case 1:
            num3 = correctResult;
            document.getElementById("statement").innerText = `${num1} ${opr} ${num2} = ${num3}`;
            isTrue = true;
            break;
    }
}

function checkTrue() 
{
    setButtonColors(document.getElementById("trueButton"), document.getElementById("falseButton"));
    document.getElementById("skipQuestion").innerText = "NEXT QUESTION";
    document.getElementById("skipQuestion").style.color = "#EAB710";
    document.getElementById("trueButton").disabled = true;
    document.getElementById("falseButton").disabled = true;
    if (isTrue)
    {
        correct++;
        document.getElementById("correctDisplay").innerText = correct;
    }
    else
    {
        incorrect++;
        document.getElementById("incorrectDisplay").innerText = incorrect;
    }   
}

function checkFalse()
{
    setButtonColors();
    document.getElementById("skipQuestion").innerText = "NEXT QUESTION";
    document.getElementById("skipQuestion").style.color = "#EAB710";
    document.getElementById("trueButton").disabled = true;
    document.getElementById("falseButton").disabled = true;
    if (!isTrue)
    {
        correct++;
        document.getElementById("correctDisplay").innerText = correct;
    }
    else
    {
        incorrect++;
        document.getElementById("incorrectDisplay").innerText = incorrect;
    }  
}
