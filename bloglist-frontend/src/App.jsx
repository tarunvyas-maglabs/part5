import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import Notification from './components/Notification'
import Togglable from './components/Togglable'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [errorMessage, setErrorMessage] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      const user = await loginService.login({ username, password })
      blogService.setToken(user.token)
      setUser(user)
      window.localStorage.setItem('loggedBlogappUser', JSON.stringify(user))
    } catch {
      setErrorMessage({text: 'wrong username or password', type: 'error'})
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogappUser')
    setUser(null)
  }

  const handleNewBlog = async (event) => {
    event.preventDefault();
    try {
      const blog = await blogService.create({title, author, url})
      setErrorMessage({text: `a new blog ${title} by ${author} added`, type: 'success'})
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
      setBlogs(blogs.concat(blog))
      setTitle('')
      setAuthor('')
      setUrl('')
    } catch (exception) {
      console.log(exception)
    }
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

  const createNew = () => (
    <>
    <h2>create new</h2>
    <form onSubmit={handleNewBlog}>
      <div>
        <label>
          title:
          <input type='text' value={title} onChange={({ target }) => setTitle( target.value )}/>
        </label>
      </div>
      <div>
        <label>
          author:
          <input type='text' value={author} onChange={({ target }) => setAuthor( target.value )}/>
        </label>
      </div>
      <div>
        <label>
          url:
          <input type='text' value={url} onChange={({ target }) => setUrl( target.value )}/>
        </label>
      </div>
      <button type='submit'>create</button>
    </form>
    </>
  )

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs( blogs )
    )  
  }, [])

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
        {createNew()}
      </Togglable>
      {blogs.map(blog =>
        <Blog key={blog.id} blog={blog} />
      )}
    </div>
  )
}

export default App