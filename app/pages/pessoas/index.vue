<script setup lang="ts">
import { pessoas, type Pessoa } from '~/data/pessoas';
const route = useRoute()
const router = useRouter()
const isLoading = ref(false)
const pessoasFiltrados = ref<Pessoa[]>([])
const temFiltros = computed(() => {
    const nome = route.query.nome

    return !!nome
}

)
const pesquisarNome = (nome: string): void => {
    router.push({ path: '/pessoas', query: { nome: encodeURIComponent(nome.toLocaleLowerCase().trim()) } })
}
const limparPesquisa = () => {
    router.push({ path: '/pessoas' })
}
watch(
    () => route.query.nome as string,
    async (valor) => {
        isLoading.value = true

        try {
            await new Promise(p => setTimeout(p, 1200))
            const filtro = (valor || '').toLowerCase()

            pessoasFiltrados.value = pessoas.value.filter((p) =>
                p.nome.toLowerCase().includes(filtro)
            )
        } finally {
            isLoading.value = false
        }
    },
    { immediate: true }
)
const queryNome = ref("")
</script>
<template>
    <UPage>

        <UPageHeader title="Pessoas Cadastradas" :ui="{
            title: 'capitalize',
            headline: 'justify-center',
            wrapper: 'lg:justify-center'
        }">
            <template #links>
                <UContainer class="flex items-center gap-6">
                    <UButton label="Cadastrar nova pessoa" icon="i-tabler-plus" variant="outline" />
                    <UInput v-model="queryNome" type="search" placeholder="Buscar por nome" icon="i-tabler-search"
                        @keyup.enter="pesquisarNome(queryNome)" />
                    <UButton v-if="temFiltros" label="Limpar filtros" variant="outline" icon="i-tabler-trash"
                        @click="limparPesquisa" />
                </UContainer>
            </template>
        </UPageHeader>
        <UPageBody>
            <UContainer v-if="!isLoading">
                <div class="grid grid-cols-4 gap-6">
                    <PessoasCard v-for="p in pessoasFiltrados" :key="p.id" :pessoa="p" />
                </div>
            </UContainer>
            <div v-else>
                Carregando...
            </div>
        </UPageBody>
    </UPage>
</template>
