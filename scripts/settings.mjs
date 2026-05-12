import { MODULE } from './constants.mjs';

const { BooleanField, StringField } = foundry.data.fields;

/**
 * Registers all module settings with FoundryVTT.
 * Call once inside the `init` hook.
 *
 * @returns {void}
 */
export function registerSettings() {
  game.settings.register(MODULE.ID, 'enable', {
    name: 't20cg.settings.enable.name',
    hint: 't20cg.settings.enable.hint',
    type: new BooleanField({ initial: true }),
    scope: 'world',
    config: true,
    requiresReload: true
  });

  game.settings.register(MODULE.ID, 'enableNavigationButtons', {
    name: 't20cg.settings.nav-buttons.name',
    hint: 't20cg.settings.nav-buttons.hint',
    type: new BooleanField({ initial: true }),
    scope: 'world',
    config: true
  });

  game.settings.register(MODULE.ID, 'loggingLevel', {
    name: 't20cg.settings.logger.name',
    hint: 't20cg.settings.logger.hint',
    scope: 'client',
    config: true,
    type: new StringField({
      initial: '2',
      choices: {
        0: 't20cg.settings.logger.off',
        1: 't20cg.settings.logger.errors',
        2: 't20cg.settings.logger.warnings',
        3: 't20cg.settings.logger.verbose'
      }
    })
  });
}
