# FlowPilot – prototype PWA

## Ce que contient cette version
- Interface responsive mobile/ordinateur
- Tableau de bord commercial
- Gestion locale des prospects/clients, statuts, recherche, édition et suppression
- Tâches et relances
- Préférences d'automatisations (interrupteurs de configuration uniquement)
- Assistant de rédaction local (pas de véritable IA connectée)
- Rapports simples
- Export CSV et sauvegarde JSON
- Manifest et service worker pour installation PWA et fonctionnement hors ligne après première visite

## Lancer en local
Il faut servir le dossier via HTTP (pas ouvrir `index.html` directement).
Avec Python installé :
```bash
python -m http.server 8000
```
Puis ouvrir `http://localhost:8000`.

## Installer sur Android
1. Héberger le dossier sur un hébergement HTTPS (par exemple un hébergement statique).
2. Ouvrir l'URL dans Chrome sur Android.
3. Menu ⋮ > Installer l'application (ou Ajouter à l'écran d'accueil).
4. L'application apparaît ensuite comme une icône sur le téléphone.

## Limites importantes
Ceci est un prototype PWA côté navigateur, pas encore un SaaS multi-clients prêt à vendre.
Les données sont stockées dans le navigateur de l'appareil (localStorage) : pas de synchronisation entre appareils, pas de comptes, pas de séparation des entreprises, pas de sauvegardes serveur.
Les automatisations ne déclenchent aucun e-mail réel. L'assistant utilise un modèle de texte local et n'appelle pas un modèle d'IA.
Aucun paiement ni abonnement n'est configuré.

## Étapes indispensables avant commercialisation
1. Backend/API hébergée et base de données multi-tenant.
2. Authentification, vérification e-mail, réinitialisation de mot de passe, rôles et contrôle d'accès.
3. Secrets et clés API conservés côté serveur.
4. Connexion réelle à un fournisseur IA avec limites, journalisation et consentement approprié.
5. Intégration e-mail (domaine authentifié SPF/DKIM/DMARC), gestion des désinscriptions et conformité prospection.
6. Moteur de tâches planifiées et journal d'exécution/reprise sur erreur.
7. Paiement récurrent, factures et gestion de résiliation.
8. RGPD : registre, base légale, minimisation, durée de conservation, droits des personnes, contrats sous-traitants, sécurité, politique de confidentialité et mentions légales.
9. Tests de sécurité, sauvegardes/restauration, monitoring et procédure de support.
10. Conditions générales, tarification, support et tests pilotes avec de vraies entreprises.

Ne saisissez pas de données personnelles réelles ou confidentielles dans cette version de démonstration.
