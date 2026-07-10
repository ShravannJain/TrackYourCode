import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

function OAuthCallback({ onLogin }) {
  const navigate = useNavigate()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const token = params.get("token")
    if (token) {
      localStorage.setItem("token", token)
      onLogin?.()
    }
    window.history.replaceState({}, "", "/oauth-callback")
    navigate("/")
  }, [navigate, onLogin])

  return <h2>Signing you in...</h2>
}

export default OAuthCallback