<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const username = ref('')
const email = ref('')
const password = ref('')
const cpassword = ref('')
const warningText = ref('')
const warningIsError = ref(true)
const router = useRouter()
const { login: setAuthenticatedUser } = useAuth()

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

        warningText.value = result.message || result.ERROR || (succeeded ? 'Account created.' : 'Registration failed.')
        warningIsError.value = !succeeded

        if (succeeded) {
            setAuthenticatedUser({
                userId: result.userId,
                username: result.username || username.value,
            })
            await router.push('/')
        }
    } catch {
        warningText.value = 'Could not connect to the registration service. Please try again.'
        warningIsError.value = true
    }
}
</script>

<template>
    <main class="container auth-page py-5">
        <section class="card auth-card">
            <div class="card-body p-4 p-md-5">
                <p class="text-primary fw-semibold text-uppercase mb-2">Join Fish 'n Ship</p>
                <h1 class="h2 fw-bold mb-4">Create an account</h1>
                <p v-if="warningText" id="warningText" class="alert text-break"
                    :class="warningIsError ? 'alert-danger' : 'alert-success'" role="alert" aria-live="polite">{{
                        warningText }}</p>
                <form @submit.prevent="register">
                    <div class="mb-3">
                        <label class="form-label" for="username">Username</label>
                        <input id="username" v-model="username" class="form-control" type="text" name="username"
                            autocomplete="username" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label" for="email">Email</label>
                        <input id="email" v-model="email" class="form-control" type="email" name="email"
                            autocomplete="email" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label" for="password">Create password</label>
                        <input id="password" v-model="password" class="form-control" type="password" name="password"
                            autocomplete="new-password" required>
                    </div>
                    <div class="mb-4">
                        <label class="form-label" for="cpassword">Confirm password</label>
                        <input id="cpassword" v-model="cpassword" class="form-control" type="password" name="cpassword"
                            autocomplete="new-password" required>
                    </div>
                    <button class="btn btn-primary w-100 mb-3" type="submit">Create account</button>
                    <p class="text-center text-secondary mb-0">
                        Already have an account?
                        <button class="btn btn-link p-0 align-baseline" type="button" @click="toLogin">Log in
                            instead</button>
                    </p>
                </form>
            </div>
        </section>
    </main>
</template>
