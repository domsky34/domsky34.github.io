const projects = [
  {
    "id": 1,
    "category": "SOC",
    "status": "parcours",
    "title": "SIEM Wazuh et Elastic Stack",
    "tags": [
      "Wazuh",
      "Elastic Stack",
      "SIEM"
    ],
    "summary": "Centralisation et analyse des événements de sécurité.",
    "context": "Projet de formation : déploiement d'une solution SIEM et exploitation des journaux.",
    "evidence": "Étude de cas, architecture pédagogique, exemple synthétique et plan de validation. Les preuves du déploiement original restent privées.",
    "caseStudy": "projects/soc-wazuh-elastic.html"
  },
  {
    "id": 2,
    "category": "SOC",
    "status": "parcours",
    "title": "Architecture SOC/SOAR",
    "tags": [
      "Wazuh",
      "SOAR",
      "SOC"
    ],
    "summary": "Organisation de la détection et du traitement des incidents.",
    "context": "Projet de formation : participation aux projets SOC/SOAR.",
    "evidence": "Architecture de référence, responsabilités, routage et critères d’escalade ; validation à compléter.",
    "caseStudy": "projects/soc-soar-architecture.html"
  },
  {
    "id": 3,
    "category": "SOC",
    "status": "parcours",
    "title": "Gestion d'incidents avec TheHive et Cortex",
    "tags": [
      "TheHive",
      "Cortex"
    ],
    "summary": "Structuration et enrichissement des investigations.",
    "context": "Projet de formation : automatisation du traitement des incidents avec TheHive et Cortex.",
    "evidence": "Étude de cas, playbook de qualification, scénario fictif et protocole de validation. Les documents originaux restent privés.",
    "caseStudy": "projects/soar-thehive-cortex.html"
  },
  {
    "id": 4,
    "category": "SOC",
    "status": "parcours",
    "title": "Traitement du phishing",
    "tags": [
      "TheHive",
      "Cortex",
      "Phishing"
    ],
    "summary": "Automatisation de la qualification de messages suspects.",
    "context": "Projet de formation : projet de traitement automatisé du phishing.",
    "evidence": "Processus de qualification défensif, dossier fictif et contrôles de confidentialité.",
    "caseStudy": "projects/soc-phishing-triage.html"
  },
  {
    "id": 5,
    "category": "SOC",
    "status": "parcours",
    "title": "Centralisation des journaux ELK",
    "tags": [
      "ELK",
      "Beats",
      "Linux"
    ],
    "summary": "Collecte et recherche de journaux techniques.",
    "context": "Projet de formation : travaux autour de Wazuh, Kibana, Beats et Elastic.",
    "evidence": "Architecture de collecte, événements fictifs, requête KQL illustrative et critères de qualité.",
    "caseStudy": "projects/soc-elk-centralisation.html"
  },
  {
    "id": 6,
    "category": "SOC",
    "status": "plan",
    "title": "Règles de détection",
    "tags": [
      "Sigma",
      "Wazuh"
    ],
    "summary": "Écrire et valider des règles de détection reproductibles.",
    "context": "Laboratoire à construire avec des événements synthétiques.",
    "evidence": "Processus de conception de règles, tests négatifs et critères de qualité ; exécution à réaliser.",
    "caseStudy": "projects/soc-detection-sigma-wazuh.html"
  },
  {
    "id": 7,
    "category": "SOC",
    "status": "plan",
    "title": "Couverture MITRE ATT&CK",
    "tags": [
      "MITRE ATT&CK",
      "SIEM"
    ],
    "summary": "Cartographier la couverture de détection sur scénarios autorisés.",
    "context": "Laboratoire prévu, uniquement dans un environnement isolé et contrôlé.",
    "evidence": "Matrice indicative ATT&CK, états de validation et plan de mesure sans couverture revendiquée.",
    "caseStudy": "projects/soc-mitre-attack-coverage.html"
  },
  {
    "id": 8,
    "category": "SOC",
    "status": "plan",
    "title": "Investigation numérique DFIR",
    "tags": [
      "DFIR",
      "Volatility"
    ],
    "summary": "Étudier un incident à partir d'artefacts de laboratoire.",
    "context": "Le volet DFIR du parcours était partiel ; approfondissement prévu.",
    "evidence": "Chronologie synthétique, registre de preuves et plan d’investigation ; TP à réaliser.",
    "caseStudy": "projects/soc-investigation-dfir.html"
  },
  {
    "id": 9,
    "category": "Cloud",
    "status": "parcours",
    "title": "Réponse aux incidents AWS — projet de recherche",
    "tags": [
      "AWS",
      "SOAR",
      "Cloud Security"
    ],
    "summary": "Conception et évaluation d'une architecture automatisée de gestion des incidents cloud.",
    "context": "Étude de conception de cinq playbooks AWS et évaluation analytique de six scénarios, sans déploiement expérimental.",
    "evidence": "Architecture et comparaison des opérations documentées dans l’étude de cas ; validation sur laboratoire et mesures expérimentales à réaliser.",
    "caseStudy": "projects/aws-incident-response.html"
  },
  {
    "id": 10,
    "category": "Cloud",
    "status": "parcours",
    "title": "Sécurité d'un cloud hybride",
    "tags": [
      "Cloud",
      "Identité",
      "Réseau"
    ],
    "summary": "Contribution aux mesures de sécurisation des infrastructures hybrides.",
    "context": "Projet de formation : projet de sécurisation cloud hybride.",
    "evidence": "Architecture hybride de référence, matrice de flux fictive et contrôles à valider.",
    "caseStudy": "projects/cloud-hybride-securite.html"
  },
  {
    "id": 11,
    "category": "Cloud",
    "status": "plan",
    "title": "Infrastructure AWS sécurisée",
    "tags": [
      "Terraform",
      "AWS",
      "IAM"
    ],
    "summary": "Déployer une infrastructure reproductible de test avec permissions minimales.",
    "context": "Laboratoire prévu sur un compte AWS dédié au test.",
    "evidence": "Architecture IaC, contrôles de configuration, gestion de l’état et validation prévue.",
    "caseStudy": "projects/cloud-terraform-aws.html"
  },
  {
    "id": 12,
    "category": "Cloud",
    "status": "parcours",
    "title": "Identités Microsoft Entra ID",
    "tags": [
      "Entra ID",
      "IAM",
      "Azure"
    ],
    "summary": "Gestion de comptes, licences et accès cloud.",
    "context": "Expérience en environnement IT : migration de comptes et administration de licences.",
    "evidence": "Modèle fictif d’administration IAM et validation à réaliser.",
    "caseStudy": "projects/cloud-entra-id.html"
  },
  {
    "id": 13,
    "category": "Cloud",
    "status": "plan",
    "title": "Détection cloud avec GuardDuty",
    "tags": [
      "GuardDuty",
      "AWS"
    ],
    "summary": "Évaluer le traitement d'alertes cloud dans un laboratoire AWS.",
    "context": "Projet prévu, sans revendiquer de déploiement réalisé.",
    "evidence": "Chaîne de qualification, scénarios synthétiques et plan de validation GuardDuty.",
    "caseStudy": "projects/cloud-guardduty-detection.html"
  },
  {
    "id": 14,
    "category": "Cloud",
    "status": "plan",
    "title": "Automatisation Lambda et EventBridge",
    "tags": [
      "Lambda",
      "EventBridge",
      "AWS"
    ],
    "summary": "Prototyper une orchestration d'événements et de réponses non destructives.",
    "context": "Approfondissement pratique du sujet de recherche, à réaliser.",
    "evidence": "Architecture de réponse, tests d’idempotence et procédure d’approbation ; prototype à réaliser.",
    "caseStudy": "projects/cloud-lambda-eventbridge.html"
  },
  {
    "id": 15,
    "category": "Cloud",
    "status": "plan",
    "title": "Pipeline CI/CD sécurisé",
    "tags": [
      "GitHub Actions",
      "CodeQL",
      "CI/CD"
    ],
    "summary": "Intégrer des contrôles de sécurité au cycle de développement.",
    "context": "Projet à réaliser dans un dépôt de laboratoire.",
    "evidence": "Plan de pipeline, matrice des contrôles et protocole de tests négatifs ; exécution à réaliser.",
    "caseStudy": "projects/devsecops-cicd.html"
  },
  {
    "id": 16,
    "category": "Cloud",
    "status": "plan",
    "title": "Sécurité Docker et Kubernetes",
    "tags": [
      "Docker",
      "Kubernetes",
      "Trivy"
    ],
    "summary": "Durcir les images, les workloads et les politiques de déploiement.",
    "context": "Laboratoire à réaliser sur images de démonstration.",
    "evidence": "Deux volets Docker/Kubernetes, matrice de durcissement et tests d’admission prévus.",
    "caseStudy": "projects/devsecops-docker-kubernetes.html"
  },
  {
    "id": 17,
    "category": "Audit",
    "status": "parcours",
    "title": "Audit Active Directory",
    "tags": [
      "Active Directory",
      "Audit",
      "GPO"
    ],
    "summary": "Identifier des écarts de configuration et contribuer au durcissement.",
    "context": "Projet de formation : audit de sécurité Active Directory.",
    "evidence": "Méthode d’audit, schéma pédagogique, exemples simulés de constats et plan de validation. Les données originales restent privées.",
    "caseStudy": "projects/audit-active-directory.html"
  },
  {
    "id": 18,
    "category": "Audit",
    "status": "plan",
    "title": "Cartographie des relations AD",
    "tags": [
      "BloodHound",
      "Active Directory"
    ],
    "summary": "Cartographier les relations de privilèges sur un domaine de test.",
    "context": "Laboratoire isolé prévu ; outil à confirmer en pratique.",
    "evidence": "Graphe conceptuel de privilèges, analyse des droits et plan de réduction ; tests à réaliser.",
    "caseStudy": "projects/ad-cartographie-privileges.html"
  },
  {
    "id": 19,
    "category": "Audit",
    "status": "plan",
    "title": "Durcissement Active Directory",
    "tags": [
      "GPO",
      "Windows Server"
    ],
    "summary": "Tester des politiques de durcissement sur un domaine laboratoire.",
    "context": "Projet d'approfondissement des travaux AD.",
    "evidence": "Plan de durcissement GPO, matrice de compatibilité et restauration ; validation future.",
    "caseStudy": "projects/ad-durcissement-gpo.html"
  },
  {
    "id": 20,
    "category": "Audit",
    "status": "parcours",
    "title": "Sensibilisation par simulation de phishing",
    "tags": [
      "Sensibilisation",
      "Phishing",
      "Prévention"
    ],
    "summary": "Étudier les risques humains et renforcer les bonnes pratiques.",
    "context": "Projet de formation : simulation en environnement autorisé.",
    "evidence": "Exercice de sensibilisation sur table, indicateurs agrégés et garde-fous de confidentialité.",
    "caseStudy": "projects/grc-simulation-phishing.html"
  },
  {
    "id": 21,
    "category": "Audit",
    "status": "plan",
    "title": "Audit de vulnérabilités",
    "tags": [
      "Nessus",
      "OpenVAS"
    ],
    "summary": "Évaluer les écarts et prioriser les corrections sur une cible de test.",
    "context": "Volet vulnérabilités du parcours partiel, à compléter en laboratoire.",
    "evidence": "Plan d’audit, registre fictif et protocole de recontrôle ; laboratoire prévu.",
    "caseStudy": "projects/audit-vulnerabilites.html"
  },
  {
    "id": 22,
    "category": "Audit",
    "status": "plan",
    "title": "Audit web en laboratoire",
    "tags": [
      "OWASP",
      "Burp Suite"
    ],
    "summary": "Réviser les risques courants d'une application volontairement vulnérable.",
    "context": "Laboratoire légal et isolé à réaliser.",
    "evidence": "Méthode OWASP, grille des contrôles et plan de non-régression ; laboratoire non exécuté.",
    "caseStudy": "projects/audit-web-owasp.html"
  },
  {
    "id": 23,
    "category": "Audit",
    "status": "plan",
    "title": "Laboratoire de sécurité offensive",
    "tags": [
      "Kali Linux",
      "Laboratoire"
    ],
    "summary": "Développer une méthodologie d'audit autorisé et de restitution.",
    "context": "Projet prévu sur machines de formation uniquement.",
    "evidence": "Cadre d’audit autorisé, méthodologie de restitution et retest ; exercices à réaliser.",
    "caseStudy": "projects/audit-laboratoire-autorise.html"
  },
  {
    "id": 24,
    "category": "Audit",
    "status": "plan",
    "title": "Analyse de trafic réseau",
    "tags": [
      "Wireshark",
      "TCP/IP"
    ],
    "summary": "Identifier les flux et interpréter des anomalies dans des traces synthétiques.",
    "context": "Laboratoire à construire.",
    "evidence": "Méthode d’analyse réseau, filtres d’affichage et protocole de restitution ; capture à réaliser.",
    "caseStudy": "projects/audit-wireshark-trafic.html"
  },
  {
    "id": 25,
    "category": "Infra",
    "status": "parcours",
    "title": "Haute disponibilité VMware ESXi",
    "tags": [
      "ESXi",
      "vSphere",
      "HA"
    ],
    "summary": "Étudier la résilience d'une infrastructure virtualisée.",
    "context": "Projet de formation : travaux haute disponibilité ESXi et PoC datacenter.",
    "evidence": "Architecture fictive, dimensionnement illustratif et protocole de validation HA.",
    "caseStudy": "projects/infra-vmware-ha.html"
  },
  {
    "id": 26,
    "category": "Infra",
    "status": "plan",
    "title": "Cluster Proxmox",
    "tags": [
      "Proxmox",
      "Virtualisation"
    ],
    "summary": "Construire un cluster de test avec sauvegarde et restauration.",
    "context": "Compétence étudiée ; laboratoire à réaliser.",
    "evidence": "Architecture de maquette, quorum, sauvegarde et restauration ; aucune HA physique revendiquée.",
    "caseStudy": "projects/infra-cluster-proxmox.html"
  },
  {
    "id": 27,
    "category": "Infra",
    "status": "parcours",
    "title": "Stockage ZFS et iSCSI",
    "tags": [
      "TrueNAS",
      "FreeNAS",
      "ZFS",
      "iSCSI"
    ],
    "summary": "Intégrer un stockage partagé à une infrastructure virtualisée.",
    "context": "Projet de formation : PoC datacenter avec FreeNAS/ZFS/iSCSI.",
    "evidence": "Architecture stockage, capacité illustrative et critères de validation.",
    "caseStudy": "projects/infra-zfs-iscsi.html"
  },
  {
    "id": 28,
    "category": "Infra",
    "status": "parcours",
    "title": "Supervision Zabbix et Grafana",
    "tags": [
      "Zabbix",
      "Grafana",
      "Monitoring"
    ],
    "summary": "Visualiser les métriques et surveiller les ressources.",
    "context": "Projet de formation : travaux de supervision Zabbix et Grafana.",
    "evidence": "Chaîne de supervision, métriques synthétiques, seuils et tests proposés.",
    "caseStudy": "projects/infra-zabbix-grafana.html"
  },
  {
    "id": 29,
    "category": "Infra",
    "status": "parcours",
    "title": "Segmentation et filtrage réseau",
    "tags": [
      "Cisco",
      "VLAN",
      "Réseau"
    ],
    "summary": "Configurer la séparation logique des réseaux.",
    "context": "Expérience en environnement IT : VLAN, routage, VTP et LACP.",
    "evidence": "Plan VLAN fictif, matrice de flux et tests proposés.",
    "caseStudy": "projects/infra-segmentation-vlan.html"
  },
  {
    "id": 30,
    "category": "Infra",
    "status": "plan",
    "title": "VPN sécurisé avec WireGuard",
    "tags": [
      "WireGuard",
      "VPN"
    ],
    "summary": "Déployer un accès distant de laboratoire avec clés dédiées.",
    "context": "Projet à réaliser en environnement de test.",
    "evidence": "Architecture VPN, contrôles de filtrage et révocation ; déploiement à réaliser.",
    "caseStudy": "projects/infra-vpn-wireguard.html"
  },
  {
    "id": 31,
    "category": "Infra",
    "status": "parcours",
    "title": "Gestion de parc GLPI",
    "tags": [
      "GLPI",
      "ITSM",
      "Inventaire"
    ],
    "summary": "Suivre les incidents et les équipements informatiques.",
    "context": "Exercice de formation documenté : création d’un ticket GLPI, prise en charge, passage en cours et rédaction de la solution dans une VM.",
    "evidence": "Synthèse reformulée du dossier professionnel privé, exemples fictifs et critères de revalidation ; aucun ticket original ni délai de traitement publié.",
    "caseStudy": "projects/infra-glpi-itsm.html"
  },
  {
    "id": 32,
    "category": "Infra",
    "status": "parcours",
    "title": "Administration Windows et Linux",
    "tags": [
      "AD",
      "DNS",
      "DHCP",
      "Linux"
    ],
    "summary": "Maintenir les services d'identité et d'infrastructure.",
    "context": "Expériences techniques : AD, GPO, DHCP et support des systèmes.",
    "evidence": "Architecture pédagogique, contrôles et cas de diagnostic fictif.",
    "caseStudy": "projects/infra-windows-linux.html"
  },
  {
    "id": 33,
    "category": "GRC",
    "status": "parcours",
    "title": "Politique de sécurité du SI",
    "tags": [
      "PSSI",
      "Gouvernance"
    ],
    "summary": "Formaliser les règles et objectifs de sécurité.",
    "context": "Projets de formation : contribution à la PSSI.",
    "evidence": "Politique fictive, responsabilités, preuves attendues et démarche d’adoption.",
    "caseStudy": "projects/grc-pssi.html"
  },
  {
    "id": 34,
    "category": "GRC",
    "status": "parcours",
    "title": "Évaluation de maturité SSI",
    "tags": [
      "Maturité",
      "Cybersécurité"
    ],
    "summary": "Identifier les axes d'amélioration de la sécurité.",
    "context": "Projet de formation : évaluation de maturité cybersécurité.",
    "evidence": "Grille inspirée du NIST CSF 2.0, profil synthétique et plan d’action.",
    "caseStudy": "projects/grc-maturite-ssi.html"
  },
  {
    "id": 35,
    "category": "GRC",
    "status": "parcours",
    "title": "Cartographie des risques",
    "tags": [
      "Risques",
      "SSI"
    ],
    "summary": "Identifier les risques et contribuer à leur priorisation.",
    "context": "Projet de formation : cartographie des risques.",
    "evidence": "Démarche EBIOS RM, registre entièrement fictif et exemple de risque résiduel.",
    "caseStudy": "projects/grc-cartographie-risques.html"
  },
  {
    "id": 36,
    "category": "GRC",
    "status": "plan",
    "title": "Analyse de conformité",
    "tags": [
      "RGPD",
      "NIS2",
      "ISO 27001"
    ],
    "summary": "Étudier les obligations et écarts applicables à un scénario fictif.",
    "context": "Volet conformité partiel ; approfondissement prévu.",
    "evidence": "Matrice illustrative des écarts et méthode de cadrage ; pas d’audit réglementaire réel.",
    "caseStudy": "projects/grc-conformite.html"
  },
  {
    "id": 37,
    "category": "GRC",
    "status": "parcours",
    "title": "PRA et PCA",
    "tags": [
      "PRA",
      "PCA",
      "Continuité"
    ],
    "summary": "Contribuer à la résilience des activités et à la reprise.",
    "context": "Projet de formation : travaux PRA/PCA.",
    "evidence": "BIA fictive, objectifs RTO/RPO et exercice pédagogique de reprise.",
    "caseStudy": "projects/grc-pra-pca.html"
  },
  {
    "id": 38,
    "category": "GRC",
    "status": "parcours",
    "title": "Tableau de bord RSSI",
    "tags": [
      "KPI",
      "KRI",
      "Pilotage"
    ],
    "summary": "Suivre des indicateurs de sécurité utilisables en gouvernance.",
    "context": "Projet de formation : tableaux de bord RSSI.",
    "evidence": "Tableau de bord synthétique, formules, sources et décisions de pilotage.",
    "caseStudy": "projects/grc-tableau-bord-rssi.html"
  },
  {
    "id": 39,
    "category": "GRC",
    "status": "parcours",
    "title": "Gestion de crise cyber",
    "tags": [
      "Gestion de crise",
      "SSI"
    ],
    "summary": "Structurer les rôles et les circuits de décision.",
    "context": "Projet de formation : participation aux démarches de gestion de crise.",
    "evidence": "Exercice sur table fictif, main courante et critères de retour d’expérience.",
    "caseStudy": "projects/grc-gestion-crise.html"
  },
  {
    "id": 40,
    "category": "GRC",
    "status": "parcours",
    "title": "Sensibilisation cybersécurité",
    "tags": [
      "Sensibilisation",
      "Prévention"
    ],
    "summary": "Adapter les messages de prévention aux utilisateurs.",
    "context": "Projet de formation : travaux de sensibilisation.",
    "evidence": "Support de prévention original, questionnaire et mesure proposée.",
    "caseStudy": "projects/grc-sensibilisation.html"
  },
  {
    "id": 41,
    "category": "Infra",
    "status": "parcours",
    "title": "Déploiement Windows automatisé par fichier de réponses",
    "tags": [
      "Windows",
      "Unattend XML",
      "Rufus"
    ],
    "summary": "Préparer une clé USB de démarrage et automatiser les options d’installation.",
    "context": "Exercice de formation conduit en autonomie ; installation d’un poste Windows via support USB.",
    "evidence": "Synthèse du dossier professionnel privé : opérations documentées, résultat déclaré, limites et critères de revalidation. Aucune capture originale publiée.",
    "caseStudy": "projects/infra-windows-deploiement-usb.html"
  },
  {
    "id": 42,
    "category": "Infra",
    "status": "parcours",
    "title": "Assistance et configuration d’un poste à double écran",
    "tags": [
      "Windows",
      "Support utilisateur",
      "Diagnostic"
    ],
    "summary": "Résoudre un besoin utilisateur de poste multi-écrans.",
    "context": "Assistance individuelle documentée, distincte d'une mission de support en entreprise.",
    "evidence": "Synthèse du dossier professionnel privé : opérations documentées, résultat déclaré, limites et critères de revalidation. Aucune capture originale publiée.",
    "caseStudy": "projects/infra-support-double-ecran.html"
  },
  {
    "id": 43,
    "category": "Infra",
    "status": "parcours",
    "title": "Téléphonie IP avec XiVO et MicroSIP",
    "tags": [
      "XiVO",
      "MicroSIP",
      "VoIP",
      "VMware"
    ],
    "summary": "Configurer un utilisateur de téléphonie IP et son client logiciel.",
    "context": "Exercice de formation en binôme sur environnement virtualisé.",
    "evidence": "Synthèse du dossier professionnel privé : opérations documentées, résultat déclaré, limites et critères de revalidation. Aucune capture originale publiée.",
    "caseStudy": "projects/infra-voip-xivo-microsip.html"
  },
  {
    "id": 44,
    "category": "Infra",
    "status": "parcours",
    "title": "Segmentation FortiGate et zone DMZ",
    "tags": [
      "FortiGate",
      "DMZ",
      "Firewall",
      "Réseau"
    ],
    "summary": "Mettre en place trois zones réseau et des règles de flux en laboratoire.",
    "context": "Exercice de formation en binôme avec un pare-feu virtuel, un poste client et un serveur de test.",
    "evidence": "Synthèse du dossier professionnel privé : opérations documentées, résultat déclaré, limites et critères de revalidation. Aucune capture originale publiée.",
    "caseStudy": "projects/infra-fortigate-dmz.html"
  },
  {
    "id": 45,
    "category": "Infra",
    "status": "parcours",
    "title": "Installation de TrueNAS sur VMware ESXi",
    "tags": [
      "TrueNAS",
      "ESXi",
      "Virtualisation",
      "Stockage"
    ],
    "summary": "Déployer une appliance de stockage virtuelle sur un hyperviseur de type 1.",
    "context": "Exercice de formation réalisé en autonomie.",
    "evidence": "Synthèse du dossier professionnel privé : opérations documentées, résultat déclaré, limites et critères de revalidation. Aucune capture originale publiée.",
    "caseStudy": "projects/infra-truenas-esxi.html"
  },
  {
    "id": 46,
    "category": "Infra",
    "status": "parcours",
    "title": "Active Directory — lecteur réseau et droits de partage",
    "tags": [
      "Active Directory",
      "Windows Server",
      "NTFS",
      "SMB"
    ],
    "summary": "Associer un partage réseau personnel à un profil d’utilisateur du domaine.",
    "context": "Exercice de formation en autonomie sur domaine Windows virtualisé.",
    "evidence": "Synthèse du dossier professionnel privé : opérations documentées, résultat déclaré, limites et critères de revalidation. Aucune capture originale publiée.",
    "caseStudy": "projects/infra-ad-lecteur-reseau.html"
  },
  {
    "id": 47,
    "category": "Infra",
    "status": "parcours",
    "title": "Configuration d’un serveur de transfert vsftpd sous Linux",
    "tags": [
      "Linux",
      "vsftpd",
      "Permissions",
      "FileZilla"
    ],
    "summary": "Configurer des accès de transfert localisés et des permissions de répertoire.",
    "context": "Exercice de formation en autonomie, sur un serveur Linux virtualisé.",
    "evidence": "Synthèse du dossier professionnel privé : opérations documentées, résultat déclaré, limites et critères de revalidation. Aucune capture originale publiée.",
    "caseStudy": "projects/infra-linux-vsftpd.html"
  },
  {
    "id": 48,
    "category": "Infra",
    "status": "parcours",
    "title": "Déploiement réseau Windows avec WDS et PXE",
    "tags": [
      "WDS",
      "PXE",
      "DHCP",
      "Windows Server"
    ],
    "summary": "Préparer un service de démarrage réseau pour un poste client de laboratoire.",
    "context": "Exercice de formation en autonomie sur machines virtuelles.",
    "evidence": "Synthèse du dossier professionnel privé : opérations documentées, résultat déclaré, limites et critères de revalidation. Aucune capture originale publiée.",
    "caseStudy": "projects/infra-wds-pxe.html"
  },
  {
    "id": 49,
    "category": "Infra",
    "status": "parcours",
    "title": "VPN client-to-site avec pfSense et OpenVPN",
    "tags": [
      "pfSense",
      "OpenVPN",
      "VPN",
      "PKI"
    ],
    "summary": "Préparer un accès distant par tunnel VPN avec certificats et filtrage.",
    "context": "Exercice de formation en autonomie sur environnement de laboratoire.",
    "evidence": "Synthèse du dossier professionnel privé : opérations documentées, résultat déclaré, limites et critères de revalidation. Aucune capture originale publiée.",
    "caseStudy": "projects/infra-pfsense-openvpn.html"
  },
  {
    "id": 50,
    "category": "Infra",
    "status": "parcours",
    "title": "Supervision d’infrastructure avec PRTG et SNMP",
    "tags": [
      "PRTG",
      "SNMP",
      "Supervision",
      "Windows Server"
    ],
    "summary": "Préparer un serveur de supervision et l’intégration d’un poste Windows.",
    "context": "Exercice de formation en autonomie dans un réseau de laboratoire.",
    "evidence": "Synthèse du dossier professionnel privé : opérations documentées, résultat déclaré, limites et critères de revalidation. Aucune capture originale publiée.",
    "caseStudy": "projects/infra-prtg-snmp.html"
  }
];
