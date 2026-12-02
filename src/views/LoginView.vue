<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useLocale } from '@/composables/useLocale'

const username = ref('')
const password = ref('')
const warningText = ref('')
const warningIsError = ref(true)
const router = useRouter()
const { login: setAuthenticatedUser } = useAuth()
const { t } = useLocale()

function toRegister() {
    router.push('/register')
}

async function login() {
    warningText.value = ''

    try {
        const response = await fetch('http://localhost/FishNShip-h3/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: username.value, password: password.value }),
        })
        const result = await response.json()
        const succeeded = result.SUCCESS === true || result.success === true

        warningText.value = result.ERROR || result.message || (succeeded ? t('loginSuccess') : t('loginFailed'))
        warningIsError.value = !succeeded

        if (succeeded) {
            setAuthenticatedUser({
                userId: result.userId,
                username: result.username || username.value,
            })
            await router.push('/')
        }
    } catch {
        warningText.value = t('loginConnectionError')
        warningIsError.value = true
    }
}
</script>

<template>
    <main class="container auth-page py-5">
        <section class="card auth-card">
            <div class="card-body p-4 p-md-5">
                <p class="text-primary fw-semibold text-uppercase mb-2">{{ t('welcomeBack') }}</p>
                <h1 class="h2 fw-bold mb-4">{{ t('login') }}</h1>
                <p v-if="warningText" id="warningText" class="alert text-break"
                    :class="warningIsError ? 'alert-danger' : 'alert-success'" role="alert" aria-live="polite">{{
                        warningText }}</p>
                <form @submit.prevent="login">
                    <div class="mb-3">
                        <label class="form-label" for="username">{{ t('username') }}</label>
                        <input id="username" v-model="username" class="form-control" type="text" name="username"
                            autocomplete="username" required>
                    </div>
                    <div class="mb-4">
                        <label class="form-label" for="password">{{ t('password') }}</label>
                        <input id="password" v-model="password" class="form-control" type="password" name="password"
                            autocomplete="current-password" required>
                    </div>
                    <button class="btn btn-primary w-100 mb-3" type="submit">{{ t('login') }}</button>
                    <p class="text-center text-secondary mb-0">
                        {{ t('newHere') }}
                        <button class="btn btn-link p-0 align-baseline" type="button" @click="toRegister">
                            {{ t('createAccount') }}
                        </button>
                    </p>
                </form>
            </div>
        </section>
    </main>
</template>
