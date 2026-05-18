<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import type { Viagem } from '~/data/viagens'

const route = useRoute()
const { pessoaById, viagemComItensByViagem } =
    useLogistica()
const id = computed(() => {
    const param = route.params.id
    return Array.isArray(param) ? param[0] : param
})
const data = computed(() => {
    if (!id.value) return null
    return pessoaById(id.value)
})
const modalRemoverViagem = ref(false)
const selectedViagem = ref<ViagemComItens | null>(null)
const abrirModalRemoverViagem = (v: Viagem) => {
    if (modalRemoverViagem.value) return
    selectedViagem.value = viagemComItensByViagem(v)
    modalRemoverViagem.value = true
}

const columns: TableColumn<Viagem>[] = [
    {
        accessorKey: 'id',
        header: 'ID',
        cell: ({ row }) => row.original.id
    },
    {
        accessorKey: 'data',
        header: 'Data de Ocorrência',
        cell: ({ row }) => {
            return dateFormat(
                row.original.dataOcorrencia,
                DateStyle.LONG
            )
        }
    },
    {
        accessorKey: 'actions',
        header: 'Ações',
        meta: { class: { td: 'flex gap-2' } },
        cell: ({ row }) => {
            return [
                h(UButton, {
                    label: 'Ver detalhes',
                    color: 'primary',
                    variant: 'outline',
                    to: `/viagens/${row.original.id}`
                }),
                h(UButton, {
                    label: 'Remover Viagem',
                    color: 'error',
                    variant: 'outline',
                    onClick: () =>
                        abrirModalRemoverViagem(row.original)
                })
            ]
        }
    }
]
</script>
<template>
    <UPage>
        <div v-if="data">
            <UPageHeader :title="data.pessoa.nome" :ui="{
                wrapper: 'lg:justify-center',
                headline: 'justify-center'
            }">
                <template #headline>
                    <UBadge :label="data.pessoa.natureza" variant="subtle" size="lg" class="capitalize" />
                </template>
                <template #description>
                    <UContainer>
                        <UCard :ui="{
                            header:
                                'bg-primary-400 dark:bg-primary-500 text-black dark:text-white',
                            body: 'dark:text-white text-black'
                        }">
                            <template #header>
                                <div class="flex items-center gap-2">
                                    <UIcon name="i-tabler-info-hexagon" class="text-neutral size-6" />
                                    <span class="font-semibold">
                                        Informações</span>
                                </div>
                            </template>
                            <template #default>
                                <dl class="space-y-3">
                                    <dt>Indentificação</dt>
                                    <dd>{{ data.pessoa.id }}</dd>
                                    <USeparator />
                                    <dt>Total de viagens</dt>
                                    <dd>{{ data.viagens.length }}</dd>
                                    <USeparator />
                                    <dt>Total de itens Transportados</dt>
                                    <dd>{{ data.totalDeItens }}</dd>
                                </dl>
                            </template>
                        </UCard>
                    </UContainer>
                </template>
            </UPageHeader>
            <UPageBody>
                <UContainer>
                    <UTable :data="data.viagens" :columns="columns" />
                </UContainer>
            </UPageBody>
            <PessoasRemoverViagemModal v-model="modalRemoverViagem" :data="selectedViagem!" />
        </div>
        <div v-else>Pessoa não encontrada</div>
    </UPage>
</template>
