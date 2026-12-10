// Runs on https://leetcode.com/problems/*
// Counts characters the user actually TYPES in the code editor (pastes are never counted),
// measures active typing time, and reports it periodically + on every submission.
const api = typeof browser !== "undefined" ? browser : chrome;

const FLUSH_EVERY_MS = 60 * 1000;
const IDLE_GAP_MS = 5000;

let slug = getProblemSlug();
let chars = 0;
let activeMs = 0;
let lastKeyTime = 0;
let lastResultKey = "";

// ---------- typing tracking ----------
document.addEventListener("keydown", (e) => {
    if (!e.target || !e.target.closest || !e.target.closest(".monaco-editor")) return;

    const now = Date.now();
    if (lastKeyTime !== 0 && now - lastKeyTime < IDLE_GAP_MS) {
        activeMs += now - lastKeyTime;
    }
    lastKeyTime = now;

    // Ctrl/Cmd combos (paste, copy, undo...) are not typing. Holding a key (repeat) is ignored too.
    if (e.ctrlKey || e.metaKey || e.repeat) return;

    if (e.key.length === 1 || e.key === "Enter" || e.key === "Tab") {
        chars += 1;
    }
}, true);

// ---------- sending ----------
function flush(status, problemSlug) {
    const s = problemSlug || slug;
    const seconds = Math.round(activeMs / 1000);

    if (status === "CODING" && chars === 0 && seconds === 0) return;

    api.runtime.sendMessage({
        type: "activity",
        payload: {
            platform: "LEETCODE",
            problem: getProblemName(s),
            language: getLanguage(),
            status: status,
            charsTyped: chars,
            activeSeconds: seconds
        }
    });

    chars = 0;
    activeMs = 0;
    lastKeyTime = 0;
}

setInterval(() => flush("CODING"), FLUSH_EVERY_MS);

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush("CODING");
});
window.addEventListener("pagehide", () => flush("CODING"));

// LeetCode is a single-page app: detect navigation to another problem
setInterval(() => {
    const now = getProblemSlug();
    if (now !== slug) {
        flush("CODING", slug);   // credit the old problem first
        slug = now;
        lastResultKey = "";
    }
}, 1000);

// ---------- submission detection ----------
function readResult() {
    const el = document.querySelector('[data-e2e-locator="submission-result"]');
    if (!el) return null;
    const text = (el.innerText || "").trim();

    if (text.includes("Accepted")) return { el, status: "SOLVED", text };

    const failures = ["Wrong Answer", "Runtime Error", "Compile Error", "Time Limit Exceeded",
        "Memory Limit Exceeded", "Output Limit Exceeded"];
    if (failures.some((f) => text.includes(f))) return { el, status: "ATTEMPTED", text };

    return null;
}

let pending = false;
const observer = new MutationObserver(() => {
    if (pending) return;
    pending = true;
    setTimeout(() => {
        pending = false;
        const r = readResult();
        if (!r) return;

        // dedupe: same result node + same text = same submission
        const key = slug + "|" + r.text + "|" + (r.el.dataset.tycId || (r.el.dataset.tycId = String(Date.now())));
        if (key === lastResultKey) return;
        lastResultKey = key;

        flush(r.status);
    }, 300);
});
observer.observe(document.body, { childList: true, subtree: true });

// ---------- helpers ----------
function getProblemSlug() {
    return window.location.pathname.split("/")[2] || "";
}

function getProblemName(s) {
    const title = document.title.replace(/\s*-\s*LeetCode.*$/i, "").trim();
    if (title && s === getProblemSlug()) return title;
    return (s || "Unknown").split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

function getLanguage() {
    const supported = ["Java", "C++", "Python", "Python3", "JavaScript", "TypeScript", "Go", "Rust",
        "Kotlin", "Swift", "C#", "PHP", "Ruby", "C", "Scala", "Dart"];

    for (const b of document.querySelectorAll("button")) {
        const t = b.textContent.trim();
        if (supported.includes(t)) return t;
    }
    return "Unknown";
}
