
const questions = [
    {
        chapter: "Chapter 18: Asymmetric Information",
        question: "Which situation is an example of asymmetric information?",
        possibleAnswers: [
            "A buyer and seller disagree about how much a car is worth.",
            "A seller knows about a cars faults, but the buyer does not.",
            "Neither the buyer nor the seller knows whether the car has faults.",
            "A buyer knows about the cars faults but thinks the price is too high."
        ],
        correctAnswer: "A seller knows about a cars faults, but the buyer does not."
    },
    {
        chapter: "Chapter 18: Asymmetric Information",
        question: "Why might someone with a reliable car decide not to sell it?",
        possibleAnswers: [
            "Buyers expect reliable cars to cost more to repair.",
            "They think lowering the price will attract better offers.",
            "Buyers always prefer cheaper cars, regardless of their condition.",
            "Buyers are unsure about its quality and offer less than the seller will accept."
        ],
        correctAnswer: "Buyers are unsure about its quality and offer less than the seller will accept."
    },
    {
        chapter: "Chapter 18: Asymmetric Information",
        question: "What can happen because of adverse selection in the used-car market?",
        possibleAnswers: [
            "Faulty cars make up a larger share of the cars for sale.",
            "Sellers take less care of their cars after agreeing to sell them.",
            "Buyers offer higher prices because they are unsure about quality.",
            "Owners of reliable cars become more willing to accept low prices."
        ],
        correctAnswer: "Faulty cars make up a larger share of the cars for sale."
    },
    {
        chapter: "Chapter 18: Asymmetric Information",
        question: "In the employer/employee example, who is the agent?",
        possibleAnswers: [
            "The employer, because they decide what work needs doing.",
            "The employer, because they pay for the work.",
            "The employee, because they carry out work on the employers behalf.",
            "The employee, because they decide how much the work is worth."
        ],
        correctAnswer: "The employee, because they carry out work on the employers behalf."
    },
    {
        chapter: "Chapter 18: Asymmetric Information",
        question: "When is a principal/agent problem most likely to arise?",
        possibleAnswers: [
            "The employee needs training but follows the employers instructions.",
            "The employee wants to put in less effort, and the employer cannot fully monitor them.",
            "The employer cannot watch every task, but the employee works as expected.",
            "The employer and employee agree on how the work should be done."
        ],
        correctAnswer: "The employee wants to put in less effort, and the employer cannot fully monitor them."
    },
    {
        chapter: "Chapter 18: Asymmetric Information",
        question: "Which situation is an example of moral hazard?",
        possibleAnswers: [
            "Someone with an existing health problem is especially keen to buy insurance.",
            "An insurer charges more because it cannot tell high-risk customers from low-risk ones.",
            "Someone leaves out an existing health condition when applying for insurance.",
            "Someone takes less care after getting insurance because the insurer covers some costs."
        ],
        correctAnswer: "Someone takes less care after getting insurance because the insurer covers some costs."
    },
    {
        chapter: "Chapter 18: Asymmetric Information",
        question: "How can an insurance excess help reduce moral hazard?",
        possibleAnswers: [
            "It gives people a reason to take care because they pay part of a claim.",
            "It tells the insurer more about a persons existing health risks.",
            "It makes people pay a higher premium before their cover begins.",
            "It makes it easier for the insurer to watch how people behave."
        ],
        correctAnswer: "It gives people a reason to take care because they pay part of a claim."
    },
    {
        chapter: "Chapter 18: Asymmetric Information",
        question: "Why is asking a mechanic to inspect a car an example of screening?",
        possibleAnswers: [
            "The seller is giving the buyer evidence that the car is reliable.",
            "The buyer is showing the seller that they are serious about buying.",
            "The buyer is taking steps to find out information they do not have.",
            "The mechanic is agreeing to cover the cost of future repairs."
        ],
        correctAnswer: "The buyer is taking steps to find out information they do not have."
    },
    {
        chapter: "Chapter 18: Asymmetric Information",
        question: "How can a qualification act as a signal to an employer?",
        possibleAnswers: [
            "It shows that the applicant has the same interests as the employer.",
            "It gives the employer evidence of the applicants ability.",
            "It helps the employer check how hard the applicant works after being hired.",
            "It shows that the applicant will accept the salary being offered."
        ],
        correctAnswer: "It gives the employer evidence of the applicants ability."
    },
    {
        chapter: "Chapter 18: Asymmetric Information",
        question: "What is the main difference between screening and signalling?",
        possibleAnswers: [
            "Screening is about someones characteristics, while signalling is about their actions.",
            "Screening involves checking facts, while signalling only involves making claims.",
            "Screening happens before an agreement, while signalling happens afterwards.",
            "In screening, the person who knows less seeks information. In signalling, the person who knows more provides it."
        ],
        correctAnswer: "In screening, the person who knows less seeks information. In signalling, the person who knows more provides it."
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
            <source src="img/chapter18.mp4">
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
    <button id="backHome">Back To Home</button>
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
        document.getElementById("backHome").disabled = true;
        document.getElementById("backHome").classList.add("disabledButton")
    } else {
        q_progress.innerHTML = ""
        q_container.innerHTML = `
        <h2 class="title_text">Chapter 18 complete. Congrats, You've Finished the Quiz!</h2>
        <h4 id="percentageScore" class="completed_text">${Math.round(answer_count / questions.length * 100)}%</h4>
        <h4 class="completed_text">You Scored ${answer_count} out of 10.</h4>
        `;
        document.getElementById("restart").addEventListener("click", () => {
            currentQ = 0;
            answer_count = 0;
            renderQs(currentQ);
        });
        document.getElementById("backHome").addEventListener('click', () => {
            window.location.href = "index.html";
        });
        document.getElementById("percentageScore").classList.add("passResult");
    };
};

showVideo();