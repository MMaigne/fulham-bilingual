export function parisCopy(language, bridges) {
  if (language === 'fr') {
    const subject = bridges ? 'ponts' : 'monuments';
    return {
      level: 'CM1–CM2 · Géographie',
      title: bridges ? 'Ponts de Paris' : 'Monuments de Paris',
      instructions: 'Ouvre le moins de cases possible, puis associe la photo au bon nom. Une erreur remet la série et le score à zéro.',
      question: bridges ? 'Quel est ce pont ?' : 'Quel est ce monument ?',
      streak: 'Bonnes réponses de suite',
      ready: 'Choisis le nom qui correspond à la photo.',
      unavailable: 'Cette photo n’a pas pu se charger. Tu peux passer à une autre photo.',
      correct: name => 'Bravo ! ' + name,
      wrong: name => 'C’était ' + name + '.',
      solved: (tiles, points) => tiles + (tiles === 1 ? ' case ouverte' : ' cases ouvertes') + ' · +' + points + (points === 1 ? ' point' : ' points'),
      complete: count => 'Bravo, tu as reconnu les ' + count + ' ' + subject + ' !',
      reset: 'Tu repars à zéro avec une autre photo.',
      next: 'Photo suivante',
      restart: 'Recommencer avec une autre photo',
      scope: count => count + ' ' + subject + ' à reconnaître',
      scopeDetail: 'Observe les repères que tu pourrais retrouver pendant ton voyage à Paris.',
    };
  }
  const subject = bridges ? 'bridges' : 'landmarks';
  return {
    level: 'Years 5–6 · Geography',
    title: bridges ? 'Bridges of Paris' : 'Landmarks of Paris',
    instructions: 'Open as few tiles as you can, then match the photo to its name. One wrong guess resets your streak and score.',
    question: bridges ? 'Which bridge is this?' : 'Which landmark is this?',
    streak: 'Correct answers in a row',
    ready: 'Choose the name that matches the photo.',
    unavailable: 'This photo could not load. You can move on to another photo.',
    correct: name => 'Well done! ' + name,
    wrong: name => 'It was ' + name + '.',
    solved: (tiles, points) => tiles + (tiles === 1 ? ' tile opened' : ' tiles opened') + ' · +' + points + (points === 1 ? ' point' : ' points'),
    scoringRule: total => 'Open just one tile to earn ' + total + ' points. Each extra tile costs one point. A wrong answer resets your total score to zero.',
    complete: count => 'You recognised all ' + count + ' ' + subject + '!',
    reset: 'Start again from zero with a different photo.',
    next: 'Next photo',
    restart: 'Start again with a different photo',
    scope: count => count + ' ' + subject + ' to recognise',
    scopeDetail: 'Look for details you might recognise on your trip to Paris.',
  };
}
