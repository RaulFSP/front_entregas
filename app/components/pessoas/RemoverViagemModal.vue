<script setup lang="ts">
const { removerViagemItensByviagemComItens } =
    useLogistica()
const open = defineModel<boolean>()
const props = defineProps<{
    data: ViagemComItens
}>()
const isSubmitting = ref(false)
const onSubmit = async () => {
    if (isSubmitting.value) return
    try {
        isSubmitting.value = true
        removerViagemItensByviagemComItens(props.data)
        open.value = false
    } catch (err) {
        console.error(err)
    } finally {
        isSubmitting.value = false
    }
}
</script>
<template>
    <UModal v-model:open="open" :ui="{ footer: 'justify-center' }">
        <template #header> Deseja deletar viagem? </template>
        <template #body>
            <p>
                Remover a viagem N°{{ props.data.viagem.id }} do
                dia
                {{
                    dateFormat(
                        props.data.viagem.dataOcorrencia,
                        DateStyle.SHORT
                    )
                }}
            </p>
            <USeparator />
            <p>Os seguintes itens serão removidos:</p>
            <ul>
                <li v-for="i in props.data.itens" :key="i.id">
                    {{ i.nome }}
                </li>
            </ul>
        </template>
        <template #footer>
            <UButton label="Cancelar" variant="outline" size="xl" @click="open = false" />

            <UButton label="Confirmar" size="xl" color="error" :loading="isSubmitting" @click="onSubmit" />

        </template>
    </UModal>
</template>
