// Nexora - GitHub Pages version
// No Flask, backend, Python, or API server required.
// All question data and answer evaluation run in the browser.

const ALL_QUESTIONS = [
  {
    "id": "python_0",
    "question": "What is Python?",
    "answer": "Python is a high-level, interpreted, general-purpose programming language known for its simple syntax and readability.",
    "category": "python"
  },
  {
    "id": "python_1",
    "question": "What is the difference between a list and a tuple in Python?",
    "answer": "A list is mutable, which means its elements can be changed after creation, while a tuple is immutable.",
    "category": "python"
  },
  {
    "id": "python_2",
    "question": "What is a dictionary in Python?",
    "answer": "A dictionary is a mutable data structure that stores data as key-value pairs.",
    "category": "python"
  },
  {
    "id": "python_3",
    "question": "What is the difference between == and is in Python?",
    "answer": "The == operator compares the values of two objects, while the is operator checks whether two variables refer to the same object in memory.",
    "category": "python"
  },
  {
    "id": "python_4",
    "question": "What is a function in Python?",
    "answer": "A function is a reusable block of code designed to perform a specific task.",
    "category": "python"
  },
  {
    "id": "python_5",
    "question": "What is list comprehension?",
    "answer": "List comprehension is a concise way to create a list using an expression and iteration.",
    "category": "python"
  },
  {
    "id": "python_6",
    "question": "What is exception handling in Python?",
    "answer": "Exception handling is used to handle runtime errors using try, except, else and finally blocks.",
    "category": "python"
  },
  {
    "id": "python_7",
    "question": "What is the difference between break and continue?",
    "answer": "The break statement terminates the loop completely, while continue skips the current iteration and moves to the next iteration.",
    "category": "python"
  },
  {
    "id": "python_8",
    "question": "What is a lambda function?",
    "answer": "A lambda function is a small anonymous function created using the lambda keyword.",
    "category": "python"
  },
  {
    "id": "python_9",
    "question": "What is recursion?",
    "answer": "Recursion is a programming technique where a function calls itself to solve a problem.",
    "category": "python"
  },
  {
    "id": "python_10",
    "question": "What is a class in Python?",
    "answer": "A class is a blueprint for creating objects and defining their attributes and methods.",
    "category": "python"
  },
  {
    "id": "python_11",
    "question": "What is an object in Python?",
    "answer": "An object is an instance of a class that contains data and behavior.",
    "category": "python"
  },
  {
    "id": "technical_0",
    "question": "What is an API?",
    "answer": "An API, or Application Programming Interface, allows different software applications to communicate with each other.",
    "category": "technical"
  },
  {
    "id": "technical_1",
    "question": "What is a database?",
    "answer": "A database is an organized collection of data that can be stored, accessed and managed efficiently.",
    "category": "technical"
  },
  {
    "id": "technical_2",
    "question": "What is SQL?",
    "answer": "SQL stands for Structured Query Language and is used to create, read, update and delete data in relational databases.",
    "category": "technical"
  },
  {
    "id": "technical_3",
    "question": "What is Git?",
    "answer": "Git is a distributed version control system used to track changes in source code and collaborate with developers.",
    "category": "technical"
  },
  {
    "id": "technical_4",
    "question": "What is REST API?",
    "answer": "REST is an architectural style for building web services that commonly use HTTP methods such as GET, POST, PUT and DELETE.",
    "category": "technical"
  },
  {
    "id": "technical_5",
    "question": "What is authentication?",
    "answer": "Authentication is the process of verifying the identity of a user.",
    "category": "technical"
  },
  {
    "id": "technical_6",
    "question": "What is authorization?",
    "answer": "Authorization determines what resources or actions an authenticated user is allowed to access.",
    "category": "technical"
  },
  {
    "id": "technical_7",
    "question": "What is cloud computing?",
    "answer": "Cloud computing provides computing resources such as servers, storage, databases and networking over the internet.",
    "category": "technical"
  },
  {
    "id": "technical_8",
    "question": "What is debugging?",
    "answer": "Debugging is the process of identifying, analyzing and fixing errors or bugs in a program.",
    "category": "technical"
  },
  {
    "id": "technical_9",
    "question": "What is an algorithm?",
    "answer": "An algorithm is a step-by-step procedure used to solve a particular problem.",
    "category": "technical"
  },
  {
    "id": "technical_10",
    "question": "What is object-oriented programming?",
    "answer": "Object-oriented programming is a programming paradigm based on objects and classes. Its main principles include encapsulation, inheritance, polymorphism and abstraction.",
    "category": "technical"
  },
  {
    "id": "technical_11",
    "question": "What is a framework?",
    "answer": "A framework is a reusable software structure that provides tools, libraries and conventions for developing applications.",
    "category": "technical"
  },
  {
    "id": "ai_ml_0",
    "question": "What is Artificial Intelligence?",
    "answer": "Artificial Intelligence is the field of creating computer systems that can perform tasks that normally require human intelligence.",
    "category": "ai_ml"
  },
  {
    "id": "ai_ml_1",
    "question": "What is Machine Learning?",
    "answer": "Machine Learning is a branch of Artificial Intelligence where systems learn patterns from data to make predictions or decisions.",
    "category": "ai_ml"
  },
  {
    "id": "ai_ml_2",
    "question": "What is Deep Learning?",
    "answer": "Deep Learning is a subset of Machine Learning that uses artificial neural networks with multiple layers.",
    "category": "ai_ml"
  },
  {
    "id": "ai_ml_3",
    "question": "What is supervised learning?",
    "answer": "Supervised learning trains a model using labeled input and output data.",
    "category": "ai_ml"
  },
  {
    "id": "ai_ml_4",
    "question": "What is unsupervised learning?",
    "answer": "Unsupervised learning finds patterns or structures in data without labeled output data.",
    "category": "ai_ml"
  },
  {
    "id": "ai_ml_5",
    "question": "What is overfitting?",
    "answer": "Overfitting occurs when a machine learning model learns the training data too closely and performs poorly on unseen data.",
    "category": "ai_ml"
  },
  {
    "id": "ai_ml_6",
    "question": "What is underfitting?",
    "answer": "Underfitting occurs when a model is too simple to capture important patterns in the training data.",
    "category": "ai_ml"
  },
  {
    "id": "ai_ml_7",
    "question": "What is classification?",
    "answer": "Classification is a supervised learning task used to predict discrete categories or classes.",
    "category": "ai_ml"
  },
  {
    "id": "ai_ml_8",
    "question": "What is regression?",
    "answer": "Regression is a supervised learning technique used to predict continuous numerical values.",
    "category": "ai_ml"
  },
  {
    "id": "ai_ml_9",
    "question": "What is a confusion matrix?",
    "answer": "A confusion matrix is a table used to evaluate a classification model using true positive, true negative, false positive and false negative predictions.",
    "category": "ai_ml"
  },
  {
    "id": "ai_ml_10",
    "question": "What is K-Means clustering?",
    "answer": "K-Means is an unsupervised learning algorithm that divides data into K clusters based on similarity.",
    "category": "ai_ml"
  },
  {
    "id": "ai_ml_11",
    "question": "What is gradient descent?",
    "answer": "Gradient descent is an optimization algorithm used to minimize a loss function by updating model parameters in the direction of the negative gradient.",
    "category": "ai_ml"
  },
  {
    "id": "data_science_0",
    "question": "What is Data Science?",
    "answer": "Data Science combines programming, statistics, data analysis and machine learning to extract useful insights from data.",
    "category": "data_science"
  },
  {
    "id": "data_science_1",
    "question": "What is EDA?",
    "answer": "EDA stands for Exploratory Data Analysis and is used to understand patterns, distributions, relationships and outliers in a dataset.",
    "category": "data_science"
  },
  {
    "id": "data_science_2",
    "question": "What is data cleaning?",
    "answer": "Data cleaning is the process of identifying and correcting missing, incorrect, duplicate or inconsistent data.",
    "category": "data_science"
  },
  {
    "id": "data_science_3",
    "question": "What is Pandas?",
    "answer": "Pandas is a Python library used for data manipulation, analysis and working with structured datasets.",
    "category": "data_science"
  },
  {
    "id": "data_science_4",
    "question": "What is NumPy?",
    "answer": "NumPy is a Python library used for numerical computing, arrays and mathematical operations.",
    "category": "data_science"
  },
  {
    "id": "data_science_5",
    "question": "What is feature engineering?",
    "answer": "Feature engineering is the process of creating, selecting or transforming features to improve machine learning model performance.",
    "category": "data_science"
  },
  {
    "id": "data_science_6",
    "question": "What is normalization?",
    "answer": "Normalization is a scaling technique that transforms numerical values to a common range, often between zero and one.",
    "category": "data_science"
  },
  {
    "id": "data_science_7",
    "question": "What is correlation?",
    "answer": "Correlation measures the strength and direction of the relationship between two variables.",
    "category": "data_science"
  },
  {
    "id": "problem_solving_0",
    "question": "How would you approach a problem when the requirements are unclear?",
    "answer": "I would clarify the requirements, identify the expected output, ask questions about constraints, break the problem into smaller tasks and then implement and test the solution.",
    "category": "problem_solving"
  },
  {
    "id": "problem_solving_1",
    "question": "How would you debug a program that suddenly stopped working?",
    "answer": "I would reproduce the issue, check logs and error messages, identify recent changes, isolate the problematic component, fix the issue and test the solution.",
    "category": "problem_solving"
  },
  {
    "id": "problem_solving_2",
    "question": "How would you troubleshoot a slow API?",
    "answer": "I would check logs, response time, database queries, network latency, server resources and application code. Then I would identify the bottleneck and optimize it.",
    "category": "problem_solving"
  },
  {
    "id": "problem_solving_3",
    "question": "How would you handle a production bug?",
    "answer": "I would first understand the impact, reproduce the issue, check logs, identify the root cause, apply a safe fix, test it and monitor the production system.",
    "category": "problem_solving"
  },
  {
    "id": "problem_solving_4",
    "question": "How would you optimize a slow database query?",
    "answer": "I would analyze the query execution plan, add appropriate indexes, optimize joins and filters, avoid unnecessary columns and review database design.",
    "category": "problem_solving"
  },
  {
    "id": "behavioral_0",
    "question": "Tell me about yourself.",
    "answer": "Give a concise introduction covering your education, technical skills, projects, achievements and career goals.",
    "category": "behavioral"
  },
  {
    "id": "behavioral_1",
    "question": "Tell me about a challenging project you worked on.",
    "answer": "Explain the project, the challenge you faced, the actions you personally took and the result you achieved.",
    "category": "behavioral"
  },
  {
    "id": "behavioral_2",
    "question": "How do you handle pressure?",
    "answer": "I prioritize important tasks, break large problems into smaller tasks, manage my time and remain focused on the most important objectives.",
    "category": "behavioral"
  },
  {
    "id": "behavioral_3",
    "question": "How do you handle criticism?",
    "answer": "I listen carefully to the feedback, understand what needs improvement and use the feedback to improve my performance.",
    "category": "behavioral"
  },
  {
    "id": "behavioral_4",
    "question": "Tell me about a time you worked in a team.",
    "answer": "Explain the team situation, your responsibility, how you collaborated with teammates and the result achieved.",
    "category": "behavioral"
  },
  {
    "id": "behavioral_5",
    "question": "Tell me about a failure and what you learned from it.",
    "answer": "Explain the situation, what went wrong, what you learned and what actions you took to avoid repeating the mistake.",
    "category": "behavioral"
  },
  {
    "id": "hr_0",
    "question": "Why should we hire you?",
    "answer": "Explain your relevant technical skills, projects, problem-solving ability, willingness to learn and how you can contribute to the organization.",
    "category": "hr"
  },
  {
    "id": "hr_1",
    "question": "What are your strengths?",
    "answer": "Mention genuine strengths such as problem solving, teamwork, communication, adaptability or willingness to learn and support them with examples.",
    "category": "hr"
  },
  {
    "id": "hr_2",
    "question": "What is your weakness?",
    "answer": "Mention a genuine area for improvement and explain the specific steps you are taking to improve it.",
    "category": "hr"
  },
  {
    "id": "hr_3",
    "question": "Where do you see yourself in five years?",
    "answer": "Explain a realistic career goal involving professional growth, stronger technical skills and increasing responsibility.",
    "category": "hr"
  },
  {
    "id": "hr_4",
    "question": "Why do you want to join our company?",
    "answer": "Explain what attracts you to the company's work, technology, culture and opportunities for professional growth.",
    "category": "hr"
  }
];

const startBtn = document.getElementById("startBtn");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const restartBtn = document.getElementById("restartBtn");
const answerBox = document.getElementById("answer");
const question = document.getElementById("question");
const questionNo = document.getElementById("questionNo");
const category = document.getElementById("category");
const feedback = document.getElementById("feedback");
const status = document.getElementById("status");
const hero = document.getElementById("hero");
const interviewCard = document.getElementById("interviewCard");
const finalCard = document.getElementById("finalCard");
const progressBar = document.getElementById("progressBar");

let currentQuestion = "";
let currentQuestionAnswer = "";
let remainingQuestions = [];
let currentQuestionNumber = 1;
let totalQuestions = 10;
let previousScores = [];

function normalizeText(text) {
    return String(text).toLowerCase().replace(/[^a-zA-Z0-9\s]/g, "");
}

function evaluateAnswer(userAnswer, expectedAnswer) {
    const userText = normalizeText(userAnswer);
    const expectedText = normalizeText(expectedAnswer);

    const stopWords = new Set([
        "the","is","a","an","and","or","to","of","in","for","with",
        "that","this","it","on","as","are","be","can","used"
    ]);

    const userWords = new Set(userText.split(/\s+/).filter(Boolean));
    const expectedWords = new Set(expectedText.split(/\s+/).filter(Boolean));

    const importantExpectedWords = [...expectedWords].filter(
        word => !stopWords.has(word) && word.length > 3
    );
    const importantUserWords = new Set(
        [...userWords].filter(word => !stopWords.has(word) && word.length > 3)
    );

    const commonWords = importantExpectedWords.filter(
        word => importantUserWords.has(word)
    );

    const contentMatch = importantExpectedWords.length
        ? (commonWords.length / importantExpectedWords.length) * 100
        : 0;

    const conceptScore = contentMatch;
    const wordCount = userText.split(/\s+/).filter(Boolean).length;

    let completeness;
    if (wordCount < 5) completeness = 30;
    else if (wordCount < 10) completeness = 50;
    else if (wordCount < 20) completeness = 65;
    else if (wordCount < 35) completeness = 80;
    else if (wordCount < 60) completeness = 90;
    else completeness = 95;

    const structureWords = [
        "first","second","then","next","finally","because",
        "therefore","for example","for instance","result","however"
    ];

    let structureScore = 50;
    for (const word of structureWords) {
        if (userText.includes(word)) structureScore += 5;
    }
    structureScore = Math.min(structureScore, 100);

    const finalScore = Math.round(Math.max(0, Math.min(
        100,
        conceptScore * 0.50 + completeness * 0.25 + structureScore * 0.25
    )));

    let result, isCorrect, feedbackText;
    if (finalScore >= 85) {
        result = "Excellent";
        isCorrect = true;
        feedbackText = "Excellent answer! Your response is relevant, contains the important concepts and provides good detail.";
    } else if (finalScore >= 70) {
        result = "Correct";
        isCorrect = true;
        feedbackText = "Good answer! You covered the main concept. Adding a specific example or more technical detail could make it even stronger.";
    } else if (finalScore >= 50) {
        result = "Partially Correct";
        isCorrect = false;
        feedbackText = "Your answer contains some relevant information, but it is incomplete. Review the correct answer and try to include the important concepts.";
    } else {
        result = "Wrong";
        isCorrect = false;
        feedbackText = "Your answer does not sufficiently address the question. Review the correct answer and try again.";
    }

    return {
        score: finalScore,
        result,
        is_correct: isCorrect,
        content_match: Math.round(contentMatch),
        concept_score: Math.round(conceptScore),
        completeness,
        structure_score: structureScore,
        word_count: wordCount,
        feedback: feedbackText
    };
}

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
    })[ch]);
}

startBtn.addEventListener("click", startInterview);

function startInterview() {
    status.textContent = "● Starting...";
    startBtn.disabled = true;

    const selectedQuestions = [...ALL_QUESTIONS]
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.min(10, ALL_QUESTIONS.length));

    const first = selectedQuestions[0];

    currentQuestion = first.question;
    currentQuestionAnswer = first.answer;
    remainingQuestions = selectedQuestions.slice(1);
    currentQuestionNumber = 1;
    totalQuestions = selectedQuestions.length;
    previousScores = [];

    hero.hidden = true;
    finalCard.hidden = true;
    interviewCard.hidden = false;

    showQuestion();
    status.textContent = "● Interview Active";
    answerBox.focus();
}

function showQuestion() {
    question.textContent = currentQuestion || "Question unavailable";
    questionNo.textContent = `Question ${currentQuestionNumber} / ${totalQuestions}`;

    let categoryText = "Interview";
    if (currentQuestion.toLowerCase().includes("python")) categoryText = "Python";
    else {
        const item = ALL_QUESTIONS.find(q => q.question === currentQuestion);
        if (item) {
            const names = {
                ai_ml: "AI / ML",
                data_science: "Data Science",
                problem_solving: "Problem Solving",
                behavioral: "Behavioral",
                technical: "Technical",
                hr: "HR",
                python: "Python"
            };
            categoryText = names[item.category] || item.category;
        }
    }
    category.textContent = categoryText;

    progressBar.style.width =
        `${(currentQuestionNumber / totalQuestions) * 100}%`;

    answerBox.value = "";
    feedback.innerHTML = "";
    feedback.hidden = true;
    submitBtn.disabled = false;
}

submitBtn.addEventListener("click", submitAnswer);

function submitAnswer() {
    const userAnswer = answerBox.value.trim();

    if (!userAnswer) {
        alert("Please enter your answer.");
        answerBox.focus();
        return;
    }

    submitBtn.disabled = true;
    status.textContent = "● Evaluating...";

    const evaluation = evaluateAnswer(userAnswer, currentQuestionAnswer);
    const currentScore = evaluation.score;
    previousScores = [...previousScores, currentScore];

    const correctAnswer = evaluation.is_correct ? "" : currentQuestionAnswer;

    showFeedback({ ...evaluation, correct_answer: correctAnswer });

    if (remainingQuestions.length === 0) {
        const finalScore = Math.round(
            previousScores.reduce((a,b) => a+b, 0) / previousScores.length
        );

        const correctCount = previousScores.filter(score => score >= 70).length;
        const partialCount = previousScores.filter(score => score >= 50 && score < 70).length;
        const wrongCount = previousScores.filter(score => score < 50).length;

        let performance;
        if (finalScore >= 85) performance = "Excellent";
        else if (finalScore >= 70) performance = "Good";
        else if (finalScore >= 50) performance = "Needs Improvement";
        else performance = "Poor";

        setTimeout(() => showFinalResult({
            final_score: finalScore,
            correct_count: correctCount,
            partial_count: partialCount,
            wrong_count: wrongCount,
            performance
        }), 5000);

        return;
    }

    startNextQuestionCountdown();
}

function startNextQuestionCountdown() {
    let seconds = 6;
    status.textContent = `● Next question in ${seconds} seconds...`;

    const countdown = setInterval(() => {
        seconds--;
        if (seconds > 0) {
            status.textContent = `● Next question in ${seconds} seconds...`;
        } else {
            clearInterval(countdown);

            const next = remainingQuestions.shift();
            currentQuestion = next.question;
            currentQuestionAnswer = next.answer;
            currentQuestionNumber++;

            showQuestion();
            status.textContent = "● Interview Active";
            answerBox.focus();
        }
    }, 1000);
}

function showFeedback(data) {
    let html = `
        <div class="score">${escapeHtml(data.score)}/100</div>
        <h3>${escapeHtml(data.result || "Evaluation")}</h3>
        <p>${escapeHtml(data.feedback || "")}</p>
        <p>
            <strong>Content:</strong> ${data.content_match ?? 0}%
        </p>
        <p>
            <strong>Completeness:</strong> ${data.completeness ?? 0}%
        </p>
        <p>
            <strong>Word Count:</strong> ${data.word_count ?? 0}
        </p>
    `;

    if (!data.is_correct && data.correct_answer) {
        html += `
            <div class="correct-answer">
                <h4>💡 Correct Answer</h4>
                <p>${escapeHtml(data.correct_answer)}</p>
            </div>
        `;
    }

    feedback.innerHTML = html;
    feedback.hidden = false;
    status.textContent = "● Answer Evaluated";
}

function showFinalResult(data) {
    interviewCard.hidden = true;
    finalCard.hidden = false;

    document.getElementById("finalScore").textContent = `${data.final_score}/100`;
    document.getElementById("correctCount").textContent = data.correct_count || 0;
    document.getElementById("partialCount").textContent = data.partial_count || 0;
    document.getElementById("wrongCount").textContent = data.wrong_count || 0;
    document.getElementById("performance").textContent = data.performance || "Completed";

    status.textContent = "● Interview Completed";
    window.scrollTo({ top: 0, behavior: "smooth" });
}

resetBtn.addEventListener("click", () => {
    answerBox.value = "";
    feedback.innerHTML = "";
    feedback.hidden = true;
    answerBox.focus();
});

restartBtn.addEventListener("click", () => location.reload());
