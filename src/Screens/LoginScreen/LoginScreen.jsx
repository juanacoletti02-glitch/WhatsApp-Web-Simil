import { useContext, useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { AuthContext } from '../../Context/AuthContext'
import './LoginScreen.css'

export function LoginScreen() {
  const { user, login } = useContext(AuthContext)
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')

  if (user) {
    return <Navigate to="/home" replace />
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!username.trim() || !password.trim()) {
      setError('Completá el nombre de usuario y la contraseña.')
      return
    }

    if (/\S+@\S+\.\S+/.test(username.trim())) {
      setError('Ingresá un nombre de usuario, no un correo electrónico.')
      return
    }

    setError('')
    login(username.trim(), remember)
    navigate('/home')
  }

  return (
    <div className="screen-center">
      <main className="login-card">
        <div className="login-brand" aria-label="WhatsApp">
          <i className="bi bi-whatsapp" aria-hidden="true"></i>
          <span>WhatsApp</span>
        </div>
        <header className="login-header">
          <h1>Iniciar sesión</h1>
          <p>Ingresá tu nombre de usuario para acceder a tus chats.</p>
        </header>
        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <div className="form-group">
            <label htmlFor="username">Nombre de usuario</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              placeholder="Tu usuario"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              placeholder="Tu contraseña"
            />
          </div>

          <div className="form-check">
            <input
              id="remember"
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
            />
            <label htmlFor="remember">Dejar registrado</label>
          </div>

          {error && <p role="alert" className="form-error">{error}</p>}

          <button type="submit" className="btn-primary">Ingresar</button>
        </form>
      </main>
    </div>
  )
}
