import { MODULE } from './constants.mjs';
import { registerSettings } from './settings.mjs';
import { DocumentService, log } from './utils/index.mjs';
import { T20CharGenerator } from './app/T20CharGenerator.mjs';
import { T20CG } from './state.mjs';

export { T20CG } from './state.mjs';

Hooks.on('init', () => {
  registerSettings();

  foundry.applications.handlebars.loadTemplates([
    `modules/${MODULE.ID}/templates/tabs/selection.hbs`
  ]);

  log(3, 'Initialized.');
});

Hooks.once('ready', async () => {
  if (!game.settings.get(MODULE.ID, 'enable')) return;

  if (game.system.id !== 'tormenta20') {
    console.warn(`${MODULE.NAME} | This module requires the tormenta20 system.`);
    return;
  }

  await DocumentService.loadAndInitializeDocuments(T20CG);
  log(3, 'Ready. Documents loaded.');
});

Hooks.on('renderActorDirectory', (_app, html) => {
  if (!game.settings.get(MODULE.ID, 'enable')) return;
  if (html.querySelector('.t20cg-button')) return;

  const headerActions = html.querySelector('.header-actions');
  if (!headerActions) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.classList.add('t20cg-button');
  button.setAttribute('data-tooltip', game.i18n.localize('t20cg.actortab-button.hint'));
  button.innerHTML = `<i class="fa-solid fa-dragon"></i> ${game.i18n.localize('t20cg.actortab-button.name')}`;

  button.addEventListener('click', () => {
    if (T20CG.app) {
      T20CG.app.close();
      T20CG.app = null;
    }
    T20CG.app = new T20CharGenerator();
    T20CG.app.render(true);
  });

  headerActions.appendChild(button);
});
