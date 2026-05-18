export enum Movimentacao {
    ENTREGA = 'entrega',
    COLETA = 'coleta'
}

export interface Item {
    id: string
    viagemId: string
    nome: string
    descricao: string
    quantidade: number
    movimentacao: Movimentacao
}

export const itens = ref<Item[]>([
    {
        id: 'i1',
        viagemId: 'v1',
        nome: 'Notebook',
        descricao: 'Notebook Dell',
        quantidade: 2,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i2',
        viagemId: 'v1',
        nome: 'Mouse',
        descricao: 'Mouse sem fio',
        quantidade: 5,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i3',
        viagemId: 'v1',
        nome: 'Teclado',
        descricao: 'Teclado mecânico',
        quantidade: 3,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i4',
        viagemId: 'v1',
        nome: 'Monitor',
        descricao: "Monitor 24'",
        quantidade: 2,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i5',
        viagemId: 'v2',
        nome: 'Cadeira',
        descricao: 'Cadeira gamer',
        quantidade: 1,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i6',
        viagemId: 'v2',
        nome: 'Mesa',
        descricao: 'Mesa escritório',
        quantidade: 2,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i7',
        viagemId: 'v2',
        nome: 'HD',
        descricao: 'HD externo',
        quantidade: 4,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i8',
        viagemId: 'v2',
        nome: 'Pendrive',
        descricao: 'Pendrive 64GB',
        quantidade: 10,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i9',
        viagemId: 'v3',
        nome: 'Impressora',
        descricao: 'HP Laser',
        quantidade: 1,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i10',
        viagemId: 'v3',
        nome: 'Scanner',
        descricao: 'Scanner portátil',
        quantidade: 2,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i11',
        viagemId: 'v3',
        nome: 'Roteador',
        descricao: 'Wi-Fi 6',
        quantidade: 3,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i12',
        viagemId: 'v3',
        nome: 'Switch',
        descricao: '16 portas',
        quantidade: 1,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i13',
        viagemId: 'v4',
        nome: 'Cabo HDMI',
        descricao: '2 metros',
        quantidade: 15,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i14',
        viagemId: 'v4',
        nome: 'Cabo USB',
        descricao: 'USB-C',
        quantidade: 20,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i15',
        viagemId: 'v4',
        nome: 'Webcam',
        descricao: 'Full HD',
        quantidade: 4,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i16',
        viagemId: 'v4',
        nome: 'Headset',
        descricao: 'Headset gamer',
        quantidade: 5,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i17',
        viagemId: 'v5',
        nome: 'Microfone',
        descricao: 'Condensador',
        quantidade: 2,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i18',
        viagemId: 'v5',
        nome: 'Projetor',
        descricao: 'Projetor Epson',
        quantidade: 1,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i19',
        viagemId: 'v5',
        nome: 'Tablet',
        descricao: 'Tablet Android',
        quantidade: 6,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i20',
        viagemId: 'v5',
        nome: 'Smartphone',
        descricao: 'Samsung Galaxy',
        quantidade: 7,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i21',
        viagemId: 'v6',
        nome: 'Carregador',
        descricao: 'Turbo charger',
        quantidade: 12,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i22',
        viagemId: 'v6',
        nome: 'Bateria',
        descricao: 'Powerbank',
        quantidade: 5,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i23',
        viagemId: 'v6',
        nome: 'Filtro',
        descricao: 'Filtro de linha',
        quantidade: 8,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i24',
        viagemId: 'v6',
        nome: 'Adaptador',
        descricao: 'USB-C',
        quantidade: 11,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i25',
        viagemId: 'v7',
        nome: 'Caixa Som',
        descricao: 'Bluetooth',
        quantidade: 4,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i26',
        viagemId: 'v7',
        nome: 'TV',
        descricao: '50 polegadas',
        quantidade: 2,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i27',
        viagemId: 'v7',
        nome: 'Ar',
        descricao: 'Ar condicionado',
        quantidade: 1,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i28',
        viagemId: 'v7',
        nome: 'Ventilador',
        descricao: 'Ventilador mesa',
        quantidade: 3,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i29',
        viagemId: 'v8',
        nome: 'Geladeira',
        descricao: 'Duplex',
        quantidade: 1,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i30',
        viagemId: 'v8',
        nome: 'Microondas',
        descricao: '30 litros',
        quantidade: 2,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i31',
        viagemId: 'v8',
        nome: 'Fogão',
        descricao: '4 bocas',
        quantidade: 1,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i32',
        viagemId: 'v8',
        nome: 'Liquidificador',
        descricao: 'Inox',
        quantidade: 4,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i33',
        viagemId: 'v9',
        nome: 'Cafeteira',
        descricao: 'Elétrica',
        quantidade: 3,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i34',
        viagemId: 'v9',
        nome: 'Torradeira',
        descricao: 'Elétrica',
        quantidade: 2,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i35',
        viagemId: 'v9',
        nome: 'Panela',
        descricao: 'Antiaderente',
        quantidade: 10,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i36',
        viagemId: 'v9',
        nome: 'Prato',
        descricao: 'Conjunto',
        quantidade: 12,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i37',
        viagemId: 'v10',
        nome: 'Copo',
        descricao:
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
        quantidade: 20,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i38',
        viagemId: 'v10',
        nome: 'Talher',
        descricao: 'Inox',
        quantidade: 15,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i39',
        viagemId: 'v10',
        nome: 'Sofá',
        descricao: '3 lugares',
        quantidade: 1,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i40',
        viagemId: 'v10',
        nome: 'Tapete',
        descricao: 'Sala',
        quantidade: 2,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i41',
        viagemId: 'v11',
        nome: 'Luminária',
        descricao: 'LED',
        quantidade: 6,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i42',
        viagemId: 'v11',
        nome: 'Quadro',
        descricao: 'Decorativo',
        quantidade: 5,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i43',
        viagemId: 'v11',
        nome: 'Armário',
        descricao: 'Aço',
        quantidade: 2,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i44',
        viagemId: 'v11',
        nome: 'Estante',
        descricao: 'Madeira',
        quantidade: 3,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i45',
        viagemId: 'v12',
        nome: 'Livro',
        descricao: 'TypeScript',
        quantidade: 14,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i46',
        viagemId: 'v12',
        nome: 'Revista',
        descricao: 'Tecnologia',
        quantidade: 25,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i47',
        viagemId: 'v12',
        nome: 'Agenda',
        descricao: 'Executiva',
        quantidade: 7,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i48',
        viagemId: 'v12',
        nome: 'Caneta',
        descricao: 'Azul',
        quantidade: 50,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i49',
        viagemId: 'v13',
        nome: 'Lápis',
        descricao: 'HB',
        quantidade: 40,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i50',
        viagemId: 'v13',
        nome: 'Borracha',
        descricao: 'Branca',
        quantidade: 18,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i51',
        viagemId: 'v13',
        nome: 'Mochila',
        descricao: 'Notebook',
        quantidade: 6,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i52',
        viagemId: 'v13',
        nome: 'Maleta',
        descricao: 'Executiva',
        quantidade: 3,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i53',
        viagemId: 'v14',
        nome: 'Relógio',
        descricao: 'Digital',
        quantidade: 4,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i54',
        viagemId: 'v14',
        nome: 'Óculos',
        descricao: 'Proteção',
        quantidade: 8,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i55',
        viagemId: 'v14',
        nome: 'Capacete',
        descricao: 'Segurança',
        quantidade: 5,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i56',
        viagemId: 'v14',
        nome: 'Luva',
        descricao: 'Proteção',
        quantidade: 16,
        movimentacao: Movimentacao.COLETA
    },

    {
        id: 'i57',
        viagemId: 'v15',
        nome: 'Botina',
        descricao: 'Couro',
        quantidade: 7,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i58',
        viagemId: 'v15',
        nome: 'Colete',
        descricao: 'Refletivo',
        quantidade: 9,
        movimentacao: Movimentacao.COLETA
    },
    {
        id: 'i59',
        viagemId: 'v15',
        nome: 'Lanterna',
        descricao: 'Recarregável',
        quantidade: 5,
        movimentacao: Movimentacao.ENTREGA
    },
    {
        id: 'i60',
        viagemId: 'v15',
        nome: 'Extensão',
        descricao: '10 metros',
        quantidade: 4,
        movimentacao: Movimentacao.COLETA
    }
])
