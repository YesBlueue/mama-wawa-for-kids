<?php
session_start();

require_once "./config.php";

$username_err = $passcode_err = $login_err = "";
$username = $passcode = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
  if (empty(trim($_POST["username"]))) {
    $username_err = "Please enter your username or an email id.";
  } else {
    $username = trim($_POST["username"]);
  }

  if (empty(trim($_POST["passcode"]))) {
    $passcode_err = "Please enter your password.";
  } else {
    $passcode = trim($_POST["passcode"]);
  }


  if (empty($username_err) && empty($passcode_err)) {
 
    $sql = "SELECT id, username, password FROM users WHERE username = ? OR email = ?";

    if ($stmt = mysqli_prepare($link, $sql)) {
 
      mysqli_stmt_bind_param($stmt, "ss", $param_username, $param_username);

    
      $param_username = $username;

  
      if (mysqli_stmt_execute($stmt)) {
       
        mysqli_stmt_store_result($stmt);

       
        if (mysqli_stmt_num_rows($stmt) == 1) {
          
          mysqli_stmt_bind_result($stmt, $id, $username, $hashed_password);

          if (mysqli_stmt_fetch($stmt)) {
           
            if (password_verify($passcode, $hashed_password)) {

              
              $_SESSION["id"] = $id;
              $_SESSION["username"] = $username;
              $_SESSION["loggedin"] = TRUE;

         
              echo "<script>" . "window.location.href='home.php'" . "</script>";
              exit;
            } else {
              
              $login_err = "The email or password you entered is incorrect.";
            }
          }
        } else {
         
          $login_err = "Invalid username or password.";
        }
      } else {
        echo "<script>" . "alert('Oops! Something went wrong. Please try again later.');" . "</script>";
        echo "<script>" . "window.location.href='./home.html'" . "</script>";
        exit;
      }

      
      mysqli_stmt_close($stmt);
    }
  }

  
  mysqli_close($link);
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Account - MaMa WaWa</title>
    <link rel="stylesheet" href="styles/signup.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Darumadrop+One&family=Patrick+Hand&family=Potta+One&family=Pangolin&family=Rubik+Spray+Paint&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">
</head>
<body> 
    <audio src="assets/audios/background_sign.wav" autoplay loop></audio>

    <div id="alertContainer"></div>

    <img id="backButton" onclick="location.href='home.html'" src="assets/web_back_button.png">
    <div class="illustration">
        <img src="assets/mama_wawa_login.png">
    </div>
    <div class="formField">
            <h1>Sign in below!</h1>
            <fieldset>
                <form id="login" onsubmit="acti">
                    <span>
                        <i class="bi bi-person"></i>
                        <input type="text" name="username" id="username" placeholder="Username">
                    </span>
                    <span>
                        <i class="bi bi-envelope"></i>
                        <input type="email" name="email" id="email" placeholder="Email Address">
                    </span>
                    <span>
                        <i class="bi bi-key"></i>
                        <input type="password" name="passcode" id="passcode" placeholder="Password">
                    </span>
                </form>
            </fieldset>
            <button onclick="validateLogin()">Log in!</button>
            <div class="switch">
                <p>Don't have an account? <span onclick="location.href='register.html'">Just create one!</span></p>
            </div>
    </div>
    
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script src="javascript/home.js"></script>
    <script>
        AOS.init();
    </script>
    <div class="sky">
        <div class="flower f1">
            <span class="petal">
                <img src="assets/flower_kantkaw.png">
            </span>
        </div>
        <div class="flower f2">
            <span class="petal">
                <img src="assets/flower_kantkaw.png">
            </span>
        </div>
        <div class="flower f3">
            <span class="petal">
                <img src="assets/flower_kantkaw.png">
            </span></div>
        <div class="flower f4">
            <span class="petal">
                <img src="assets/flower_kantkaw.png">
            </span></div>
        <div class="flower f5">
            <span class="petal">
                <img src="assets/flower_kantkaw.png">
            </span>
        </div>
    </div>

    <button id="muteBtn">
        <img id="muteIcon" src="assets/voice_on_button.png">
    </button>
    <script type="text/javascript">
        document.addEventListener("DOMContentLoaded", () => {
            const backgroundMusic = document.querySelector('audio');
            const muteBtn = document.getElementById("muteBtn");
            const muteIcon = document.getElementById("muteIcon");

            let isMuted = false;
            let fadeTimeout;

            muteBtn.addEventListener("click", () => {
                isMuted = !isMuted;
                backgroundMusic.muted = isMuted;
                muteIcon.src = isMuted 
                    ? "assets/voice_off_button.png" 
                    : "assets/voice_on_button.png";
            });

            function startFadeTimer() {
                clearTimeout(fadeTimeout);
                fadeTimeout = setTimeout(() => {
                    muteBtn.style.opacity = "0.1";
                }, 3000);
            }

            muteBtn.addEventListener("mouseenter", () => {
                muteBtn.style.opacity = "1";
                clearTimeout(fadeTimeout);
            });

            muteBtn.addEventListener("mouseleave", () => {
                startFadeTimer();
            });

            startFadeTimer();
        });
    </script>
    <script src="javascript/signup.js"></script>
</body>
</html>