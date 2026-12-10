// TrackYourCode for VS Code
// Counts characters you type (pastes / big insertions / undo-redo are ignored),
// tracks active typing time, and reports to the backend every minute.
const vscode = require("vscode");

const FLUSH_EVERY_MS = 60 * 1000;
const IDLE_GAP_MS = 5000;
const MAX_INSERT_LEN = 20; // anything longer in one change is a paste / format / snippet, not typing

let stats = {};          // language -> { chars, ms }
let lastKeyTime = 0;
let todayChars = 0;
let statusBar;
let timer;

function activate(context) {
    statusBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBar.command = "trackyourcode.setToken";
    updateStatus();
    statusBar.show();

    context.subscriptions.push(
        statusBar,

        vscode.commands.registerCommand("trackyourcode.setToken", async () => {
            const token = await vscode.window.showInputBox({
                prompt: "Paste your TrackYourCode token (starts with ctk_)",
                password: true,
                ignoreFocusOut: true
            });
            if (token && token.startsWith("ctk_")) {
                await context.secrets.store("trackyourcode.token", token.trim());
                vscode.window.showInformationMessage("TrackYourCode: token saved.");
            } else if (token) {
                vscode.window.showErrorMessage("TrackYourCode: token must start with ctk_");
            }
        }),

        vscode.workspace.onDidChangeTextDocument(onChange)
    );

    timer = setInterval(() => flush(context), FLUSH_EVERY_MS);
    context.subscriptions.push({ dispose: () => clearInterval(timer) });
    context.subscriptions.push({ dispose: () => flush(context) });
}

function onChange(e) {
    const scheme = e.document.uri.scheme;
    if (scheme !== "file" && scheme !== "untitled") return;  // ignore output panels, git views, etc.
    if (e.reason) return;                                     // undo / redo

    let typed = 0;
    for (const c of e.contentChanges) {
        if (c.text.length > 0 && c.text.length <= MAX_INSERT_LEN) {
            typed += c.text.length;
        }
    }
    if (typed === 0) return;

    const lang = e.document.languageId || "unknown";
    const now = Date.now();
    const s = (stats[lang] = stats[lang] || { chars: 0, ms: 0 });

    s.chars += typed;
    if (lastKeyTime !== 0 && now - lastKeyTime < IDLE_GAP_MS) {
        s.ms += now - lastKeyTime;
    }
    lastKeyTime = now;

    todayChars += typed;
    updateStatus();
}

async function flush(context) {
    const pending = stats;
    stats = {};
    lastKeyTime = 0;

    const token = await context.secrets.get("trackyourcode.token");
    if (!token) {
        if (Object.keys(pending).length) {
            statusBar.text = "$(warning) TrackYourCode: set token";
        }
        return;
    }

    const apiUrl = vscode.workspace.getConfiguration("trackYourCode").get("apiUrl").replace(/\/+$/, "");
    const project = vscode.workspace.name || "VS Code";

    for (const [language, s] of Object.entries(pending)) {
        if (s.chars === 0) continue;
        try {
            const res = await fetch(apiUrl + "/activity", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
                body: JSON.stringify({
                    platform: "VSCODE",
                    language,
                    problem: project,
                    status: "CODING",
                    charsTyped: s.chars,
                    activeSeconds: Math.round(s.ms / 1000)
                })
            });
            if (!res.ok) console.warn("TrackYourCode: server rejected activity", res.status);
        } catch (err) {
            console.warn("TrackYourCode: could not reach server", err);
        }
    }
}

function updateStatus() {
    statusBar.text = "$(keyboard) " + todayChars + " chars";
    statusBar.tooltip = "TrackYourCode - characters typed this session (click to set token)";
}

function deactivate() {}

module.exports = { activate, deactivate };
