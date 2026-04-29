import { useState } from "react"
import { useNavigate } from "react-router"

const API = import.meta.env.VITE_API_URL

export default function NewPost() {
  const [title, setTitle]     = useState("")
  const [date, setDate]       = useState("")
  const [text, setText]       = useState("")
  const [img, setImg]         = useState(null)
  const [mensaje, setMensaje] = useState("")
  const navigate = useNavigate()

  function handleTitleChange(e) { setTitle(e.target.value) }
  function handleDateChange(e)  { setDate(e.target.value) }
  function handleTextChange(e)  { setText(e.target.value) }

  function handleFile(e) {
    if (e.target.files.length === 0) return
    setImg({ file: e.target.files[0], filename: e.target.files[0].name })
  }

  function handleSubmit() {
    if (!title || !date || !text || !img) {
      setMensaje("⚠️ Por favor completa todos los campos.")
      return
    }
    const formInfo = new FormData()
    formInfo.append("title", title)
    formInfo.append("date", date)
    formInfo.append("text", text)
    formInfo.append("img", img.file, img.filename)

    fetch(`${API}/posts/new`, {
      method: "POST",
      body:   formInfo,
    })
      .then((res) => res.json())
      .then((data) => {
        setMensaje("✅ " + data.message)
        setTimeout(() => navigate("/blog"), 1500)
      })
      .catch((error) => {
        console.log(error)
        setMensaje("❌ Error al crear el post.")
      })
  }

  return (
    <div className="new-post-container">
      <h1 className="new-post-title">Nuevo Post</h1>

      <div className="new-post-form">
        <div className="field">
          <label>Título:</label>
          <input type="text" value={title} onChange={handleTitleChange} placeholder="Título de la película..." />
        </div>

        <div className="field">
          <label>Fecha:</label>
          <input type="date" value={date} onChange={handleDateChange} />
        </div>

        <div className="field">
          <label>Imagen:</label>
          <input type="file" accept="image/*" onChange={handleFile} />
          {img && <span className="file-name">📎 {img.filename}</span>}
        </div>

        <div className="field">
          <label>Texto:</label>
          <textarea value={text} onChange={handleTextChange} placeholder="Escribe tu reseña aquí..." rows={6} />
        </div>

        {mensaje && <p className="form-msg">{mensaje}</p>}

        <button className="btn-crear" onClick={handleSubmit}>Crear Post</button>
      </div>
    </div>
  )
}
