
// ==========================================
// PREPMATE - MAIN JAVASCRIPT
// ==========================================

// ---------- Application data ----------

let questions = [];
let currentQuestion = null;
let answerHistory = [];

let currentAnswerId = null;
let selectedRating = null;


// ---------- Practice page elements ----------

const categorySelect = document.getElementById("category");
const newQuestionBtn = document.getElementById("newQuestionBtn");
const questionBox = document.getElementById("questionBox");
const questionCategory = document.getElementById("questionCategory");
const questionText = document.getElementById("questionText");
const answerBox = document.getElementById("answer");
const wordCount = document.getElementById("wordCount");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");


// ---------- Model answer elements ----------

const modelAnswerSection =
    document.getElementById("modelAnswerSection");

const modelAnswerText =
    document.getElementById("modelAnswerText");


// ---------- Self rating elements ----------

const ratingSection =
    document.getElementById("ratingSection");

const ratingButtons =
    document.querySelectorAll(".rating-btn");

const saveRatingBtn =
    document.getElementById("saveRatingBtn");

const ratingMessage =
    document.getElementById("ratingMessage");


// ---------- Dashboard elements ----------

const totalAnswers = document.getElementById("totalAnswers");
const javaAnswers = document.getElementById("javaAnswers");
const oopAnswers = document.getElementById("oopAnswers");
const dbmsAnswers = document.getElementById("dbmsAnswers");
const sqlAnswers = document.getElementById("sqlAnswers");
const hrAnswers = document.getElementById("hrAnswers");


// ---------- History elements ----------

const historyContainer =
    document.getElementById("historyContainer");

const refreshHistoryBtn =
    document.getElementById("refreshHistoryBtn");


// ---------- Weak question elements ----------

const weakQuestionsContainer =
    document.getElementById("weakQuestionsContainer");

const refreshWeakQuestionsBtn =
    document.getElementById("refreshWeakQuestionsBtn");


// ==========================================
// 1. LOAD QUESTIONS
// ==========================================

async function loadQuestions() {

    try {

        const response = await fetch("/api/questions");

        if (!response.ok) {
            throw new Error("Could not load questions.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid questions data.");
        }

        questions = data;

        console.log("Questions loaded:", questions);

    } catch (error) {

        console.error("Question loading error:", error);

        showMessage(
            "Could not load questions. Please try again.",
            "error"
        );

    }

}


// ==========================================
// 2. RESET RATING
// ==========================================

function resetRating() {

    currentAnswerId = null;
    selectedRating = null;

    ratingSection.classList.add("hidden");

    ratingButtons.forEach(button => {
        button.classList.remove("selected");
    });

    saveRatingBtn.disabled = true;
    saveRatingBtn.textContent = "Save Rating";

    ratingMessage.textContent = "";

}


// ==========================================
// 3. SHOW RANDOM QUESTION
// ==========================================

function showRandomQuestion() {

    const chosenCategory = categorySelect.value;

    const pool = chosenCategory === "All"
        ? questions
        : questions.filter(
            question => question.category === chosenCategory
        );

    if (pool.length === 0) {

        currentQuestion = null;

        questionBox.classList.remove("hidden");

        questionCategory.textContent = "";

        questionText.textContent =
            "No questions available in this category.";

        answerBox.value = "";

        modelAnswerSection.classList.add("hidden");
        modelAnswerText.textContent = "";

        resetRating();

        updateWordCount();
        clearMessage();

        return;
    }

    let options = pool;

    if (currentQuestion && pool.length > 1) {

        options = pool.filter(
            question => question.id !== currentQuestion.id
        );

    }

    const randomIndex = Math.floor(
        Math.random() * options.length
    );

    currentQuestion = options[randomIndex];

    questionCategory.textContent = currentQuestion.category;
    questionText.textContent = currentQuestion.text;

    answerBox.value = "";

    modelAnswerSection.classList.add("hidden");
    modelAnswerText.textContent = "";

    resetRating();

    updateWordCount();
    clearMessage();

    questionBox.classList.remove("hidden");

}


// ==========================================
// 4. WORD COUNTER
// ==========================================

function updateWordCount() {

    const text = answerBox.value.trim();

    const count = text === ""
        ? 0
        : text.split(/\s+/).length;

    wordCount.textContent =
        count + (count === 1 ? " word" : " words");

}


// ==========================================
// 5. SUBMIT ANSWER TO SPRING BOOT
// ==========================================

async function submitAnswer() {

    const text = answerBox.value.trim();

    if (!currentQuestion) {

        showMessage(
            "Please get a question before submitting.",
            "error"
        );

        return;
    }

    if (text === "") {

        showMessage(
            "Please write an answer before submitting.",
            "error"
        );

        return;
    }

    if (text.split(/\s+/).length < 5) {

        showMessage(
            "That is very short. Try explaining in at least a sentence.",
            "error"
        );

        return;
    }

    const submittedQuestion = currentQuestion;

    submitBtn.disabled = true;
    submitBtn.textContent = "Saving...";

    try {

        const response = await fetch("/api/answers", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                questionId: submittedQuestion.id,
                answerText: text
            })

        });

        if (!response.ok) {
            throw new Error("Answer could not be saved.");
        }

        const savedAnswer = await response.json();

        if (savedAnswer.id == null) {
            throw new Error("Saved answer ID was not returned.");
        }

        currentAnswerId = savedAnswer.id;

        console.log("Answer saved:", savedAnswer);

        if (submittedQuestion.modelAnswer) {

            modelAnswerText.textContent =
                submittedQuestion.modelAnswer;

        } else {

            modelAnswerText.textContent =
                "Model answer is not available for this question.";

        }

        modelAnswerSection.classList.remove("hidden");
        ratingSection.classList.remove("hidden");

        showMessage(
            "Your answer has been saved successfully!",
            "ok"
        );

        answerBox.value = "";

        updateWordCount();

        await loadAnswerHistory();

    } catch (error) {

        console.error("Answer submission error:", error);

        showMessage(
            "Could not save your answer. Please try again.",
            "error"
        );

    } finally {

        submitBtn.disabled = false;
        submitBtn.textContent = "Submit answer";

    }

}


// ==========================================
// 6. SELECT RATING
// ==========================================

function selectRating(event) {

    selectedRating = Number(
        event.currentTarget.dataset.rating
    );

    ratingButtons.forEach(button => {
        button.classList.remove("selected");
    });

    event.currentTarget.classList.add("selected");

    saveRatingBtn.disabled = false;

    ratingMessage.textContent = "";

}


// ==========================================
// 7. SAVE RATING TO SPRING BOOT
// ==========================================

async function saveRating() {

    if (currentAnswerId === null) {

        ratingMessage.textContent =
            "Please submit an answer first.";

        return;
    }

    if (
        selectedRating === null ||
        selectedRating < 1 ||
        selectedRating > 5
    ) {

        ratingMessage.textContent =
            "Please select a rating from 1 to 5.";

        return;
    }

    saveRatingBtn.disabled = true;
    saveRatingBtn.textContent = "Saving...";

    try {

        const response = await fetch(
            `/api/answers/${currentAnswerId}/rating`,
            {
                method: "PATCH",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    selfRating: selectedRating
                })
            }
        );

        if (!response.ok) {
            throw new Error(
                "Rating could not be saved. Status: " +
                response.status
            );
        }

        const updatedAnswer = await response.json();

        console.log("Rating saved:", updatedAnswer);

        ratingMessage.textContent =
            "Your rating has been saved successfully!";

        saveRatingBtn.textContent = "Update Rating";

        await loadAnswerHistory();

    } catch (error) {

        console.error("Rating submission error:", error);

        ratingMessage.textContent =
            "Could not save your rating. Please try again.";

        saveRatingBtn.disabled = false;
        saveRatingBtn.textContent = "Save Rating";

    }

}


// ==========================================
// 8. DISPLAY MESSAGES
// ==========================================

function showMessage(text, type) {

    message.textContent = text;
    message.className = "message " + type;

}


function clearMessage() {

    message.textContent = "";
    message.className = "message";

}


// ==========================================
// 9. LOAD ANSWER HISTORY
// ==========================================

async function loadAnswerHistory() {

    try {

        const response = await fetch("/api/answers");

        if (!response.ok) {
            throw new Error("Could not load answer history.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid answer history data.");
        }

        answerHistory = data;

        displayAnswerHistory();

        updateDashboard();

        displayWeakQuestions();

    } catch (error) {

        console.error("Answer history error:", error);

        historyContainer.textContent =
            "Could not load your answer history.";

        weakQuestionsContainer.textContent =
            "Could not load weak questions.";

    }

}


// ==========================================
// 10. DISPLAY ANSWER HISTORY
// ==========================================

function displayAnswerHistory() {

    historyContainer.innerHTML = "";

    if (answerHistory.length === 0) {

        historyContainer.textContent =
            "You haven't submitted any answers yet.";

        return;

    }

    const sortedAnswers = [...answerHistory].reverse();

    sortedAnswers.forEach(answer => {

        const question = questions.find(
            item => item.id === answer.questionId
        );

        const card = document.createElement("div");

        card.className = "history-card";

        const tag = document.createElement("span");

        tag.className = "tag";

        tag.textContent = question
            ? question.category
            : "Unknown category";

        const heading = document.createElement("h3");

        heading.textContent = question
            ? question.text
            : "Question unavailable";

        const answerText = document.createElement("p");

        answerText.textContent = answer.answerText;

        const ratingText = document.createElement("p");

        if (
            answer.selfRating !== null &&
            answer.selfRating !== undefined
        ) {

            ratingText.textContent =
                "Your Rating: " + answer.selfRating + "/5 ⭐";

        } else {

            ratingText.textContent =
                "Your Rating: Not rated yet";

        }

        ratingText.className = "history-rating";

        const submittedAt = document.createElement("small");

        const date = new Date(answer.submittedAt);

        submittedAt.textContent =
            "Submitted: " + date.toLocaleString();

        card.appendChild(tag);
        card.appendChild(heading);
        card.appendChild(answerText);
        card.appendChild(ratingText);
        card.appendChild(submittedAt);

        historyContainer.appendChild(card);

    });

}


// ==========================================
// 11. FIND LATEST RATED ATTEMPT PER QUESTION
// ==========================================

function getLatestRatedAnswers() {

    const latestRatedAnswers = new Map();

    answerHistory.forEach(answer => {

        // Ignore attempts without a rating
        if (
            answer.selfRating === null ||
            answer.selfRating === undefined
        ) {
            return;
        }

        const existing =
            latestRatedAnswers.get(answer.questionId);

        const currentTime =
            new Date(answer.submittedAt).getTime();

        const existingTime = existing
            ? new Date(existing.submittedAt).getTime()
            : null;

        const isNewer =
            !existing ||
            currentTime > existingTime ||
            (
                currentTime === existingTime &&
                Number(answer.id) > Number(existing.id)
            );

        if (isNewer) {

            latestRatedAnswers.set(
                answer.questionId,
                answer
            );

        }

    });

    return latestRatedAnswers;

}


// ==========================================
// 12. DISPLAY WEAK QUESTIONS
// ==========================================

function displayWeakQuestions() {

    weakQuestionsContainer.innerHTML = "";

    const latestRatedAnswers =
        getLatestRatedAnswers();

    const weakAnswers =
        [...latestRatedAnswers.values()]
            .filter(answer => answer.selfRating <= 2)
            .sort((a, b) =>
                new Date(b.submittedAt) -
                new Date(a.submittedAt)
            );

    if (weakAnswers.length === 0) {

        weakQuestionsContainer.textContent =
            "Great work! You currently have no weak questions to revise.";

        return;

    }

    weakAnswers.forEach(answer => {

        const question = questions.find(
            item => item.id === answer.questionId
        );

        const card = document.createElement("div");

        card.className = "history-card";

        const tag = document.createElement("span");

        tag.className = "tag";

        tag.textContent = question
            ? question.category
            : "Unknown category";

        const heading = document.createElement("h3");

        heading.textContent = question
            ? question.text
            : "Question unavailable";

        const ratingText = document.createElement("p");

        ratingText.textContent =
            "Latest rating: " + answer.selfRating + "/5 ⭐";

        const answerText = document.createElement("p");

        answerText.textContent =
            "Your previous answer: " + answer.answerText;

        const submittedAt = document.createElement("small");

        submittedAt.textContent =
            "Rated attempt submitted: " +
            new Date(answer.submittedAt).toLocaleString();

        const practiceButton = document.createElement("button");

        practiceButton.type = "button";

        practiceButton.textContent = "Practice Again";

        practiceButton.disabled = !question;

        practiceButton.addEventListener("click", () => {

            if (question) {
                openQuestionForRevision(question);
            }

        });

        card.appendChild(tag);
        card.appendChild(heading);
        card.appendChild(ratingText);
        card.appendChild(answerText);
        card.appendChild(submittedAt);
        card.appendChild(practiceButton);

        weakQuestionsContainer.appendChild(card);

    });

}


// ==========================================
// 13. OPEN QUESTION FOR REVISION
// ==========================================

function openQuestionForRevision(question) {

    currentQuestion = question;

    categorySelect.value = question.category;

    questionCategory.textContent = question.category;

    questionText.textContent = question.text;

    answerBox.value = "";

    modelAnswerSection.classList.add("hidden");

    modelAnswerText.textContent = "";

    resetRating();

    updateWordCount();

    clearMessage();

    questionBox.classList.remove("hidden");

    showPage("practiceSection");

}


// ==========================================
// 14. UPDATE DASHBOARD STATISTICS
// ==========================================

function updateDashboard() {

    totalAnswers.textContent = answerHistory.length;

    const categoryCounts = {
        Java: 0,
        OOP: 0,
        DBMS: 0,
        SQL: 0,
        HR: 0
    };

    answerHistory.forEach(answer => {

        const question = questions.find(
            item => item.id === answer.questionId
        );

        if (
            question &&
            Object.hasOwn(categoryCounts, question.category)
        ) {

            categoryCounts[question.category]++;

        }

    });

    javaAnswers.textContent = categoryCounts.Java;
    oopAnswers.textContent = categoryCounts.OOP;
    dbmsAnswers.textContent = categoryCounts.DBMS;
    sqlAnswers.textContent = categoryCounts.SQL;
    hrAnswers.textContent = categoryCounts.HR;

}


// ==========================================
// 15. SIDEBAR PAGE NAVIGATION
// ==========================================

const navigationLinks =
    document.querySelectorAll(".nav-link");

const pageSections =
    document.querySelectorAll(".page-section");


function showPage(targetId) {

    pageSections.forEach(section => {
        section.classList.remove("active");
    });

    navigationLinks.forEach(navLink => {
        navLink.classList.remove("active");
    });

    const targetSection =
        document.getElementById(targetId);

    if (targetSection) {
        targetSection.classList.add("active");
    }

    const activeLink = [...navigationLinks].find(
        link => link.getAttribute("href") === "#" + targetId
    );

    if (activeLink) {
        activeLink.classList.add("active");
    }

}


navigationLinks.forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        const targetId =
            link.getAttribute("href").substring(1);

        showPage(targetId);

    });

});


// ==========================================
// 16. EVENT LISTENERS
// ==========================================

newQuestionBtn.addEventListener(
    "click",
    showRandomQuestion
);

answerBox.addEventListener("input", () => {

    updateWordCount();

    clearMessage();

});

submitBtn.addEventListener(
    "click",
    submitAnswer
);

refreshHistoryBtn.addEventListener(
    "click",
    loadAnswerHistory
);

refreshWeakQuestionsBtn.addEventListener(
    "click",
    loadAnswerHistory
);

ratingButtons.forEach(button => {

    button.addEventListener(
        "click",
        selectRating
    );

});

saveRatingBtn.addEventListener(
    "click",
    saveRating
);


// ==========================================
// 17. START APPLICATION
// ==========================================

async function initializeApp() {

    modelAnswerSection.classList.add("hidden");

    modelAnswerText.textContent = "";

    resetRating();

    await loadQuestions();

    await loadAnswerHistory();

}

initializeApp();
