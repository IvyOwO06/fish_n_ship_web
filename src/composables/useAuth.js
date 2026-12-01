import { ref } from 'vue'

const loggedIn = ref(localStorage.getItem('loggedIn') === 'true')

function logout() {
  loggedIn.value = false
  localStorage.removeItem('loggedIn')
}

export function useAuth() {
  return { loggedIn, logout }
}
