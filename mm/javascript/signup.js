const woosh = new Audio ("assets/audios/woosh.wav");
woosh.volume = 0.5;

const passField = document.getElementById("passcode");

function clearPassword() {
    realPasswordLogin = "";
    passField.value = "";
}

  let realPasswordLogin = "";
  let revealTimeout;
  
document.addEventListener("DOMContentLoaded", () => {

  // Masking logic for Login
  passField.addEventListener("input", (e) => {
    const inputValue = e.target.value;
    if (inputValue.length > realPasswordLogin.length) {
      const newChar = inputValue.charAt(inputValue.length - 1);
      realPasswordLogin += newChar;
      passField.type = "text";
      passField.value = "•".repeat(realPasswordLogin.length - 1) + newChar;
      clearTimeout(revealTimeout);
      revealTimeout = setTimeout(() => {
        passField.type = "text";
        passField.value = "•".repeat(realPasswordLogin.length);
      }, 1000);
    } else {
      realPasswordLogin = realPasswordLogin.substring(0, inputValue.length);
      passField.value = "•".repeat(realPasswordLogin.length);
    }
  }); 
});

function showAlert(message, style = "") {
  const container = document.getElementById('alertContainer');

  const oldAlerts = container.querySelectorAll('.alertBar');
  oldAlerts.forEach(alert => container.removeChild(alert));

  const alertBar = document.createElement('div');
  alertBar.className = `alertBar ${style}`;
  alertBar.textContent = message;
  container.appendChild(alertBar);

  void alertBar.offsetWidth;

  alertBar.style.opacity = '1';
  alertBar.style.transform = 'translateY(-20px)';

  setTimeout(() => {
    alertBar.style.opacity = '0';
    alertBar.style.transform = 'translateY(-20px)';
    setTimeout(() => {
      if (alertBar.parentElement) container.removeChild(alertBar);
    }, 500);
  }, 5000);
}

function validateLogin() {
    var someName = document.getElementById("username").value.trim();
    var someEmail = document.getElementById("email").value.trim();
    var somePass = realPasswordLogin.trim();

    if (someEmail === "" || somePass === "") {
        showAlert("📝 Oops! You forgot to fill in all the boxes.");
        return false; 
    }

    var emailRegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegExp.test(someEmail)) {
        showAlert("📧 Hmm… that doesn't look like an email! Try again.");
        return false;
    }

    if (someName === "") {
        showAlert("🤔 Hey, buddy! What is your name?");
        clearPassword();
        return false;
    }
    
    const enteredUsername = document.getElementById("username").value.trim();
    const enteredEmail = document.getElementById("email").value.trim();
    const enteredPassword = realPasswordLogin.trim();

    const users = JSON.parse(localStorage.getItem("mamaUsers")) || [];
    const match = users.find(user =>
      user.username === enteredUsername &&
      user.email === enteredEmail &&
      user.password === enteredPassword
    );

    if (match) {
      showAlert("🚀 You're in! Welcome aboard, superstar!", "green");

      localStorage.setItem("mamaLoggedIn", "true");
      localStorage.setItem("mamaCurrentUser", JSON.stringify(match.username));

      setTimeout(() => {
        window.location.href = "home.html";
      }, 1500);
    } else {
      showAlert("🔍 Uh-oh! We couldn't find you in our clubhouse. Try signing up first so we know who's knocking!");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll('#muteBtn');

    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            const hoverSound = new Audio('assets/audios/select.ogg');
            hoverSound.volume = 0.25;
            hoverSound.play();
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const passFieldNew = document.getElementById("passcodeNew");
  const passFieldConfirm = document.getElementById("passcodeNewConfirm");
  const usernameNew = document.getElementById("usernameNew");
  const emailNew = document.getElementById("emailNew");

  passFieldNew.dataset.raw = "";
  passFieldConfirm.dataset.raw = "";

  let revealTimeout;

function maskPassword(field) {
    field.addEventListener("input", (e) => {
      const inputValue = e.target.value;
      const previous = field.dataset.raw;

      if (inputValue.length > previous.length) {
        const newChar = inputValue.charAt(inputValue.length - 1);
        field.dataset.raw += newChar;
        field.type = "text";
        field.value = "•".repeat(previous.length) + newChar;

        clearTimeout(revealTimeout);
        revealTimeout = setTimeout(() => {
          field.type = "text";
          field.value = "•".repeat(field.dataset.raw.length);
        }, 1000);
      } else {
        field.dataset.raw = previous.substring(0, inputValue.length);
        field.value = "•".repeat(field.dataset.raw.length);
      }
    });
  }

  maskPassword(passFieldNew);
  maskPassword(passFieldConfirm);

  window.validateRegister = function () {
    const name = usernameNew.value.trim();
    const email = emailNew.value.trim();
    const pass = passFieldNew.dataset.raw?.trim() || "";
    const confirm = passFieldConfirm.dataset.raw?.trim() || "";

    if (!name || !email || !pass || !confirm) {
      showAlert("📝 Oops! You forgot to fill in all the boxes.");
      return false;
    }

    const emailRegExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegExp.test(email)) {
      showAlert("📧 Hmm… that doesn't look like an email! Try again.");
      return false;
    }

    if (pass.length < 8) {
      showAlert("🔑 Your secret code needs to be at least 8 letters or numbers long!");
      clearPassword();
      return false;
    }

    if (!/[A-Z]/.test(pass)) {
        showAlert("🔠 Add at least ONE big letter (like A, B, C)!");
        clearPassword();
        return false;
    }
    if (!/[a-z]/.test(pass)) {
        showAlert("🔡 Add at least ONE small letter (like a, b, c)!");
        clearPassword();
        return false;
    }
    if (!/[0-9]/.test(pass)) {
        showAlert("🔢 Don't forget at least ONE number (like 1, 2, 3)!");
        clearPassword();
        return false;
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pass)) {
        showAlert("✨ Make it fun! Add at least ONE special symbol (like !, @, or #).");
        clearPassword();
        return false;
    }
    if (name === "") {
        showAlert("🤔 Hey, buddy! What is your name?");
        clearPassword();
        return false;
    }

    if (pass !== confirm) {
      showAlert("❌ Oops! The two secret codes need to be the same... like twins!");
      clearPassword();
      return false;
    }

    const userData = {
      username: name,
      email: email,
      password: pass
    };

      let users = JSON.parse(localStorage.getItem("mamaUsers")) || [];
      users.push(userData);
      localStorage.setItem("mamaUsers", JSON.stringify(users));

      showAlert("🚀 Woohoo! You're all signed up and ready to rock!", "green");

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1500);
  };

  function clearPassword() {
    passFieldNew.value = "";
    passFieldConfirm.value = "";
    passFieldNew.dataset.raw = "";
    passFieldConfirm.dataset.raw = "";
  }
});
