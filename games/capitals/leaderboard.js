import { byId, element, text } from '../../lib/ui.js';

const endpoint = 'https://classements-fulham-bilingual.ratedbear19.chatgpt.site/api/leaderboard';
const labels = {
  fr: {
    title: 'Classement du défi', scoreLink: 'Inscrire mon score', code: 'Code du défi', join: 'Voir le classement',
    refresh: 'Actualiser', position: 'Rang', player: 'Prénom ou pseudo', school: 'École', points: 'Points',
    privacy: 'Ton prénom ou pseudo et ton école seront visibles par les personnes qui ont le code de ce défi.',
    empty: 'Aucun score pour l’instant.', waiting: 'Trouve au moins une capitale pour inscrire ton score.',
    save: points => `Enregistrer ${points} point${points === 1 ? '' : 's'}`,
    request: 'Chargement du classement…', submitted: 'Ton meilleur score est pris en compte.',
    invalid: 'Vérifie le code donné par ton enseignant.', missing: 'Ce code ne correspond plus à un défi ouvert.',
    invalidScore: 'Vérifie ton prénom ou pseudo et ton école, puis réessaie.',
    offline: 'Le classement est momentanément indisponible. Tu peux continuer à jouer.',
  },
  en: {
    title: 'Challenge leaderboard', scoreLink: 'Add my score', code: 'Challenge code', join: 'View leaderboard',
    refresh: 'Refresh', position: 'Rank', player: 'First name or nickname', school: 'School', points: 'Points',
    privacy: 'People with this challenge code will be able to see your first name or nickname and your school.',
    empty: 'No scores yet.', waiting: 'Find at least one capital before adding your score.',
    save: points => `Submit ${points} point${points === 1 ? '' : 's'}`,
    request: 'Loading the leaderboard…', submitted: 'Your best score has been recorded.',
    invalid: 'Check the code your teacher gave you.', missing: 'This code no longer belongs to an open challenge.',
    invalidScore: 'Check your name or nickname and your school, then try again.',
    offline: 'The leaderboard is temporarily unavailable. You can keep playing.',
  },
};

function challengeCode(value) {
  const code = value.toUpperCase().replace(/[- ]/g, '');
  return /^[A-HJ-NP-Z2-9]{12}$/.test(code) ? code : '';
}

async function send(payload) {
  const response = await fetch(endpoint, {
    method: 'POST', credentials: 'omit', cache: 'no-store',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(payload),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

export function mountLeaderboard(getLanguage) {
  const section = byId('leaderboard');
  const joinForm = byId('leader-join');
  const scoreForm = byId('leader-score-form');
  const codeInput = byId('leader-code');
  const playerInput = byId('leader-name');
  const schoolInput = byId('leader-school');
  const table = byId('leader-table');
  const status = byId('leader-status');
  const scoreLink = byId('leader-score-link');
  const t = () => labels[getLanguage()];
  let room = null;
  let candidate = null;
  let pending = false;
  let message = '';

  function updateCopy() {
    for (const [id, value] of Object.entries({
      'leader-title': t().title, 'leader-code-label': t().code, 'leader-join-button': t().join,
      'leader-refresh': t().refresh, 'leader-position': t().position, 'leader-player': t().player,
      'leader-school-column': t().school, 'leader-score-column': t().points, 'leader-name-label': t().player,
      'leader-school-label': t().school, 'leader-privacy': t().privacy, 'leader-empty': t().empty,
      'leader-wait': t().waiting, 'leader-score-link': t().scoreLink,
    })) text(byId(id), value);
    text(status, message ? t()[message] : '');
    byId('leader-room').hidden = !room;
    scoreForm.hidden = !room || !candidate;
    byId('leader-wait').hidden = !room || Boolean(candidate);
    scoreLink.hidden = !candidate;
    text(byId('leader-submit'), candidate ? t().save(candidate.points) : '');
    for (const button of [byId('leader-join-button'), byId('leader-refresh'), byId('leader-submit')]) button.disabled = pending;
  }

  function showRoom() {
    if (!room) return;
    text(byId('leader-room-title'), room.title);
    byId('leader-empty').hidden = Boolean(room.scores.length);
    table.hidden = !room.scores.length;
    table.tBodies[0].replaceChildren(...room.scores.map((score, index) => {
      const row = element('tr');
      row.append(element('td', '', index + 1), element('td', '', score.player),
        element('td', '', score.school), element('td', '', score.points));
      return row;
    }));
  }

  async function request(payload, focusRoom = false) {
    if (pending) return;
    pending = true;
    message = 'request';
    updateCopy();
    let succeeded = false;
    try {
      const result = await send(payload);
      room = { code: payload.code, ...result };
      succeeded = true;
      message = payload.action === 'submit' ? 'submitted' : '';
      showRoom();
    } catch (error) {
      message = { not_found: 'missing', invalid: 'invalid', invalid_score: 'invalidScore' }[error.message] || 'offline';
      if (error.message === 'not_found' && room?.code === payload.code) room = null;
    } finally {
      pending = false;
      updateCopy();
    }
    if (focusRoom && succeeded) byId('leader-room-title').focus();
  }

  function join(focus) {
    const code = challengeCode(codeInput.value);
    if (!code) {
      message = 'invalid';
      updateCopy();
      return;
    }
    if (room?.code !== code) {
      room = null;
      scoreForm.reset();
    }
    void request({ action: 'list', code }, focus);
  }

  joinForm.addEventListener('submit', event => { event.preventDefault(); join(true); });
  byId('leader-refresh').addEventListener('click', () => {
    if (room) void request({ action: 'list', code: room.code });
  });
  scoreForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!room || !candidate) return;
    void request({ action: 'submit', code: room.code, player: playerInput.value, school: schoolInput.value, run: candidate.run });
  });
  scoreLink.addEventListener('click', () => {
    section.scrollIntoView({ block: 'start' });
    (room ? playerInput : codeInput).focus({ preventScroll: true });
  });
  const initial = new URLSearchParams(location.hash.slice(1)).get('defi');
  if (initial && challengeCode(initial)) {
    codeInput.value = initial;
    join(false);
  }
  updateCopy();

  return {
    updateCopy,
    offer(points, run) {
      if (!candidate || points > candidate.points || (points === candidate.points && run.length > candidate.run.length)) {
        candidate = { points, run };
        updateCopy();
      }
    },
  };
}
