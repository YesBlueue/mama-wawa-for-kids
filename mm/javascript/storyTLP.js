const pages = [
    "assets/story/TLP/illustration_0.png",
    "assets/story/TLP/illustration_1.png",
    "assets/story/TLP/illustration_2.png",
    "assets/story/TLP/illustration_3.png",
    "assets/story/TLP/illustration_4.png",
    "assets/story/TLP/illustration_5.png",
    "assets/story/TLP/illustration_6.png",
    "assets/story/TLP/illustration_7.png",
    "assets/story/TLP/illustration_8.png",
    "assets/story/TLP/illustration_9.png",
    "assets/story/TLP/illustration_10.png",
    "assets/story/TLP/illustration_11.png",
    "assets/story/TLP/illustration_12.png",
    "assets/story/TLP/illustration_13.png"
];

const narrations = [
  "assets/story/TLP/nar1.ogg",
  "assets/story/TLP/nar2.ogg",
  "assets/story/TLP/nar3.ogg",
  "assets/story/TLP/nar4.ogg",
  "assets/story/TLP/nar5.ogg",
  "assets/story/TLP/nar6.ogg",
  "assets/story/TLP/nar7.ogg",
  "assets/story/TLP/nar8.ogg",
  "assets/story/TLP/nar9.ogg",
  "assets/story/TLP/nar10.ogg",
  "assets/story/TLP/nar11.ogg",
  "assets/story/TLP/nar12.ogg",
  "assets/story/TLP/nar13.ogg",
  "assets/story/TLP/nar14.ogg"
];

let narrationAudio = new Audio();
narrationAudio.volume = 0.8;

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
