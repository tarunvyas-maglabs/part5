import { findByRole, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

test('renders blog title, author, url and likes but not the buttons when user is not logged in', async () => {
  const blog = {
    title: 'Clean code is required',
    author: 'Uncle Bob',
    url: 'http://objectorientedprogamming.com',
    likes: 3,
    user: {
      username: 'mluukkai',
      name: 'Matti Luukkainen'
    }
  }

  render(<Blog blog={blog}/>)

  expect(screen.getByText(`${blog.title} ${blog.author}`)).toBeVisible()
  expect(screen.getByText(`${blog.url}`)).toBeVisible()
  expect(screen.getByText('likes 3')).toBeVisible()
  const likeButton = screen.queryByRole('button', { name: 'like' })
  const deleteButton = screen.queryByRole('button', { name: 'delete' })
  expect(likeButton).toBeNull()
  expect(deleteButton).toBeNull()
})

test('authenticated user who is not the blog creator is only shown like button', async () => {
  const blog = {
    title: 'Clean code is required',
    author: 'Uncle Bob',
    url: 'http://objectorientedprogamming.com',
    likes: 3,
    user: {
      username: 'mluukkai',
      name: 'Matti Luukkainen'
    }
  }

  const user = {
    username: 'artos',
    name: 'Artos Hellas'
  }

  render(<Blog blog={blog} user={user}/>)

  expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
  const deleteButton = screen.queryByRole('button', { name: 'delete' })
  expect(deleteButton).toBeNull()
})

test('blog creator is also shown the delete button', async () => {
  const blog = {
    title: 'Clean code is required',
    author: 'Uncle Bob',
    url: 'http://objectorientedprogamming.com',
    likes: 3,
    user: {
      username: 'mluukkai',
      name: 'Matti Luukkainen'
    }
  }

  const user = {
    username: 'mluukkai',
    name: 'Matti Luukkainen'
  }

  render(<Blog blog={blog} user={user}/>)

  expect(screen.getByRole('button', { name: 'like' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'delete' })).toBeVisible()
})

