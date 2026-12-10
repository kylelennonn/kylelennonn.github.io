const questions = [
    {
        chapter: "Chapter 8: Public Goods, Common Resources and Merit Goods",
        question: "If a good must be paid for in order to use it, it is:",
        possibleAnswers: ["Excludable", "Common", "Rival", "Public"],
        correctAnswer: "Excludable"
    },
    {
        chapter: "Chapter 8: Public Goods, Common Resources and Merit Goods",
        question: "What part of the economy is owned and controlled by the government?",
        possibleAnswers: ["Private Sector", "Tertiary Sector", "Primary Sector", "Public Sector"],
        correctAnswer: "Public Sector"
    },
    {
        chapter: "Chapter 8: Public Goods, Common Resources and Merit Goods",
        question: "What type of goods are common resources?",
        possibleAnswers: ["Excludable and Rival", "Non-Excludable and Non-Rival", "Non-Excludable and Rival", "Excludable and Non-Rival"],
        correctAnswer: "Non-Excludable and Rival"
    },
    {
        chapter: "Chapter 8: Public Goods, Common Resources and Merit Goods",
        question: "Which option is not an example of a private good?",
        possibleAnswers: ["Fanta Orange", "IKEA Desk", "Adidas Jumper", "Disney Plus Subscription"],
        correctAnswer: "Disney Plus Subscription"
    },
    {
        chapter: "Chapter 8: Public Goods, Common Resources and Merit Goods",
        question: "What is a free rider?",
        possibleAnswers: [
            "A customer who cancels after free trials expire for club goods.",
            "Someone who benefits from a good without contributing any cost.",
            "Someone who depends on the generosity of others.",
            "A negative externality that occurs when de-merit goods are over-consumed."
        ],
        correctAnswer: "Someone who benefits from a good without contributing any cost."
    },
    {
        chapter: "Chapter 8: Public Goods, Common Resources and Merit Goods",
        question: "What does MSB stand for?",
        possibleAnswers: ["Marginal Social Benefit", "Maximum Societal Benefit", "Minimum Safety Boundaries", "Market Strategy Benchmark"],
        correctAnswer: "Marginal Social Benefit"
    },
    {
        chapter: "Chapter 8: Public Goods, Common Resources and Merit Goods",
        question: "What is the optimum provision of a public good?",
        possibleAnswers: [
            "When Marginal Social Cost is less than Marginal Social Benefit",
            "When Marginal Social Cost is equal to Marginal Social Benefit",
            "When Marginal Social Cost is greater than Marginal Social Benefit",
            "When Marginal Social Cost is exactly half the Marginal Social Benefit"
        ],
        correctAnswer: "When Marginal Social Cost is equal to Marginal Social Benefit"
    },
    {
        chapter: "Chapter 8: Public Goods, Common Resources and Merit Goods",
        question: "Which option is an example of the tragedy of the commons?",
        possibleAnswers: [
            "A family cannot use their shared television as the power is down.",
            "An abundance of people using Netflix causes the site to crash.",
            "A shop throws away expired food reducing the amount available for customers.",
            "A collection of fishermen overfishes in their local lake leaving no remaining fish."
        ],
        correctAnswer: "A collection of fishermen overfishes in their local lake leaving no remaining fish."
    },
    {
        chapter: "Chapter 8: Public Goods, Common Resources and Merit Goods",
        question: "Why are merit goods under-consumed?",
        possibleAnswers: [
            "They always come with a social cost",
            "Imperfect information about the benefits",
            "Their private cost will always outweigh the benefits they provide",
            "They are produced in inadequate quantities to meet the buyers demand"
        ],
        correctAnswer: "Imperfect information about the benefits"
    },
    {
        chapter: "Chapter 8: Public Goods, Common Resources and Merit Goods",
        question: "Which option is not an example of a de-merit good?",
        possibleAnswers: ["Alcohol", "Cigarettes", "Vaccines", "Fast Food"],
        correctAnswer: "Vaccines"
    }
];

let q_progress = document.getElementById("q_progress");
let q_container = document.getElementById("q_container");
let answers_container = document.getElementById("answers_container");
let currentQ = 0;
let answer_count = 0;

function showVideo() {
    q_progress.innerHTML = "";
    q_container.innerHTML = `
        <h2 class="title_text">Watch the video in full to start the quiz</h2>

        <video id="video1" width="100%" controls>
            <source src="img/chapter8.mp4">
        </video>
    `;

    answers_container.innerHTML = `
        <button id="showQuiz" class="disabledButton" disabled>Start Quiz</button>
    `;

    document.getElementById("video1").addEventListener("ended", () => {
        document.getElementById("showQuiz").disabled = false;
        document.getElementById("showQuiz").classList.remove("disabledButton")
    });

    document.getElementById("showQuiz").addEventListener('click', () => {
        renderQs(currentQ);
    });
};


function renderQs(index) {
    q_progress.innerHTML = ""
    questions.forEach(() => {
        q_progress.insertAdjacentHTML("beforeend", "<span></span>");
    });

    let spans = document.querySelectorAll("span");
        answers_container.innerHTML = ""

    for (let i = 0; i <= currentQ; i++) {
        spans[i].classList.add("seen");
    }

    q_container.innerHTML = `
        <p>${questions[index].chapter}</p>
        <p>${questions[index].question}</p>
    `;

        questions[currentQ].possibleAnswers.forEach(answer => {
            answers_container.innerHTML += `<button>${answer}</button>`;
        });
        let answers = document.querySelectorAll('button');
        answers.forEach(answer => {
            answer.addEventListener("click", (e) => {
                if (e.target.textContent == questions[index].correctAnswer) {
                    console.log('correct');
                    answer_count ++;
                } else {
                    console.log('wrong');
                }
                if (currentQ == questions.length - 1) {
                    showResults()
                } else {
                    currentQ++;
                    renderQs(currentQ);
                }
            });
        });
}

function showResults() {
    answers_container.innerHTML = `
    <button id="restart">Try Again</button>
    <button id="chapter9">Next Chapter</button>
    `;

    if(Math.round(answer_count / questions.length * 100) < 40) {
        q_container.innerHTML = ""
        q_container.innerHTML = `
        <h2 class="title_text">You failed. Get 40%+ to continue.</h2>
        <h4 id="percentageScore" class="completed_text">${Math.round(answer_count / questions.length * 100)}%</h4>
        <h4 class="completed_text">You Scored ${answer_count} out of 10.</h4>
        `;
        document.getElementById("restart").addEventListener("click", () => {
            currentQ = 0;
            answer_count = 0;
            renderQs(currentQ);
        });
        document.getElementById("percentageScore").classList.add("failResult");
        document.getElementById("chapter9").disabled = true;
        document.getElementById("chapter9").classList.add("disabledButton")
    } else {
        q_progress.innerHTML = ""
        q_container.innerHTML = `
        <h2 class="title_text">Chapter 8 complete.</h2>
        <h4 id="percentageScore" class="completed_text">${Math.round(answer_count / questions.length * 100)}%</h4>
        <h4 class="completed_text">You Scored ${answer_count} out of 10.</h4>
        `;
        document.getElementById("restart").addEventListener("click", () => {
            currentQ = 0;
            answer_count = 0;
            renderQs(currentQ);
        });
        document.getElementById("chapter9").addEventListener('click', () => {
            window.location.href = "chapter9.html";
        });
        document.getElementById("percentageScore").classList.add("passResult");
    };
};

showVideo();