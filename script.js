 
const questions = [
    {
        question: "Kerajaan Hindu tertua di Indonesia adalah?",
        answers: [
            "Majapahit",
            "Kutai",
            "Sriwijaya",
            "Mataram Islam"
        ],
        correct: 1
    },
    {
        question: "Siapakah pendiri Kerajaan Majapahit?",
        answers: [
            "Gajah Mada",
            "Hayam Wuruk",
            "Raden Wijaya",
            "Ken Arok"
        ],
        correct: 2
    },
    {
        question: "Kerajaan Sriwijaya dikenal sebagai kerajaan?",
        answers: [
            "Maritim",
            "Agraris",
            "Industri",
            "Kolonial"
        ],
        correct: 0
    },
    {
        question: "Siapakah mahapatih terkenal dari Majapahit?",
        answers: [
            "Mpu Tantular",
            "Gajah Mada",
            "Sultan Agung",
            "Purnawarman"
        ],
        correct: 1
    },
    {
        question: "Kitab Sutasoma ditulis oleh?",
        answers: [
            "Mpu Prapanca",
            "Mpu Sedah",
            "Mpu Tantular",
            "Empu Kanwa"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

function showQuestion() {
    const q = questions[currentQuestion];

    quiz.innerHTML = `
        <h3>Soal ${currentQuestion + 1} dari ${questions.length}</h3>
        <h2>${q.question}</h2>
        <div id="answers"></div>
        <p id="feedback"></p>
    `;

    const answerBox = document.getElementById("answers");

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-button";

        button.onclick = () => checkAnswer(index);

        answerBox.appendChild(button);
    });
}

function checkAnswer(selected) {
    const correct = questions[currentQuestion].correct;
    const buttons = document.querySelectorAll(".answer-button");
    const feedback = document.getElementById("feedback");

    buttons.forEach(button => button.disabled = true);

    if (selected === correct) {
        score++;
        feedback.textContent = "Benar! Jawaban kamu tepat.";
    } else {
        feedback.textContent =
            "Belum tepat. Jawaban benar: " +
            questions[currentQuestion].answers[correct];
    }

    const nextButton = document.createElement("button");
    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "Lihat Hasil"
        : "Soal Berikutnya";

    nextButton.onclick = nextQuestion;

    quiz.appendChild(nextButton);
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quiz.innerHTML = "";

    const finalScore = Math.round(
        (score / questions.length) * 100
    );

    result.innerHTML = `
        <h2>Kuis Selesai!</h2>
        <h1>${finalScore}/100</h1>
        <p>Jawaban benar: ${score} dari ${questions.length}</p>
        <button onclick="restartQuiz()">Ulangi Kuis</button>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    result.innerHTML = "";
    showQuestion();
}

showQuestion();
