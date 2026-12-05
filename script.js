// ===================================
// 1. START LEARNING
// ===================================

function startLearning() {
    document.querySelector(".flashcards-section").scrollIntoView({
        behavior: "smooth"
    });
}


// ===================================
// 2. FLASHCARDS
// ===================================

const flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language. It is used to create web pages."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets. It is used to style web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make websites interactive."
    },
    {
        question: "What is Python?",
        answer: "Python is a high-level programming language known for its simple syntax."
    },
    {
        question: "What is an API?",
        answer: "API stands for Application Programming Interface. It allows applications to communicate."
    }
];

let currentCard = 0;

function displayCard() {

    document.getElementById("question").innerText =
        flashcards[currentCard].question;

    document.getElementById("answer").innerText =
        flashcards[currentCard].answer;

    document.getElementById("answer").style.display = "none";

    document.getElementById("hint").style.display = "block";

    document.getElementById("cardNumber").innerText =
        "Card " + (currentCard + 1) + " of " + flashcards.length;
}


function flipCard() {

    let answer = document.getElementById("answer");
    let hint = document.getElementById("hint");

    if (answer.style.display === "none") {
        answer.style.display = "block";
        hint.style.display = "none";
    } else {
        answer.style.display = "none";
        hint.style.display = "block";
    }
}


function nextCard(event) {

    if (event) event.stopPropagation();

    currentCard++;

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    displayCard();
}


function previousCard(event) {

    if (event) event.stopPropagation();

    currentCard--;

    if (currentCard < 0) {
        currentCard = flashcards.length - 1;
    }

    displayCard();
}


// ===================================
// 3. QUIZ QUESTIONS
// ===================================

const questionBank = {

    Easy: [
        {
            question: "What does HTML stand for?",
            options: [
                "HyperText Markup Language",
                "HighText Machine Language",
                "Hyper Transfer Markup Language",
                "Home Tool Markup Language"
            ],
            answer: 0
        },
        {
            question: "Which language is used to style web pages?",
            options: [
                "Python",
                "CSS",
                "Java",
                "C"
            ],
            answer: 1
        },
        {
            question: "Which symbol is used for comments in JavaScript (single line)?",
            options: [
                "<!-- -->",
                "**",
                "//",
                "##"
            ],
            answer: 2
        }
    ],

    Medium: [
        {
            question: "Which method is used to select an element by ID in JavaScript?",
            options: [
                "getElementById()",
                "getElement()",
                "queryID()",
                "selectID()"
            ],
            answer: 0
        },
        {
            question: "Which HTML tag is used to create a hyperlink?",
            options: [
                "<link>",
                "<a>",
                "<href>",
                "<url>"
            ],
            answer: 1
        },
        {
            question: "Which keyword is used to declare a constant in JavaScript?",
            options: [
                "var",
                "let",
                "const",
                "static"
            ],
            answer: 2
        }
    ],

    Hard: [
        {
            question: "Which array method creates a new array by transforming every element?",
            options: [
                "forEach()",
                "map()",
                "push()",
                "pop()"
            ],
            answer: 1
        },
        {
            question: "Which method converts a JSON string into a JavaScript object?",
            options: [
                "JSON.stringify()",
                "JSON.parse()",
                "JSON.convert()",
                "JSON.object()"
            ],
            answer: 1
        },
        {
            question: "Which JavaScript feature allows code to wait for a Promise?",
            options: [
                "await",
                "switch",
                "break",
                "continue"
            ],
            answer: 0
        }
    ]

};


// ===================================
// 4. QUIZ VARIABLES
// ===================================

let currentDifficulty = "Easy";

let currentQuestion = null;

let quizScore = 0;

let quizCount = 0;

let askedQuestions = [];

let totalAnswered =
    Number(localStorage.getItem("totalAnswered")) || 0;

let correctAnswersCount =
    Number(localStorage.getItem("correctAnswersCount")) || 0;


// ===================================
// 5. LOAD QUIZ QUESTION
// ===================================

function loadQuestion() {

    let availableQuestions =
        questionBank[currentDifficulty].filter(
            question => !askedQuestions.includes(question.question)
        );

    if (availableQuestions.length === 0) {

        availableQuestions = Object.values(questionBank)
            .flat()
            .filter(question =>
                !askedQuestions.includes(question.question)
            );
    }

    if (availableQuestions.length === 0) {
        finishQuiz();
        return;
    }

    let randomIndex =
        Math.floor(Math.random() * availableQuestions.length);

    currentQuestion = availableQuestions[randomIndex];

    askedQuestions.push(currentQuestion.question);

    document.getElementById("quizQuestion").innerText =
        currentQuestion.question;

    document.getElementById("difficulty").innerText =
        "Difficulty: " + currentDifficulty;

    document.getElementById("feedback").innerText = "";

    document.getElementById("nextQuestion").style.display = "none";

    document.getElementById("score").innerText =
        "Score: " + quizScore + " / " + quizCount;

    let optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    currentQuestion.options.forEach((option, index) => {

        let button = document.createElement("button");

        button.innerText = option;

        button.classList.add("option-button");

        button.addEventListener("click", function () {
            checkAnswer(index);
        });

        optionsDiv.appendChild(button);

    });
}


// ===================================
// 6. CHECK ANSWER
// ===================================

function checkAnswer(selected) {

    if (currentQuestion === null) return;

    let buttons = document.querySelectorAll("#options button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    quizCount++;

    totalAnswered++;

    if (selected === currentQuestion.answer) {

        quizScore++;

        correctAnswersCount++;

        document.getElementById("feedback").innerText =
            "Correct Answer! 🎉";

        // Increase difficulty
        if (currentDifficulty === "Easy") {
            currentDifficulty = "Medium";
        } else if (currentDifficulty === "Medium") {
            currentDifficulty = "Hard";
        }

    } else {

        document.getElementById("feedback").innerText =
            "Wrong Answer! Correct answer: " +
            currentQuestion.options[currentQuestion.answer];

        // Decrease difficulty
        if (currentDifficulty === "Hard") {
            currentDifficulty = "Medium";
        } else if (currentDifficulty === "Medium") {
            currentDifficulty = "Easy";
        }
    }

    document.getElementById("score").innerText =
        "Score: " + quizScore + " / " + quizCount;

    localStorage.setItem("totalAnswered", totalAnswered);

    localStorage.setItem(
        "correctAnswersCount",
        correctAnswersCount
    );

    updateProgress();

    document.getElementById("nextQuestion").style.display =
        "inline-block";
}


// ===================================
// 7. NEXT QUESTION
// ===================================

function nextQuestion() {

    if (quizCount >= 5) {

        finishQuiz();

    } else {

        loadQuestion();

    }
}


// ===================================
// 8. FINISH QUIZ
// ===================================

function finishQuiz() {

    currentQuestion = null;

    // Save quiz history
    let history =
        JSON.parse(localStorage.getItem("quizHistory")) || [];

    history.push({
        score: quizScore,
        total: 5,
        difficulty: currentDifficulty,
        date: new Date().toLocaleString()
    });

    localStorage.setItem(
        "quizHistory",
        JSON.stringify(history)
    );

    document.getElementById("quizQuestion").innerText =
        "Quiz Completed! 🎉";

    document.getElementById("options").innerHTML = "";

    document.getElementById("feedback").innerText =
        "Your Score: " + quizScore + " / 5";

    document.getElementById("difficulty").innerText =
        "Final Difficulty: " + currentDifficulty;

    document.getElementById("nextQuestion").style.display =
        "none";

    document.getElementById("restartQuiz").style.display =
        "inline-block";

    document.getElementById("score").innerText =
        "Final Score: " + quizScore + " / 5";

    displayQuizHistory();
}


// ===================================
// 9. RESTART QUIZ
// ===================================

function restartQuiz() {

    quizScore = 0;

    quizCount = 0;

    currentDifficulty = "Easy";

    currentQuestion = null;

    askedQuestions = [];

    document.getElementById("restartQuiz").style.display =
        "none";

    document.getElementById("nextQuestion").style.display =
        "none";

    document.getElementById("score").innerText = "";

    loadQuestion();
}


// ===================================
// 10. DISPLAY QUIZ HISTORY
// ===================================

function displayQuizHistory() {

    let history =
        JSON.parse(localStorage.getItem("quizHistory")) || [];

    let historyDiv =
        document.getElementById("quizHistory");

    if (!historyDiv) return;

    historyDiv.innerHTML = "";

    if (history.length === 0) {

        historyDiv.innerHTML =
            "<p>No quiz attempts yet.</p>";

        return;
    }

    history.forEach((attempt, index) => {

        let item = document.createElement("p");

        item.innerText =
            "Attempt " + (index + 1) +
            " | Score: " + attempt.score + "/" + attempt.total +
            " | Difficulty: " + attempt.difficulty +
            " | Date: " + attempt.date;

        historyDiv.appendChild(item);

    });
}


// ===================================
// 11. UPDATE PROGRESS DASHBOARD
// ===================================

function updateProgress() {

    let accuracy = totalAnswered === 0
        ? 0
        : Math.round(
            (correctAnswersCount / totalAnswered) * 100
        );

    document.getElementById("totalQuestions").innerText =
        totalAnswered;

    document.getElementById("correctAnswers").innerText =
        correctAnswersCount;

    document.getElementById("accuracy").innerText =
        accuracy + "%";

    document.getElementById("progressFill").style.width =
        accuracy + "%";
}


// ===================================
// 12. RESET PROGRESS
// ===================================

function resetProgress() {

    let confirmReset = confirm(
        "Are you sure you want to reset all your progress and quiz history?"
    );

    if (!confirmReset) return;

    totalAnswered = 0;

    correctAnswersCount = 0;

    localStorage.removeItem("totalAnswered");

    localStorage.removeItem("correctAnswersCount");

    localStorage.removeItem("quizHistory");

    updateProgress();

    displayQuizHistory();

    alert("Your progress and quiz history have been reset!");
}


// ===================================
// 13. INITIALIZE WEBSITE
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    displayCard();

    loadQuestion();

    updateProgress();

    displayQuizHistory();

});