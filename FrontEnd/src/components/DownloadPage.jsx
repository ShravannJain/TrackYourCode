import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { API, authHeaders } from "../api";

const box = { background: "#161b22", border: "1px solid #2d333b", borderRadius: 10, padding: 20, marginBottom: 16 };
const btn = { background: "#4ade80", color: "#052e16", border: 0, borderRadius: 6, padding: "9px 16px", fontWeight: 600, cursor: "pointer" };
const code = { background: "#0d1117", padding: "2px 6px", borderRadius: 4, fontFamily: "monospace" };

export default function DownloadPage() {
  const [token, setToken] = useState("");
  const [msg, setMsg] = useState("");

  if (!localStorage.getItem("token")) return <Navigate to="/login" replace />;

  const generate = async () => {
    setMsg("");
    try {
      const res = await fetch(`${API}/tokens`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders() },
        body: JSON.stringify({ label: "My extension" }),
      });
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      setToken(data.token || data.rawToken || JSON.stringify(data));
    } catch {
      setMsg("Couldn't create a token. Try signing in again.");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0d1117", color: "#fff", fontFamily: "system-ui, sans-serif", padding: 32 }}>
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <Link to="/" style={{ color: "#4ade80", textDecoration: "none" }}>&larr; Back to dashboard</Link>
        <h1 style={{ margin: "16px 0" }}>Get started</h1>

        <div style={box}>
          <h3 style={{ marginTop: 0 }}>1. Create your token</h3>
          <p style={{ color: "#adbac7" }}>
            The token links the extensions to your account. It is shown only once — copy it now.
          </p>
          <button style={btn} onClick={generate}>Generate token</button>
          {msg && <p style={{ color: "#f87171" }}>{msg}</p>}
          {token && (
            <p>
              <code style={{ ...code, wordBreak: "break-all", display: "block", padding: 10 }}>{token}</code>
              <button style={{ ...btn, marginTop: 8 }} onClick={() => navigator.clipboard.writeText(token)}>Copy</button>
            </p>
          )}
        </div>

        <div style={box}>
          <h3 style={{ marginTop: 0 }}>2. LeetCode (Firefox)</h3>
          <ol style={{ color: "#adbac7", lineHeight: 1.7 }}>
            <li>Open <span style={code}>about:debugging#/runtime/this-firefox</span></li>
            <li>Click <b>Load Temporary Add-on</b> and pick <span style={code}>Extension/manifest.json</span></li>
            <li>Click the extension icon, paste your token, Save</li>
          </ol>
        </div>

        <div style={box}>
          <h3 style={{ marginTop: 0 }}>3. VS Code</h3>
          <ol style={{ color: "#adbac7", lineHeight: 1.7 }}>
            <li>Install the <span style={code}>.vsix</span> built from <span style={code}>VSCodeExtension/</span> (<span style={code}>npx @vscode/vsce package</span>)</li>
            <li>Run the command <b>TrackYourCode: Set Token</b> and paste your token</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
