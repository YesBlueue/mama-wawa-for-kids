const pages = [
    "assets/story/PNP/illustration_0.png",
    "assets/story/PNP/illustration_1.png",
    "assets/story/PNP/illustration_2.png",
    "assets/story/PNP/illustration_3.png",
    "assets/story/PNP/illustration_4.png",
    "assets/story/PNP/illustration_5.png",
    "assets/story/PNP/illustration_6.png",
    "assets/story/PNP/illustration_7.png",
    "assets/story/PNP/illustration_8.png",
    "assets/story/PNP/illustration_9.png",
    "assets/story/PNP/illustration_10.png",
    "assets/story/PNP/illustration_11.png",
    "assets/story/PNP/illustration_13.png"
];

const narrations = [
  "assets/story/PNP/nar1.ogg",
  "assets/story/PNP/nar2.ogg",
  "assets/story/PNP/nar3.ogg",
  "assets/story/PNP/nar4.ogg",
  "assets/story/PNP/nar5.ogg",
  "assets/story/PNP/nar6.ogg",
  "assets/story/PNP/nar7.ogg",
  "assets/story/PNP/nar8.ogg",
  "assets/story/PNP/nar10.ogg",
  "assets/story/PNP/nar11.ogg",
  "assets/story/PNP/nar12.ogg",
  "assets/story/PNP/nar13.ogg",
  "assets/story/PNP/nar14.ogg"
];

let narrationAudio = new Audio();

let currentPage = 0;
let voiceOverOn = true;

function doVoiceOver()
{
    if (voiceOverOn) {
    document.getElementById("voice").src = "assets/voice_off_button.png";
    voiceOverOn = false;
    narrationAudio.pause();
    } else {
    document.getElementById("voice").src = "assets/voice_on_button.png";
    voiceOverOn = true;
    narrationAudio.src = narrations[currentPage];
    narrationAudio.currentTime = 0;
    narrationAudio.play();
    }
}

function showPage(index) 
{
    const bookImage = document.getElementById("page");
    bookImage.src = pages[index];

    narrationAudio.pause();
    narrationAudio.currentTime = 0;
    if (voiceOverOn) {
        narrationAudio.src = narrations[index];
        narrationAudio.play();
    }

    const backBtn = document.querySelector(".backButton");
    const nextBtn = document.querySelector(".nextButton");

    if (index === 0) {
        backBtn.style.opacity = "0.5";
        backBtn.style.pointerEvents = "none";
    } else {
        backBtn.style.opacity = "1";
        backBtn.style.pointerEvents = "auto";
    }

    if (index === pages.length - 1) {
        nextBtn.style.opacity = "0.5";
        backBtn.style.pointerEvents = "none";
        nextBtn.style.pointerEvents = "none";
    } else {
        nextBtn.style.opacity = "1";
        nextBtn.style.pointerEvents = "auto";
    }
}

const bookCloseSound = new Audio("assets/audios/book_close.wav");
const finishSound = new Audio("assets/audios/book_finish.mp3");

function nextPage() 
{
    if (currentPage < pages.length - 1) 
    {
        currentPage++;
        showPage(currentPage);
    }

    if (currentPage === pages.length - 1)
    {
        const finish = document.querySelector('.finishAlert');
        const blackDIV = document.getElementById('blackDIV');

        finish.style.top = "50%";
        blackDIV.classList.add("show");

        bookCloseSound.currentTime = 0;
        bookCloseSound.play();

        setTimeout(() => {
            finishSound.currentTime = 0;
            finishSound.play();
        }, 1000);
    }
}

function prevPage() 
{
    if (currentPage > 0) 
    {
        currentPage--;
        showPage(currentPage);
    }
}

function exitActivity()
{
    window.location.href = "activities.html";
}

document.querySelectorAll('.nextButton, .backButton, .exitButton, .voiceButton')
  .forEach(btn => 
    {
    btn.addEventListener('click', () => 
        {
        btn.classList.remove('clicked');
        void btn.offsetWidth;
        btn.classList.add('clicked');
        });
    });

showPage(currentPage);
