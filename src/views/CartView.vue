<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import CartCard from '@/components/CartCard.vue'
import { useCart } from '@/composables/useCart'
import { useAuth } from '@/composables/useAuth'
import { useLocale } from '@/composables/useLocale'

const router = useRouter()
const { cart, clearCart, updateQuantity } = useCart()
const { loggedIn, user } = useAuth()
const { locale, t, fishName, formatPrice } = useLocale()

function emptyCart() {
    clearCart()
    router.push('/')
}

async function placeOrder() {
    const userId = user.value?.userId
    if (!userId) {
        console.error('Cannot place the order: the logged-in user has no user ID.')
        return
    }

    const response = await fetch('http://localhost/FishNShip-h3/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            userId,
            fishes: cart.value,
            language: locale.value,
        }),
    })
    const result = await response.json()
    console.log(result)

    if (result.success == true) {
        emptyCart()
        router.push('/')
    }
}

const totalPrice = computed(() =>
    cart.value.reduce((total, item) => {
        return total + item.price * item.quantity
    }, 0),
)
</script>

<template>
    <main class="container py-5">
        <div class="row justify-content-center">
            <section class="col-12 col-lg-9 col-xl-8">
                <div class="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-4">
                    <div>
                        <p class="text-primary fw-semibold text-uppercase mb-1">{{ t('selection') }}</p>
                        <h1 class="h2 fw-bold mb-0">{{ t('shoppingCart') }}</h1>
                    </div>
                    <span class="badge rounded-pill text-bg-primary">{{ cart.length }} {{ cart.length === 1 ? t('item') : t('items') }}</span>
                </div>

                <template v-if="cart.length > 0">
                    <CartCard v-for="item in cart" :key="item.id" :name="fishName(item)" :price="item.price"
                        :quantity="item.quantity" @change-quantity="updateQuantity(item.id, $event)" />

                    <div class="card border-0 bg-light mt-4">
                        <div class="card-body p-4">
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <span class="text-secondary">{{ t('total') }}</span>
                                <strong class="fs-3 text-primary">{{ formatPrice(totalPrice) }}</strong>
                            </div>
                            <div class="d-flex flex-wrap justify-content-end gap-2">
                                <button class="btn btn-outline-danger" @click="emptyCart">
                                    {{ t('empty') }}
                                </button>
                                <button v-if="loggedIn" class="btn btn-primary" @click="placeOrder">
                                    {{ t('placeOrder') }}
                                </button>
                                <div v-else
                                    class="alert alert-primary d-flex flex-wrap align-items-center justify-content-between gap-2 w-100 mb-0"
                                    role="status">
                                    <span>{{ t('loginToOrder') }}</span>
                                    <RouterLink class="btn btn-sm btn-outline-primary" to="/login">{{ t('login') }}</RouterLink>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>

                <div v-else
                    class="alert alert-light border d-flex flex-wrap align-items-center justify-content-between gap-3"
                    role="status">
                    <span>{{ t('emptyCart') }}</span>
                    <RouterLink class="btn btn-primary" to="/">{{ t('browseFish') }}</RouterLink>
                </div>
            </section>
        </div>
    </main>
</template>
