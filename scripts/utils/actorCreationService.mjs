import { log } from './logger.mjs';

/**
 * Service for creating T20 character Actor documents from wizard form data.
 * @class
 */
export class ActorCreationService {
  /**
   * Main entry point: creates the Actor, embeds race and class items, assigns to player.
   *
   * @param {Event} _event - Form submit event
   * @param {HTMLFormElement} _form - Form element
   * @param {object} formData - Processed form data (formData.object)
   * @returns {Promise<Actor|null>} Created actor or null on failure
   * @static
   */
  static async createCharacter(_event, _form, formData) {
    const data = formData.object;

    if (!data['character-name']?.trim()) {
      ui.notifications.warn(game.i18n.localize('t20cg.errors.name-required'));
      return null;
    }

    const targetUser = game.user.isGM && data['player']
      ? game.users.get(data['player']) ?? game.user
      : game.user;

    log(3, `Creating character for ${targetUser.name}`);
    ui.notifications.info(game.i18n.localize('t20cg.app.creating'));

    const actor = await this.#createActorDocument(data, targetUser);
    if (!actor) return null;

    await this.#embedRaceItem(actor, data);
    await this.#embedClasseItem(actor, data);

    await targetUser.update({ character: actor.id });

    ui.notifications.info(`${actor.name} ${game.i18n.localize('t20cg.app.created')}`);
    log(3, `Actor created: ${actor.id}`);
    return actor;
  }

  /**
   * Creates the base Actor document with attribute values from form.
   *
   * @param {object} data - Raw form data object
   * @param {User} targetUser - User who will own this actor
   * @returns {Promise<Actor|null>} Created actor or null
   * @private
   * @static
   */
  static async #createActorDocument(data, targetUser) {
    try {
      const actorData = {
        name: data['character-name'].trim(),
        type: 'character',
        img: data['character-art'] || 'icons/svg/mystery-man.svg',
        system: {
          atributos: {
            for: { value: Number(data['abilities[for]'] ?? 0) },
            des: { value: Number(data['abilities[des]'] ?? 0) },
            con: { value: Number(data['abilities[con]'] ?? 0) },
            int: { value: Number(data['abilities[int]'] ?? 0) },
            sab: { value: Number(data['abilities[sab]'] ?? 0) },
            car: { value: Number(data['abilities[car]'] ?? 0) }
          }
        },
        ownership: {
          default: CONST.DOCUMENT_OWNERSHIP_LEVELS.NONE,
          [game.user.id]: CONST.DOCUMENT_OWNERSHIP_LEVELS.OWNER,
          [targetUser.id]: CONST.DOCUMENT_OWNERSHIP_LEVELS.OWNER
        }
      };
      return await Actor.create(actorData);
    } catch (err) {
      log(1, 'Failed to create actor:', err);
      ui.notifications.error(game.i18n.localize('t20cg.errors.actor-create-failed'));
      return null;
    }
  }

  /**
   * Embeds the selected race item into the actor.
   *
   * @param {Actor} actor - Target actor
   * @param {object} data - Raw form data
   * @returns {Promise<void>}
   * @private
   * @static
   */
  static async #embedRaceItem(actor, data) {
    const uuid = data['raca']?.match(/\[([^\]]+)\]/)?.[1];
    if (!uuid) return;
    try {
      const doc = await fromUuid(uuid);
      if (doc) await actor.createEmbeddedDocuments('Item', [doc.toObject()]);
    } catch (err) {
      log(2, 'Failed to embed race item:', err);
    }
  }

  /**
   * Embeds the selected class item into the actor.
   *
   * @param {Actor} actor - Target actor
   * @param {object} data - Raw form data
   * @returns {Promise<void>}
   * @private
   * @static
   */
  static async #embedClasseItem(actor, data) {
    const uuid = data['classe']?.match(/\[([^\]]+)\]/)?.[1];
    if (!uuid) return;
    try {
      const doc = await fromUuid(uuid);
      if (doc) await actor.createEmbeddedDocuments('Item', [doc.toObject()]);
    } catch (err) {
      log(2, 'Failed to embed class item:', err);
    }
  }
}
