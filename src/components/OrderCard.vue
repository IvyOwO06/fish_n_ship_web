<script setup>
import { useLocale } from '@/composables/useLocale'

const { formatPrice } = useLocale()
const props = defineProps({
  id: Number,
  name: String,
  nameNl: String,
  nameDa: String,
  image: String,
  price: Number,
  soldOut: [Number, String],
  addToCartLabel: { type: String, default: 'Add to cart' },
  soldOutLabel: { type: String, default: 'Sold out' },
})

const emit = defineEmits(['addToCart'])

function addToCart() {
  emit('addToCart', {
    id: props.id,
    name: props.name,
    name_nl: props.nameNl,
    name_da: props.nameDa,
    price: props.price,
  })
}

function isAvailable() {
  // Hide the button only when the API explicitly marks the fish as sold out.
  return props.soldOut !== true && props.soldOut !== 1 && props.soldOut !== '1'
}
</script>

<template>
  <div class="col">
    <div class="card h-100 shadow-sm">
      <img v-if="image" :src="image" :alt="name" class="card-img-top">
      <div class="card-body d-flex flex-column">
        <h2 class="h5 card-title">{{ name }}</h2>
        <p class="card-text fs-5 fw-semibold mt-auto">{{ formatPrice(price) }}</p>
        <button v-if="isAvailable()" class="btn btn-primary" @click="addToCart">{{ addToCartLabel }}</button>
        <p v-else class="text-danger fw-semibold mb-0" role="status">{{ soldOutLabel }}</p>
      </div>
    </div>
  </div>
</template>
