/**
 * Runtime state container for T20 Char Generator.
 * Isolated in its own module to break the circular dependency between
 * index.mjs (entry point) and T20CharGenerator.mjs (app class).
 */
export class T20CG {
  /** @type {object} Compatibility flags for optional modules */
  static COMPAT = {};

  /** @type {object|null} Active T20CharGenerator app instance */
  static app = null;

  /**
   * Selected values for raca, classe, origem and divindade.
   * @type {{ raca: {value:string,id:string,uuid:string}, classe: {value:string,id:string,uuid:string}, origem: string, divindade: string }}
   */
  static SELECTED = {
    raca: { value: '', id: '', uuid: '' },
    classe: { value: '', id: '', uuid: '' },
    origem: '',
    divindade: ''
  };

  /**
   * Ability scores currently set in the wizard form.
   * T20 scale: -5 to 10. Default 0.
   * @type {{ for: number, des: number, con: number, int: number, sab: number, car: number }}
   */
  static selectedScores = { for: 0, des: 0, con: 0, int: 0, sab: 0, car: 0 };

  /**
   * Loaded compendium document groups.
   * @type {{ race: Array, classe: Array }}
   */
  static documents = {};
}
