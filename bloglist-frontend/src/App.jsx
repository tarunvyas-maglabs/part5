import { useState, useEffect } from 'react'
import { Routes, Route, Link, useMatch, useNavigate } from 'react-router-dom'
import blogService from './services/blogs'
import loginService from './services/login'
import BlogList from './components/BlogList'
import Blog from './components/Blog'
import Notification from './components/Notification'
import Togglable from './components/Togglable'
import BlogForm from './components/BlogForm'

import { TextField, Button, Container, AppBar, Toolbar, Typography } from '@mui/material'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)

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
      setNotification({ text: 'wrong username or password', type: 'error' })
      setTimeout(() => {
        setNotification(null)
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
        console.log(returnedBlog)
        setBlogs(blogs.concat(returnedBlog))
        setNotification({ text: `a new blog ${blogObject.title} by ${returnedBlog.user.name} added`, type: 'success' })
        setTimeout(() => {
          setNotification(null)
        }, 5000)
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
      <h2>Log in to application</h2>
      <div>
        <TextField
          id="standard-basic"
          label="username" variant="standard"
          type='text'
          value={username}
          onChange={({ target }) => setUsername(target.value)}
        />
      </div>
      <div>
        <TextField
          id="standard-basic"
          label="password" variant="standard"
          type='password'
          value={password}
          onChange={ ({ target }) => setPassword(target.value) }
        />
      </div>
      <div>
        <Button type='submit' variant="contained" style={{ marginTop: 20 }}>login</Button>
      </div>
    </form>
  )

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs(blogs.sort((a, b) => b.likes - a.likes))
    )
  }, [])

  useEffect(() => {
    const loggedUser = window.localStorage.getItem('loggedBlogappUser')
    if(loggedUser) {
      const user = JSON.parse(loggedUser)
      setUser(user)
    }
  }, [])

  const style = { '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }}

  return(
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}
          >
            BLOG APP
          </Typography>
          <Button color='inherit' component={Link} to='/' sx={style}>home</Button>
          {!user &&
            <Button color='inherit' component={Link} to='/login' sx={style}>login</Button>
          }
          {user &&
            <>
              <Button color='inherit' component={Link} to='/create' sx={style}>new blog</Button>
              <Button color='inherit' onClick={handleLogout} sx={style}>logout</Button>
            </>
          }
        </Toolbar>
      </AppBar>
      <div style={{ marginTop: 20 }}>
        <Notification notification={notification}/>
      </div>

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
    </Container>
  )

}

export default App