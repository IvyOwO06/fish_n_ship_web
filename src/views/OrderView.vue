<script setup>
import { ref, onMounted } from 'vue'
import OrderCard from '@/components/OrderCard.vue'
import { useCart } from '@/composables/useCart'
import { useLocale } from '@/composables/useLocale'

const fishes = ref([])
const { addToCart } = useCart()
const { t, fishName } = useLocale()

onMounted(async () => {
    const response = await fetch('http://localhost/FishNShip-h3/api/fish')

    if (!response.ok) {
        throw new Error(`Could not load fish: ${response.status}`)
    }

    const data = await response.json()
    fishes.value = data.fish.map((fish) => ({
        ...fish,
        price: Number(fish.price),
    }))
})
</script>

<template>
    <main class="container py-4">
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
            <OrderCard v-for="fish in fishes" :key="fish.id" :id="fish.id" :name="fishName(fish)"
                :name-nl="fish.name_nl" :name-da="fish.name_da" :price="fish.price"
                :sold-out="fish.soldOut" :add-to-cart-label="t('addToCart')" :sold-out-label="t('soldOut')"
                @add-to-cart="addToCart" />
        </div>
    </main>
</template>
