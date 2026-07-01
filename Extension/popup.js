browser.storage.local.get("token").then((result) => {
    if (result.token) {
        document.getElementById("loginForm").style.display = "none"
        document.getElementById("status").textContent = "✅ Logged in! Tracking your activity."
    }
})

document.getElementById("loginBtn").addEventListener("click", async () => {
    const username = document.getElementById("username").value
    const password = document.getElementById("password").value

    const response = await fetch("http://localhost:8080/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, passwordHash: password })
    })

    const token = await response.text()
    await browser.storage.local.set({ token: token })

    document.getElementById("loginForm").style.display = "none"
    document.getElementById("status").textContent = "✅ Logged in! Tracking your activity."
})