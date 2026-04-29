import { useEffect, useState } from "react"
import { useNavigate, useParams, Link } from "react-router"

const API = import.meta.env.VITE_API_URL

export default function Author() {
  const { id_author } = useParams()
  const [author, setAuthor] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    fetch(`${API}/authors/${id_author}`, {
      method:      "GET",
      credentials: "include"
    })
      .then((res) => {
        if (res.status === 401) {
          navigate('/login')
          return null
        }
        return res.json()
      })
      .then((data) => { if (data) setAuthor(data) })
      .catch((error) => console.log(error))
  }, [id_author, navigate])

  function handleLogout() {
    fetch(`${API}/logout`, { credentials: "include" })
      .then(() => navigate('/login'))
  }

  return (
    <div className="author-detail">
      <h1 className="author-name">{author.name}</h1>

      {author.image && (
        <img src={`/src/assets/${author.image}`} alt={author.name} className="author-img" />
      )}

      <p>📅 {author.birthdate}</p>
      <p>📞 {author.phone}</p>
      <p>✉️ {author.email}</p>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/blog" className="back-link">← Volver al Blog</Link>
        <button className="btn-logout" onClick={handleLogout}>Cerrar sesión</button>
      </div>
    </div>
  )
}
