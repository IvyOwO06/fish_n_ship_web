<script setup>
import { useLocale } from '@/composables/useLocale'
const { t, formatPrice } = useLocale()

defineProps({
    name: String,
    price: Number,
    quantity: Number,
})

const emit = defineEmits(['changeQuantity'])
</script>

<template>
    <div class="card mb-3">
        <div class="card-body d-flex flex-wrap align-items-center justify-content-between gap-2">
            <h2 class="h5 mb-0">{{ name }}</h2>
            <p class="mb-0">{{ formatPrice(price) }}</p>
            <div class="d-flex align-items-center gap-2" :aria-label="t('quantity')">
                <button class="btn btn-outline-secondary btn-sm quantity-button" type="button"
                    :aria-label="t('decreaseQuantity')" @click="emit('changeQuantity', -1)">−</button>
                <span class="quantity-value" aria-live="polite">{{ quantity }}</span>
                <button class="btn btn-outline-secondary btn-sm quantity-button" type="button"
                    :aria-label="t('increaseQuantity')" @click="emit('changeQuantity', 1)">+</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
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
