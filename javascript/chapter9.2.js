
const questions = [
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "According to economic theory based on Mankiw Chapter 9, why do free markets sometimes fail to allocate scarce resources efficiently?",
        possibleAnswers: [
            "Price signals in competitive markets inherently overestimate consumer demand over time.",
            "Underlying assumptions such as perfect information and rational behavior break down, or market power is unequally distributed.",
            "Government intervention strictly prevents prices from reaching a market-clearing equilibrium.",
            "Rational consumers always prioritize social welfare over private utility."
        ],
        correctAnswer: "Underlying assumptions such as perfect information and rational behavior break down, or market power is unequally distributed."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "How does the presence of external impacts challenge Adam Smith's invisible hand principle?",
        possibleAnswers: [
            "Self-interested market participants automatically compensate third parties for unintended external harms.",
            "When individuals make decisions without accounting for all social costs and benefits, self-interest leads to socially inefficient outcomes.",
            "The invisible hand functions efficiently only if government imposes strict production quotas.",
            "Price mechanisms perfectly convey all social costs and benefits to consumers."
        ],
        correctAnswer: "When individuals make decisions without accounting for all social costs and benefits, self-interest leads to socially inefficient outcomes."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "Which of the following best defines an externality in microeconomics?",
        possibleAnswers: [
            "A direct transaction fee charged by financial intermediaries during market trades.",
            "An explicit corporate tax expense paid by paper manufacturing companies.",
            "An uncompensated impact of an economic activity on the well-being of an unaligned bystander or third party.",
            "The exact financial difference between private revenue and public tax receipts."
        ],
        correctAnswer: "An uncompensated impact of an economic activity on the well-being of an unaligned bystander or third party."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "Which pair correctly matches the externality type with its textbook example?",
        possibleAnswers: [
            "Negative externality: Restoring historic buildings; Positive externality: Industrial dioxin emission.",
            "Negative externality: Barking dogs disturbing neighbors; Positive externality: Flu vaccination protecting non-vaccinated individuals.",
            "Negative externality: Technology research spillover; Positive externality: Car exhaust causing urban smog.",
            "Negative externality: Education spillover; Positive externality: Highway traffic congestion."
        ],
        correctAnswer: "Negative externality: Barking dogs disturbing neighbors; Positive externality: Flu vaccination protecting non-vaccinated individuals."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "What characterizes a positional externality and its resulting positional arms race?",
        possibleAnswers: [
            "It occurs when a manufacturing plant shifts physical location to lower logistical costs.",
            "It arises when individual rewards depend on relative performance compared to others, leading to escalating investments (e.g., credentials) that yield no net relative advantage for society.",
            "It refers strictly to real estate price appreciation caused by local public park construction.",
            "It describes a scenario where positive externalities exactly offset negative externalities."
        ],
        correctAnswer: "It arises when individual rewards depend on relative performance compared to others, leading to escalating investments (e.g., credentials) that yield no net relative advantage for society."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "In the presence of a negative externality (e.g., industrial pollution), how does the unregulated market outcome compare to the social optimum?",
        possibleAnswers: [
            "Social cost equals private cost, leading to an optimal market output.",
            "Social cost exceeds private cost, causing the market equilibrium quantity (Q_MARKET) to exceed the socially optimal quantity (Q_OPTIMUM).",
            "Private cost exceeds social cost, prompting private firms to underproduce.",
            "Market equilibrium quantity (Q_MARKET) is strictly smaller than Q_OPTIMUM."
        ],
        correctAnswer: "Social cost exceeds private cost, causing the market equilibrium quantity (Q_MARKET) to exceed the socially optimal quantity (Q_OPTIMUM)."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "How can government intervention correct market failure caused by a negative externality?",
        possibleAnswers: [
            "By providing production subsidies to private producers.",
            "By imposing a corrective (Pigouvian) tax equal to the external cost to internalize the externality.",
            "By setting price ceilings strictly below market equilibrium.",
            "By banning all consumer purchases of the commodity."
        ],
        correctAnswer: "By imposing a corrective (Pigouvian) tax equal to the external cost to internalize the externality."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "Why does an unregulated market fail for goods with positive externalities (e.g., education), and how can policy restore efficiency?",
        possibleAnswers: [
            "Social value is less than private value; government should impose taxes.",
            "Market quantity is lower than socially optimal quantity (Q_OPTIMUM) because social value exceeds private value; government should provide subsidies.",
            "Social value is lower than private value; government should set production caps.",
            "The unregulated market automatically reaches the social optimum through price competition."
        ],
        correctAnswer: "Market quantity is lower than socially optimal quantity (Q_OPTIMUM) because social value exceeds private value; government should provide subsidies."
    }
];


let q_progress = document.getElementById("q_progress");
let q_container = document.getElementById("q_container");
let answers_container = document.getElementById("answers_container");
let currentQ = 0;
let answer_count = 0;

q_progress.innerHTML = ""
q_container.innerHTML = ""
answers_container.innerHTML = ""

function showVideo() {
    q_progress.innerHTML = "";
    q_container.innerHTML = `
        <h2 class="title_text">Watch the video in full to start the quiz</h2>

        <video id="video1" width="100%" controls>
            <source src="img/chapter9-1.MP4">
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
    <button id="chapter18">Next Chapter</button>
    `;

    if(Math.round(answer_count / questions.length * 100) < 40) {
        q_container.innerHTML = ""
        q_container.innerHTML = `
        <h2 class="title_text">You failed. Get 40%+ to continue.</h2>
        <h4 id="percentageScore" class="completed_text">${Math.round(answer_count / questions.length * 100)}%</h4>
        <h4 class="completed_text">You Scored ${answer_count} out of 15.</h4>
        `;
        document.getElementById("restart").addEventListener("click", () => {
            currentQ = 0;
            answer_count = 0;
            renderQs(currentQ);
        });
        document.getElementById("percentageScore").classList.add("failResult");
        document.getElementById("chapter18").disabled = true;
        document.getElementById("chapter18").classList.add("disabledButton")
    } else {
        q_progress.innerHTML = ""
        q_container.innerHTML = `
        <h2 class="title_text">Chapter 9 complete.</h2>
        <h4 id="percentageScore" class="completed_text">${Math.round(answer_count / questions.length * 100)}%</h4>
        <h4 class="completed_text">You Scored ${answer_count} out of 15.</h4>
        `;
        document.getElementById("restart").addEventListener("click", () => {
            currentQ = 0;
            answer_count = 0;
            renderQs(currentQ);
        });
        document.getElementById("chapter18").addEventListener('click', () => {
            window.location.href = "chapter18.html";
        });
        document.getElementById("percentageScore").classList.add("passResult");
    };
};

showVideo();
