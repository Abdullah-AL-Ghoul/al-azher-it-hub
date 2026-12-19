/**
 * Install a deterministic, isolated student session for browser tests.
 *
 * The application restores its cached student identity through the
 * get_session_profile RPC before it falls back to a direct users-table read.
 * Mock that RPC explicitly so E2E tests never depend on a live Supabase auth
 * session or the production database.
 */
export async function mockStudentSession(page, overrides = {}) {
  page.on('pageerror', (error) => {
    console.log(`[e2e:pageerror] ${error.message}`)
  })
  page.on('console', (message) => {
    if (message.type() === 'error') {
      console.log(`[e2e:console:error] ${message.text()}`)
    }
  })
  page.on('requestfailed', (request) => {
    console.log(`[e2e:requestfailed] ${request.method()} ${request.url()} :: ${request.failure()?.errorText || 'unknown'}`)
  })
  const profile = {
    studentId: '20241001',
    name: 'عبدالله طارق',
    role: 'student',
    ...overrides,
  }

  await page.route('**/rest/v1/rpc/get_session_profile**', async (route) => {
    let requestBody = {}
    try {
      requestBody = route.request().postDataJSON() || {}
    } catch {
      // The RPC body is diagnostic only; the fixture has a single student.
    }

    if (requestBody.p_student_id && requestBody.p_student_id !== profile.studentId) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: 'null',
      })
      return
    }

    console.log(`[e2e:auth-mock] get_session_profile studentId=${requestBody.p_student_id || '(missing)'}`)
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(profile),
    })
  })

  await page.addInitScript((student) => {
    sessionStorage.setItem('al_azher_lang', 'ar')
    sessionStorage.setItem('al_azher_session', JSON.stringify(student))
    sessionStorage.setItem('al_azher_last_active', String(Date.now()))
    sessionStorage.removeItem('al_azher_session_expired')
  }, profile)

  return profile
}

/**
 * Print the post-navigation browser state so failed protected-page tests show
 * whether they were redirected, remained in a loading state, or hit a runtime
 * error. Keep the snapshot bounded to avoid flooding CI logs.
 */
export async function logBrowserState(page, label) {
  const state = await page.evaluate(() => ({
    href: window.location.href,
    title: document.title,
    readyState: document.readyState,
    session: sessionStorage.getItem('al_azher_session'),
    headings: Array.from(document.querySelectorAll('h1,h2'))
      .slice(0, 8)
      .map((node) => node.textContent?.trim()),
    body: document.body.innerText.slice(0, 900),
  }))
  console.log(`[e2e:state:${label}] ${JSON.stringify(state)}`)
}
