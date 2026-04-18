import { useState }  from 'react'

const Blog = ({ blog, updateLikes, deleteBlog, userName }) => {
  const [fullBlogVisible, setFullBlogVisibile] = useState(false)

  const hideWhenVisible = { display: fullBlogVisible ? 'none' : '' }
  const showWhenVisible = { display: fullBlogVisible ? '' : 'none' }

  const toggleVisibility = () => {setFullBlogVisibile(!fullBlogVisible)}

  const handleLike = () => {
    const updatedBlogObject = {
      title: blog.title,
      author: blog.author,
      url: blog.url,
      likes: blog.likes + 1,
      user: blog.user.id
    }
    updateLikes(blog.id, updatedBlogObject)
  }

  const handleDelete = () => {
    if(window.confirm(`Remove blog ${blog.title} by ${blog.author}`)){
      deleteBlog(blog.id)
    }
  }

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  return (
    <div style={blogStyle}>
      <div style={hideWhenVisible} className='untoggled' data-testId='blogs'>
        {blog.title} {blog.author}
        <button onClick={toggleVisibility}>view</button>
      </div>
      <div style={showWhenVisible} className='toggled'>
        <div>
          {blog.title} {blog.author}
          <button onClick={toggleVisibility}>hide</button>
        </div>
        <div>
          {blog.url}
        </div>
        <div>
          likes {blog.likes}
          <button onClick={handleLike}>like</button>
        </div>
        <div>
          {blog.user.name}
        </div>
        {blog.user.name === userName && (
          <button onClick={handleDelete}>delete</button>
        )}
      </div>
    </div>
  )
}

export default Blog