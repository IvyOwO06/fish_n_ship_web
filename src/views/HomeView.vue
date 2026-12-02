<script setup>
import { useLocale } from '@/composables/useLocale'
const { t } = useLocale()
</script>

<template>
    <main class="container py-4">
        <h1 class="display-6">{{ t('homeTitle') }}</h1>
    </main>
</template>
