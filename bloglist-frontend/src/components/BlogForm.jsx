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
        <label>
          title:
          <input type='text' value={title} onChange={({ target }) => setTitle( target.value )} placeholder='enter title'/>
        </label>
      </div>
      <div>
        <label>
          author:
          <input type='text' value={author} onChange={({ target }) => setAuthor( target.value )} placeholder='enter author'/>
        </label>
      </div>
      <div>
        <label>
          url:
          <input type='text' value={url} onChange={({ target }) => setUrl( target.value )} placeholder='enter url'/>
        </label>
      </div>
      <button type='submit'>create</button>
    </form>
  </>)
}

export default BlogForm