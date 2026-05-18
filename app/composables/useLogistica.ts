import { itens, type Item } from "~/data/itens"
import { pessoas, type Pessoa } from "~/data/pessoas"
import { viagens, type Viagem } from "~/data/viagens"


export interface ViagemPessoa {
    id: string,
    pessoa: Pessoa,
    viagem: Viagem
}
export interface ViagemComItens {

    viagem: Viagem,
    itens: Item[]
}
export interface ViagemCompleto {
    id: string,
    pessoa: Pessoa,
    viagem: Viagem,
    itens: Item[]
}
export interface PessoaSummary {
    id: string,
    pessoa: Pessoa,
    viagens: Viagem[],
    totalDeItens: number
}
export const useLogistica = () => {

    const viagensPessoas = viagens.value.map((v) => {
        const pessoa = pessoas.value.find((p) => p.id === v.pessoaId)
        if (!pessoa) return undefined
        return {
            id: v.id,
            pessoa,
            viagem: v
        }
    })

    const viagemCompleto = (id: string): ViagemCompleto | undefined => {
        const v = viagens.value.find((v) => v.id === id)
        if (!v) return undefined

        const pessoa = pessoas.value.find((p) => p.id === v.pessoaId)
        if (!pessoa) return undefined

        const itensDaViagem = itens.value.filter((i) => i.viagemId === v.id)

        return {
            id: v.id,
            pessoa,
            viagem: v,
            itens: itensDaViagem
        }
    }
    const viagensCompletas = viagens.value.map((v) => {
        const pessoa = pessoas.value.find((p) => p.id === v.pessoaId)
        if (!pessoa) return undefined
        const itemDaViagem = itens.value.filter((i) => i.viagemId === v.id)

        return {
            id: v.id,
            pessoa,
            viagem: v,
            itens: itemDaViagem
        }
    })


    const viagembyId = (id: string): Viagem | undefined => {
        return viagens.value.find((v) => v.id === id)
    }
    const removerItem = (viagemId: string, id: string) => {

        itens.value = itens.value.filter(
            (i) => !(i.id === id && i.viagemId === viagemId)
        )
    }
    const adicionarItem = (item: Item) => {
        itens.value.push(item)
    }
    const pessoaById = (id: string): PessoaSummary | undefined => {
        const p = pessoas.value.find((p) => p.id === id)
        if (!p) return undefined
        const viagensDaPessoa = viagens.value.filter((v) => v.pessoaId === p.id)
        const totalDeItens = viagensDaPessoa.reduce((acc, c) => {
            acc += itens.value.filter((i) => i.viagemId === c.id).length
            return acc
        }, 0)
        return { id: p.id, pessoa: p, viagens: viagensDaPessoa, totalDeItens }
    }
    const viagemComItensById = (id: string): ViagemComItens | undefined => {
        const viagem = viagens.value.find((v) => v.id === id)
        if (!viagem) return undefined
        const itensDaViagem = itens.value.filter((i) => i.viagemId === viagem.id)
        return {
            viagem,
            itens: itensDaViagem

        }
    }
    const viagemComItensByViagem = (viagem: Viagem): ViagemComItens => {

        const itensDaViagem = itens.value.filter((i) => i.viagemId === viagem.id)
        return {
            viagem,
            itens: itensDaViagem

        }
    }
    const removerViagemItensByviagemComItens = (data: ViagemComItens): void => {
        itens.value = itens.value.filter(
            (i) => i.viagemId !== data.viagem.id
        )
        viagens.value = viagens.value.filter(
            (v) => v.id !== data.viagem.id
        )
    }

    return { viagensPessoas, viagensCompletas, removerViagemItensByviagemComItens, viagemComItensByViagem, viagemComItensById, pessoaById, adicionarItem, removerItem, viagemCompleto, viagembyId }
}