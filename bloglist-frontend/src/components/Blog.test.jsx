import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

test('renders the blog\'s title and author, but does not render its URL or number of likes by default', () => {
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

  const { container } = render(<Blog blog={blog}/>)
  const untoggled = container.querySelector('.untoggled')
  const toggled = container.querySelector('.toggled')

  expect(untoggled).toHaveTextContent('Clean code is required Uncle Bob')
  expect(untoggled).toBeVisible()

  expect(toggled).toHaveTextContent('http://objectorientedprogamming.com')
  expect(toggled).toHaveTextContent('likes 3')
  expect(toggled).not.toBeVisible()
})

test('checks that the blog\'s URL and number of likes are shown when the button is clicked', async () => {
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

  const user = userEvent.setup()
  const button = screen.getByText('view')

  await user.click(button)

  const url = screen.getByText('http://objectorientedprogamming.com')
  const likes = screen.getByText('likes 3')

  expect(url).toBeVisible()
  expect(likes).toBeVisible()

})

test('when like button is called twice event handler is also called twice.', async () => {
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

  const mockHandler = vi.fn()

  render(<Blog blog={blog} updateLikes={mockHandler}/>)

  const user = userEvent.setup()
  const button = screen.getByText('view')

  await user.click(button)

  const likeButton = screen.getByText('like')

  await user.click(likeButton)
  await user.click(likeButton)

  expect(mockHandler.mock.calls).toHaveLength(2)
})

