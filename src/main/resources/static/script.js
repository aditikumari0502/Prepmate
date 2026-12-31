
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


// ---------- Interview countdown elements ----------

const interviewDateInput =
    document.getElementById("interviewDate");

const saveInterviewDateBtn =
    document.getElementById("saveInterviewDateBtn");

const countdownMessage =
    document.getElementById("countdownMessage");

const countdownResult =
    document.getElementById("countdownResult");

const daysRemaining =
    document.getElementById("daysRemaining");

const countdownSubtitle =
    document.getElementById("countdownSubtitle");

const dailyTarget =
    document.getElementById("dailyTarget");

const countdownTasks =
    document.getElementById("countdownTasks");

const INTERVIEW_DATE_KEY = "prepmateInterviewDate";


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

        updateCountdownPlan();

    } catch (error) {

        console.error("Answer history error:", error);

        historyContainer.textContent =
            "Could not load your answer history.";

        weakQuestionsContainer.textContent =
            "Could not load weak questions.";

        countdownTasks.textContent =
            "Could not load your preparation tasks.";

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
// 13. INTERVIEW COUNTDOWN PLAN
// ==========================================

// Get today's date in local YYYY-MM-DD format

function getTodayDateString() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


// Validate YYYY-MM-DD and reject impossible dates

function isValidInterviewDate(dateString) {

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        return false;
    }

    const parts = dateString.split("-").map(Number);

    const date = new Date(
        parts[0],
        parts[1] - 1,
        parts[2]
    );

    return (
        date.getFullYear() === parts[0] &&
        date.getMonth() === parts[1] - 1 &&
        date.getDate() === parts[2]
    );

}


// Calculate days remaining using calendar dates

function calculateDaysRemaining(interviewDate) {

    const today = getTodayDateString();

    const todayParts = today.split("-").map(Number);

    const interviewParts = interviewDate.split("-").map(Number);

    const todayUTC = Date.UTC(
        todayParts[0],
        todayParts[1] - 1,
        todayParts[2]
    );

    const interviewUTC = Date.UTC(
        interviewParts[0],
        interviewParts[1] - 1,
        interviewParts[2]
    );

    return Math.round(
        (interviewUTC - todayUTC) / (1000 * 60 * 60 * 24)
    );

}


// Get question priority groups

function getCountdownQuestionGroups() {

    const latestRatedAnswers = getLatestRatedAnswers();

    const weakQuestionIds = new Set();

    latestRatedAnswers.forEach(answer => {

        if (answer.selfRating <= 2) {
            weakQuestionIds.add(answer.questionId);
        }

    });

    const attemptedQuestionIds = new Set(
        answerHistory.map(answer => answer.questionId)
    );

    const weakQuestions = questions.filter(
        question => weakQuestionIds.has(question.id)
    );

    const unattemptedQuestions = questions.filter(
        question => !attemptedQuestionIds.has(question.id)
    );

    const remainingQuestions = questions.filter(
        question =>
            attemptedQuestionIds.has(question.id) &&
            !weakQuestionIds.has(question.id)
    );

    return {
        weakQuestions,
        unattemptedQuestions,
        remainingQuestions
    };

}


// Display a question group

function displayCountdownGroup(title, questionList) {

    const heading = document.createElement("h4");

    heading.textContent = title;

    countdownTasks.appendChild(heading);

    if (questionList.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent =
            "No questions in this category.";

        countdownTasks.appendChild(emptyMessage);

        return;

    }

    questionList.forEach(question => {

        const card = document.createElement("div");

        card.className = "history-card";

        const category = document.createElement("span");

        category.className = "tag";

        category.textContent = question.category;

        const questionText = document.createElement("p");

        questionText.textContent = question.text;

        card.appendChild(category);

        card.appendChild(questionText);

        countdownTasks.appendChild(card);

    });

}


// Display the complete countdown plan

function updateCountdownPlan() {

    const interviewDate =
        localStorage.getItem(INTERVIEW_DATE_KEY);

    if (!interviewDate) {

        countdownResult.classList.add("hidden");

        return;

    }

    if (!isValidInterviewDate(interviewDate)) {

        localStorage.removeItem(INTERVIEW_DATE_KEY);

        interviewDateInput.value = "";

        countdownResult.classList.add("hidden");

        countdownMessage.textContent =
            "Saved interview date is invalid. Please select a date again.";

        return;

    }

    const remainingDays =
        calculateDaysRemaining(interviewDate);

    if (remainingDays < 0) {

        localStorage.removeItem(INTERVIEW_DATE_KEY);

        interviewDateInput.value = "";

        countdownResult.classList.add("hidden");

        countdownMessage.textContent =
            "Your saved interview date has passed. Please select a future date.";

        return;

    }

    interviewDateInput.value = interviewDate;

    countdownMessage.textContent = "";

    countdownResult.classList.remove("hidden");

    const groups = getCountdownQuestionGroups();

    const weakQuestions = groups.weakQuestions;

    const unattemptedQuestions = groups.unattemptedQuestions;

    const remainingQuestions = groups.remainingQuestions;

    const priorityCount =
        weakQuestions.length + unattemptedQuestions.length;

    if (remainingDays === 0) {

        daysRemaining.textContent =
            "Your interview is today!";

        countdownSubtitle.textContent =
            "Focus on revising your weak questions first.";

        dailyTarget.textContent =
            `Weak questions to revise: ${weakQuestions.length}. ` +
            `Unattempted questions: ${unattemptedQuestions.length}.`;

    } else {

        daysRemaining.textContent =
            remainingDays === 1
                ? "1 day remaining"
                : `${remainingDays} days remaining`;

        const dateParts = interviewDate.split("-").map(Number);

        const parsedDate = new Date(
            dateParts[0],
            dateParts[1] - 1,
            dateParts[2]
        );

        countdownSubtitle.textContent =
            `Interview date: ${parsedDate.toLocaleDateString()}`;

        const target = Math.ceil(
            priorityCount / remainingDays
        );

        dailyTarget.textContent =
            `Your daily target: ${target} questions per day. ` +
            `(${priorityCount} priority questions over ${remainingDays} days)`;

    }

    countdownTasks.innerHTML = "";

    displayCountdownGroup(
        "Priority 1: Weak Questions",
        weakQuestions
    );

    displayCountdownGroup(
        "Priority 2: Unattempted Questions",
        unattemptedQuestions
    );

    displayCountdownGroup(
        "Priority 3: Other Questions",
        remainingQuestions
    );

}


// Save interview date

function saveInterviewDate() {

    const selectedDate = interviewDateInput.value;

    if (!selectedDate) {

        countdownMessage.textContent =
            "Please select your interview date.";

        countdownResult.classList.add("hidden");

        return;

    }

    if (!isValidInterviewDate(selectedDate)) {

        countdownMessage.textContent =
            "Please select a valid interview date.";

        countdownResult.classList.add("hidden");

        return;

    }

    const remainingDays =
        calculateDaysRemaining(selectedDate);

    if (remainingDays < 0) {

        countdownMessage.textContent =
            "Past dates are not allowed. Please select today or a future date.";

        countdownResult.classList.add("hidden");

        return;

    }

    localStorage.setItem(
        INTERVIEW_DATE_KEY,
        selectedDate
    );

    countdownMessage.textContent =
        "Interview date saved successfully!";

    updateCountdownPlan();

}


// ==========================================
// 14. OPEN QUESTION FOR REVISION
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
// 15. UPDATE DASHBOARD STATISTICS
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
// 16. SIDEBAR PAGE NAVIGATION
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
// 17. EVENT LISTENERS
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

saveInterviewDateBtn.addEventListener(
    "click",
    saveInterviewDate
);


// ==========================================
// 18. START APPLICATION
// ==========================================

async function initializeApp() {

    modelAnswerSection.classList.add("hidden");

    modelAnswerText.textContent = "";

    resetRating();

    await loadQuestions();

    await loadAnswerHistory();

}

initializeApp();
