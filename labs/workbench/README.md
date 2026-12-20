# Atelier technique DOMSKY
40 modules autonomes associés aux 40 projets initiaux du portfolio. Les traitements opèrent sur des entrées JSON fournies localement ; les exemples sont fictifs. Ils ne déploient ni ne remplacent Wazuh, TheHive, VMware, AWS, GLPI ou un autre produit. Pas de requête réseau ni de dépendance tierce dans leur logique.
 
## Exécuter
Ouvrir la page hébergée `labs/workbench/index.html`, choisir un module, modifier le JSON, exécuter et exporter le résultat localement. Ne pas utiliser de données sensibles.
 
## Tests
Depuis la racine du dépôt, Node.js 18+ :
```sh
node labs/workbench/test.mjs
node labs/workbench/test.mjs > reproduced.json
cmp labs/workbench/results.json reproduced.json
```
40 exemples attendus testés, contrôles de déterminisme et non-mutation de chaque entrée, huit contrôles supplémentaires (limites, rejet et entrée alternative). Ces tests n’établissent pas une validation des logiciels d’entreprise ni une aptitude opérationnelle générale. Les modèles sont volontairement limités ; vérifier les hypothèses, les entrées et les résultats avant tout usage réel.
