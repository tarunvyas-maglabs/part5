import { useParams } from 'react-router-dom'

const Blog = ({ blog, updateLikes, deleteBlog, user }) => {
  const id = useParams().id
  const userName = user ? user.name : null


  const handleLike = () => {
    const updatedBlogObject = {
      title: blog.title,
      author: blog.author,
      url: blog.url,
      likes: blog.likes + 1,
      user: blog.user.id
    }
    updateLikes(id, updatedBlogObject)
  }

  const handleDelete = () => {
    if(window.confirm(`Remove blog ${blog.title} by ${blog.author}`)){
      deleteBlog(id)
    }
  }

  if (!blog) {
    return null
  }

  return (
    <div>
      <h1>{blog.title} {blog.author}</h1>
      {blog.url}
      <div>
        likes {blog.likes}
        {user &&
          <button onClick={handleLike}>like</button>
        }
      </div>
      <div>
        {blog.user.name}
      </div>
      {blog.user.name === userName && (
        <button onClick={handleDelete}>delete</button>
      )}
    </div>
  )
}

export default Blog