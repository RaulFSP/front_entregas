<script setup lang="ts">
import { Natureza, type Pessoa } from '~/data/pessoas'

const props = defineProps<{
    pessoa: Pessoa
}>()
</script>
<template>
    <NuxtLink :to="`/pessoas/${props.pessoa.id}`">
        <UCard v-if="props.pessoa" :ui="{
            header: `${props.pessoa.natureza === Natureza.FISICA ? 'bg-primary-400' : 'bg-secondary-400'} text-center uppercase`,
            root: 'hover:scale-105 transition ease-in-out duration-300'
        }">
            <template #title>
                {{ props.pessoa.natureza }}
            </template>
            <template #default>
                {{ props.pessoa.nome }}
            </template>
        </UCard>
    </NuxtLink>
</template>
