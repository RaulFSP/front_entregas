<script setup lang="ts">


const props = defineProps<{
    viagemId: string
}>()
const emits = defineEmits<{
    close: []
}>()
const open = defineModel<boolean>()
</script>
<template>
    <UModal v-model:open="open" :ui="{ footer: 'justify-center' }">
        <template #header> Formulário para novo Item </template>
        <template #body>
            <ItensFormularioItem :viagem-id="props.viagemId" />
        </template>
        <template #footer>
            <UButton label="Cancelar" variant="outline" size="xl" @click="emits('close')" />
        </template>
    </UModal>
</template>
