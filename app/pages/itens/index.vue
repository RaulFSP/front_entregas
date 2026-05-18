<script setup lang="ts">
import { itens } from '~/data/itens';


const queryNome = ref("")
const pesquisarPorNome = (nome: string) => { }

</script>
<template>
    <UPage>
        <UPageHeader title="Hitórico de itens cadastrados" :ui="{
            title: 'capitalize',
            headline: 'justify-center',
            wrapper: 'lg:justify-center'
        }">
            <template #links>
                <UContainer class="flex items-center gap-6">

                    <UInput v-model="queryNome" type="search" placeholder="Buscar por nome" icon="i-tabler-search"
                        @keyup.enter="pesquisarPorNome(queryNome)" />
                    <UButton label="Limpar filtros" variant="outline" icon="i-tabler-trash" />
                </UContainer>
            </template>
        </UPageHeader>
        <UPageBody>
            <UTable :data="itens" />
        </UPageBody>
    </UPage>
</template>