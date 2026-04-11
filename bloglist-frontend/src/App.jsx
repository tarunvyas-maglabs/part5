import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import Notification from './components/Notification'
import Togglable from './components/Togglable'
import BlogForm from './components/BlogForm'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [errorMessage, setErrorMessage] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      const user = await loginService.login({ username, password })
      blogService.setToken(user.token)
      setUser(user)
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(user))
    } catch {
      setErrorMessage({ text: 'wrong username or password', type: 'error' })
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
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
  }

  const updateBlogLikes = (blogId, updatedBlogObject) => {
    blogService
      .updateLikes(blogId, updatedBlogObject)
      .then(returnedBlog => {
        setBlogs(blogs.map(blog => blog.id === blogId? returnedBlog: blog))
      })
  }

  const deleteBlog = (blogId) => {
    blogService
      .deleteBlog(blogId)
      .then(() => {
        setBlogs(blogs.filter(b => b.id !== blogId))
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

  if (!user) {
    return (
      <div>
        <h2>logging in to application</h2>
        <Notification message={errorMessage}/>
        {loginForm()}
      </div>
    )
  }

  return (
    <div>
      <h2>blogs</h2>
      <Notification message={errorMessage}/>
      <p>
        {user.name} logged in
        <button onClick={handleLogout}>logout</button>
      </p>
      <Togglable buttonLabel='create'>
        <BlogForm createBlog={createBlog}/>
      </Togglable>
      {blogs.map(blog => {
        return (
          <Blog key={blog.id}
            blog={blog}
            updateLikes={updateBlogLikes}
            deleteBlog={deleteBlog}
            userName={user.name}
          />
        )}
      )}
    </div>
  )
}

export default App