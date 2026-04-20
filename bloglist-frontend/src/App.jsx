import { useState, useEffect } from 'react'
import { Routes, Route, Link, useMatch, useNavigate } from 'react-router-dom'
import blogService from './services/blogs'
import loginService from './services/login'
import BlogList from './components/BlogList'
import Blog from './components/Blog'
import Notification from './components/Notification'
import Togglable from './components/Togglable'
import BlogForm from './components/BlogForm'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  const navigate = useNavigate()
  const match = useMatch('/blogs/:id')

  const blog = match
    ? blogs.find(blog => blog.id === match.params.id)
    : null

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      const user = await loginService.login({ username, password })
      blogService.setToken(user.token)
      setUser(user)
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(user))
      navigate('/')
    } catch {
      setErrorMessage({ text: 'wrong username or password', type: 'error' })
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  const deleteBlog = (blogId) => {
    blogService
      .deleteBlog(blogId)
      .then(() => {
        setBlogs(blogs.filter(b => b.id !== blogId))
      })
    navigate('/')
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
  }

  const createBlog = (blogObject) => {
    blogService
      .create(blogObject)
      .then(returnedBlog => {
        setBlogs(blogs.concat(returnedBlog))
      })
    navigate('/')
  }

  const updateBlogLikes = (blogId, updatedBlogObject) => {
    blogService
      .updateLikes(blogId, updatedBlogObject)
      .then(returnedBlog => {
        setBlogs(blogs.map(blog => blog.id === blogId? returnedBlog: blog))
      })
  }

  const loginForm = () => (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          username
          <input type='text'
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          password
          <input type='password'
            value={password}
            onChange={ ({ target }) => setPassword(target.value) }
          />
        </label>
      </div>
      <button type='submit'>login</button>
    </form>
  )

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs.sort((a, b) => b.likes - a.likes))
    )
  }, [blogs])

  useEffect(() => {
    const loggedUser = window.localStorage.getItem('loggedBlogappUser')
    if(loggedUser) {
      const user = JSON.parse(loggedUser)
      setUser(user)
    }
  }, [])

  const padding = {
    padding: 5
  }

  return(
    <div>
      <Link style={padding} to='/'>home</Link>
      {!user &&
        <Link style={padding} to='/login'>login</Link>
      }
      {user &&
        <>
          <Link style={padding} to='/create'>new note</Link>
          <button onClick={handleLogout}>logout</button>
        </>
      }
      <Routes>
        <Route path='/blogs/:id' element={
          <Blog blog={blog}
            deleteBlog={deleteBlog}
            updateLikes={updateBlogLikes}
            user={user}/>}
        />
        <Route path='/' element={<BlogList blogs={blogs}/>}/>
        <Route path='/login' element={loginForm()}/>
        <Route path='/create' element={<BlogForm createBlog={createBlog}/>}/>
      </Routes>
    </div>
  )

}

export default App