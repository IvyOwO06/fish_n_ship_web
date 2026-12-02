import { ref } from 'vue'

function readStoredUser() {
  try {
    const storedUser = localStorage.getItem('user')
    return storedUser ? JSON.parse(storedUser) : null
  } catch {
    return null
  }
}

const user = ref(readStoredUser())
const loggedIn = ref(Boolean(user.value))

function login(userData) {
  user.value = userData
  loggedIn.value = true
  localStorage.setItem('user', JSON.stringify(userData))
}

function logout() {
  user.value = null
  loggedIn.value = false
  localStorage.removeItem('user')
}

export function useAuth() {
  return { user, loggedIn, login, logout }
}
