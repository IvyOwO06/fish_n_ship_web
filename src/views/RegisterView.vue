<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter()

const username = ref('');
const email = ref('');
const password = ref('');
const cpassword = ref('');

function toLogin() {
    router.push("/login")
}

async function register() {
    const response = await fetch('http://localhost/FishNShip-h3/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            username: username.value,
            email: email.value,
            password: password.value,
            cpassword: cpassword.value
        })
    });

    const result = await response.json();

    console.log(result);
}

</script>

<template>
    <main class="container auth-page py-5">
        <section class="card auth-card">
            <div class="card-body p-4 p-md-5">
                <p class="text-primary fw-semibold text-uppercase mb-2">Join Fish 'n Ship</p>
                <h1 class="h2 fw-bold mb-4">Create an account</h1>
                <form @submit.prevent="register">
                    <div class="mb-3">
                        <label class="form-label" for="username">Username</label>
                        <input class="form-control" type="text" name="username" id="username" autocomplete="username"
                            v-model="username" required>
                    </div>

                    <div class="mb-3">
                        <label class="form-label" for="email">Email</label>
                        <input class="form-control" type="email" name="email" id="email" autocomplete="email"
                            v-model="email" required>
                    </div>

                    <div class="mb-3">
                        <label class="form-label" for="password">Create password</label>
                        <input class="form-control" type="password" name="password" id="password"
                            autocomplete="new-password" v-model="password" required>
                    </div>

                    <div class="mb-4">
                        <label class="form-label" for="cpassword">Confirm password</label>
                        <input class="form-control" type="password" name="cpassword" id="cpassword"
                            autocomplete="new-password" v-model="cpassword" required>
                    </div>

                    <button class="btn btn-primary w-100 mb-3" type="submit">Create account</button>

                    <p class="text-center text-secondary mb-0">
                        Already have an account?
                        <button class="btn btn-link p-0 align-baseline" type="button" @click="toLogin">
                            Log in instead
                        </button>
                    </p>
                </form>
            </div>
        </section>
    </main>
</template>
