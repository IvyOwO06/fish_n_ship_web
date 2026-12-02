<script setup>
import AppHeader from './components/AppHeader.vue'
import { useCart } from './composables/useCart'
import { useAuth } from './composables/useAuth'

const { loggedIn, user } = useAuth()
const { cart } = useCart()
</script>

<template>
  <AppHeader />

  <nav class="navbar navbar-expand navbar-light bg-light border-bottom">
    <div class="container">
      <div class="navbar-nav gap-2">
        <RouterLink class="nav-link" active-class="active" to="/">Home</RouterLink>
        <RouterLink class="nav-link" active-class="active" to="/about">About us</RouterLink>
        <RouterLink class="nav-link" :to="loggedIn ? '/logout' : '/login'">
          {{ loggedIn ? 'Log out' : 'Log in' }}
        </RouterLink>
        <p v-if="loggedIn && user" class="nav-link mb-0">{{ user.username }}</p>
        <RouterLink v-if="cart.length > 0" class="nav-link" active-class="active" to="/cart">Cart</RouterLink>
      </div>
    </div>
  </nav>

  <RouterView />
</template>
