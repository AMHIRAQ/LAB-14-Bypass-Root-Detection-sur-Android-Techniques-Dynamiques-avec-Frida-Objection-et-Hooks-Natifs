# LAB 14 – Bypass de la Détection Root sur Android

## 📖 Description

Ce laboratoire présente différentes techniques de contournement de la détection de root sur Android à l'aide d'outils de dynamic instrumentation tels que **Frida**, **Objection** et des **hooks natifs**. Il couvre la préparation de l'environnement, l'injection de scripts, le contournement des vérifications Java et natives, ainsi que les méthodes de dépannage les plus courantes.

> ⚠️ **Avertissement légal**
>
> Utilisez ces techniques uniquement sur des appareils et applications que vous possédez ou pour lesquels vous disposez d'une autorisation explicite. Toute utilisation non autorisée peut être illégale et contraire aux conditions d'utilisation des applications concernées.

---

## 🎯 Objectifs du laboratoire

- Installer et configurer Frida sur un appareil Android.
- Comprendre le fonctionnement des hooks Java et natifs.
- Identifier les mécanismes courants de détection de root.
- Contourner les vérifications de root via Frida et Objection.
- Analyser et résoudre les problèmes fréquents liés à l'instrumentation dynamique.

---

## 🛠️ Prérequis

### Logiciels

- Python 3.x
- Frida & Frida Tools
- Android Platform Tools (ADB)
- Objection (optionnel)
- Medusa (optionnel)

### Matériel

- Appareil Android ou émulateur
- Câble USB
- Débogage USB activé

---

## 📂 Structure du laboratoire

### 1. Préparation de l'environnement

- Installation de Python et Frida
- Installation d'ADB
- Configuration du débogage USB
- Vérification de la connexion avec l'appareil

### 2. Configuration de Frida Server

- Identification de l'architecture CPU
- Téléchargement de la version appropriée de Frida Server
- Déploiement sur l'appareil Android
- Vérification de la communication entre le client et le serveur

### 3. Introduction à Frida

- Injection de scripts JavaScript
- Mode Spawn (`-f`)
- Mode Attach (`-n`)
- Utilisation de `Java.perform()`

### 4. Bypass Root Detection

#### Vérifications Java

- `android.os.Build.TAGS`
- `java.io.File.exists()`
- `Runtime.exec()`
- Bibliothèques tierces (RootBeer)

#### Vérifications Natives

- `open()`
- `openat()`
- `access()`
- `stat()`
- `lstat()`

### 5. Utilisation d'Objection

- Installation
- Attachement à une application
- Désactivation automatique des vérifications root

### 6. Utilisation de Medusa

- Installation
- Chargement des modules de bypass root
- Vérification des hooks actifs

### 7. Masquage du Root avec Magisk

- Zygisk
- DenyList
- Play Integrity Fix
- Limites et considérations

### 8. Dépannage

- Problèmes de connexion Frida
- Incompatibilités de version
- Crashs lors de l'injection
- Détection de Frida
- Obfuscation des applications

---

## 📋 Checklist de validation

- [ ] Python installé et fonctionnel
- [ ] Frida installé et opérationnel
- [ ] ADB détecte correctement l'appareil
- [ ] Frida Server démarré
- [ ] Injection d'un script de test réussie
- [ ] Bypass Java fonctionnel
- [ ] Bypass natif fonctionnel
- [ ] Objection opérationnel (optionnel)
- [ ] Medusa opérationnel (optionnel)
- [ ] Magisk configuré (optionnel)

---

## 📚 Outils utilisés

| Outil | Description |
|---------|------------|
| Frida | Framework d'instrumentation dynamique |
| Objection | Interface simplifiée basée sur Frida |
| ADB | Communication avec les appareils Android |
| Medusa | Framework d'automatisation de modules Frida |
| Magisk | Gestionnaire de root et masquage système |

---

## 🔍 Compétences acquises

À l'issue de ce laboratoire, vous serez capable de :

- Configurer un environnement d'analyse Android dynamique.
- Comprendre les mécanismes de détection de root.
- Mettre en œuvre des hooks Java et natifs.
- Utiliser Frida et Objection dans un contexte d'audit de sécurité.
- Diagnostiquer les problèmes courants liés à l'instrumentation.

---

## 📜 Licence

Ce projet est destiné à des fins éducatives, de recherche et d'audit autorisé uniquement.

---

## 👨‍💻 Auteur

Rédigé dans le cadre d'un laboratoire d'analyse de sécurité Android et d'instrumentation dynamique.
