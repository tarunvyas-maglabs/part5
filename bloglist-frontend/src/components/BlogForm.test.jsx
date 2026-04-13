import { screen, render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BlogForm from './BlogForm'

test('calls the event handler it received as props with the right details when a new blog is created', async () => {
  const createBlog = vi.fn()
  const user = userEvent.setup()

  render(<BlogForm createBlog={createBlog}/>)

  const title = screen.getByPlaceholderText('enter title')
  const author = screen.getByPlaceholderText('enter author')
  const url = screen.getByPlaceholderText('enter url')

  const saveButton = screen.getByText('create')

  await user.type(title, 'go is the best')
  await user.type(author, 'primeagen')
  await user.type(url, 'terminal.sh')

  await user.click(saveButton)

  expect(createBlog.mock.calls).toHaveLength(1)
  expect(createBlog.mock.calls[0][0].title).toBe('go is the best')
  expect(createBlog.mock.calls[0][0].author).toBe('primeagen')
  expect(createBlog.mock.calls[0][0].url).toBe('terminal.sh')

})