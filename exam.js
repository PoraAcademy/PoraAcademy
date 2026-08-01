let questions = [];

let currentQuestion = 0;

let answers = [];

let timer;
let timeLeft = 1200;

/* ELEMENTS */

const startScreen =
document.getElementById("startScreen");

const examScreen =
document.getElementById("examScreen");

const resultScreen =
document.getElementById("resultScreen");

const startBtn =
document.getElementById("startBtn");

const questionText =
document.getElementById("questionText");

const optionsContainer =
document.getElementById("optionsContainer");

const questionNumber =
document.getElementById("questionNumber");

const totalQuestions =
document.getElementById("totalQuestions");

const progressBar =
document.getElementById("progressBar");

const prevBtn =
document.getElementById("prevBtn");

const nextBtn =
document.getElementById("nextBtn");

const submitBtn =
document.getElementById("submitBtn");

const timerElement =
document.getElementById("timer");

startBtn.addEventListener(
    "click",
    startExam
);

function startExam(){

    const selectedClass =
    document.getElementById(
        "classSelect"
    ).value;

    const selectedSubject =
    document.getElementById(
        "subjectSelect"
    ).value;

    if(
        !selectedClass ||
        !selectedSubject
    ){
        alert(
            "Class এবং Subject নির্বাচন করুন"
        );
        return;
    }

    if(
        !questionBank[selectedClass] ||
        !questionBank[selectedClass][selectedSubject]
    ){
        alert(
            "এই Subject এর Question এখনো যোগ করা হয়নি"
        );
        return;
    }

    questions =
    questionBank[selectedClass][selectedSubject];

    answers =
    new Array(questions.length).fill(null);

    totalQuestions.textContent =
    questions.length;

    startScreen.classList.add("hidden");

    examScreen.classList.remove("hidden");

    loadQuestion();

    startTimer();
}

function loadQuestion(){

    const q =
    questions[currentQuestion];

    questionText.textContent =
    q.question;

    questionNumber.textContent =
    currentQuestion + 1;

    optionsContainer.innerHTML = "";

    q.options.forEach(
        (option,index)=>{

        const div =
        document.createElement("div");

        div.classList.add("option");

        if(
            answers[currentQuestion]
            === index
        ){
            div.classList.add("selected");
        }

        div.innerText = option;

        div.addEventListener(
            "click",
            ()=>{

            answers[currentQuestion]
            = index;

            loadQuestion();

        });

        optionsContainer.appendChild(div);

    });

    updateProgress();
}

function updateProgress(){

    const percent =
    (
        (currentQuestion + 1)
        / questions.length
    ) * 100;

    progressBar.style.width =
    percent + "%";
}

nextBtn.addEventListener(
    "click",
    ()=>{

    if(
        currentQuestion <
        questions.length - 1
    ){
        currentQuestion++;
        loadQuestion();
    }

});

prevBtn.addEventListener(
    "click",
    ()=>{

    if(
        currentQuestion > 0
    ){
        currentQuestion--;
        loadQuestion();
    }

});