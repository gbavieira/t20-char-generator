/**
 * Hardcoded T20 deities data for Arton.
 * There are 20 gods in Arton. Devotion is optional.
 * Clerics, druids and paladins are automatically devotees.
 *
 * Source: Tormenta20 Livro Básico, Capítulo 1.
 *
 * @typedef {object} T20Deity
 * @property {string} id - Unique identifier
 * @property {string} name - Display name
 * @property {string} symbol - Sacred symbol description
 * @property {'positiva'|'negativa'|'escolha'} energia - Channeled energy type
 * @property {string} armaPreferida - Preferred weapon name
 * @property {string} poder - Conceded power name
 * @property {string[]} devotos - Allowed devotee types (classes/races)
 */

/** @type {T20Deity[]} */
export const DEUSES = [
  {
    id: 'aylda',
    name: 'Aylda',
    symbol: 'Coração com asas',
    energia: 'positiva',
    armaPreferida: 'Adaga',
    poder: 'Presença Encantadora',
    devotos: ['Qualquer']
  },
  {
    id: 'aharadak',
    name: 'Aharadak',
    symbol: 'Olho vermelho',
    energia: 'negativa',
    armaPreferida: 'Machado grande',
    poder: 'Toque Destrutivo',
    devotos: ['Qualquer']
  },
  {
    id: 'azgher',
    name: 'Azgher',
    symbol: 'Sol radiante',
    energia: 'positiva',
    armaPreferida: 'Lança',
    poder: 'Luz Divina',
    devotos: ['Qualquer']
  },
  {
    id: 'deheon',
    name: 'Deheon',
    symbol: 'Punho fechado',
    energia: 'negativa',
    armaPreferida: 'Espada longa',
    poder: 'Dominação',
    devotos: ['Qualquer']
  },
  {
    id: 'goltnir',
    name: 'Goltnir',
    symbol: 'Martelo sobre pedra',
    energia: 'positiva',
    armaPreferida: 'Martelo de guerra',
    poder: 'Fortaleza da Pedra',
    devotos: ['Qualquer']
  },
  {
    id: 'hynna',
    name: 'Hynna',
    symbol: 'Folha de árvore',
    energia: 'positiva',
    armaPreferida: 'Arco longo',
    poder: 'Voz da Natureza',
    devotos: ['Qualquer']
  },
  {
    id: 'keenn',
    name: 'Keenn',
    symbol: 'Máscara sorridente',
    energia: 'negativa',
    armaPreferida: 'Adaga',
    poder: 'Mãos Ágeis',
    devotos: ['Qualquer']
  },
  {
    id: 'khalvari',
    name: 'Khalvari',
    symbol: 'Crânio com asas negras',
    energia: 'negativa',
    armaPreferida: 'Foice',
    poder: 'Toque da Morte',
    devotos: ['Qualquer']
  },
  {
    id: 'khalmyr',
    name: 'Khalmyr',
    symbol: 'Balança dourada',
    energia: 'positiva',
    armaPreferida: 'Espada longa',
    poder: 'Julgamento Divino',
    devotos: ['Qualquer']
  },
  {
    id: 'lena',
    name: 'Lena',
    symbol: 'Mão com flor',
    energia: 'positiva',
    armaPreferida: 'Bordão',
    poder: 'Cura Abençoada',
    devotos: ['Qualquer']
  },
  {
    id: 'lin-wu',
    name: 'Lin-Wu',
    symbol: 'Livro aberto',
    energia: 'escolha',
    armaPreferida: 'Bastão',
    poder: 'Sabedoria Ancestral',
    devotos: ['Qualquer']
  },
  {
    id: 'marah',
    name: 'Marah',
    symbol: 'Onda do mar',
    energia: 'positiva',
    armaPreferida: 'Tridente',
    poder: 'Controle das Águas',
    devotos: ['Qualquer']
  },
  {
    id: 'megalokk',
    name: 'Megalokk',
    symbol: 'Mandíbula aberta',
    energia: 'negativa',
    armaPreferida: 'Clava',
    poder: 'Fúria Selvagem',
    devotos: ['Qualquer']
  },
  {
    id: 'nimb',
    name: 'Nimb',
    symbol: 'Dado de seis faces',
    energia: 'escolha',
    armaPreferida: 'Nenhuma preferida',
    poder: 'Toque do Caos',
    devotos: ['Qualquer']
  },
  {
    id: 'oceano',
    name: 'Oceano',
    symbol: 'Espiral azul',
    energia: 'escolha',
    armaPreferida: 'Tridente',
    poder: 'Alma do Mar',
    devotos: ['Qualquer']
  },
  {
    id: 'ragnar',
    name: 'Ragnar',
    symbol: 'Machado cruzado com espada',
    energia: 'positiva',
    armaPreferida: 'Machado de batalha',
    poder: 'Fúria de Batalha',
    devotos: ['Qualquer']
  },
  {
    id: 'roy',
    name: 'Roy',
    symbol: 'Estrada sinuosa',
    energia: 'positiva',
    armaPreferida: 'Bordão',
    poder: 'Pés Velozes',
    devotos: ['Qualquer']
  },
  {
    id: 'sszzaas',
    name: 'Sszzaas',
    symbol: 'Serpente enrolada',
    energia: 'negativa',
    armaPreferida: 'Rapieira',
    poder: 'Veneno da Traição',
    devotos: ['Qualquer']
  },
  {
    id: 'tanna-toh',
    name: 'Tanna-Toh',
    symbol: 'Pergaminho com pena',
    energia: 'positiva',
    armaPreferida: 'Espada curta',
    poder: 'Conhecimento Divino',
    devotos: ['Qualquer']
  },
  {
    id: 'wynna',
    name: 'Wynna',
    symbol: 'Estrela de cinco pontas',
    energia: 'escolha',
    armaPreferida: 'Cajado',
    poder: 'Amplificação Arcana',
    devotos: ['Qualquer']
  }
];
