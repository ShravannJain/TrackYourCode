
// Spring Security's default OAuth2 login endpoint.
// Adjust host/port to match your backend.
const GOOGLE_LOGIN_URL = "http://localhost:8080/oauth2/authorization/google"

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.07 5.07 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.28-1.93-6.14-4.53H2.18v2.85A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.86 14.1a6.6 6.6 0 0 1 0-4.2V7.05H2.18a11 11 0 0 0 0 9.9l3.68-2.85z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.68 2.85C6.72 7.3 9.14 5.38 12 5.38z" />
    </svg>
  )
}

function LoginPage() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.brandRow}>
          <div style={styles.brandIcon}>&gt;_</div>
          <span style={styles.brandName}>CodeTrack</span>
        </div>
        <h1 style={styles.title}>Sign in to CodeTrack</h1>
        <p style={styles.subtitle}>Welcome back. Sign in to keep your streak alive.</p>
        <div style={styles.buttonCol}>
          <button
            style={styles.oauthButton}
            onClick={() => { window.location.href = GOOGLE_LOGIN_URL }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#3d444d")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#2d333b")}
          >
            <GoogleIcon />
            <span>Continue with Google</span>
          </button>
          <button
            style={{ ...styles.oauthButton, color: "#768390" }}
            disabled
            title="Coming soon"
          >
           
          </button>
        </div>
        <div style={styles.divider}>
          <span style={styles.dividerLine} />
        </div>
        <p style={styles.footerText}>
          Don&apos;t have an account?{" "}
          <span style={styles.footerLink}>It&apos;s created automatically on first sign-in.</span>
        </p>
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: "100vh", background: "#000000", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Inter', sans-serif", padding: 24 },
  card: { width: 380, background: "#161b22", border: "1px solid #2d333b", borderRadius: 12, padding: "32px 28px" },
  brandRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 24 },
  brandIcon: { width: 28, height: 28, borderRadius: 7, background: "rgba(74,222,128,0.12)", border: "1px solid rgba(74,222,128,0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "#4ade80", fontSize: 13, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" },
  brandName: { color: "#ffffff", fontWeight: 600, fontSize: 15, letterSpacing: "-0.2px" },
  title: { color: "#ffffff", fontSize: 20, fontWeight: 600, letterSpacing: "-0.3px", marginBottom: 6 },
  subtitle: { color: "#768390", fontSize: 13.5, marginBottom: 24, lineHeight: 1.5 },
  buttonCol: { display: "flex", flexDirection: "column", gap: 10 },
  oauthButton: { display: "flex", alignItems: "center", justifyContent: "center", gap: 10, width: "100%", padding: "10px 16px", borderRadius: 8, border: "1px solid #2d333b", background: "#1c2128", color: "#ffffff", fontSize: 14, fontWeight: 500, cursor: "pointer", transition: "border-color 0.15s" },
  divider: { display: "flex", alignItems: "center", margin: "24px 0 16px" },
  dividerLine: { flex: 1, height: 1, background: "#2d333b" },
  footerText: { textAlign: "center", fontSize: 12.5, color: "#768390" },
  footerLink: { color: "#4ade80" },
}

export default LoginPage