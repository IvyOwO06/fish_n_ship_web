<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useLocale } from '@/composables/useLocale'

const username = ref('')
const email = ref('')
const password = ref('')
const cpassword = ref('')
const warningText = ref('')
const warningIsError = ref(true)
const router = useRouter()
const { login: setAuthenticatedUser } = useAuth()
const { t } = useLocale()

function toLogin() {
    router.push('/login')
}

async function register() {
    warningText.value = ''

    try {
        const response = await fetch('http://localhost/FishNShip-h3/api/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: username.value,
                email: email.value,
                password: password.value,
                cpassword: cpassword.value,
            }),
        })
        const result = await response.json()
        const succeeded = result.success === true || result.SUCCESS === true

        warningText.value = result.message || result.ERROR || (succeeded ? t('registerSuccess') : t('registerFailed'))
        warningIsError.value = !succeeded

        if (succeeded) {
            setAuthenticatedUser({
                userId: result.userId,
                username: result.username || username.value,
            })
            await router.push('/')
        }
    } catch {
        warningText.value = t('registerConnectionError')
        warningIsError.value = true
    }
}
</script>

<template>
    <main class="container auth-page py-5">
        <section class="card auth-card">
            <div class="card-body p-4 p-md-5">
                <p class="text-primary fw-semibold text-uppercase mb-2">{{ t('registerEyebrow') }}</p>
                <h1 class="h2 fw-bold mb-4">{{ t('createAccount') }}</h1>
                <p v-if="warningText" id="warningText" class="alert text-break"
                    :class="warningIsError ? 'alert-danger' : 'alert-success'" role="alert" aria-live="polite">{{
                        warningText }}</p>
                <form @submit.prevent="register">
                    <div class="mb-3">
                        <label class="form-label" for="username">{{ t('username') }}</label>
                        <input id="username" v-model="username" class="form-control" type="text" name="username"
                            autocomplete="username" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label" for="email">{{ t('email') }}</label>
                        <input id="email" v-model="email" class="form-control" type="email" name="email"
                            autocomplete="email" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label" for="password">{{ t('createPassword') }}</label>
                        <input id="password" v-model="password" class="form-control" type="password" name="password"
                            autocomplete="new-password" required>
                    </div>
                    <div class="mb-4">
                        <label class="form-label" for="cpassword">{{ t('confirmPassword') }}</label>
                        <input id="cpassword" v-model="cpassword" class="form-control" type="password" name="cpassword"
                            autocomplete="new-password" required>
                    </div>
                    <button class="btn btn-primary w-100 mb-3" type="submit">{{ t('createAccount') }}</button>
                    <p class="text-center text-secondary mb-0">
                        {{ t('alreadyAccount') }}
                        <button class="btn btn-link p-0 align-baseline" type="button" @click="toLogin">{{ t('loginInstead') }}</button>
                    </p>
                </form>
            </div>
        </section>
    </main>
</template>
