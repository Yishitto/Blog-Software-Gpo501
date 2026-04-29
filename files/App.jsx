import './App.css'
import { Routes, Route, Link } from 'react-router'
import Home    from './Home'
import Blog    from './Blog'
import Contact from './Contact'
import Post    from './Post'
import Author  from './Author'
import NewPost from './NewPost'
import Login   from './Login'

function App() {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">🎬 MovieBlog</div>
        <div className="links">
          <Link to="/">Inicio</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/new-post">Crear Post</Link>
          <Link to="/contact">Contacto</Link>
          <Link to="/login" className="link-login">Iniciar Sesión</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/"                  element={<Home />}    />
        <Route path="/blog"              element={<Blog />}    />
        <Route path="/blog/:id_post"     element={<Post />}    />
        <Route path="/author/:id_author" element={<Author />}  />
        <Route path="/new-post"          element={<NewPost />} />
        <Route path="/contact"           element={<Contact />} />
        <Route path="/login"             element={<Login />}   />
      </Routes>
    </div>
  )
}

export default App
