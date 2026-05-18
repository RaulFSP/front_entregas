<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import { Movimentacao } from '~/data/itens'
import { getPaginationRowModel } from '@tanstack/vue-table'
const { viagensCompletas } = useLogistica()
const viagens = viagensCompletas.toReversed()
const table = useTemplateRef('table')
const pagination = ref({ pageIndex: 0, pageSize: 12 })

const columns: TableColumn<ViagemCompleto>[] = [
    {
        accessorKey: 'id',
        header: 'ID'
    },
    {
        accessorKey: 'data',
        header: 'Data Ocorrência',
        cell: ({ row }) =>
            dateFormat(
                row.original.viagem.dataOcorrencia,
                DateStyle.SHORT
            )
    },
    {
        accessorKey: 'operacoes',
        header: 'Operações',
        cell: ({ row }) => {
            const itens = row.original.itens
            const temEntrega = itens.some(
                (i) => i.movimentacao === Movimentacao.ENTREGA
            )
            const temColeta = itens.some(
                (i) => i.movimentacao === Movimentacao.COLETA
            )
            return h(
                'div',
                {
                    class: 'flex gap-2'
                },
                [
                    temEntrega &&
                    h(
                        UBadge,
                        {
                            color: 'success',
                            variant: 'subtle',
                            class: 'capitalize'
                        },
                        () => 'Entrega'
                    ),
                    temColeta &&
                    h(
                        UBadge,
                        {
                            color: 'info',
                            variant: 'subtle',
                            class: 'capitalize'
                        },
                        () => 'Coleta'
                    )
                ]
            )
        }
    },
    {
        accessorKey: 'destino',
        header: 'Destino',
        cell: ({ row }) => row.original.pessoa.nome
    },
    {
        accessorKey: 'natureza',
        header: 'Natureza',
        cell: ({ row }) =>
            h(
                UBadge,
                { color: 'neutral', variant: 'subtle', size: 'md' },
                () => row.original.pessoa.natureza
            )
    },
    { accessorKey: 'qtdItems', header: "Qtd. Itens", cell: ({ row }) => row.original.itens.length, meta: { class: { td: 'text-center' } } }
    , {
        accessorKey: 'actions',
        header: 'Ações',
        cell: ({ row }) => h(UButton, {
            label: 'Visualizar',

            variant: 'outline',
            to: `/viagens/${row.original.id}`,

        })
    }
]
</script>
<template>
    <UPage>
        <UPageHeader />
        <UPageBody>
            <UContainer>
                <div class="flex justify-end">
                    <UPagination :page="(table?.tableApi?.getState().pagination
                        .pageIndex || 0) + 1
                        " :items-per-page="table?.tableApi?.getState().pagination
                            .pageSize
                            " :total="table?.tableApi?.getFilteredRowModel().rows
                                .length
                                " @update:page="
                                    (p) => table?.tableApi?.setPageIndex(p - 1)
                                " />
                </div>

                <UTable ref="table" v-model:pagination="pagination" :data="viagens" :columns="columns"
                    :pagination-options="{
                        getPaginationRowModel: getPaginationRowModel()
                    }" :ui="{
                        root: 'border border-default rounded-xl',
                        thead: 'bg-primary-400'
                    }" />
            </UContainer>
        </UPageBody>
    </UPage>
</template>
