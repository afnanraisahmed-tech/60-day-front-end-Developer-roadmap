
// ===============================
// LEARNING PROGRESS
// ===============================

const checkboxes = document.querySelectorAll(
    '#checklist input[type="checkbox"]'
);

const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

function updateProgress() {

    const completed = document.querySelectorAll(
        '#checklist input:checked'
    ).length;

    const total = checkboxes.length;

    const percentage = Math.round(
        (completed / total) * 100
    );

    progressFill.style.width = percentage + '%';

    progressText.textContent = percentage + '%';
}

checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateProgress);
});


// ===============================
// QUIZ QUESTIONS
// ===============================

const questions = [

    {
        question: "What does break do inside a loop?",

        options: [
            "Skips one iteration",
            "Stops the entire loop",
            "Restarts the loop"
        ],

        answer: 1
    },

    {
        question: "What is Boolean(0)?",

        options: [
            "true",
            "false",
            "undefined"
        ],

        answer: 1
    },

    {
        question: "Which loop works with array values?",

        options: [
            "for...of",
            "switch",
            "if"
        ],

        answer: 0
    },

    {
        question: "What does return do?",

        options: [
            "Displays a message",
            "Returns a value from a function",
            "Repeats a function"
        ],

        answer: 1
    },

    {
        question: "What is the output of double(5)?",

        options: [
            "5",
            "10",
            "25"
        ],

        answer: 1
    },

    {
        question: "Can an inner function access outer variables?",

        options: [
            "Yes",
            "No",
            "Only global variables"
        ],

        answer: 0
    }

];


// ===============================
// DISPLAY QUIZ
// ===============================

const quizContainer = document.getElementById(
    'quizContainer'
);

questions.forEach((question, index) => {

    const questionBox = document.createElement('div');

    questionBox.className = 'question';

    questionBox.innerHTML = `
        <h3>${index + 1}. ${question.question}</h3>

        ${question.options.map((option, optionIndex) => `
            <label class="option">
                <input
                    type="radio"
                    name="question${index}"
                    value="${optionIndex}"
                >

                ${option}
            </label>
        `).join('')}
    `;

    quizContainer.appendChild(questionBox);

});


// ===============================
// CHECK QUIZ ANSWERS
// ===============================

const submitButton = document.getElementById('submitQuiz');

const quizResult = document.getElementById('quizResult');

submitButton.addEventListener('click', function() {

    let score = 0;

    let unanswered = 0;

    questions.forEach((question, index) => {

        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        if (!selected) {
            unanswered++;
            return;
        }

        if (Number(selected.value) === question.answer) {
            score++;
        }

    });

    if (unanswered > 0) {

        quizResult.textContent =
            `Please answer all ${questions.length} questions first.`;

        return;
    }

    quizResult.innerHTML = `
        <h3>Your Score: ${score} / ${questions.length}</h3>

        <p>
            ${
                score === questions.length
                ? "Excellent! You mastered these topics."
                : score >= 4
                ? "Good work! Keep practising."
                : "Keep learning and try again!"
            }
        </p>
    `;

});
