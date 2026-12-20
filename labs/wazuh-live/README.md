# Projet 01 — SOC Wazuh / intégrité des fichiers
**Statut : kit de test prêt ; installation et remontée des alertes physiques non constatées.**

## Infrastructure
VMware Workstation, Ubuntu Server 24.04 LTS dédié au serveur Wazuh (4 vCPU, 8 Go de RAM, disque 120 Go recommandé pour le quickstart), un poste Windows de lab déjà existant. Réseau privé isolé du SI réel ; accès sortant internet temporaire pour les paquets. Ne pas exposer les interfaces de gestion sur Internet. Faire des snapshots avant changement et garder les identifiants hors du dépôt.

## Étape 1 — installation officielle
Sur la VM Ubuntu dédiée, vérifier l'espace disque et la RAM, puis suivre le [quickstart Wazuh](https://documentation.wazuh.com/current/quickstart.html). Au 20 décembre 2026 la documentation actuelle propose Wazuh 5.0.0. Télécharger le script depuis le domaine officiel, contrôler la provenance et lire les options avant l'exécution administrateur. Ne pas réutiliser les procédures 4.x avec 5.x. Ne jamais déposer la sortie d'installation, qui contient les identifiants, sur GitHub.

Connecter le dashboard via HTTPS sur le réseau de laboratoire, après vérification de l'identité du serveur/certificat. Installer et enrôler l'agent Windows via les instructions du dashboard correspondant à la version du manager. Vérifier que l'agent est actif. Ne pas envoyer de mot de passe, certificat privé, IP publique ou capture non anonymisée.

## Étape 2 — test physique inoffensif
Sur la VM Windows uniquement, ouvrir PowerShell administrateur. Depuis le répertoire du kit :
```powershell
.\probe.ps1 -Prepare
```
Modifier la configuration existante de l'agent (sauvegarde préalable), dans son bloc syscheck intérieur à ossec_config :
```xml
<directories realtime="yes">C:\DOMSKY-FIM</directories>
```
Ne pas activer report_changes. Ne pas remplacer le fichier complet. Redémarrer l'agent, attendre la fin du scan initial (message 6009) et confirmer l'activité de l'agent.
```powershell
Restart-Service -Name WazuhSvc
.\probe.ps1
```
Le script crée, modifie et efface un seul fichier de test au nom aléatoire. Il produit un manifeste local avec horodatages et empreintes. Le collecteur de preuve ne prouve rien tant qu'un export de findings réels n'a pas été obtenu.

## Étape 3 — preuves
Dans le dashboard 5.x, Endpoint security > File Integrity Monitoring > Findings ; rechercher le nom de fichier imprimé par le script. Attendre quelques minutes puis vérifier les trois types de changement sur le même agent et la chronologie. Exporter ou copier les documents JSON des trois findings (tableau JSON, NDJSON ou réponse de recherche avec hits) dans un fichier **privé**, sans le committer. Conserver une capture locale du dashboard filtré, avec les trois lignes et l'état de l'agent. Anonymiser avant publication.
Sur une machine avec Python 3.10+ :
```bash
python verify.py domsky-probe-IDENTIFIANT.json findings-prives.json --out resume-public-a-verifier.json
```
Le résultat matched signifie seulement que les documents fournis correspondent au marqueur, à la séquence et à la fenêtre temporelle. Il ne prouve pas indépendamment leur provenance ni l'identité du poste. Examiner les données sources privées sur le lab ; les fichiers bruts, identifiants, IP, noms de domaines, captures non expurgées et manifestes restent privés. Publier le résumé uniquement après validation humaine.
 
## Tests locaux du vérificateur
```bash
python -m unittest -v test_verify.py
```
Huit tests réussis sur fixtures fictives (aucun service Wazuh n'a été testé ici). Le script PowerShell n'a pas été exécuté dans un Windows physique par l'assistant.

## Retour arrière
Le fichier de test est déjà supprimé à la fin de la séquence. Retirer la ligne ajoutée au syscheck et redémarrer l'agent si le suivi dédié ne doit pas être conservé. Ne jamais effacer les journaux ou fichiers de production. Au besoin restaurer le snapshot de la VM de test.

Références : [FIM PoC](https://documentation.wazuh.com/current/proof-of-concept-guide/poc-file-integrity-monitoring.html), [configuration FIM](https://documentation.wazuh.com/current/user-manual/capabilities/file-integrity/basic-settings.html).
