/**
 * Hardcoded T20 character origins data.
 * Each origin has an id, name, starting items, selectable benefits (perícias/poderes),
 * and a unique power that can be chosen as one of the two benefits.
 *
 * Source: Tormenta20 Livro Básico, Capítulo 1.
 *
 * @typedef {object} T20Benefit
 * @property {'pericia'|'poder'} type - Whether this is a skill or power benefit
 * @property {string} name - Benefit name
 * @property {boolean} [unique] - True if this is the origin's unique power
 *
 * @typedef {object} T20Origin
 * @property {string} id - Unique identifier
 * @property {string} name - Display name
 * @property {string[]} items - Starting item names
 * @property {T20Benefit[]} benefits - Selectable benefit options (pick 2)
 */

/** @type {T20Origin[]} */
export const ORIGENS = [
  {
    id: 'personalizada',
    name: 'Personalizada',
    items: [],
    benefits: [
      { type: 'pericia', name: 'Acrobacia' },
      { type: 'pericia', name: 'Adestramento' },
      { type: 'pericia', name: 'Atletismo' },
      { type: 'pericia', name: 'Atuação' },
      { type: 'pericia', name: 'Cavalgar' },
      { type: 'pericia', name: 'Conhecimento' },
      { type: 'pericia', name: 'Cura' },
      { type: 'pericia', name: 'Diplomacia' },
      { type: 'pericia', name: 'Enganação' },
      { type: 'pericia', name: 'Fortitude' },
      { type: 'pericia', name: 'Furtividade' },
      { type: 'pericia', name: 'Guerra' },
      { type: 'pericia', name: 'Iniciativa' },
      { type: 'pericia', name: 'Intimidação' },
      { type: 'pericia', name: 'Intuição' },
      { type: 'pericia', name: 'Investigação' },
      { type: 'pericia', name: 'Jogatina' },
      { type: 'pericia', name: 'Ladinagem' },
      { type: 'pericia', name: 'Luta' },
      { type: 'pericia', name: 'Misticismo' },
      { type: 'pericia', name: 'Nobreza' },
      { type: 'pericia', name: 'Ofício' },
      { type: 'pericia', name: 'Percepção' },
      { type: 'pericia', name: 'Pilotagem' },
      { type: 'pericia', name: 'Pontaria' },
      { type: 'pericia', name: 'Reflexos' },
      { type: 'pericia', name: 'Religião' },
      { type: 'pericia', name: 'Sobrevivência' },
      { type: 'pericia', name: 'Vontade' }
    ]
  },
  {
    id: 'aristocrata',
    name: 'Aristocrata',
    items: ['Roupa fina', '5 TO'],
    benefits: [
      { type: 'pericia', name: 'Diplomacia' },
      { type: 'pericia', name: 'Nobreza' },
      { type: 'pericia', name: 'Enganação' },
      { type: 'pericia', name: 'Intuição' },
      { type: 'poder', name: 'Nascido para o Comando', unique: true }
    ]
  },
  {
    id: 'artesao',
    name: 'Artesão',
    items: ['Ferramentas de artesão', '2 TO'],
    benefits: [
      { type: 'pericia', name: 'Ofício' },
      { type: 'pericia', name: 'Investigação' },
      { type: 'pericia', name: 'Atletismo' },
      { type: 'pericia', name: 'Diplomacia' },
      { type: 'poder', name: 'Mestre Artesão', unique: true }
    ]
  },
  {
    id: 'assistente-de-mago',
    name: 'Assistente de Mago',
    items: ['Componentes mágicos', 'Caderno de anotações'],
    benefits: [
      { type: 'pericia', name: 'Misticismo' },
      { type: 'pericia', name: 'Conhecimento' },
      { type: 'pericia', name: 'Investigação' },
      { type: 'pericia', name: 'Vontade' },
      { type: 'poder', name: 'Magia Adicional', unique: true }
    ]
  },
  {
    id: 'batedor',
    name: 'Batedor',
    items: ['Capa', 'Ração de viagem (5 dias)'],
    benefits: [
      { type: 'pericia', name: 'Percepção' },
      { type: 'pericia', name: 'Furtividade' },
      { type: 'pericia', name: 'Sobrevivência' },
      { type: 'pericia', name: 'Reflexos' },
      { type: 'poder', name: 'Sentido Aguçado', unique: true }
    ]
  },
  {
    id: 'capanga',
    name: 'Capanga',
    items: ['Jogo de dados', '3 TO'],
    benefits: [
      { type: 'pericia', name: 'Luta' },
      { type: 'pericia', name: 'Intimidação' },
      { type: 'pericia', name: 'Fortitude' },
      { type: 'pericia', name: 'Atletismo' },
      { type: 'poder', name: 'Valentão', unique: true }
    ]
  },
  {
    id: 'charlatan',
    name: 'Charlatão',
    items: ['Fantasias', 'Ferramentas de falsificação'],
    benefits: [
      { type: 'pericia', name: 'Enganação' },
      { type: 'pericia', name: 'Atuação' },
      { type: 'pericia', name: 'Intuição' },
      { type: 'pericia', name: 'Diplomacia' },
      { type: 'poder', name: 'Mentiroso Convincente', unique: true }
    ]
  },
  {
    id: 'criminoso',
    name: 'Criminoso',
    items: ['Pé de cabra', 'Ferramentas de ladrão'],
    benefits: [
      { type: 'pericia', name: 'Ladinagem' },
      { type: 'pericia', name: 'Furtividade' },
      { type: 'pericia', name: 'Enganação' },
      { type: 'pericia', name: 'Atletismo' },
      { type: 'poder', name: 'Contatos no Submundo', unique: true }
    ]
  },
  {
    id: 'eremita',
    name: 'Eremita',
    items: ['Barraca', 'Maleta de medicamentos'],
    benefits: [
      { type: 'pericia', name: 'Religião' },
      { type: 'pericia', name: 'Sobrevivência' },
      { type: 'pericia', name: 'Cura' },
      { type: 'pericia', name: 'Vontade' },
      { type: 'poder', name: 'Busca Interior', unique: true }
    ]
  },
  {
    id: 'escravo',
    name: 'Escravo',
    items: ['Roupa simples', 'Ferramenta simples'],
    benefits: [
      { type: 'pericia', name: 'Atletismo' },
      { type: 'pericia', name: 'Fortitude' },
      { type: 'pericia', name: 'Sobrevivência' },
      { type: 'pericia', name: 'Vontade' },
      { type: 'poder', name: 'Vontade de Ferro', unique: true }
    ]
  },
  {
    id: 'estudioso',
    name: 'Estudioso',
    items: ['Livro de conhecimento', 'Pergaminhos e tinta'],
    benefits: [
      { type: 'pericia', name: 'Conhecimento' },
      { type: 'pericia', name: 'Investigação' },
      { type: 'pericia', name: 'Misticismo' },
      { type: 'pericia', name: 'Nobreza' },
      { type: 'poder', name: 'Estudioso', unique: true }
    ]
  },
  {
    id: 'forasteiro',
    name: 'Forasteiro',
    items: ['Mapa regional', 'Ração de viagem (10 dias)'],
    benefits: [
      { type: 'pericia', name: 'Sobrevivência' },
      { type: 'pericia', name: 'Percepção' },
      { type: 'pericia', name: 'Atletismo' },
      { type: 'pericia', name: 'Cavalgar' },
      { type: 'poder', name: 'Adaptação', unique: true }
    ]
  },
  {
    id: 'heroi-do-povo',
    name: 'Herói do Povo',
    items: ['Ferramentas de trabalho', 'Carta de recomendação'],
    benefits: [
      { type: 'pericia', name: 'Atletismo' },
      { type: 'pericia', name: 'Luta' },
      { type: 'pericia', name: 'Diplomacia' },
      { type: 'pericia', name: 'Sobrevivência' },
      { type: 'poder', name: 'Protetor do Povo', unique: true }
    ]
  },
  {
    id: 'mercenario',
    name: 'Mercenário',
    items: ['Insígnia de mercenário', '10 TO'],
    benefits: [
      { type: 'pericia', name: 'Luta' },
      { type: 'pericia', name: 'Pontaria' },
      { type: 'pericia', name: 'Intimidação' },
      { type: 'pericia', name: 'Guerra' },
      { type: 'poder', name: 'Veterano de Guerra', unique: true }
    ]
  },
  {
    id: 'nobre',
    name: 'Nobre',
    items: ['Anel de sinete', 'Conjunto de roupas finas'],
    benefits: [
      { type: 'pericia', name: 'Nobreza' },
      { type: 'pericia', name: 'Diplomacia' },
      { type: 'pericia', name: 'Enganação' },
      { type: 'pericia', name: 'Intuição' },
      { type: 'poder', name: 'Posição Social', unique: true }
    ]
  },
  {
    id: 'peregrino',
    name: 'Peregrino',
    items: ['Estandarte sagrado', 'Livro de orações'],
    benefits: [
      { type: 'pericia', name: 'Religião' },
      { type: 'pericia', name: 'Vontade' },
      { type: 'pericia', name: 'Sobrevivência' },
      { type: 'pericia', name: 'Diplomacia' },
      { type: 'poder', name: 'Fé Inabalável', unique: true }
    ]
  },
  {
    id: 'saltimbanco',
    name: 'Saltimbanco',
    items: ['Instrumento musical', 'Fantasia de palco'],
    benefits: [
      { type: 'pericia', name: 'Atuação' },
      { type: 'pericia', name: 'Acrobacia' },
      { type: 'pericia', name: 'Enganação' },
      { type: 'pericia', name: 'Intuição' },
      { type: 'poder', name: 'Estrela do Espetáculo', unique: true }
    ]
  }
];
