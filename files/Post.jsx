import { useEffect, useState } from "react"
import { useParams, Link } from "react-router"

const API = import.meta.env.VITE_API_URL

export default function Post() {
  const { id_post } = useParams()
  const [post, setPost] = useState({})

  useEffect(() => {
    fetch(`${API}/posts/${id_post}`)
      .then((res) => res.json())
      .then((data) => setPost(data))
      .catch((error) => console.log(error))
  }, [id_post])

  return (
    <div className="post-detail">
      {post.image && (
        <img src={`/src/assets/${post.image}`} alt={post.title} className="post-img" />
      )}
      <h1>{post.title}</h1>
      <p className="post-date">{post.date}</p>
      <p className="post-text">{post.text}</p>
      <p className="post-author">
        Escrito por:{" "}
        <Link to={`/author/${post.id_author}`} className="author-link">
          {post.author_name || post.id_author}
        </Link>
      </p>
      <Link to="/blog" className="back-link">← Volver al Blog</Link>
    </div>
  )
}
