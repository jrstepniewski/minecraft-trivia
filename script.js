// Chapter 1: Correct Answers

const correctAnswers = {
    q1: "b",
    q2: "c",
    q3: "d",
    q4: "c",
    q5: "a",
    q6: "b",
    q7: "c",
    q8: "b"
};

// Chapter 2: Get HTML Elements

const quizForm = document.getElementById("quiz-form");
const results = document.getElementById("results");

// Chapter 3: Track Selected Answers

quizForm.addEventListener("change", function() {
    const answered = document.querySelectorAll(
        'input[type="radio"]:checked'
    ).length;

    results.textContent = "Questions answered: " + answered + "/8";
});

// Chapter 4: Submit Quiz

quizForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let score = 0;

    // Chapter 5: Check Answers

    for (let i = 1; i <= 8; i++) {
        const questionName = "q" + i;

        const selectedAnswer = document.querySelector(
            'input[name="' + questionName + '"]:checked'
        );

        const question = document.querySelectorAll(".question")[i - 1];

        // Remove old feedback if it exists
        const oldFeedback = question.querySelector(".answer-feedback");

        if (oldFeedback) {
            oldFeedback.remove();
        }

        const feedback = document.createElement("p");
        feedback.classList.add("answer-feedback");

        if (selectedAnswer && selectedAnswer.value === correctAnswers[questionName]) {
            score++;
            feedback.textContent = "Correct!";
            feedback.style.color = "#a5e66e";
        } else {
            feedback.textContent = "Incorrect! The correct answer is: " +
                getCorrectAnswer(questionName);
            feedback.style.color = "#ff7777";
        }

        question.appendChild(feedback);
    }

    // Chapter 6: Calculate Final Score

    const percentage = Math.round((score / 8) * 100);

    // Chapter 7: Display Results

    let message;

    if (score === 8) {
        message = "WOWW!! YOU REALLY KNOW YOUR STUFF!";
    } else if (score >= 6) {
        message = "Great job!";
    } else if (score >= 4) {
        message = "Not bad! Keep practicing!";
    } else {
        message = "maybe one day...";
    }

    results.innerHTML =
        "<h2>Final Score: " + score + "/8</h2>" +
        "<p>You scored " + percentage + "%</p>" +
        "<p>" + message + "</p>";

    // Chapter 8: Prevent Another Submission

    const answerOptions = document.querySelectorAll(
        'input[type="radio"]'
    );

    answerOptions.forEach(function(option) {
        option.disabled = true;
    });

    document.getElementById("submit-btn").disabled = true;
});

// Chapter 9: Get Correct Answer Text

function getCorrectAnswer(questionName) {
    const correctOption = document.querySelector(
        'input[name="' + questionName + '"][value="' +
        correctAnswers[questionName] + '"]'
    );

    return correctOption.parentElement.textContent.trim();
}
