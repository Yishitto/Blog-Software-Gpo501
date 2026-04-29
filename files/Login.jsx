import { useState } from "react"
import { useNavigate } from "react-router"

const API = import.meta.env.VITE_API_URL

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const navigate = useNavigate()

  function handleUsernameChange(e) { setUsername(e.target.value) }
  function handlePasswordChange(e) { setPassword(e.target.value) }

  function handleSubmit() {
    if (!username || !password) {
      setError('Por favor ingresa usuario y contraseña.')
      return
    }
    setError('')
    const formInfo = new FormData()
    formInfo.append("username", username)
    formInfo.append("password", password)

    fetch(`${API}/login`, {
      method:      "POST",
      credentials: "include",
      body:        formInfo,
    })
      .then((res) => {
        if (res.status === 401) {
          setError('Usuario o contraseña incorrectos.')
          return null
        }
        return res.json()
      })
      .then((data) => {
        if (data) navigate('/author/' + data.id_author)
      })
      .catch((error) => console.log(error))
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h1 className="login-title">Login</h1>

        <div className="field">
          <label>Usuario:</label>
          <input type="text" value={username} onChange={handleUsernameChange} placeholder="Tu usuario..." />
        </div>

        <div className="field">
          <label>Contraseña:</label>
          <input type="password" value={password} onChange={handlePasswordChange} placeholder="Tu contraseña..." />
        </div>

        {error && <p className="form-msg">⚠️ {error}</p>}

        <button className="btn-crear" onClick={handleSubmit}>Entrar</button>
      </div>
    </div>
  )
}
