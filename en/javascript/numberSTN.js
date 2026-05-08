var yourSort = [];
var correctSort = [];
var sequence = [];
var size = 10;
var correct = 0;
var incorrect = 0;
var isCorrect;

function generateQuestion() {
    yourSort = [];
    sequence = [];
    document.getElementById("checkButton").disabled = false;
    document.getElementById("checkButton").innerText = ">> Check Your Answer <<";
    document.getElementById("checkButton").style.color = "#EAB710";
    document.getElementById("skipQuestion").innerText = "SKIP QUESTION";
    document.getElementById("skipQuestion").style.color = "#EAB710";

    let used = new Set();

    for (let i = 0; i < size; i++) {
        let num;
        do 
        {
            num = Math.floor(Math.random() * 100);
        } while (used.has(num));  // keep trying until unique

        used.add(num);
        sequence[i] = num;
        document.getElementById("input" + (i + 1)).value = "";
        document.getElementById("element" + (i + 1)).innerText = num;
    }

    correctSort = sequence.slice().sort((a, b) => a - b);
}
function checkQuestion()
{
    yourSort = [];

    for (let i = 0; i < size; i++) 
    {
        let val = document.getElementById("input" + (i + 1)).value.trim();
        if (val === "") 
        {
            isCorrect = false;
            document.getElementById("checkButton").innerText = ">> Fill all boxes! <<";
            document.getElementById("checkButton").style.color = "#E53D3D";
            return;
        }
        yourSort[i] = parseInt(val, 10);
    }

    isCorrect = true;
    for(let i = 0; i < size; i++)
    {
        if(yourSort[i] !== correctSort[i])
        {
            isCorrect = false;
            break;
        }
    }

    if (isCorrect)
    {
        document.getElementById("checkButton").innerText = ">> Your Sorting Is Correct! <<";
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
