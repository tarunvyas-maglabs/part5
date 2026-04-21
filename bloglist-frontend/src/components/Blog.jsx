import { Card, CardContent, Typography, Link, Button } from '@mui/material'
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
    <Card>
      <CardContent>
        <Typography variant='h5'>{blog.title}</Typography>
        <Typography sx={{ color: 'text.secondary' }}>By {blog.author}</Typography>
        <div style={{ marginTop: 5, marginBottom: 5 }}>
          <Link>{blog.url}</Link>
        </div>
        <Typography sx={{ marginTop: 1, marginBottom: 1 }}variant='body2'>Added by {blog.user.name}</Typography>
        <div style={{ marginTop: 5 }}>
          <Typography component="div">{blog.likes} likes
            {user &&
            <Button variant="outlined" onClick={handleLike} sx={{ marginLeft: 1 }}>like</Button>
            }
            {blog.user.name === userName && (
              <Button variant="outlined" color="error" onClick={handleDelete} sx={{ marginLeft: 1 }}>delete</Button>
            )}
          </Typography>
        </div>
      </CardContent>
    </Card>
  )
}

export default Blog