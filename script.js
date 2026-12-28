
const questions = [
    {
        question: "What does HTML stand for?",
        answers: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Markup Language", "Home Text Markup Language"],
        correct: 0
    },
    {
        question: "What does CSS stand for?",
        answers: ["Computer Style Sheet", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"],
        correct: 1
    },
    {
        question: "Which language adds functionality to a webpage?",
        answers: ["HTML", "CSS", "JavaScript", "SQL"],
        correct: 2
    },
    {
        question: "Which company developed Java?",
        answers: ["Microsoft", "Sun Microsystems", "Google", "Apple"],
        correct: 1
    },
    {
        question: "Which symbol is used for single-line comments in JavaScript?",
        answers: ["//", "##", "**", "%%"],
        correct: 0
    },
    {
        question: "Which tag is used to create a paragraph in HTML?",
        answers: ["<h1>", "<p>", "<div>", "<br>"],
        correct: 1
    },
    {
        question: "Which property changes text colour in CSS?",
        answers: ["background", "font-size", "color", "margin"],
        correct: 2
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        answers: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: ["int", "string", "let", "define"],
        correct: 2
    },
    {
        question: "Which language is mainly used for database queries?",
        answers: ["SQL", "HTML", "CSS", "XML"],
        correct: 0
    },
    {
        question: "What does CPU stand for?",
        answers: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"],
        correct: 0
    },
    {
        question: "Which is an input device?",
        answers: ["Monitor", "Printer", "Keyboard", "Speaker"],
        correct: 2
    },
    {
        question: "Which data type stores true or false values?",
        answers: ["Integer", "Boolean", "String", "Float"],
        correct: 1
    },
    {
        question: "Which loop executes at least once?",
        answers: ["for", "while", "do-while", "nested for"],
        correct: 2
    },
    {
        question: "What does RAM stand for?",
        answers: ["Read Access Memory", "Random Access Memory", "Run Active Memory", "Real Application Memory"],
        correct: 1
    },
    {
        question: "Which symbol is used for multiplication in Java?",
        answers: ["x", "*", "#", "%"],
        correct: 1
    },
    {
        question: "Which HTML tag is used to display an image?",
        answers: ["<image>", "<pic>", "<img>", "<src>"],
        correct: 2
    },
    {
        question: "Which method displays a message in the browser console?",
        answers: ["console.log()", "print()", "display()", "show()"],
        correct: 0
    },
    {
        question: "What does URL stand for?",
        answers: ["Uniform Resource Locator", "Universal Record Link", "User Reference Location", "Uniform Read Language"],
        correct: 0
    },
    {
        question: "Which of these is an operating system?",
        answers: ["Python", "Windows", "HTML", "MySQL"],
        correct: 1
    }
];
let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answerButtons");
const questionNumber = document.getElementById("questionNumber");
const timerElement = document.getElementById("timer");
const nextButton = document.getElementById("nextButton");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const scoreText = document.getElementById("scoreText");
const restartButton = document.getElementById("restartButton");

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    quizBox.style.display = "block";
    resultBox.style.display = "none";
    showQuestion();
}

function showQuestion() {
    clearInterval(timer);
    timeLeft = 30;

    timerElement.textContent = "Time: " + timeLeft + "s";
    questionNumber.textContent =
        "Question " + (currentQuestion + 1) + " / " + questions.length;

    const current = questions[currentQuestion];
    questionElement.textContent = current.question;

    answerButtons.innerHTML = "";
    nextButton.style.display = "none";

    current.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.textContent = answer;

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        answerButtons.appendChild(button);
    });

    startTimer();
}

function selectAnswer(selected, selectedButton) {
    clearInterval(timer);

    const correctAnswer = questions[currentQuestion].correct;
    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selected === correctAnswer) {
        score++;
    } else {
        selectedButton.classList.add("wrong");
    }

    nextButton.style.display = "block";
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerElement.textContent = "Time: " + timeLeft + "s";

        if (timeLeft <= 0) {
            clearInterval(timer);

            const correctAnswer = questions[currentQuestion].correct;
            const buttons = answerButtons.querySelectorAll("button");

            buttons.forEach((button, index) => {
                button.disabled = true;

                if (index === correctAnswer) {
                    button.classList.add("correct");
                }
            });

            nextButton.style.display = "block";
        }
    }, 1000);
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    clearInterval(timer);
    quizBox.style.display = "none";
    resultBox.style.display = "block";

    scoreText.textContent =
        "Your Score: " + score + " / " + questions.length;
}

restartButton.addEventListener("click", startQuiz);

startQuiz();