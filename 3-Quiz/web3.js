// Quiz


const questions = [
    {
        question: "Which is the largest animal in the world?",
        answers: [
            {text: "Shark" , correct: false},
            {text: "Blue Whale" , correct: true},
            {text: "Elephant" , correct: false},
            {text: "Giraffe" , correct: false},
        ]
    },
    {
        question: "Which is the smallest country in the world?",
        answers: [
            {text: "Vatican City" , correct: true},
            {text: "Pakistan" , correct: false},
            {text: "South Korea" , correct: false},
            {text: "Japan" , correct: false},
        ]
    },
    {
        question: "Which is the largest dessert in the world?",
        answers: [
            {text: "Kalahari" , correct: false},
            {text: "Gobi" , correct: false},
            {text: "Sahara" , correct: true},
            {text: "Antarctica" , correct: false},
        ]
    },
    {
        question: "Which is the smallest continent in the world?",
        answers: [
            {text: "Asia" , correct: false},
            {text: "Africa" , correct: false},
            {text: "Arctic" , correct: false},
            {text: "Australia" , correct: true},
        ]
    }
];

const questElement = document.getElementById("question");
const ansBtns = document.getElementById("ansbtns");
const nextBtn = document.getElementById("nextbtn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextBtn.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    const questionNo = currentQuestionIndex + 1;
    questElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        button.dataset.correct = answer.correct;
        button.addEventListener("click", selectAnswer);
        ansBtns.appendChild(button);
    });
}

function resetState() {
    nextBtn.style.display = "none";
    while(ansBtns.firstChild){
        ansBtns.removeChild(ansBtns.firstChild);
    }
}

function selectAnswer(event){
    const selectedBtn = event.target;
    const iscorrect = selectedBtn.dataset.correct === "true";

    Array.from(ansBtns.children).forEach(button => {
        button.disabled = true;
        const correct = button.dataset.correct === "true";
        button.classList.toggle("correct", correct);
        button.classList.toggle("incorrect", !correct);
    });

    if (iscorrect) {
        score++;
    }

    nextBtn.style.display = "inline-block";
}

function handleNextClick(){
    if (nextBtn.dataset.action === "restart") {
        nextBtn.innerHTML = "Next";
        delete nextBtn.dataset.action;
        startQuiz();
        return;
    }

    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        questElement.innerHTML = `Quiz complete! Score: ${score} / ${questions.length}`;
        ansBtns.innerHTML = "";
        nextBtn.innerHTML = "Restart";
        nextBtn.dataset.action = "restart";
    }
}

nextBtn.addEventListener("click", handleNextClick);

startQuiz();

