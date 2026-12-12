import { element, text } from './ui.js';

const endpoint = 'https://classements-fulham-bilingual.ratedbear19.chatgpt.site/api/competition';
const codes = /^(MS|GS|CP|CE1|CE2|CM1|CM2)[AB]$/;
const names = /^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} .'’\-‐‑]*$/u;
const display = {
  fr: {
    title: 'Compétition', code: 'Code de ta classe', player: 'Ton prénom',
    privacy: 'Les élèves voient un numéro de joueur dans le classement. Ton prénom est visible par l’enseignant.',
    start: 'Commencer', close: 'Fermer', cancel: 'Annuler', quit: 'Quitter la compétition',
    leaderboard: 'Classement de la classe', none: 'Aucun score pour cette classe dans ce jeu.',
    invalidCode: 'Vérifie le code de ta classe, par exemple CM2A.',
    invalidName: 'Entre ton prénom avec des lettres, des espaces ou un trait d’union.',
    offline: 'Le classement est momentanément indisponible.', loading: 'Chargement…',
    saved: alias => 'Score enregistré · Ton numéro de joueur est ' + alias,
    saving: 'Enregistrement du score…', retry: 'Réessayer l’enregistrement',
  },
  en: {
    title: 'Competition', code: 'Your class code', player: 'Your first name',
    privacy: 'Pupils see a player number on the leaderboard. Your teacher can see your first name.',
    start: 'Start', close: 'Close', cancel: 'Cancel', quit: 'Leave competition',
    leaderboard: 'Class leaderboard', none: 'No scores for this class in this game yet.',
    invalidCode: 'Check your class code, for example CM2A.',
    invalidName: 'Enter your first name using letters, spaces or a hyphen.',
    offline: 'The leaderboard is temporarily unavailable.', loading: 'Loading…',
    saved: alias => 'Score saved · Your player number is ' + alias,
    saving: 'Saving your score…', retry: 'Retry saving',
  },
};

function button(handler, primary = false) {
  const node = element('button', primary ? 'button button-primary' : 'plain-button');
  node.type = 'button';
  node.addEventListener('click', handler);
  return node;
}

async function request(payload) {
  const result = await fetch(endpoint, {
    method: 'POST', credentials: 'omit', body: JSON.stringify(payload),
    signal: AbortSignal.timeout(9000),
  });
  if (!result.ok) throw new Error('Competition service unavailable');
  return result.json();
}

async function playerId(code, name) {
  const input = new TextEncoder().encode(code + '|' + name.toLocaleLowerCase());
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', input));
  const key = 'fb-player-' + [...digest].map(byte => byte.toString(16).padStart(2, '0')).join('');
  const id = crypto.randomUUID();
  try {
    const existing = localStorage.getItem(key);
    if (existing) return existing;
    localStorage.setItem(key, id);
  } catch {}
  return id;
}

export function createCompetition(mount, { language, board, start, quit }) {
  const labels = () => display[language()];
  const panel = element('div', 'competition-bar');
  const dialog = element('dialog', 'competition-dialog');
  const form = element('form', 'competition-form');
  const formTitle = element('h2');
  const codeLabel = element('span');
  const nameLabel = element('span');
  const codeField = element('input');
  codeField.required = true;
  codeField.maxLength = 4;
  codeField.placeholder = 'CM2A';
  codeField.autocapitalize = 'characters';
  codeField.autocomplete = 'off';
  const nameField = element('input');
  nameField.required = true;
  nameField.maxLength = 32;
  nameField.autocomplete = 'off';
  const field = (label, input) => {
    const wrapper = element('label');
    wrapper.append(label, input);
    return wrapper;
  };
  const error = element('p', 'competition-message');
  error.setAttribute('role', 'status');
  const privacy = element('p', 'competition-privacy');
  const launch = button(() => {});
  launch.type = 'submit';
  launch.className = 'button button-primary';
  const cancel = button(() => dialog.close());
  const formActions = element('div', 'competition-bar');
  formActions.append(launch, cancel);
  form.append(formTitle, field(codeLabel, codeField), field(nameLabel, nameField), privacy, error, formActions);
  const rankings = element('section', 'competition-rankings');
  const rankTitle = element('h2');
  const entries = element('ol');
  const rankMessage = element('p');
  rankMessage.setAttribute('role', 'status');
  const close = button(() => dialog.close());
  rankings.append(rankTitle, rankMessage, entries, close);
  dialog.append(form, rankings);
  const status = element('span', 'competition-message');
  status.setAttribute('role', 'status');
  const enter = button(() => {
    form.hidden = false;
    rankings.hidden = true;
    message = '';
    nameField.value = '';
    refresh();
    dialog.showModal();
    codeField.focus();
  });
  const rank = button(openRanks);
  const leaveButton = button(() => {
    leave();
    quit?.();
    enter.focus();
  });
  const retry = button(() => complete(pending));
  panel.append(enter, rank, leaveButton, retry, status);
  mount.append(panel, dialog);

  let session;
  let pending;
  let saved;
  let saving = false;
  let message = '';
  let rankState = '';
  let ranked = [];

  function refresh() {
    const copy = labels();
    text(enter, copy.title);
    text(rank, copy.leaderboard);
    text(leaveButton, copy.quit);
    text(retry, copy.retry);
    text(status, session ? session.code + (saved ? ' · ' + copy.saved(saved) :
      saving ? ' · ' + copy.saving : pending ? ' · ' + copy.offline : '') : '');
    enter.hidden = Boolean(session);
    rank.hidden = leaveButton.hidden = !session;
    retry.hidden = !pending || saving;
    text(formTitle, copy.title);
    text(codeLabel, copy.code);
    text(nameLabel, copy.player);
    text(privacy, copy.privacy);
    text(launch, copy.start);
    text(cancel, copy.cancel);
    text(error, copy[message] || '');
    text(close, copy.close);
    text(rankTitle, copy.leaderboard + (session ? ' · ' + session.code : ''));
    text(rankMessage, copy[rankState] || '');
    entries.replaceChildren(...ranked.map(entry => {
      const row = element('li');
      row.append(element('span', '', entry.alias), element('strong', '', entry.score + ' pts'));
      return row;
    }));
  }

  function leave() {
    session = pending = saved = null;
    saving = false;
    refresh();
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const code = codeField.value.trim().toUpperCase();
    const player = nameField.value.normalize('NFC').trim();
    message = !codes.test(code) ? 'invalidCode' : !names.test(player) ? 'invalidName' : 'loading';
    refresh();
    if (message !== 'loading') return;
    launch.disabled = true;
    try {
      const selection = board();
      await request({ action: 'list', code, board: selection });
      const id = await playerId(code, player);
      if (!dialog.open || form.hidden) return;
      session = { code, player, board: selection, id };
      dialog.close();
      refresh();
      start();
    } catch {
      message = 'offline';
      refresh();
    } finally { launch.disabled = false; }
  });

  async function openRanks() {
    const current = session;
    form.hidden = true;
    rankings.hidden = false;
    rankState = 'loading';
    ranked = [];
    refresh();
    dialog.showModal();
    try {
      const data = await request({ action: 'list', code: current.code, board: current.board });
      ranked = data.scores;
      rankState = ranked.length ? '' : 'none';
    } catch { rankState = 'offline'; }
    refresh();
  }

  async function complete(result) {
    if (!session || saving || !result) return;
    const current = session;
    pending = result;
    saved = null;
    saving = true;
    refresh();
    try {
      const data = await request({ ...result, ...current, action: 'score' });
      if (session !== current) return;
      saved = data.ownAlias;
      pending = null;
    } catch {}
    finally {
      if (session === current) {
        saving = false;
        refresh();
      }
    }
  }

  refresh();
  return { get active() { return Boolean(session); }, complete, leave, refresh, setEntryVisible(visible) {
    mount.hidden = !visible;
  } };
}
