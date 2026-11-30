# Mise en service du bilan Explore la France

Déployer le script depuis le compte Google Workspace de Fulham Bilingual. Les réponses restent dans un Google Sheet privé de l’école. Le compte qui reçoit les notifications doit avoir accès à ce tableau.

1. Créer un projet Apps Script dans le Drive de l’école qui contient `Code.gs`, `AnswerKey.gs` et le manifeste `appsscript.json`.
2. Dans les propriétés du script, renseigner `BILAN_NOTIFY_EMAIL` avec l’adresse scolaire choisie et `BILAN_ACCESS_CODE` avec un code aléatoire de 16 à 80 caractères parmi les lettres, chiffres, tirets et tirets bas. Garder le code dans les propriétés du script.
3. Exécuter `setupAssessment` sous le compte de l’école et accorder les autorisations du script. Ce premier lancement crée le tableur privé et conserve son identifiant dans `BILAN_SPREADSHEET_ID`. Déployer l’application Web pour qu’elle s’exécute en tant que propriétaire. Pour autoriser les élèves à répondre sans connexion, le déploiement doit accepter les visiteurs anonymes et l’administration Workspace doit autoriser ce réglage. Le code de bilan est contrôlé côté serveur lors de chaque envoi.
4. Renseigner `assessmentEndpoint` dans `games/france/bilan-config.js` avec l’URL HTTPS `/exec` du déploiement. Tester un bilan fictif sans connexion, vérifier la ligne dans le tableur et la réception de la notification avant de diffuser le lien.
5. Donner aux élèves le lien `bilan-france.html#bilan=CODE_DE_LA_CLASSE` en remplaçant le code fictif par celui de la classe. Changer ou retirer le code dans les propriétés du script à la fin de la collecte.

La notification contient un lien privé vers le tableur. La colonne **Notification** garde la date de remise au service de messagerie. Exécuter `retryPendingNotifications` pour renvoyer celles qui n’ont pas abouti. Le serveur protège le tableur des doubles envois du même bilan.

Pour une utilisation en classe, ajouter la propriété privée `BILAN_CLASS_SESSION` au format `CODE|DATE_UTC_ISO`, avec un code aléatoire de huit caractères sans `I`, `O`, `0` ni `1`. Choisir une échéance qui laisse le temps de terminer le bilan. Le code court expire à cette date. Les échecs de code court sont limités à 30 par minute au niveau du déploiement. Conserver `BILAN_ACCESS_CODE` pour les liens existants.

Si les thèmes changent, mettre à jour la clé `AnswerKey.gs`, les dénominateurs du tableau et la version de l’évaluation avant d’utiliser le nouveau questionnaire.
