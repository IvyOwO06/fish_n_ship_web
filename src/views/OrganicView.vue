<script setup>
import { useLocale } from '@/composables/useLocale'
const { t } = useLocale()
</script>

<template>
    <main class="container py-5">
        <header class="row justify-content-center mb-5">
            <div class="col-12 col-lg-9 text-center">
                <p class="text-primary fw-semibold text-uppercase mb-2">{{ t('sourcingEyebrow') }}</p>
                <h1 class="display-5 fw-bold mb-3">{{ t('sourcingTitle') }}</h1>
                <p class="lead text-secondary mb-0">{{ t('sourcingIntro') }}</p>
            </div>
        </header>

        <div class="row g-5 justify-content-center">
            <article class="col-12 col-lg-8">
                <figure class="card border-0 shadow-sm overflow-hidden mb-5">
                    <img class="img-fluid sourcing-photo"
                        src="https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Fishing_boat_at_sea_%28Hastings%29.jpg/960px-Fishing_boat_at_sea_%28Hastings%29.jpg"
                        :alt="t('boatAlt')" loading="lazy">
                    <figcaption class="card-body small text-secondary">
                        {{ t('boatCaption') }} <a href="https://commons.wikimedia.org/wiki/File:Fishing_boat_at_sea_(Hastings).jpg"
                            target="_blank" rel="noreferrer">Poliphilo</a> {{ t('publicDomain') }}
                    </figcaption>
                </figure>

                <section class="mb-5">
                    <h2 class="h3 fw-bold">{{ t('fromSeaTitle') }}</h2>
                    <p>{{ t('fromSeaP1') }}</p>
                    <p>{{ t('fromSeaP2') }}</p>
                    <p class="small text-secondary">
                        {{ t('readTraceability') }} <a href="https://www.fao.org/family-farming/detail/en/c/1640146/"
                            target="_blank" rel="noreferrer">{{ t('traceabilityLink') }}</a>.
                    </p>
                </section>

                <section class="card border-primary-subtle bg-light mb-5">
                    <div class="card-body p-4">
                        <h2 class="h3 fw-bold">{{ t('organicTitle') }}</h2>
                        <p class="mb-3">{{ t('organicText') }}</p>
                        <a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32018R0848" target="_blank"
                            rel="noreferrer">{{ t('organicRules') }}</a>
                    </div>
                </section>

                <section class="mb-5">
                    <h2 class="h3 fw-bold">{{ t('responsibleTitle') }}</h2>
                    <p>{{ t('responsibleP1') }}</p>
                    <p>{{ t('responsibleP2') }}</p>
                    <p class="small text-secondary">
                        {{ t('learnAbout') }} <a
                            href="https://www.msc.org/en-us/standards-and-certification/chain-of-custody-standard"
                            target="_blank" rel="noreferrer">{{ t('mscLink') }}</a>.
                    </p>
                </section>

                <figure class="card border-0 shadow-sm overflow-hidden mb-5">
                    <img class="img-fluid sourcing-photo"
                        src="https://commons.wikimedia.org/wiki/Special:FilePath/Fishermen_unloading_their_catch_to_the_local_fish_market_My_Tho_City_Mekong_Delta_Vietnam_(15649853659).jpg?width=1280"
                        :alt="t('landingAlt')" loading="lazy">
                    <figcaption class="card-body small text-secondary">
                        {{ t('landingCaption') }} <a
                            href="https://commons.wikimedia.org/wiki/File:Fishermen_unloading_their_catch_to_the_local_fish_market_My_Tho_City_Mekong_Delta_Vietnam_(15649853659).jpg"
                            target="_blank" rel="noreferrer">Esin Üstün</a> / Wikimedia Commons,
                        <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY
                            2.0</a>.
                    </figcaption>
                </figure>

                <section class="alert alert-primary" role="note">
                    <h2 class="h4 fw-bold">{{ t('transparentTitle') }}</h2>
                    <p class="mb-0">{{ t('transparentText') }}</p>
                </section>
            </article>
        </div>
    </main>
</template>

<style scoped>
.sourcing-photo {
    display: block;
    width: 100%;
    max-height: 440px;
    object-fit: cover;
}

article p {
    line-height: 1.75;
}
</style>
