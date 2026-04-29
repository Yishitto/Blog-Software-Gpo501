require('dotenv').config()   // ← debe ser la PRIMERA línea

/* Imports */
const express   = require('express')
const cors      = require('cors')
const multer    = require('multer')
const session   = require('express-session')
const pgp       = require('pg-promise')()
const pgSession = require('connect-pg-simple')(session)

const app = express()

/* CORS — usa variable de entorno */
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }))
app.use(express.json())

/* Conexión a PostgreSQL — sin valores hardcodeados */
const db = pgp({
  host:     process.env.DB_HOST,
  port:     process.env.DB_PORT,
  database: process.env.DB_NAME,
  user:     process.env.DB_USER,
  password: process.env.DB_PASS
})

/* Multer: subida de imágenes */
const storage = multer.diskStorage({
  destination: '../client/src/assets/uploads/',
  filename: function (req, file, cb) {
    cb(null, file.originalname)
  }
})
const upload = multer({ storage: storage })

/* SESSION — usa variable de entorno para el secret */
app.use(session({
  store: new pgSession({ pgPromise: db }),
  secret:            process.env.SESSION_SECRET,
  resave:            false,
  saveUninitialized: false,
  cookie: { maxAge: 10 * 60 * 1000, secure: false }
}))

/* Middleware: protege rutas que requieren sesión */
const authenticateSession = (req, res, next) => {
  if (req.session.id_author) {
    next()
  } else {
    res.sendStatus(401)
  }
}

/* ── Endpoints ────────────────────────────────────────── */

// GET todos los posts
app.get('/posts', (req, res) => {
  db.any('SELECT * FROM posts')
    .then((data) => res.json(data))
    .catch((error) => console.log('ERROR:', error))
})

// GET un post por id
app.get('/posts/:id_post', (req, res) => {
  db.one('SELECT * FROM posts WHERE id_post=$1', [req.params.id_post])
    .then((data) => res.json(data))
    .catch((error) => console.log('ERROR:', error))
})

// POST nuevo post
app.post('/posts/new', upload.single('img'), function (req, res) {
  const { title, date, text } = req.body
  const image = req.file ? req.file.originalname : null
  db.none(
    'INSERT INTO posts (title, date, text, image) VALUES($1, $2, $3, $4)',
    [title, date, text, image]
  )
    .then(() => res.json({ message: 'Post agregado correctamente' }))
    .catch((error) => console.log('ERROR:', error))
})

// GET un autor por id (protegido)
app.get('/authors/:id_author', authenticateSession, (req, res) => {
  db.one('SELECT * FROM authors WHERE id_author=$1', [req.params.id_author])
    .then((data) => res.json(data))
    .catch((error) => console.log('ERROR:', error))
})

// POST login
app.post('/login', upload.none(), (req, res) => {
  const { username, password } = req.body
  db.oneOrNone('SELECT * FROM authors WHERE username=$1', [username])
    .then((data) => {
      if (data != null) {
        if (data.password == password) {
          req.session.id_author = data.id_author
          req.session.save(function (err) { if (err) console.log(err) })
          res.send(req.session)
        } else {
          res.status(401).send('Invalid email/password')
        }
      } else {
        res.status(401).send('Invalid credentials')
      }
    })
    .catch((error) => console.log('ERROR: ', error))
})

// GET session info
app.get('/session-info', (req, res) => {
  res.json(req.session)
})

// GET logout
app.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).send('Failed to destroy session')
    res.send('Session destroyed')
  })
})

/* Iniciar servidor — usa variable de entorno para el puerto */
app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`)
})
