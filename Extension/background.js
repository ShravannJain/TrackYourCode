console.log("CodeTrack background service worker loaded!")

browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "PROBLEM_SOLVED") {
        browser.storage.local.get("token").then((result) => {
            const token = result.token

            if (!token) {
                console.log("No token found - user not logged in")
                return
            }

            fetch("http://localhost:8080/activity", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                },
                body: JSON.stringify({
                    user: { id: 1 },
                    platform: message.platform,
                    status: message.status,
                    language: message.language
                })
            })
            .then(res => res.json())
            .then(data => console.log("Activity saved:", data))
            .catch(err => console.log("Error:", err))
        })
    }
})