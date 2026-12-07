import { ref } from 'vue'

function loadCart() {
  try {
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]')
    return Array.isArray(storedCart)
      ? storedCart.map((item) => ({
          ...item,
          price: Number(item.price),
          quantity: Number(item.quantity) || 1,
        }))
      : []
  } catch {
    return []
  }
}

const cart = ref(loadCart())
const cartOpen = ref(false)
const cartNotice = ref('')
let noticeTimer

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart.value))
}

function addToCart(fish) {
  const existingItem = cart.value.find((item) => item.id === fish.id)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.value.push({
      ...fish,
      price: Number(fish.price),
      quantity: 1,
    })
  }

  saveCart()
  cartNotice.value = `${fish.name} added to cart`
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => {
    cartNotice.value = ''
  }, 2800)
}

function updateQuantity(fishId, change) {
  const item = cart.value.find((cartItem) => cartItem.id === fishId)
  if (!item) return

  item.quantity = Math.max(0, Number(item.quantity || 0) + change)
  if (item.quantity === 0) {
    cart.value = cart.value.filter((cartItem) => cartItem.id !== fishId)
  }
  saveCart()
}

function clearCart() {
  cart.value = []
  localStorage.removeItem('cart')
}

function closeCart() {
  cartOpen.value = false
}

export function useCart() {
  return { cart, cartOpen, cartNotice, addToCart, updateQuantity, clearCart, closeCart }
}
