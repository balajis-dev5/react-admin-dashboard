// Demo auth: a localStorage flag standing in for a session. The route guard
// in App.tsx redirects to /login when absent. Swap for a real API client.

const KEY = 'rad-session'

export const DEMO_EMAIL = 'demo@admin.dev'
export const DEMO_PASSWORD = 'password'

export function isAuthed(): boolean {
  return localStorage.getItem(KEY) === '1'
}

export function login(email: string, password: string): boolean {
  if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
    localStorage.setItem(KEY, '1')
    return true
  }
  return false
}

export function logout(): void {
  localStorage.removeItem(KEY)
}
