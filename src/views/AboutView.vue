<script setup>
import { useLocale } from '@/composables/useLocale'
const { t } = useLocale()
</script>

<template>
    <main class="container py-5">
        <section class="mb-5">
            <p class="text-primary fw-semibold text-uppercase mb-2">{{ t('aboutEyebrow') }}</p>
            <h1 class="display-5 fw-bold mb-3">{{ t('aboutTitle') }}</h1>
            <p class="lead text-secondary mb-0">{{ t('aboutIntro') }}</p>
        </section>

        <section class="mb-5" aria-labelledby="team-heading">
            <h2 id="team-heading" class="h3 fw-bold mb-3">{{ t('meetTeam') }}</h2>
            <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
                <div class="col"><article class="card h-100 shadow-sm"><div class="card-body"><h3 class="h5 card-title">Sam</h3><p class="card-text text-secondary mb-0">{{ t('frontendDeveloper') }}</p></div></article></div>
                <div class="col"><article class="card h-100 shadow-sm"><div class="card-body"><h3 class="h5 card-title">Finn</h3><p class="card-text text-secondary mb-0">{{ t('backendDeveloper') }}</p></div></article></div>
                <div class="col"><article class="card h-100 shadow-sm"><div class="card-body"><h3 class="h5 card-title">Simone</h3><p class="card-text text-secondary mb-0">{{ t('jackOfAllTrades') }}</p></div></article></div>
                <div class="col"><article class="card h-100 shadow-sm"><div class="card-body"><h3 class="h5 card-title">Jasmin</h3><p class="card-text text-secondary mb-0">{{ t('arduinoDeveloper') }}</p></div></article></div>
                <div class="col"><article class="card h-100 shadow-sm"><div class="card-body"><h3 class="h5 card-title">Yana</h3><p class="card-text text-secondary mb-0">{{ t('arduinoMqttDeveloper') }}</p></div></article></div>
            </div>
        </section>

        <section class="card border-0 bg-light" aria-labelledby="warehouse-heading">
            <div class="card-body p-4 p-md-5">
                <h2 id="warehouse-heading" class="h3 fw-bold">{{ t('warehouseModel') }}</h2>
                <p class="text-secondary">{{ t('warehouseText') }}</p>
                <h3 class="h5 fw-semibold mt-4">{{ t('technicalReferences') }}</h3>
                <ul class="mb-0">
                    <li>
                        <a href="https://fiproductmedia.azureedge.net/media/Certification%20Documents/Technical%20Datasheets/fischertechnik/TDB_536631-AUTOMATISIERTES_HOCHREGAL_24V.pdf" target="_blank" rel="noreferrer">
                            {{ t('warehouseDatasheet') }}
                        </a>
                    </li>
                    <li>
                        <a href="https://fiproductmedia.azureedge.net/media/Certification%20Documents/Technical%20Datasheets/fischertechnik/TDB_144643-ENCODERMOTOR24V.pdf" target="_blank" rel="noreferrer">
                            {{ t('motorDatasheet') }}
                        </a>
                    </li>
                </ul>
            </div>
        </section>
    </main>
</template>
