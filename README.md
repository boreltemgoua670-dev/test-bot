# GitHub Bot

Un bot GitHub automatisé pour gérer les pull requests, les issues et les discussions.

## Fonctionnalités

- 🤖 **Gestion des Pull Requests** - Commentaires de bienvenue et notifications automatiques
- 📋 **Gestion des Issues** - Reconnaissance automatique et suivi des statuts
- 💬 **Gestion des Discussions** - Engagement communautaire automatisé
- 📊 **Logging** - Journalisation complète des événements
- ✅ **Validation** - Validation des webhooks et des données

## Installation

### Prérequis

- Node.js 18.x ou supérieur
- npm ou yarn
- Une GitHub App configurée

### Étapes

1. Clonez le repository:
```bash
git clone https://github.com/boreltemgoua670-dev/test-bot.git
cd test-bot
```

2. Installez les dépendances:
```bash
npm install
```

3. Configurez les variables d'environnement:
```bash
cp .env.example .env
# Éditer .env avec vos valeurs
```

4. Lancez le bot:
```bash
npm start
```

## Configuration GitHub App

1. Allez sur https://github.com/settings/apps
2. Créez une nouvelle GitHub App
3. Configurez les permissions:
   - Issues: Read & Write
   - Pull Requests: Read & Write
   - Discussions: Read & Write

4. Configurez les webhooks:
   - URL du webhook: `https://votre-domaine.com/webhook`
   - Events: `pull_request`, `issues`, `discussion`

## Structure du Projet

```
test-bot/
├── src/
│   ├── index.js              # Point d'entrée principal
│   ├── handlers/
│   │   ├── pullRequest.js    # Gestion des PR
│   │   ├── issue.js          # Gestion des issues
│   │   └── discussion.js     # Gestion des discussions
│   └── utils/
│       ├── logger.js         # Système de logging
│       └── validators.js     # Fonctions de validation
├── .env.example              # Template des variables d'environnement
├── .gitignore               # Fichiers à ignorer
├── package.json             # Dépendances du projet
└── README.md               # Ce fichier
```

## Scripts

- `npm start` - Lancez le bot
- `npm test` - Exécutez les tests
- `npm run lint` - Vérifiez le linting
- `npm run format` - Formatez le code

## Événements Gérés

### Pull Requests
- `opened` - Nouveau PR créé
- `synchronize` - Nouvelles commits ajoutées
- `closed` - PR fermée/merged

### Issues
- `opened` - Nouvelle issue créée
- `labeled` - Label ajouté
- `closed` - Issue fermée

### Discussions
- `created` - Nouvelle discussion créée
- `answered` - Discussion répondues

## Logging

Les logs sont enregistrés dans:
- `logs/combined.log` - Tous les événements
- `logs/error.log` - Erreurs uniquement

## Variables d'Environnement

```
GITHUB_APP_ID=votre_app_id
GITHUB_PRIVATE_KEY=votre_private_key
GITHUB_WEBHOOK_SECRET=votre_webhook_secret
PORT=3000
NODE_ENV=development
LOG_LEVEL=info
```

## Contribution

Les contributions sont bienvenues! Veuillez:

1. Créer une branche (`git checkout -b feature/ma-fonctionnalite`)
2. Commiter vos changements (`git commit -am 'Ajout de ma fonctionnalité'`)
3. Pusher vers la branche (`git push origin feature/ma-fonctionnalite`)
4. Créer une Pull Request

## Licence

MIT - Voir le fichier LICENSE pour plus de détails.

## Support

Pour les questions ou les problèmes, créez une issue dans ce repository.

---

**Créé par:** Evariste Borel Zeutemfack  
**Date:** 2026-07-20
