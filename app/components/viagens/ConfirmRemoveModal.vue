<script setup lang="ts">

import type { Item } from '~/data/itens';

const props = defineProps<{
    item: Item | null
}>()
const open = defineModel<boolean>('open')
const emits = defineEmits<{
    confirm: []
    close: []

}>()
</script>
<template>
    <UModal v-model:open="open" :dismissible="false" :ui="{ footer: 'justify-around' }">
        <template #title>
            Confirmar Remoção?
        </template>
        <template #body>
            <p>Deseja remover: {{ props.item?.nome }}</p>
        </template>
        <template #footer>

            <UButton label="Cancelar" variant="outline" size="xl" @click="emits('close')" />
            <UButton label="Confirmar" variant="solid" size="xl" @click="emits('confirm')" />

        </template>

    </UModal>
</template>