# Site personnel — Taha Ben Salah

Site web personnel statique réalisé en **HTML5**, **CSS3** et **JavaScript** dans le cadre du cours de *Programmation Web I* à l'**IIT Sfax**.

## Pages du site

- `index.html` — Accueil et présentation
- `parcours.html` — Parcours académique (Cycle d'ingénieur, Licence GLSI, PFE 2026 & PFA 2025, Bac ST)
- `competences.html` — Compétences techniques et langues
- `stages.html` — Stages chez ASM (All Soft Multimedia) et Best Solutions, autoformation Laravel
- `evenements.html` — Événements et formations complémentaires
- `matieres.html` — Matières, TP et projets personnels (Unity & C#)
- `passions.html` — Qualités et projets personnels
- `quiz.html` — Quiz interactif de 12 questions (corrigé côté client en JavaScript)
- `contact.html` — Formulaire de contact statique (`mailto:`)
- `temoignage.html` — Témoignage sur l'IIT Sfax

## Structure

```text
├── *.html
├── css/style.css
├── js/
│   ├── main.js
│   ├── quiz.js
│   └── contact.js
└── images/
    ├── taha-profile.jpg
    ├── logo-asm.png
    └── logo-best-solutions.png
```

## Lancer en local

```bash
python -m http.server 8000
```

Puis ouvrir `http://127.0.0.1:8000`.
