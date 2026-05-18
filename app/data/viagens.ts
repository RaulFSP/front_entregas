
export interface Viagem {
    id: string,
    pessoaId: string
    dataOcorrencia: Date


}
export const viagens = ref<Viagem[]>([
    {
        id: "v1",
        pessoaId: "p1",
        dataOcorrencia: new Date("2026-01-01"),

    },
    {
        id: "v2",
        pessoaId: "p1",
        dataOcorrencia: new Date("2026-01-02"),

    },
    {
        id: "v3",
        pessoaId: "p1",
        dataOcorrencia: new Date("2026-01-03"),

    },

    {
        id: "v4",
        pessoaId: "p2",
        dataOcorrencia: new Date("2026-01-04"),

    },
    {
        id: "v5",
        pessoaId: "p2",
        dataOcorrencia: new Date("2026-01-05"),

    },
    {
        id: "v6",
        pessoaId: "p2",
        dataOcorrencia: new Date("2026-01-06"),

    },

    {
        id: "v7",
        pessoaId: "p3",
        dataOcorrencia: new Date("2026-01-07"),

    },
    {
        id: "v8",
        pessoaId: "p3",
        dataOcorrencia: new Date("2026-01-08"),

    },
    {
        id: "v9",
        pessoaId: "p3",
        dataOcorrencia: new Date("2026-01-09"),

    },

    {
        id: "v10",
        pessoaId: "p4",
        dataOcorrencia: new Date("2026-01-10"),

    },
    {
        id: "v11",
        pessoaId: "p4",
        dataOcorrencia: new Date("2026-01-11"),

    },
    {
        id: "v12",
        pessoaId: "p4",
        dataOcorrencia: new Date("2026-01-12"),

    },

    {
        id: "v13",
        pessoaId: "p5",
        dataOcorrencia: new Date("2026-01-13"),

    },
    {
        id: "v14",
        pessoaId: "p5",
        dataOcorrencia: new Date("2026-01-14"),

    },
    {
        id: "v15",
        pessoaId: "p5",
        dataOcorrencia: new Date("2026-01-15"),

    }

])