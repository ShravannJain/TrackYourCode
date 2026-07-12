console.clear();

console.log("🚀 TrackYourCode Started");

// -----------------------------
// State
// -----------------------------

let alreadySent = false;
let currentProblemSlug = getProblemSlug();

let activeTime = 0;
let lastKeyTime = 0;

// -----------------------------
// Track Active Coding Time
// -----------------------------

document.addEventListener("keydown", () => {
    const now = Date.now();

    if (lastKeyTime !== 0 && (now - lastKeyTime) < 5000) {
        activeTime += (now - lastKeyTime);
    }

    lastKeyTime = now;
});

// -----------------------------
// Detect Problem Change
// -----------------------------

setInterval(() => {

    const slug = getProblemSlug();

    if (slug !== currentProblemSlug) {

        currentProblemSlug = slug;
        alreadySent = false;
        activeTime = 0;
        lastKeyTime = 0;

        console.log("📄 Switched to:", getProblemName());
    }

}, 1000);

// -----------------------------
// Helpers
// -----------------------------

function getProblemSlug() {
    return window.location.pathname.split("/")[2] || "";
}

function getProblemName() {

    const slug = getProblemSlug();

    if (!slug)
        return "Unknown";

    return slug
        .split("-")
        .map(word =>
            word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

function getLanguage() {

    const supportedLanguages = [
        "Java",
        "C++",
        "Python",
        "Python3",
        "JavaScript",
        "TypeScript",
        "Go",
        "Rust",
        "Kotlin",
        "Swift",
        "C#",
        "PHP",
        "Ruby"
    ];

    const elements = document.querySelectorAll("*");

    for (const element of elements) {

        const text = element.textContent.trim();

        if (supportedLanguages.includes(text)) {
            return text;
        }
    }

    return "Unknown";
}

function getStatus() {

    const body = document.body.innerText;

    if (body.includes("Accepted"))
        return "SOLVED";

    if (
        body.includes("Wrong Answer") ||
        body.includes("Runtime Error") ||
        body.includes("Compile Error") ||
        body.includes("Time Limit Exceeded") ||
        body.includes("Memory Limit Exceeded") ||
        body.includes("Output Limit Exceeded")
    ) {
        return "ATTEMPTED";
    }

    return null;
}

// -----------------------------
// Main Detection Logic
// -----------------------------

function detectSubmission() {

    if (alreadySent)
        return;

    const status = getStatus();

    if (!status)
        return;

    alreadySent = true;

    const activity = {

        problem: getProblemName(),

        language: getLanguage(),

        status: status,

        platform: "LEETCODE",

        url: window.location.href,

        timeSpentSeconds: Math.round(activeTime / 1000),

        detectedAt: new Date().toISOString()

    };

    console.log("==========================================");
    console.log("✅ Activity Detected");
    console.table(activity);
    console.log("==========================================");

    browser.runtime.sendMessage(activity);
}

// -----------------------------
// Observe DOM Changes
// -----------------------------

const observer = new MutationObserver(() => {

    detectSubmission();

});

observer.observe(document.body, {

    childList: true,

    subtree: true

});

console.log("👀 Observer Started");