const api = typeof browser !== "undefined" ? browser : chrome;
const $ = (id) => document.getElementById(id);

api.storage.local.get(["token", "apiUrl"]).then(({ token, apiUrl }) => {
    $("token").value = token || "";
    $("apiUrl").value = apiUrl || "http://localhost:8080";
});

$("save").addEventListener("click", async () => {
    const token = $("token").value.trim();
    const apiUrl = $("apiUrl").value.trim().replace(/\/+$/, "");

    if (!token.startsWith("ctk_")) {
        $("status").textContent = "Token should start with ctk_";
        return;
    }
    await api.storage.local.set({ token, apiUrl });
    $("status").textContent = "Saved. You're tracking!";
});
