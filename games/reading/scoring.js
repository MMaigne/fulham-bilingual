const wordPattern = /[\p{L}\p{M}\p{N}]+(?:['’\-‑][\p{L}\p{M}\p{N}]+)*/gu;

export function wordsIn(paragraph) {
  return [...paragraph.matchAll(wordPattern)].map(match => ({
    value: match[0],
    offset: match.index,
  }));
}

export function wordsPerMinute(wordsReached, elapsedMilliseconds, errors = 0) {
  const elapsed = Math.min(60_000, Math.max(1000, elapsedMilliseconds));
  return Math.round((wordsReached - errors) * 60_000 / elapsed);
}
