/**
 * Install a deterministic, isolated student session for browser tests.
 *
 * The application restores its cached student identity through the
 * get_session_profile RPC before it falls back to a direct users-table read.
 * Mock that RPC explicitly so E2E tests never depend on a live Supabase auth
 * session or the production database.
 */
export async function mockStudentSession(page, overrides = {}) {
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
