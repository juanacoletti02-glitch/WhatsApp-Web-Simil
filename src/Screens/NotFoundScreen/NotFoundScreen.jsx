import { Link } from 'react-router'
import './NotFoundScreen.css'

export default function NotFoundScreen() {
  return (
    <div className="screen-center">
      <main className="notfound-card">
        <h1>Página no encontrada 404</h1>
        <p>La ruta que buscás no existe.</p>
        <Link to="/login">Ir a iniciar sesión</Link>
      </main>
    </div>
  )
}