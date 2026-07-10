import { useState } from "react"
import { Routes, Route } from "react-router-dom"
import LoginPage from "./components/LoginPage"
import Dashboard from "./components/Dashboard"
import OAuthCallback from "./components/OAuthCallback"

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"))

  return (
    <Routes>
      <Route
        path="/"
        element={<Dashboard isLoggedIn={isLoggedIn} />}
      />
      <Route
        path="/login"
        element={<LoginPage />}
      />
      <Route
        path="/oauth-callback"
        element={<OAuthCallback onLogin={() => setIsLoggedIn(true)} />}
      />
      {/* Add this route once your download page is ready:
      <Route path="/download" element={<DownloadPage />} /> */}
    </Routes>
  )
}

export default App