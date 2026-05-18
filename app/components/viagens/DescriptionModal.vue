<script setup lang="ts">
import type { Item } from '~/data/itens';

const props = defineProps<{
    item: Item | null
}>()
const open = defineModel<boolean>('open')
const emits = defineEmits<{
    close: []
}>()
</script>
<template>
    <UModal v-model:open="open" :dismissible="false" :ui="{ footer: 'justify-center' }">
        <template #header>
            Descrição do {{ props.item?.nome }}
        </template>
        <template #body>
            {{ props.item?.descricao }}
        </template>
        <template #footer>

            <UButton label="Fechar" variant="outline" size="xl" @click="emits('close')" />


        </template>
    </UModal>
</template>