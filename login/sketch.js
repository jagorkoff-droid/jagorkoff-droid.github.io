// Login Page

const GAME_TITLE = "Backfire";

let introVideo;

let loginImage;
let loginImageOpacity = 255;

let titleFont;
let subtitleFont;

let usernameInput;
let passwordInput;

let loginButton;
let signUpButton;
let statusElement;
let loginPanel;

let currentScreen = "intro";

let isSignUp = false;

let isLoading = false;
let statusMessage = "";
let statusMessageColor = "#ffffff";

const SERVER_URL = "http://192.168.0.250:3001";

async function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();

  introVideo = createVideo("initial-cutscene.mp4");
  introVideo.hide();

  loginImage = await loadImage("login-page-image.png");

  titleFont = await loadFont("rajdhani.bold.ttf");
  subtitleFont = await loadFont("rajdhani.medium.ttf");

  introVideo.elt.addEventListener("ended", () => {
    currentScreen = "login";
  });

  createLoginParameters();
}

function draw() {
  displayScreens();
}

function displayScreens() {
  if (currentScreen === "intro") {
    displayInitialCutscene();
  }
  else if (currentScreen === "login") {
    displayLoginPage();
  }
  else if (currentScreen === "success") {
    background(0);

    textFont(titleFont);
    textSize(60);
    textAlign(CENTER, CENTER);
    fill(255);

    text("Login Succesful", width / 2, height / 2);

    textAlign(LEFT, BASELINE);
  }
}


function displayInitialCutscene() {
  image(introVideo, 0, 0, width, height);
  introVideo.play();
}

function displayLoginPage() {
  loginImageOpacity -= 20;
  loginImageOpacity = max(loginImageOpacity, 0);

  image(loginImage, 0, 0, width, height);

  fill(0, 0, 0, loginImageOpacity);
  rect(0, 0, width, height);

  textFont(titleFont);
  textSize(200);
  textStyle(BOLD);
  fill(255);
  text(GAME_TITLE, width / 10 - 8, height / 4);

  textFont(subtitleFont);
  textSize(70);
  fill(130);
  text(isSignUp ? "User Sign Up" : "User Login", width / 10, height / 4 + 70);

  showLoginParameters();
}

function createLoginParameters() {
  // Main panel
  loginPanel = createDiv();
  loginPanel.style("width", "380px");
  loginPanel.style("padding", "35px");
  loginPanel.style("background", "rgba(10, 14, 20, 0.85)");
  loginPanel.style("border", "1px solid rgba(255, 255, 255, 0.35)");
  loginPanel.style("border-radius", "8px");
  loginPanel.style("box-sizing", "border-box");

  // Username
  usernameInput = createInput("");
  usernameInput.attribute("placeholder", "Username");
  usernameInput.parent(loginPanel);

  // Password
  passwordInput = createInput("");
  passwordInput.attribute("placeholder", "Password");
  passwordInput.parent(loginPanel);

  // Status message
  statusElement = createP("");
  statusElement.parent(loginPanel);
  statusElement.id("status-message");

  statusElement.style("width", "100%");
  statusElement.style("text-align", "center");
  statusElement.style("font-family", "arial");
  statusElement.style("font-size", "14px");
  statusElement.style("letter-spacing", "1px");
  statusElement.style("margin", "0 0 15px 0");
  statusElement.style("min-height", "18px");

  // Inpuy styling
  let inputs = [usernameInput, passwordInput];

  for (let input of inputs) {
    input.style("width", "100%");
    input.style("height", "48px");
    input.style("margin-bottom", "18px");
    input.style("padding", "0 14px");
    input.style("box-sizing", "border-box");
    input.style("background", "rgba(155, 155, 155, 0.6)");
    input.style("border", "1px solid rgba(255, 255, 255, 0.15)");
    input.style("border-radius", "4px");
    input.style("color", "#ffffff");
    input.style("font-size", "15px");
    input.style("letter-spacing", "2px");
    input.style("outline", "none");
  }

  // Login button
  loginButton = createButton("Login");
  loginButton.parent(loginPanel);
  loginButton.mousePressed(authenticateUser);

  loginButton.style("width", "100%");
  loginButton.style("height", "48px");
  loginButton.style("background", "#e65b24");
  loginButton.style("border", "none");
  loginButton.style("border-radius", "4px");
  loginButton.style("color", "#4d4d4d");
  loginButton.style("font-size", "16px");
  loginButton.style("font-weight", "bold");
  loginButton.style("letter-spacing", "3px");
  loginButton.style("cursor", "pointer");

  signUpButton = createButton("No Account? Sign Up");
  signUpButton.parent(loginPanel);

  signUpButton.style("width", "100%");
  signUpButton.style("height", "40px");
  signUpButton.style("margin-top", "12px");
  signUpButton.style("background", "transparent");
  signUpButton.style("border", "1px solid rgba(255, 110, 40, 0.4)");
  signUpButton.style("border-radius", "4px");
  signUpButton.style("color", "#FF7837");
  signUpButton.style("font-size", "13px");
  signUpButton.style("font-weight", "bold");
  signUpButton.style("letter-spacing", "2px");
  signUpButton.style("cursor", "pointer");

  signUpButton.mouseOver(() => {
    signUpButton.style("background", "rgba(255, 110, 40, 0.15)");
  });
  signUpButton.mouseOut(() => {
    signUpButton.style("background", "transparent");
  });

  signUpButton.mousePressed(() => {
    if (!isSignUp) {
      isSignUp = true;
  
      loginButton.html("Sign Up");
      signUpButton.html("Back");
    }
    else {
      if (isSignUp) {
        isSignUp = false;

        loginButton.html("Login");
        signUpButton.html("No Account? Sign Up");
      }
    }

  });

  loginPanel.hide();
}

function showLoginParameters() {
  loginPanel.position(width / 10, height / 3 + 50);
  loginPanel.show();
}

async function authenticateUser() {
  if (isLoading) {
    return;
  }

  const username = usernameInput.value().trim();
  const password = passwordInput.value();

  if (!username || !password) {
    statusMessage = "Please Enter Your Username and Password";
    statusMessageColor = "#ff5555";
    updateStatusMessage();
    return;
  }

  isLoading = true;
  statusMessage = "Connecting...";
  statusMessageColor = "#ffffff";
  updateStatusMessage();

  loginButton.html("Please Wait...");
  loginButton.attribute("disabled", "");

  try {
    const endpoint = isSignUp ? "/api/signup" : "/api/login";

    const response = await fetch(SERVER_URL + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json"},
      body: JSON.stringify({
        username: username,
        password: password,
      })
    });

    const result = await response.json();

    if (result.success) {
      if (isSignUp) {
        statusMessage = "Sign Up Successful";
        statusMessageColor = "#55ff88";
        updateStatusMessage();

        usernameInput.value("");
        passwordInput.value("");

        isSignUp = false;
        loginButton.html("Login");
        signUpButton.html("No Account? Sign Up");
      }
      else {
        statusMessage = "Login Successful";
        statusMessageColor = "#55ff88";
        updateStatusMessage();
        loginPanel.hide();

        // Temporary success screen
        currentScreen = "success";
      }
    }
    else {
      statusMessage = result.message;
      statusMessageColor = "#ff5555";
      updateStatusMessage();
    }
  }
  catch (error) {
    console.error("Authentication Error:", error);

    statusMessage = "Unable To Connect To Server";
    statusMessageColor = "#ff5555";
    updateStatusMessage();
  }

  isLoading = false;
  loginButton.removeAttribute("disabled");

  if (currentScreen !== "success") {
    loginButton.html(isSignUp ? "Sign Up" : "Login");
  }
}

function updateStatusMessage() {
  statusElement.html(statusMessage);
  statusElement.style("color", statusMessageColor);
}