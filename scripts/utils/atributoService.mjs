import { T20CG } from '../state.mjs';
import { log } from './logger.mjs';

/**
 * T20 attribute definitions used throughout the wizard.
 * @type {Array<{key: string, label: string, abbr: string}>}
 */
export const ATRIBUTOS = [
  { key: 'for', label: 'Força', abbr: 'For' },
  { key: 'des', label: 'Destreza', abbr: 'Des' },
  { key: 'con', label: 'Constituição', abbr: 'Con' },
  { key: 'int', label: 'Inteligência', abbr: 'Int' },
  { key: 'sab', label: 'Sabedoria', abbr: 'Sab' },
  { key: 'car', label: 'Carisma', abbr: 'Car' }
];

/**
 * T20 point buy cost per attribute value.
 * Value -1 grants 1 point back (cost -1).
 * Max purchasable without race is 4 (cost 7 pts).
 * @type {Map<number, number>}
 */
const POINT_BUY_COSTS = new Map([
  [-1, -1],
  [0, 0],
  [1, 1],
  [2, 2],
  [3, 4],
  [4, 7]
]);

/** Total points available in T20 point buy. */
const TOTAL_POINTS = 10;

/**
 * Conversion table: 4d6-drop-lowest raw result → T20 attribute value.
 *
 * @param {number} raw - Sum of highest 3 of 4d6 (range 3-18)
 * @returns {number} T20 value (-2 to 4)
 */
function convertRollToT20(raw) {
  if (raw <= 7) return -2;
  if (raw <= 9) return -1;
  if (raw <= 11) return 0;
  if (raw <= 13) return 1;
  if (raw <= 15) return 2;
  if (raw <= 17) return 3;
  return 4;
}

/**
 * Service for T20 attribute management: point buy and dice rolling.
 * @class
 */
export class AtributoService {
  /**
   * Returns total point buy budget.
   *
   * @returns {number} Always 10
   * @static
   */
  static getTotalPoints() {
    return TOTAL_POINTS;
  }

  /**
   * Returns the point buy cost for a given attribute value.
   *
   * @param {number} value - Attribute value (-1 to 4)
   * @returns {number} Point cost (negative means you gain points)
   * @static
   */
  static getPointBuyCost(value) {
    return POINT_BUY_COSTS.get(value) ?? 0;
  }

  /**
   * Calculates total points spent based on current scores.
   *
   * @param {{ for:number, des:number, con:number, int:number, sab:number, car:number }} scores
   * @returns {number} Total points spent
   * @static
   */
  static calculateTotalPointsSpent(scores) {
    return Object.values(scores).reduce((sum, val) => sum + this.getPointBuyCost(val), 0);
  }

  /**
   * Builds the context array for the atributos tab template.
   *
   * @returns {Array<{key:string, label:string, abbr:string, currentScore:number}>}
   * @static
   */
  static buildAtributosContext() {
    return ATRIBUTOS.map((atr) => ({
      ...atr,
      currentScore: T20CG.selectedScores[atr.key] ?? 0
    }));
  }

  /**
   * Handles the adjustScore action triggered by +/- buttons in point buy mode.
   * Updates T20CG.selectedScores and refreshes display elements in-place.
   *
   * @param {Event} event - Click event
   * @param {HTMLElement} target - Button element with data-ability-key and data-adjust
   * @returns {Promise<void>}
   * @static
   */
  static async adjustScore(event, target) {
    event.preventDefault();
    const key = target.dataset.abilityKey;
    const adjust = Number(target.dataset.adjust);
    if (!key || isNaN(adjust)) return;

    const current = T20CG.selectedScores[key] ?? 0;
    const next = current + adjust;

    if (next < -1 || next > 4) return;

    const scores = { ...T20CG.selectedScores, [key]: next };
    const spent = AtributoService.calculateTotalPointsSpent(scores);
    if (spent > TOTAL_POINTS) return;

    T20CG.selectedScores[key] = next;

    const scoreEl = target.closest('.ability-block')?.querySelector('.current-score');
    if (scoreEl) scoreEl.textContent = next;

    const input = target.closest('.ability-block')?.querySelector('input[type="hidden"]');
    if (input) input.value = next;

    const remaining = TOTAL_POINTS - AtributoService.calculateTotalPointsSpent(T20CG.selectedScores);
    const remainingEl = document.getElementById('remaining-points');
    if (remainingEl) remainingEl.textContent = remaining;
  }

  /**
   * Rolls 4d6 drop lowest, converts to T20 scale, and fills the hidden input for a key.
   *
   * @param {string} key - Attribute key (e.g. 'for')
   * @param {HTMLElement} appElement - The wizard's root element
   * @returns {Promise<number>} The T20 value rolled
   * @throws {Error} If roll fails
   * @static
   */
  static async rollAbilityScore(key, appElement) {
    try {
      const roll = await new Roll('4d6dl1').evaluate();
      const t20Value = convertRollToT20(roll.total);
      log(3, `Rolled ${key}: raw=${roll.total} → T20=${t20Value}`);

      T20CG.selectedScores[key] = t20Value;

      const scoreEl = appElement?.querySelector(`#ability-${key}-score`);
      if (scoreEl) scoreEl.textContent = t20Value;

      const input = appElement?.querySelector(`input[name="abilities[${key}]"]`);
      if (input) input.value = t20Value;

      return t20Value;
    } catch (err) {
      log(1, `Roll failed for ${key}:`, err);
      ui.notifications.error('t20cg.app.atributos.roll-failed', { localize: true });
      throw err;
    }
  }
}
