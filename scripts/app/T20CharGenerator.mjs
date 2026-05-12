import { MODULE } from '../constants.mjs';
import { ActorCreationService, AtributoService, DocumentService, log } from '../utils/index.mjs';
import { T20CG } from '../state.mjs';
import { ORIGENS } from '../data/origens.mjs';
import { DEUSES } from '../data/deuses.mjs';

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

/**
 * Main T20 Char Generator ApplicationV2 wizard.
 * Multi-tab form for guided character creation in the Tormenta20 system.
 *
 * Tab order: start → atributos → raca → classe → origem → divindade → equipamento → biografia → finalizar
 * @extends ApplicationV2
 */
export class T20CharGenerator extends HandlebarsApplicationMixin(ApplicationV2) {
  /** @type {string} Tab group key used across all navigation actions */
  static TAB_GROUP = 't20cg-tabs';

  /** @type {string[]} Default tab display order */
  static TAB_ORDER = ['start', 'atributos', 'raca', 'classe', 'origem', 'divindade', 'equipamento', 'biografia', 'finalizar'];

  /** @type {'pointBuy'|'dice'} Currently selected attribute generation method */
  static abilityMethod = 'pointBuy';

  /** @override */
  static DEFAULT_OPTIONS = {
    id: `${MODULE.ID}-app`,
    tag: 'form',
    form: {
      handler: T20CharGenerator.formHandler,
      closeOnSubmit: true,
      submitOnChange: false
    },
    actions: {
      selectCharacterArt: T20CharGenerator.selectCharacterArt,
      cancelForm: T20CharGenerator.cancelForm,
      previousTab: T20CharGenerator.navigatePreviousTab,
      nextTab: T20CharGenerator.navigateNextTab,
      adjustScore: AtributoService.adjustScore,
      rollStat: T20CharGenerator.rollStat
    },
    classes: ['t20cg-app'],
    position: { height: '850', width: 800 },
    window: {
      contentClasses: ['standard-form'],
      icon: 'fa-solid fa-dragon',
      resizable: false,
      minimizable: true
    }
  };

  /** @override */
  static PARTS = {
    header: { template: `modules/${MODULE.ID}/templates/app-header.hbs`, classes: ['t20cg-app-header'] },
    tabs: { template: `modules/${MODULE.ID}/templates/app-nav.hbs`, classes: ['t20cg-app-nav'] },
    start: { template: `modules/${MODULE.ID}/templates/tab-start.hbs`, classes: ['t20cg-app-tab-content'] },
    atributos: { template: `modules/${MODULE.ID}/templates/tab-atributos.hbs`, classes: ['t20cg-app-tab-content'] },
    raca: { template: `modules/${MODULE.ID}/templates/tabs/selection.hbs`, classes: ['t20cg-app-tab-content'] },
    classe: { template: `modules/${MODULE.ID}/templates/tabs/selection.hbs`, classes: ['t20cg-app-tab-content'] },
    origem: { template: `modules/${MODULE.ID}/templates/tab-origem.hbs`, classes: ['t20cg-app-tab-content'] },
    divindade: { template: `modules/${MODULE.ID}/templates/tab-divindade.hbs`, classes: ['t20cg-app-tab-content'] },
    equipamento: { template: `modules/${MODULE.ID}/templates/tab-equipamento.hbs`, classes: ['t20cg-app-tab-content'] },
    biografia: { template: `modules/${MODULE.ID}/templates/tab-biografia.hbs`, classes: ['t20cg-app-tab-content'] },
    finalizar: { template: `modules/${MODULE.ID}/templates/tab-finalizar.hbs`, classes: ['t20cg-app-tab-content'] },
    footer: { template: `modules/${MODULE.ID}/templates/app-footer.hbs`, classes: ['t20cg-app-footer'] }
  };

  /** @override */
  get title() {
    return `${MODULE.NAME} | ${game.user.name}`;
  }

  /** @override */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    return {
      ...context,
      racaDocs: T20CG.documents?.race ?? [],
      classeDocs: T20CG.documents?.classe ?? [],
      tabs: this._getTabs(T20CharGenerator.TAB_ORDER),
      players: game.users.map((u) => ({ id: u.id, name: u.name }))
    };
  }

  /** @override */
  _preparePartContext(partId, context) {
    if (context.tabs?.[partId]) context.tab = context.tabs[partId];

    const tabOrder = T20CharGenerator.TAB_ORDER;
    const currentTabIndex = tabOrder.indexOf(this.tabGroups[T20CharGenerator.TAB_GROUP]);

    switch (partId) {
      case 'start':
        context.isGM = game.user.isGM;
        break;

      case 'atributos': {
        const method = T20CharGenerator.abilityMethod;
        context.abilityMethod = method;
        context.abilities = AtributoService.buildAtributosContext();
        context.totalPoints = AtributoService.getTotalPoints();
        context.pointsSpent = AtributoService.calculateTotalPointsSpent(T20CG.selectedScores);
        context.remainingPoints = context.totalPoints - context.pointsSpent;
        break;
      }

      case 'raca':
        context.tabName = 'raca';
        context.docs = context.racaDocs;
        context.selectLabelKey = 't20cg.app.raca.select-label';
        context.selectPlaceholderKey = 't20cg.app.raca.select-placeholder';
        context.noneKey = 't20cg.app.raca.none';
        break;

      case 'classe':
        context.tabName = 'classe';
        context.docs = context.classeDocs;
        context.selectLabelKey = 't20cg.app.classe.select-label';
        context.selectPlaceholderKey = 't20cg.app.classe.select-placeholder';
        context.noneKey = 't20cg.app.classe.none';
        break;

      case 'origem': {
        const selectedOrigemId = T20CG.SELECTED.origem;
        const origem = ORIGENS.find((o) => o.id === selectedOrigemId) ?? null;
        context.origens = ORIGENS;
        context.selectedOrigem = origem;
        break;
      }

      case 'divindade': {
        const selectedDeusId = T20CG.SELECTED.divindade;
        const deus = DEUSES.find((d) => d.id === selectedDeusId) ?? null;
        context.deuses = DEUSES;
        context.selectedDeus = deus;
        break;
      }

      case 'equipamento': {
        const origemId = T20CG.SELECTED.origem;
        const origem = ORIGENS.find((o) => o.id === origemId) ?? null;
        context.origemItems = origem?.items ?? [];
        context.origemName = origem?.name ?? '';
        break;
      }

      case 'finalizar': {
        const racaName = T20CG.SELECTED.raca?.value?.split('(')[0]?.trim() ?? '-';
        const classeName = T20CG.SELECTED.classe?.value?.split('(')[0]?.trim() ?? '-';
        const origemId = T20CG.SELECTED.origem;
        const origemName = ORIGENS.find((o) => o.id === origemId)?.name ?? '-';
        const deusId = T20CG.SELECTED.divindade;
        const deusName = deusId
          ? DEUSES.find((d) => d.id === deusId)?.name ?? '-'
          : game.i18n.localize('t20cg.app.divindade.none');
        context.reviewRaca = racaName;
        context.reviewClasse = classeName;
        context.reviewOrigem = origemName;
        context.reviewDeus = deusName;
        context.reviewScores = AtributoService.buildAtributosContext();
        break;
      }

      case 'footer':
        context.navigationButtons = game.settings.get(MODULE.ID, 'enableNavigationButtons');
        context.isFirstTab = currentTabIndex === 0;
        context.isLastTab = currentTabIndex === tabOrder.length - 1;
        context.previousTabName = currentTabIndex > 0
          ? game.i18n.localize(`t20cg.app.tab-names.${tabOrder[currentTabIndex - 1]}`)
          : '';
        context.nextTabName = currentTabIndex < tabOrder.length - 1
          ? game.i18n.localize(`t20cg.app.tab-names.${tabOrder[currentTabIndex + 1]}`)
          : '';
        break;
    }

    return context;
  }

  /** @override */
  _getTabs(parts) {
    const tabGroup = T20CharGenerator.TAB_GROUP;
    if (!this.tabGroups[tabGroup]) this.tabGroups[tabGroup] = 'start';

    const tabConfigs = {
      start: { icon: 'fa-solid fa-play-circle' },
      atributos: { icon: 'fa-solid fa-fist-raised' },
      raca: { icon: 'fa-solid fa-feather-alt' },
      classe: { icon: 'fa-solid fa-chess-rook' },
      origem: { icon: 'fa-solid fa-scroll' },
      divindade: { icon: 'fa-solid fa-place-of-worship' },
      equipamento: { icon: 'fa-solid fa-shield-halved' },
      biografia: { icon: 'fa-solid fa-book-open' },
      finalizar: { icon: 'fa-solid fa-flag-checkered' }
    };

    const nonTabs = ['header', 'tabs', 'footer'];

    return parts.reduce((tabs, partId) => {
      if (nonTabs.includes(partId) || !tabConfigs[partId]) return tabs;
      const config = tabConfigs[partId];
      tabs[partId] = {
        id: partId,
        label: game.i18n.localize(`t20cg.app.tab-names.${partId}`),
        group: tabGroup,
        cssClass: this.tabGroups[tabGroup] === partId ? 'active' : '',
        icon: config.icon
      };
      return tabs;
    }, {});
  }

  /** @override */
  changeTab(tabName, groupName, options = {}) {
    super.changeTab(tabName, groupName, options);
    this.render(false, { parts: ['footer'] });
  }

  /** @override */
  async _onRender(context, options) {
    super._onRender(context, options);
    this.#attachDescriptionListeners();
    this.#attachOrigemListener();
    this.#attachDivindadeListener();
    this.#attachAbilityMethodListener();
  }

  /**
   * Attaches change listeners to raça/classe dropdowns so descriptions load on selection.
   *
   * @returns {void}
   * @private
   */
  #attachDescriptionListeners() {
    for (const tabName of ['raca', 'classe']) {
      const select = this.element.querySelector(`#${tabName}-dropdown`);
      const container = this.element.querySelector(`#${tabName}-description`);
      if (!select || !container) continue;
      select.addEventListener('change', async (e) => {
        const value = e.currentTarget.value;
        const uuid = value.match(/\[([^\]]+)\]/)?.[1];
        if (!uuid) { container.innerHTML = ''; return; }
        if (tabName === 'raca') T20CG.SELECTED.raca = { value, uuid };
        if (tabName === 'classe') T20CG.SELECTED.classe = { value, uuid };
        const html = await DocumentService.getEnrichedDescription(uuid);
        container.innerHTML = html;
      });
    }
  }

  /**
   * Attaches change listener to the origem dropdown to re-render origin and equipment tabs.
   *
   * @returns {void}
   * @private
   */
  #attachOrigemListener() {
    const select = this.element.querySelector('#origem-dropdown');
    if (!select) return;
    select.addEventListener('change', (e) => {
      T20CG.SELECTED.origem = e.currentTarget.value;
      this.render(false, { parts: ['origem', 'equipamento'] });
    });
  }

  /**
   * Attaches change listener to the divindade dropdown.
   *
   * @returns {void}
   * @private
   */
  #attachDivindadeListener() {
    const select = this.element.querySelector('#divindade-dropdown');
    if (!select) return;
    select.addEventListener('change', (e) => {
      T20CG.SELECTED.divindade = e.currentTarget.value;
      this.render(false, { parts: ['divindade'] });
    });
  }

  /**
   * Attaches change listener to ability generation method radio buttons.
   *
   * @returns {void}
   * @private
   */
  #attachAbilityMethodListener() {
    const radios = this.element.querySelectorAll('input[name="ability-method"]');
    for (const radio of radios) {
      radio.addEventListener('change', (e) => {
        T20CharGenerator.abilityMethod = e.currentTarget.value;
        this.render(false, { parts: ['atributos'] });
      });
    }
  }

  /**
   * Opens a FilePicker for selecting character art and writes the path to the input.
   *
   * @param {Event} event - Click event from the select art button
   * @returns {Promise<void>}
   * @static
   */
  static async selectCharacterArt(event) {
    event.preventDefault();
    const input = document.getElementById('character-art-path');
    if (!input) return;
    new FilePicker({
      type: 'image',
      callback: (path) => { input.value = path; }
    }).render(true);
  }

  /**
   * Cancels the form and closes the application.
   *
   * @param {Event} event - Click event
   * @returns {Promise<void>}
   * @static
   */
  static async cancelForm(event) {
    event.preventDefault();
    T20CG.app?.close();
  }

  /**
   * Rolls a single ability score using 4d6-drop-lowest converted to T20 scale.
   *
   * @param {Event} event - Click event
   * @param {HTMLElement} target - Button with data-ability-key
   * @returns {Promise<void>}
   * @static
   */
  static async rollStat(event, target) {
    event.preventDefault();
    const key = target.dataset.abilityKey;
    if (!key || !T20CG.app) return;
    await AtributoService.rollAbilityScore(key, T20CG.app.element);
  }

  /**
   * Navigate to the previous tab.
   *
   * @param {Event} event - Click event
   * @returns {void}
   * @static
   */
  static navigatePreviousTab(event) {
    event.preventDefault();
    const app = T20CG.app;
    if (!app) return;
    const current = app.tabGroups[T20CharGenerator.TAB_GROUP];
    const order = T20CharGenerator.TAB_ORDER;
    const idx = order.indexOf(current);
    if (idx > 0) app.changeTab(order[idx - 1], T20CharGenerator.TAB_GROUP);
  }

  /**
   * Navigate to the next tab.
   *
   * @param {Event} event - Click event
   * @returns {void}
   * @static
   */
  static navigateNextTab(event) {
    event.preventDefault();
    const app = T20CG.app;
    if (!app) return;
    const current = app.tabGroups[T20CharGenerator.TAB_GROUP];
    const order = T20CharGenerator.TAB_ORDER;
    const idx = order.indexOf(current);
    if (idx < order.length - 1) app.changeTab(order[idx + 1], T20CharGenerator.TAB_GROUP);
  }

  /**
   * Handles form submission — delegates to ActorCreationService.
   *
   * @param {Event} event - Submit event
   * @param {HTMLFormElement} form - The form element
   * @param {object} formData - Processed form data
   * @returns {Promise<Actor|null>}
   * @static
   */
  static async formHandler(event, form, formData) {
    return await ActorCreationService.createCharacter(event, form, formData);
  }
}
