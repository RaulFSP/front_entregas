

export enum Natureza {
    FISICA = "fisica",
    JURIDICA = "juridica"
}
export interface Pessoa {
    id: string,
    natureza: Natureza,
    nome: string,

}

export const pessoas = ref<Pessoa[]>([{
    id: "p1",
    natureza: Natureza.FISICA,
    nome: "João Silva"
},
{
    id: "p2",
    natureza: Natureza.JURIDICA,
    nome: "Transportadora Alpha"
},
{
    id: "p3",
    natureza: Natureza.FISICA,
    nome: "Maria Oliveira"
},
{
    id: "p4",
    natureza: Natureza.JURIDICA,
    nome: "Logística Beta"
},
{
    id: "p5",
    natureza: Natureza.FISICA,
    nome: "Carlos Souza"
}])