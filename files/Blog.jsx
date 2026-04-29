import { useState, useEffect } from 'react'
import { Link } from 'react-router'

const API = import.meta.env.VITE_API_URL

function Blog() {
  const [entries, setEntries] = useState([])
  const [search, setSearch]   = useState("")

  useEffect(() => {
    fetch(`${API}/posts`)
      .then((res) => res.json())
      .then((posts) => setEntries(posts))
      .catch((error) => console.log(error))
  }, [])

  const filteredPosts = entries.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container">
      <h1>Blog de Películas</h1>

      <input
        type="text"
        placeholder="Buscar por título..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />

      <div className="cards">
        {filteredPosts.map((post) => (
          <Link to={`/blog/${post.id_post}`} key={post.id_post} className="card-link">
            <div className="card">
              <img src={`/src/assets/${post.image}`} alt={post.title} />
              <h2>{post.title}</h2>
              <p>{post.date}</p>
            </div>
          </Link>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className="no-results">No se encontraron resultados</p>
      )}
    </div>
  )
}

export default Blog
