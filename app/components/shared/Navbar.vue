<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()

const items = computed<NavigationMenuItem[]>(() => [{
    label: 'Home',
    to: '/',
    icon: 'i-tabler-home',
    active: route.path === "/"
}, {
    label: 'Pessoas',
    to: '/pessoas',
    icon: 'i-tabler-users',
    active: route.path.startsWith('/pessoas')
}, {
    label: 'Viagens',
    icon: 'i-tabler-globe',
    to: '/viagens',
    active: route.path.startsWith('/viagens')
}, {
    label: 'Historico de Itens',
    icon: 'i-tabler-clipboard',
    to: '/itens',

}])
</script>

<template>
    <UHeader>
        <template #title>
            Entregas
        </template>

        <UNavigationMenu :items="items" />

        <template #right>
            <UColorModeButton />

            <UTooltip text="Open on GitHub" :kbds="['meta', 'G']">
                <UButton color="neutral" variant="ghost" to="https://github.com/nuxt/ui" target="_blank"
                    icon="i-simple-icons-github" aria-label="GitHub" />
            </UTooltip>
        </template>

        <template #body>
            <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
        </template>
    </UHeader>
</template>
