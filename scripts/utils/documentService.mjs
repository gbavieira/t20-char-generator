import { log } from './logger.mjs';

/**
 * Service for loading and caching T20 compendium documents.
 * Fetches races from `tormenta20.racas` and classes from `tormenta20.classes`.
 * @class
 */
export class DocumentService {
  /** @type {Map<string, object>} UUID → full document cache */
  static #documentCache = new Map();

  /** @type {Map<string, string>} UUID → enriched description cache */
  static #descriptionCache = new Map();

  /**
   * Returns a cached or freshly loaded document by UUID.
   *
   * @param {string} uuid - Document UUID
   * @returns {Promise<object|null>} Loaded document or null on failure
   * @static
   */
  static async getFullDocument(uuid) {
    if (!uuid) return null;
    if (this.#documentCache.has(uuid)) return this.#documentCache.get(uuid);
    try {
      const doc = await fromUuid(uuid);
      if (doc) this.#documentCache.set(uuid, doc);
      return doc;
    } catch (err) {
      log(1, `getFullDocument failed for ${uuid}:`, err);
      return null;
    }
  }

  /**
   * Returns the enriched HTML description for a document UUID.
   *
   * @param {string} uuid - Document UUID
   * @returns {Promise<string>} Enriched HTML string, empty on failure
   * @static
   */
  static async getEnrichedDescription(uuid) {
    if (!uuid) return '';
    if (this.#descriptionCache.has(uuid)) return this.#descriptionCache.get(uuid);
    try {
      const doc = await this.getFullDocument(uuid);
      if (!doc) return '';
      const raw = doc.system?.description?.value ?? doc.system?.detalhes?.biography?.value ?? '';
      const enriched = await TextEditor.enrichHTML(raw, { async: true, relativeTo: doc });
      this.#descriptionCache.set(uuid, enriched);
      return enriched;
    } catch (err) {
      log(1, `getEnrichedDescription failed for ${uuid}:`, err);
      return '';
    }
  }

  /**
   * Clears all document and description caches.
   *
   * @returns {void}
   * @static
   */
  static clearCaches() {
    this.#documentCache.clear();
    this.#descriptionCache.clear();
  }

  /**
   * Loads races and classes from T20 compendiums and stores them in T20CG.documents.
   * Must be called once during the `ready` hook.
   *
   * @param {object} T20CG - Runtime state container (T20CG class reference)
   * @returns {Promise<void>}
   * @static
   */
  static async loadAndInitializeDocuments(T20CG) {
    if (!T20CG.documents) T20CG.documents = {};
    const [raceResult, classResult] = await Promise.allSettled([
      this.#fetchFromPack('tormenta20.racas', 'race'),
      this.#fetchFromPack('tormenta20.classes', 'classe')
    ]);

    T20CG.documents.race = raceResult.status === 'fulfilled'
      ? this.#groupByFolder(raceResult.value)
      : [];
    T20CG.documents.classe = classResult.status === 'fulfilled'
      ? this.#groupByFolder(classResult.value)
      : [];

    log(3, `Loaded ${T20CG.documents.race.length} race groups, ${T20CG.documents.classe.length} class groups`);
  }

  /**
   * Fetches all index entries from a compendium pack.
   *
   * @param {string} packId - Full compendium ID (e.g. 'tormenta20.racas')
   * @param {string} type - Expected item type filter (e.g. 'race', 'classe')
   * @returns {Promise<Array<{id: string, packId: string, uuid: string, displayName: string, folderName: string|null}>>}
   * @private
   * @static
   */
  static async #fetchFromPack(packId, type) {
    const pack = game.packs.get(packId);
    if (!pack) {
      log(2, `Pack not found: ${packId}`);
      return [];
    }
    const index = await pack.getIndex({ fields: ['name', 'type', 'folder'] });
    return index
      .filter((entry) => !type || entry.type === type)
      .map((entry) => ({
        id: entry._id,
        packId,
        uuid: `Compendium.${packId}.Item.${entry._id}`,
        displayName: entry.name,
        folderName: entry.folder ? pack.folders.get(entry.folder)?.name ?? null : null
      }));
  }

  /**
   * Groups flat document list by folder name.
   * Documents without a folder are placed in a top-level group with folderName null.
   *
   * @param {Array<object>} docs - Flat document array from #fetchFromPack
   * @returns {Array<{folderName: string|null, docs: Array<object>}>}
   * @private
   * @static
   */
  static #groupByFolder(docs) {
    const groups = new Map();
    for (const doc of docs) {
      const key = doc.folderName ?? '__none__';
      if (!groups.has(key)) groups.set(key, { folderName: doc.folderName, docs: [] });
      groups.get(key).docs.push(doc);
    }
    return Array.from(groups.values());
  }
}
