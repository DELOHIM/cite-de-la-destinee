# Cité de la Destinée — site officiel

Site vitrine du **Centre Évangélique Cité de la Destinée** (Extension La Borne / CADC, Assemblées de Dieu au Congo), Kindele, Mont-Ngafula, Kinshasa.

Site statique (HTML, CSS, JavaScript) : aucun outil de build n'est nécessaire.

## Contenu
- Accueil avec horaires et « prochain rendez-vous » calculé à l'heure de Kinshasa
- Histoire, valeurs, pasteur
- Programmes de la semaine (le jour courant est mis en avant)
- Cultes en direct (Facebook)
- Doctrine (12 articles)
- Galerie avec visionneuse
- Projet de construction et dons
- Contact (le formulaire ouvre WhatsApp avec le message prérempli)

## Aperçu en local
Ouvrir `index.html` dans un navigateur, ou :

```bash
npx serve .
```

## Mise en ligne
Avec Surge :

```bash
npx surge . citedeladestinee.surge.sh
```

Le site fonctionne aussi tel quel sur GitHub Pages, Netlify ou Vercel.

## À compléter
- **Lien Facebook** de l'église : `CONFIG.facebook` dans `assets/js/main.js`
- **Adresse e-mail** : vérifier `info@labornecitedeladestinnee.cd` (orthographe reprise de l'ancien site)
- **Photos de la galerie** : `assets/img/galerie/NN.jpg`, puis ajuster `CONFIG.galleryCount`

---
Conçu par D'elohim Mbala.
