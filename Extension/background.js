// Receives activity from content.js and POSTs it to the backend using the saved token.
const api = typeof browser !== "undefined" ? browser : chrome;
const DEFAULT_API = "http://localhost:8080";

api.runtime.onMessage.addListener((msg) => {
    if (msg && msg.type === "activity") {
        send(msg.payload);
    }
});

async function send(payload) {
    const { token, apiUrl } = await api.storage.local.get(["token", "apiUrl"]);

    if (!token) {
        console.warn("TrackYourCode: no token set. Click the extension icon and paste your token.");
        return;
    }

    try {
        const res = await fetch((apiUrl || DEFAULT_API) + "/activity", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify(payload)
        });

        if (!res.ok) {
            console.warn("TrackYourCode: server rejected activity", res.status);
        }
    } catch (e) {
        console.warn("TrackYourCode: could not reach server", e);
    }
}
