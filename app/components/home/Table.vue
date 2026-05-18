<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import { h } from 'vue'

import { Movimentacao } from '~/data/itens'

const { viagensCompletas } = useLogistica()


const columns: TableColumn<ViagemCompleto>[] = [
    {
        accessorKey: 'destino',
        header: 'Destino',


        cell: ({ row }) => row.original.pessoa.nome
    },
    {
        accessorKey: 'dataOcorrencia',
        header: 'Data de Ocorrência',
        cell: ({ row }) => new Date(row.original.viagem.dataOcorrencia).toLocaleDateString('pt-BR')
    },
    {
        accessorKey: 'operacoes',
        header: 'Operações',
        cell: ({ row }) => {
            const itens = row.original.itens
            const temEntrega = itens.some((i) => i.movimentacao === Movimentacao.ENTREGA)
            const temColeta = itens.some((i) => i.movimentacao === Movimentacao.COLETA)
            return h('div', {
                class: 'flex gap-2'
            }, [
                temEntrega && h(UBadge, { color: 'success', variant: 'subtle', class: 'capitalize' }, () => 'Entrega'),
                temColeta && h(UBadge, { color: 'info', variant: 'subtle', class: 'capitalize' }, () => 'Coleta')
            ])
        }
    },
    {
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
    <UPageSection title="Últimas Viagens">
        <template #body>

            <UTable :data="viagensCompletas.toReversed().slice(0, 8)" :columns="columns" />

        </template>
    </UPageSection>
</template>