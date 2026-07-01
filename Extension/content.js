console.log("CodeTrack content script loaded on LeetCode!")

function checkIfSolved() {
    const successElement = document.querySelector('[data-e2e-locator="submission-result"]')
    if (successElement && successElement.textContent.includes("Accepted")) {
        chrome.runtime.sendMessage({
            type: "PROBLEM_SOLVED",
            platform: "LEETCODE",
            status: "SOLVED",
            language: getLanguage(),
            url: window.location.href
        })
    }
}

function getLanguage() {
    const langButton = document.querySelector(".ant-select-selection-item")
    return langButton ? langButton.textContent.trim() : "Unknown"
}

const observer = new MutationObserver(checkIfSolved)
observer.observe(document.body, { childList: true, subtree: true })