
const questions = [
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "Which of the following would be classified as a private solution to an externality?",
        possibleAnswers: [
            "Self-interest",
            "Tradable pollution permits",
            "Pigovian taxes",
            "Transaction costs"
        ],
        correctAnswer: "Self-interest"
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "Which private solution deals with an externality by signing an agreement between two parties?",
        possibleAnswers: [
            "Social norms of moral behaviour",
            "Charities",
            "Self-interest",
            "Social contracts"
        ],
        correctAnswer: "Social contracts"
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "Does the initial distribution of rights impact the efficient outcome according to the Coase Theorem?",
        possibleAnswers: [
            "Sometimes",
            "It does not, and it has no effect over who pays when bargaining over price.",
            "It does not, however it does determine who pays when bargaining over price.",
            "It does"
        ],
        correctAnswer: "It does not, however it does determine who pays when bargaining over price."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "What is the definition of the Coase Theorem?",
        possibleAnswers: [
            "When private parties can negotiate without costs over the allocation of resources, they can resolve externalities on their own.",
            "When there are many interested parties involved, it can be both difficult and expensive to arrange an efficient bargain.",
            "Sometimes reaching an efficient outcome is difficult because both parties may not have perfect information of the costs and benefits of the relevant activity.",
            "The benefits of a decision for a special interest group are less than the costs to the majority of society."
        ],
        correctAnswer: "When private parties can negotiate without costs over the allocation of resources, they can resolve externalities on their own."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "Which of the following is a limitation of private solutions to externalities when one is buying a used car?",
        possibleAnswers: [
            "Asymmetric information",
            "Transaction costs",
            "Coordinating interested parties",
            "Pigovian taxes"
        ],
        correctAnswer: "Asymmetric information"
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "What issues may arise when Lily and Caleb bargain over how much Lilly should pay Caleb to stop talking late at night, applying the Coase Theorem?",
        possibleAnswers: [
            "Transaction costs, coordinating interested parties and asymmetric information.",
            "Bargaining problems, the assumption of rational behaviour and coordinating interested parties.",
            "Transaction costs, asymmetric information and bargaining problems.",
            "Bargaining problems, asymmetric information and the assumption of rational behaviour."
        ],
        correctAnswer: "Bargaining problems, asymmetric information and the assumption of rational behaviour."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "What would be the most significant limitation of private solutions to externalities when trying to stop the pollution of a factory which is destroying a local river?",
        possibleAnswers: [
            "Asymmetric information",
            "Coordinating Interested parties",
            "Transaction costs",
            "The Assumption of rational behaviour"
        ],
        correctAnswer: "Coordinating Interested parties"
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "Define command and control policies.",
        possibleAnswers: [
            "Involve the government taxing behaviours which impose a negative externality on society and subsidising the behaviours which have a positive externality on society.",
            "Is where the government requires certain behaviours and makes other illegal.",
            "When politicians agree to support an issue which they do not really believe in, on the understanding that other politicians will do the same.",
            "Policies in which the government introduce legislation to ban certain activities."
        ],
        correctAnswer: "Is where the government requires certain behaviours and makes other illegal."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "What are pigovian taxes an example of?",
        possibleAnswers: [
            "Market based policy",
            "Command and Control policy",
            "Marginal abatement costs",
            "Logrolling"
        ],
        correctAnswer: "Market based policy"
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "What is an example of a pigovian tax?",
        possibleAnswers: [
            "Income tax",
            "Tariffs",
            "Fuel tax",
            "VAT"
        ],
        correctAnswer: "Fuel tax"
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "What is on factor that distinguishes tradable pollution permits from Pigovian taxes?",
        possibleAnswers: [
            "Pigovian taxes are where the government sets the quantity that can be polluted, whereas tradable pollution permits set the price of polluting.",
            "The charge of Pigovian taxes is determined by demand, whereas the price of Tradable pollution permits is decided by the government.",
            "Pigovian taxes allow firms to buy their right to pollute, whereas tradable pollution permits do not.",
            "The charge of Pigovian taxes is based on the charge imposed by the government on polluting, whereas the price of tradable pollution permits is based on market price."
        ],
        correctAnswer: "The charge of Pigovian taxes is based on the charge imposed by the government on polluting, whereas the price of tradable pollution permits is based on market price."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "Which is preferable tradable pollution permits or Pigovian taxes?",
        possibleAnswers: [
            "Tradable pollution permits",
            "Pigovian taxes",
            "Neither there are better options",
            "Neither they are equal in effectiveness"
        ],
        correctAnswer: "Tradable pollution permits"
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "Which of the following is a solution to a positional arms race?",
        possibleAnswers: [
            "Legally binding arbitration agreements in which all parties agree to behave. In a particular way dictated by an agreed body.",
            "The government can extend property rights.",
            "The government can supply a good or resource that the market fails to supply.",
            "The government can establish an agency which can take ownership of a common resource."
        ],
        correctAnswer: "Legally binding arbitration agreements in which all parties agree to behave. In a particular way dictated by an agreed body."
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "The special interest effect is an example of...",
        possibleAnswers: [
            "Privatisation",
            "Cronyism",
            "Rent-seeking",
            "Government failure"
        ],
        correctAnswer: "Government failure"
    },
    {
        chapter: "Chapter 9: Market Failures and Externalities",
        question: "The special interest effect is defined as?",
        possibleAnswers: [
            "Where an individual seeks to increase their own wealth through political influence rather than generating additional economic benefit.",
            "Government decision-making is influenced by powerful special interest groups and lobbying groups because such groups can benefit the government in the form of personal favours or government contracts.",
            "As governments are only in power for a short period of time, they often focus on projects which will yield benefits quickly in order to be re-elected, rather than ones that are gradual yet more economically efficient.",
            "The benefits of a decision for a minority group are less than the costs to the majority of society."
        ],
        correctAnswer: "The benefits of a decision for a minority group are less than the costs to the majority of society."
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
            <source src="img/chapter9-2.mp4">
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
    <button id="chapter9-2">Next Chapter</button>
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
        document.getElementById("chapter9-2").disabled = true;
        document.getElementById("chapter9-2").classList.add("disabledButton")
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
        document.getElementById("chapter9-2").addEventListener('click', () => {
            window.location.href = "chapter9.2.html";
        });
        document.getElementById("percentageScore").classList.add("passResult");
    };
};

showVideo();