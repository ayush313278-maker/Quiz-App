let quizData = [];
let currentQuestion = 0;
let score = 0;
let timer = 15;
let timerInterval;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");

const timerElement = document.getElementById("timer");
const progressElement = document.getElementById("progress");

async function loadQuiz() {
    const response = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
    const data = await response.json();

    quizData = data.results;
    currentQuestion = 0;
    score = 0;

    showQuestion();
}

function showQuestion() {
    clearInterval(timerInterval);
    timer = 15;

    timerElement.innerHTML = "Time Left: " + timer + "s";
    progressElement.innerHTML =
        `Question ${currentQuestion + 1} / ${quizData.length}`;

    timerInterval = setInterval(() => {
        timer--;
        timerElement.innerHTML = "Time Left: " + timer + "s";

        if (timer <= 0) {
            clearInterval(timerInterval);
            nextQuestion();
        }
    }, 1000);

    const q = quizData[currentQuestion];

    question.innerHTML = q.question;

    answers.innerHTML = "";

    const options = [...q.incorrect_answers];
    options.push(q.correct_answer);

    options.sort(() => Math.random() - 0.5);

    options.forEach(option => {
        const btn = document.createElement("button");

        btn.classList.add("option");
        btn.innerHTML = option;

        btn.onclick = () => {

            clearInterval(timerInterval);

            Array.from(answers.children).forEach(button => {

                button.disabled = true;

                if (button.innerHTML === q.correct_answer) {
                    button.classList.add("correct");
                }
            });

            if (option === q.correct_answer) {
                score++;
            } else {
                btn.classList.add("wrong");
            }
        };

        answers.appendChild(btn);
    });
}

function nextQuestion() {

    clearInterval(timerInterval);

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        showQuestion();
    } else {
        showResult();
    }
}

nextBtn.onclick = nextQuestion;

function showResult() {

    question.innerHTML = "🎉 Quiz Finished!";

    answers.innerHTML = `
        <h2>Your Score: ${score}/${quizData.length}</h2>
        <button id="restart-btn">Restart Quiz</button>
    `;

    timerElement.innerHTML = "";
    progressElement.innerHTML = "";

    nextBtn.style.display = "none";

    document
        .getElementById("restart-btn")
        .onclick = () => {

            nextBtn.style.display = "block";

            loadQuiz();
        };
}

loadQuiz();