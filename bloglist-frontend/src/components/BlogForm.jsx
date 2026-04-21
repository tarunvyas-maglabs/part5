import { TextField, Button } from '@mui/material'
import { useState } from 'react'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const addBlog = (event) => {
    event.preventDefault()
    const newBlog = {
      title,
      author,
      url
    }
    createBlog(newBlog)
    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (<>
    <h2>create new</h2>
    <form onSubmit={addBlog}>
      <div>
        <TextField id="outlined-basic" label="title" variant="outlined" type='text' value={title} onChange={({ target }) => setTitle( target.value )} placeholder='enter title' sx={{ width: 500, maxWidth: '100%' }}/>
      </div>
      <div>
        <TextField id="outlined-basic" label="author" variant="outlined" type='text' value={author} onChange={({ target }) => setAuthor( target.value )} placeholder='enter author'sx={{ width: 500, maxWidth: '100%', marginTop: 2 }} />
      </div>
      <div>
        <TextField id="outlined-basic" label="url" variant="outlined" type='text' value={url} onChange={({ target }) => setUrl( target.value )} placeholder='enter url' sx={{ width: 500, maxWidth: '100%', marginTop: 2 }} />
      </div>
      <div>
        <Button type='submit' variant="contained" sx={{ marginTop: 3 }}>create</Button>
      </div>
    </form>
  </>)
}

export default BlogForm