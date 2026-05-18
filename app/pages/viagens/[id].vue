<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import { h } from 'vue'
import { Movimentacao, type Item } from '~/data/itens'
const { viagemCompleto, removerItem } = useLogistica()

const route = useRoute()

const id = computed(() => {
    const param = route.params.id
    return Array.isArray(param) ? param[0] : param
})

const itemSelecionado = ref<Item | null>()
const modalremover = ref(false)
const abrirModalRemover = (item: Item) => {
    itemSelecionado.value = item
    modalremover.value = true
}
const modalDescription = ref(false)
const abrirModalDescription = (item: Item) => {
    itemSelecionado.value = item
    modalDescription.value = true
}
const modalAdicionarItem = ref(false)
const abrirModalAdicionarItem = () => {
    modalAdicionarItem.value = true
}
const viagem = computed(() => {

    if (!id.value) return null
    return viagemCompleto(id.value)
})
const movimentacoes = computed(() => {
    const temEntrega = viagem.value?.itens.some((i) => i.movimentacao === Movimentacao.ENTREGA)
    const temColeta = viagem.value?.itens.some((i) => i.movimentacao === Movimentacao.COLETA)
    return { entrega: temEntrega, coleta: temColeta }
})

const columns: TableColumn<Item>[] = [
    {
        accessorKey: 'nome', header: 'Nome', meta: {
            class: {
                td: 'text-md'
            }
        }
    },

    { accessorKey: 'quantidade', header: 'Qtd.' },
    {
        accessorKey: 'movimentacao',
        header: 'Movimentação',
        meta: { class: { td: 'uppercase' } }
        ,
        cell: ({ row }) => row.original.movimentacao
    },
    {
        accessorKey: 'actions', header: 'Ações', meta: { class: { td: 'flex gap-2' } }, cell: ({ row }) => [

            h(UButton, {
                color: 'error',
                variant: 'outline',
                label: 'Remover',
                onClick: () => abrirModalRemover(row.original)
            }),
            h(UButton, {
                color: 'neutral',
                variant: 'outline',
                label: 'Descrição',
                onClick: () => abrirModalDescription(row.original)
            })
        ]
    },

]

</script>
<template>
    <UPage>
        <UPageHeader v-if="viagem?.id"
            :ui="{ title: 'capitalize', headline: 'justify-center', wrapper: 'lg:justify-center' }">
            <template #headline>
                <UBadge label="Viagem" variant="subtle" color="primary" size="lg" class="capitalize" />
            </template>
            <template #title>
                <UContainer>{{ `Viagem #${viagem.id}` }}</UContainer>
            </template>
            <template #links>
                <UContainer>
                    <UButton label="Adicionar um Item" icon="i-tabler-plus" variant="outline"
                        @click="abrirModalAdicionarItem" />
                </UContainer>
            </template>
        </UPageHeader>
        <UContainer>
            <template v-if="viagem?.id">
                <!-- Header -->


                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                    <!-- Pessoa -->
                    <UCard class="lg:col-span-1" :ui="{ header: 'bg-primary-400' }" variant="subtle">
                        <template #header>
                            <div class="flex items-center gap-2">
                                <UIcon name="i-tabler-live-view" class="text-neutral size-6" />
                                <span class="font-semibold ">Destino</span>
                            </div>
                        </template>

                        <dl class="space-y-3">
                            <div>
                                <dt class="text-xs  uppercase tracking-wide">Nome</dt>
                                <dd class="font-medium mt-0.5">{{ viagem.pessoa.nome }}</dd>
                            </div>
                            <USeparator />
                            <div>
                                <dt class="text-xs uppercase tracking-wide">Natureza</dt>
                                <dd class="mt-0.5">
                                    <UBadge :label="viagem.pessoa.natureza" color="neutral" variant="outline" size="lg"
                                        class="capitalize" />
                                </dd>
                            </div>
                            <USeparator />
                            <div>
                                <dt class="text-xs  uppercase tracking-wide">ID</dt>
                                <dd class="font-mono text-sm  mt-0.5">{{ viagem.pessoa.id }}</dd>
                            </div>
                            <USeparator />
                            <div>
                                <UButton label="Ver pefil" :to="`/pessoas/${viagem.pessoa.id}`" />
                            </div>
                        </dl>
                    </UCard>

                    <!-- Viagem -->
                    <UCard class="lg:col-span-2" :ui="{ header: 'bg-primary-400' }">
                        <template #header>
                            <div class="flex items-center gap-2">
                                <UIcon name="i-tabler-truck" class="text-neutral-50 size-6" />
                                <span class="font-semibold ">Dados da Viagem</span>
                            </div>
                        </template>

                        <dl class="grid grid-cols-2 gap-4">
                            <div>
                                <dt class="text-xs  uppercase tracking-wide">ID da Viagem</dt>
                                <dd class="font-mono text-sm mt-0.5">{{ viagem.viagem.id }}</dd>
                            </div>
                            <div>
                                <dt class="text-xs  uppercase tracking-wide">Movimentações</dt>
                                <dd class="mt-0.5 flex gap-2">

                                    <UBadge v-if="movimentacoes.coleta" label="Coleta" color="primary" variant="subtle"
                                        size="md" class="capitalize" />
                                    <UBadge v-if="movimentacoes.entrega" label="Entrega" color="secondary"
                                        variant="subtle" size="md" class="capitalize" />
                                </dd>
                            </div>
                            <div>
                                <dt class="text-xs  uppercase tracking-wide">Data de Ocorrência</dt>
                                <dd class="font-medium mt-0.5">{{
                                    dateFormat(viagem.viagem.dataOcorrencia, DateStyle.LONG) }}</dd>
                            </div>
                            <div>
                                <dt class="text-xs  uppercase tracking-wide">Total de Itens</dt>
                                <dd class="font-medium mt-0.5">
                                    <UBadge color="neutral" variant="outline" size="md">
                                        {{ viagem.itens.length }}
                                    </UBadge>
                                </dd>
                            </div>
                        </dl>
                    </UCard>

                    <!-- Itens -->
                    <UCard class="lg:col-span-3" :ui="{ header: 'bg-primary-400' }">
                        <template #header>
                            <div class="flex items-center justify-around">
                                <div class="flex items-center gap-2">
                                    <UIcon name="i-tabler-package-export" class="text-neutral size-6" />
                                    <span class="font-semibold text-sm">Itens</span>
                                </div>
                                <UBadge :label="`${viagem.itens.length} itens`" color="neutral" variant="subtle" />
                            </div>
                        </template>

                        <UTable :data="viagem.itens" :columns="columns" />



                        <div v-if="viagem.itens.length === 0" class="py-10 text-center ">
                            <UIcon name="i-lucide-inbox" class="size-8 mx-auto mb-2 opacity-40" />
                            <p class="text-sm">Nenhum item registrado.</p>
                        </div>
                    </UCard>
                </div>
            </template>

            <!-- Empty state -->
            <div v-else class="py-20 text-center">
                <UIcon name="i-lucide-map-off" class="size-12 mx-auto mb-4  opacity-40" />
                <p class="">Viagem não encontrada.</p>
            </div>
        </UContainer>
        <!-- Modals -->
        <ViagensConfirmRemoveModal :open="modalremover" :item="itemSelecionado!" @close="() => {
            itemSelecionado = null
            modalremover = false
        }" @confirm="() => {
            if (itemSelecionado) removerItem(viagem!.id, itemSelecionado.id)
            modalremover = false
        }" />
        <ViagensDescriptionModal :open="modalDescription" :item="itemSelecionado!" @close="() => {
            itemSelecionado = null
            modalDescription = false
        }" />
        <ViagensAdicionarItemModal :open="modalAdicionarItem" :viagem-id="viagem!.id" @close="() => {
            modalAdicionarItem = false
        }" />
    </UPage>
</template>