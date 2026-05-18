<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui';
import { Movimentacao, type Item } from '~/data/itens';
const { adicionarItem } = useLogistica()
const props = defineProps<{
    viagemId: string
}>()
const isSubmitting = ref(false)
const schema = z.object({
    nome: z.string('O nome é necessário'),
    qtd: z.number().min(1, 'O valor deve ser maior ou igual a 1'),
    movimentacao: z.enum(Object.values(Movimentacao) as [Movimentacao, ...Movimentacao[]], {
        error: "Selecione uma opção"
    }),
    descricao: z.string("A descrição do item é necessária")
})
type Schema = z.output<typeof schema>
const state = reactive<Partial<Schema>>({
    nome: undefined,
    qtd: 1,
    movimentacao: Movimentacao.ENTREGA,
    descricao: undefined
})

const limparForm = () => {
    state.nome = undefined
    state.qtd = 1
    state.movimentacao = Movimentacao.ENTREGA
    state.descricao = undefined
}
const onSubmit = async (event: FormSubmitEvent<Schema>) => {
    if (isSubmitting.value) return
    try {
        isSubmitting.value = true
        const item: Item = {
            id: crypto.randomUUID(),
            viagemId: props.viagemId,
            movimentacao: event.data.movimentacao,
            descricao: event.data.descricao,
            nome: event.data.nome,
            quantidade: event.data.qtd
        }
        adicionarItem(item)
        console.table(item)
    } catch (err) {
        console.error(err)
    } finally {

        isSubmitting.value = false
    }
    limparForm()

}

</script>
<template>
    <UForm :schema="schema" :state="state" class="w-full" @submit="onSubmit" @error="console.log">
        <UFormField label="Nome do Item" name="nome">
            <UInput v-model="state.nome" class="w-full" />
        </UFormField>
        <UFormField label="Quantidade" name="qtd">
            <UInputNumber v-model="state.qtd" class="w-full" :default-value="1" :min="1" />
        </UFormField>
        <UFormField label="Movimentação" name="movimentacao">
            <USelectMenu v-model="state.movimentacao" class="w-full" :items="Object.values(Movimentacao)" />
        </UFormField>
        <UFormField label="Descrição" name="descricao">
            <UTextarea v-model="state.descricao" class="w-full" />
        </UFormField>
        <div class="flex justify-around mt-6 gap-2">
            <UButton label="Limpar" size="md" @click="limparForm" />
            <UButton type="submit" label="Adicionar" size="md" />
        </div>
    </UForm>
</template>