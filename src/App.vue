<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import { useCart } from './composables/useCart'
import { useAuth } from './composables/useAuth'
import { useLocale } from './composables/useLocale'

const { loggedIn, user } = useAuth()
const { locale, setLocale, t, fishName, formatPrice } = useLocale()
const { cart, cartOpen, cartNotice, clearCart, closeCart, updateQuantity } = useCart()
const cartQuantity = computed(() =>
  cart.value.reduce((sum, item) => sum + Number(item.quantity || 1), 0),
)
const cartTotal = computed(() =>
  cart.value.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity || 1), 0),
)

function closeCartOnEscape(event) {
  if (event.key === 'Escape') closeCart()
}

function toggleCart() {
  cartOpen.value = !cartOpen.value
}

async function refreshSavedCartNames() {
  if (!cart.value.some((item) => !item.name_nl || !item.name_da)) return

  try {
    const response = await fetch('http://localhost/FishNShip-h3/api/fish')
    if (!response.ok) return

    const data = await response.json()
    const fishById = new Map(data.fish.map((fish) => [Number(fish.id), fish]))
    cart.value = cart.value.map((item) => {
      const fish = fishById.get(Number(item.id))
      return fish
        ? { ...item, name: fish.name, name_nl: fish.name_nl, name_da: fish.name_da }
        : item
    })
    localStorage.setItem('cart', JSON.stringify(cart.value))
  } catch (error) {
    console.error('Could not refresh saved cart fish names.', error)
  }
}

onMounted(() => {
  window.addEventListener('keydown', closeCartOnEscape)
  refreshSavedCartNames()
})
onUnmounted(() => window.removeEventListener('keydown', closeCartOnEscape))
</script>

<template>
  <AppHeader />

  <nav class="navbar navbar-expand navbar-light bg-light border-bottom">
    <div class="container">
      <div class="navbar-nav gap-2">
        <RouterLink class="nav-link" active-class="active" to="/">{{ t('home') }}</RouterLink>
        <RouterLink class="nav-link" active-class="active" to="/about">{{ t('about') }}</RouterLink>
        <RouterLink class="nav-link" active-class="active" to="/organic">{{ t('sourcing') }}</RouterLink>
        <RouterLink class="nav-link" :to="loggedIn ? '/logout' : '/login'">
          {{ loggedIn ? t('logout') : t('login') }}
        </RouterLink>
        <p v-if="loggedIn && user" class="nav-link mb-0">{{ user.username }}</p>
      </div>
      <div class="cart-action-wrap ms-auto position-relative d-flex flex-column align-items-end gap-2">
        <label class="visually-hidden" for="site-language">{{ t('language') }}</label>
        <select id="site-language" class="form-select form-select-sm language-select" :value="locale"
          :aria-label="t('language')" @change="setLocale($event.target.value)">
          <option value="en">English</option>
          <option value="nl">Nederlands</option>
          <option value="da">Dansk</option>
        </select>
        <div v-if="cartNotice" class="cart-added-notice" role="status" aria-live="polite">
          <span class="cart-added-icon" aria-hidden="true">✓</span>
          <span><strong>{{ t('added') }}</strong><br>{{ cartNotice }}</span>
        </div>
        <button
          class="btn btn-outline-primary"
          type="button"
          :aria-expanded="cartOpen"
          aria-controls="mini-cart-panel"
          @click="toggleCart"
        >
          {{ t('cart') }} <span class="badge text-bg-primary ms-1">{{ cartQuantity }}</span>
        </button>
      </div>
    </div>
  </nav>

  <RouterView />

  <Teleport to="body">
    <Transition name="cart-drawer">
      <div v-if="cartOpen" class="mini-cart-backdrop" @click.self="closeCart">
        <aside id="mini-cart-panel" class="mini-cart-panel" role="dialog" aria-modal="true" aria-labelledby="mini-cart-title">
          <div class="d-flex align-items-start justify-content-between border-bottom p-4">
            <div>
              <p class="small text-primary fw-semibold text-uppercase mb-1">{{ t('added') }}</p>
              <h2 id="mini-cart-title" class="h4 mb-0">{{ t('yourCart') }}</h2>
            </div>
            <button type="button" class="btn-close" aria-label="Close cart" @click="closeCart"></button>
          </div>

          <div class="mini-cart-items p-4">
            <p v-if="cart.length === 0" class="text-secondary text-center py-4 mb-0">{{ t('emptyCart') }}</p>
            <div v-for="item in cart" :key="item.id" class="d-flex justify-content-between gap-3 py-3 border-bottom">
              <div>
                <h3 class="h6 mb-1">{{ fishName(item) }}</h3>
                <p class="small text-secondary mb-0">{{ item.quantity }} × {{ formatPrice(item.price) }}</p>
                <div class="d-flex align-items-center gap-2 mt-2">
                  <button class="btn btn-outline-secondary btn-sm quantity-button" type="button"
                    :aria-label="`${t('decreaseQuantity')} ${fishName(item)}`" @click="updateQuantity(item.id, -1)">−</button>
                  <span class="quantity-value" aria-live="polite">{{ item.quantity }}</span>
                  <button class="btn btn-outline-secondary btn-sm quantity-button" type="button"
                    :aria-label="`${t('increaseQuantity')} ${fishName(item)}`" @click="updateQuantity(item.id, 1)">+</button>
                </div>
              </div>
              <strong>{{ formatPrice(Number(item.price) * Number(item.quantity)) }}</strong>
            </div>
          </div>

          <div class="mt-auto border-top p-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <span class="fw-semibold">{{ t('subtotal') }}</span>
              <strong class="fs-5 text-primary">{{ formatPrice(cartTotal) }}</strong>
            </div>
            <button v-if="cart.length > 0" class="btn btn-outline-danger w-100 mb-2" type="button" @click="clearCart">
              {{ t('empty') }}
            </button>
            <RouterLink class="btn btn-primary w-100" to="/cart" @click="closeCart">{{ t('viewCart') }}</RouterLink>
            <button class="btn btn-link w-100 mt-2" type="button" @click="closeCart">{{ t('continueShopping') }}</button>
          </div>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.language-select {
  width: 132px;
}

.quantity-button {
  width: 2rem;
  height: 2rem;
  padding: 0;
  font-size: 1.1rem;
  line-height: 1;
}

.quantity-value {
  min-width: 1.5rem;
  text-align: center;
}
</style>
