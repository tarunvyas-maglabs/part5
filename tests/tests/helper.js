
const loginWith = async(page, username, password) => {
  await page.getByText('login').click()
  await page.getByLabel('username').fill(username)
  await page.getByLabel('password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const createBlog = async(page, title, author, url) => {
  await page.getByText('new note').click()
  await page.getByPlaceholder('enter title').fill(title)
  await page.getByPlaceholder('enter author').fill(author)
  await page.getByPlaceholder('enter url').fill(url)
  await page.getByRole('button', { name: 'create' }).click()
  await page.getByText(title, { exact: false }).first().waitFor()
}

export { loginWith, createBlog }