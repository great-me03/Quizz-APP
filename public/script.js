// ====== FIREBASE CONFIGURATION ======
const firebaseConfig = {
    apiKey: "AIzaSyDJqCktKUOoHasIFqULkZQMPyaYvpiHOQs",
    authDomain: "quzxieweww.firebaseapp.com",
    databaseURL: "https://quzxieweww-default-rtdb.firebaseio.com",
    projectId: "quzxieweww",
    storageBucket: "quzxieweww.firebasestorage.app",
    messagingSenderId: "648758742330",
    appId: "1:648758742330:web:d4f53c98225fccc649d403",
    measurementId: "G-GH4BHHD53J"
};

// Initialize Firebase (Legacy/Compat mode for local file support)
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// ====== QUIZ DATA ======
const quizData = {
    js: [
        { q: "Which symbol is used for comments in JS?", options: ["//", "/* */", "#", "$$"], answer: 0 },
        { q: "Which function converts JSON to object?", options: ["JSON.stringify", "JSON.parse", "parseJSON", "JSON.toObject"], answer: 1 },
        { q: "What is '===' in JS?", options: ["Assignment", "Strict equality", "Loose equality", "Comparison function"], answer: 1 }
    ],
    html: [
        { q: "HTML stands for?", options: ["Hyper Text Markup Language", "Hot Mail", "Hyperlinks Text Management", "High Text Markup Language"], answer: 0 },
        { q: "The tag for paragraph is?", options: ["<p>", "<para>", "<text>", "<h1>"], answer: 0 },
        { q: "HTML element attribute to link CSS?", options: ["src", "href", "link", "css"], answer: 2 }
    ],
    css: [
        { q: "CSS stands for?", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], answer: 0 },
        { q: "Property to change text color?", options: ["font-color", "color", "text-color", "fgcolor"], answer: 1 },
        { q: "Property to center block?", options: ["align:center", "text-align:center", "margin:auto", "center-block"], answer: 2 }
    ]
};

// ====== GLOBAL VARIABLES ======
let currentTopic = "";
let currentIndex = 0;
let score = 0;
let combo = 0;
let timer;
let timeLeft = 20;

// ====== DOM ELEMENTS ======
const authContainer = document.getElementById("authContainer");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const topicSelection = document.querySelector(".topic-selection");
const quizCard = document.querySelector(".quiz-card");
const scoreCard = document.getElementById("scoreCard");

const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const logoutBtn = document.getElementById("logoutBtn");
const themeToggle = document.getElementById("themeToggle");
const toSignup = document.getElementById("toSignup");
const toLogin = document.getElementById("toLogin");

const quizTopic = document.getElementById("quizTopic");
const questionText = document.getElementById("questionText");
const optionsDiv = document.getElementById("options");
const timeBar = document.getElementById("timeBar");
const timeText = document.getElementById("timeText");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const skipBtn = document.getElementById("skipBtn");
const homeBtn = document.getElementById("homeBtn");
const homeBtnEnd = document.getElementById("homeBtnEnd");
const restartBtn = document.getElementById("restartBtn");

const finalScore = document.getElementById("finalScore");
const accuracy = document.getElementById("accuracy");
const highScoreEl = document.getElementById("highScore");

// ====== THEME HANDLING ======
let theme = localStorage.getItem("theme") || "dark";
const applyTheme = () => {
    if (theme === "light") {
        document.body.classList.add("light-mode");
        themeToggle.innerText = "☀️";
    } else {
        document.body.classList.remove("light-mode");
        themeToggle.innerText = "🌙";
    }
};
themeToggle.addEventListener("click", () => {
    theme = (theme === "dark") ? "light" : "dark";
    localStorage.setItem("theme", theme);
    applyTheme();
});
applyTheme();

// ====== AUTHENTICATION LOGIC ======
toSignup.addEventListener("click", () => {
    loginForm.classList.add("hidden");
    signupForm.classList.remove("hidden");
});

toLogin.addEventListener("click", () => {
    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
});

signupBtn.addEventListener("click", () => {
    const user = document.getElementById("signupUser").value.trim();
    const pass = document.getElementById("signupPass").value.trim();
    if (user && pass) {
        localStorage.setItem(`user_${user}`, pass);
        alert("Account created successfully! Please log in.");
        toLogin.click();
    } else {
        alert("Please enter both a username and password.");
    }
});

loginBtn.addEventListener("click", () => {
    const user = document.getElementById("loginUser").value.trim();
    const pass = document.getElementById("loginPass").value.trim();
    const savedPass = localStorage.getItem(`user_${user}`);
    if (savedPass && savedPass === pass) {
        sessionStorage.setItem("currentUser", user);
        initApp();
    } else {
        alert("Invalid username or password.");
    }
});

logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem("currentUser");
    window.location.reload();
});

const initApp = () => {
    const currentUser = sessionStorage.getItem("currentUser");
    if (currentUser) {
        authContainer.classList.add("hidden");
        topicSelection.classList.remove("hidden");
        logoutBtn.classList.remove("hidden");
    } else {
        authContainer.classList.remove("hidden");
        topicSelection.classList.add("hidden");
        logoutBtn.classList.add("hidden");
    }
};
initApp();

// ====== QUIZ LOGIC ======
const topicCards = document.querySelectorAll(".topic-card");
topicCards.forEach(card => {
    card.addEventListener("click", () => {
        currentTopic = card.dataset.topic;
        startQuiz();
    });
});

function startQuiz() {
    currentIndex = 0;
    score = 0;
    combo = 0;
    topicSelection.classList.add("hidden");
    scoreCard.classList.add("hidden");
    quizCard.classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 20;
    updateTimerUI();

    const q = quizData[currentTopic][currentIndex];
    quizTopic.innerText = `${currentTopic.toUpperCase()} Quiz`;
    questionText.innerText = q.q;
    optionsDiv.innerHTML = "";

    q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.addEventListener("click", () => checkAnswer(i, btn));
        optionsDiv.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        updateTimerUI();
        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function updateTimerUI() {
    timeBar.style.width = `${(timeLeft / 20) * 100}%`;
    timeText.innerText = `${timeLeft}s`;
}

function checkAnswer(selected, btn) {
    const correct = quizData[currentTopic][currentIndex].answer;
    const isCorrect = selected === correct;

    if (isCorrect) {
        score += 10 + (combo * 2);
        combo++;
        btn.classList.add("correct");
    } else {
        combo = 0;
        btn.classList.add("wrong");
    }

    // Disable all options after selection
    const allBtns = optionsDiv.querySelectorAll("button");
    allBtns.forEach(b => b.disabled = true);

    setTimeout(nextQuestion, 800);
}

function nextQuestion() {
    currentIndex++;
    if (currentIndex < quizData[currentTopic].length) {
        loadQuestion();
    } else {
        endQuiz();
    }
}

// ====== END SCREEN & DATABASE ======
function endQuiz() {
    clearInterval(timer);
    quizCard.classList.add("hidden");
    scoreCard.classList.remove("hidden");

    finalScore.innerText = `Score: ${score}`;
    const totalPossible = quizData[currentTopic].length * 10;
    accuracy.innerText = `Accuracy: ${Math.round((score / totalPossible) * 100)}%`;

    let hs = localStorage.getItem(`${currentTopic}_HighScore`) || 0;
    if (score > hs) {
        localStorage.setItem(`${currentTopic}_HighScore`, score);
        hs = score;
    }
    highScoreEl.innerText = `Highscore: ${hs}`;

    saveToFirebase();
    if (score === totalPossible) showConfetti();
}

function saveToFirebase() {
    const user = sessionStorage.getItem("currentUser") || "Anonymous";
    const data = {
        username: user,
        topic: currentTopic,
        score: score,
        timestamp: new Date().toISOString()
    };

    try {
        const scoresRef = db.ref('scores');
        const newScoreRef = scoresRef.push();
        newScoreRef.set(data)
            .then(() => console.log("Success: Data saved to Firebase."))
            .catch(err => console.error("Firebase Error:", err));
    } catch (e) {
        console.error("Database Error:", e);
    }
}

// ====== NAVIGATION ======
function goHome() {
    quizCard.classList.add("hidden");
    scoreCard.classList.add("hidden");
    topicSelection.classList.remove("hidden");
}

homeBtn.addEventListener("click", goHome);
homeBtnEnd.addEventListener("click", goHome);
restartBtn.addEventListener("click", startQuiz);

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestion();
    }
});
skipBtn.addEventListener("click", nextQuestion);

// ====== EFFECTS ======
function showConfetti() {
    const confetti = document.createElement("div");
    confetti.innerHTML = "🎉🎉🎉";
    confetti.style.cssText = "position:fixed; top:40%; left:50%; transform:translateX(-50%); font-size:4rem; z-index:1000;";
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3000);
}
