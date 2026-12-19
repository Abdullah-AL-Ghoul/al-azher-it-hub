import { test, expect } from '@playwright/test'
import { mockStudentSession, logBrowserState } from './helpers/mockStudentSession.js'

test.describe('Home Page Quick Academic Widget E2E Suite', () => {
  test('displays quick academic progress, saved GPA and shortcuts on Home', async ({ page }) => {
    // Intercept Supabase endpoints
    await page.route('**/rest/v1/users*', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([{ studentId: '20241001', name: 'عبدالله طارق', role: 'student' }]),
      })
    })
    await page.route('**/rest/v1/lectures*', async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
    })
    await page.route('**/rest/v1/sources*', async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
    })
    await page.route('**/rest/v1/additions*', async (route) => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
    })

    // Mock student session and curriculum progress
    await mockStudentSession(page)

    await page.goto('/home')
    await logBrowserState(page, 'home')

    // Welcome title should greet student
    const welcomeTitle = page.locator('text=مرحباً بك، عبدالله طارق!')
    await expect(welcomeTitle).toBeVisible({ timeout: 15000 })

    // Curriculum progress card
    const curriculumWidget = page.locator('text=إنجاز الخطة الأكاديمية')
    await expect(curriculumWidget).toBeVisible()

    // GPA widget should show computed GPA
    const gpaWidget = page.locator('text=85.0%')
    await expect(gpaWidget).toBeVisible()

    // Past Exams shortcut
    const examsShortcut = page.locator('text=أرشيف الامتحانات السابقة')
    await expect(examsShortcut).toBeVisible()

    // Roadmap shortcut
    const roadmapShortcut = page.locator('text=خريطة المتطلبات الشجرية')
    await expect(roadmapShortcut).toBeVisible()
  })
})
