const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog } = require('./helper')
const { create } = require('domain')
describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:5173/api/testing/reset')
    await request.post('http://localhost:5173/api/users', {
      data: {
        username: 'mluukkai',
        name: 'Matti Luukkainen',
        password: 'salainen'
      }
    })

    await page.goto('http://localhost:5173')
  })

  test('login form is visible', async({ page }) => {
    await page.getByText('login').click()
    await expect(page.getByLabel('username')).toBeVisible()
    await expect(page.getByLabel('password')).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
      await expect(page.getByText('new note')).toBeVisible()
      await expect(page.getByRole('button', { name: 'logout'})).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'wrong')
      await expect(page.getByText('new note')).not.toBeVisible()
      await expect(page.getByRole('button', { name: 'logout'})).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
    })
  
    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'playwright is great', 'Matti Luukkainen', 'https://www.playwright.com')
      await expect(page.getByText('playwright is great Matti Luukkainen', { exact: false }).first()).toBeVisible()
    })

    describe('when a blog has been created', () => {
      beforeEach(async({ page }) => {
        await createBlog(page, 'playwright is great', 'Matti Luukkainen', 'https://www.playwright.com')
      })

      test('blog can be liked', async({ page }) => {
        await page.getByText('playwright is great Matti Luukkainen').click()
        await page.getByRole('button', { name: 'like' }).click()
        await expect(page.getByText('likes 1')).toBeVisible()
      })

      test('blog can be deleted', async({ page }) => {
        await page.getByText('playwright is great Matti Luukkainen').click()
        page.on('dialog', dialog => dialog.accept())
        await page.getByRole('button', { name: 'delete' }).click()
        await expect(page.getByText('playwright is great Matti Luukkainen', { exact: false })).not.toBeVisible()
      })
    })
  })

  describe('When logged in with a new user', () => {
    beforeEach(async({page, request}) => {
      await request.post('http://localhost:5173/api/users', {
        data: {
          username: 'artos',
          name: 'Artos Hellas',
          password: 'salainen'
        }
      })

      await page.goto('http://localhost:5173')

      await loginWith(page, 'mluukkai', 'salainen')
      await createBlog(page, 'playwright is great', 'Matti Luukkainen', 'https://www.playwright.com')
      await page.getByRole('button', { name: 'logout'}).click()
    })

    test('cannot delete another user\'s post', async({ page }) => {
      await loginWith(page, 'artos', 'salainen')
      await page.getByRole('button', { name: 'view' }).click()
      await expect(page.getByRole('button', { name: 'delete' })).not.toBeVisible()
    })
  })

  describe('When multiple posts', () => {
    beforeEach(async({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
      await createBlog(page, 'blog 1', 'Matti Luukkainen', 'https://www.playwright.com')
      await createBlog(page, 'blog 2', 'Matti Luukkainen', 'https://www.playwright.com')
      await createBlog(page, 'blog 3', 'Matti Luukkainen', 'https://www.playwright.com')
    })

    test('ranks blogs correctly', async({ page }) => {
      await page.getByText('blog 2', { exact: false}).first().getByRole('button', {name: 'view' }).click()
      const toggledSecondElement = page.getByText('blog 2', { exact: false}).last().locator('..')
      await toggledSecondElement.getByRole('button', { name: 'like' }).click()
      await expect(toggledSecondElement.getByText('likes 1')).toBeVisible()
      await toggledSecondElement.getByRole('button', { name: 'like' }).click()
      await expect(toggledSecondElement.getByText('likes 2')).toBeVisible()

      await page.getByText('blog 3', { exact: false}).first().getByRole('button', {name: 'view' }).click()
      const toggledThirdElement = page.getByText('blog 3', { exact: false}).last().locator('..')
      await toggledThirdElement.getByRole('button', { name: 'like' }).click()
      await expect(toggledThirdElement.getByText('likes 1')).toBeVisible()

      await expect(page.getByTestId('blogs').first()).toHaveText(/^blog 2/)
      await expect(page.getByTestId('blogs').nth(1)).toHaveText(/^blog 3/)
      await expect(page.getByTestId('blogs').last()).toHaveText(/^blog 1/)
    })
  })

})