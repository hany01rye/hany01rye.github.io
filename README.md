# Yi Han’s Academic Homepage

This is my personal academic homepage, deployed using GitHub Pages.

## Project Structure

```
HomePage/
├── index.html          # Main homepage
├── styles.css          # Style file
├── figures.js          # Optional figure viewer with zoom
├── assets/             # Web fonts, portrait, figures and logos
├── README.md           # Project documentation
├── .gitignore          # Git ignore file
└── TIGeR/              # TIGeR project page
    └── index.html      # TIGeR project homepage
```

## Features

- LaTeX-style typography with locally hosted Latin Modern fonts
- Responsive publication list with full-size figures and links to papers, projects and code
- Education, internships, awards and contact information
- A4 print layout with page numbers

## Local Preview

Open `index.html` directly or run `python3 -m http.server 8000 --bind 127.0.0.1`
from the repository root and visit [localhost](http://127.0.0.1:8000/).

## Deployment Instructions

1. Push this repository to GitHub
2. Enable GitHub Pages in repository settings
3. Select main branch as source
4. Visit the website at the URL shown by GitHub Pages

## Customization Guide

### Main Page (index.html)
- Edit the name in the header and the profile, email and GitHub links in the About Me section.
- Replace `assets/yi-han.webp` with a square portrait.
- Copy a publication’s `<article>` and update its title, authors, venue and resources.
- Put the full figure in `assets/papers/` and its preview in `assets/papers/thumbs/`.
  Update both image paths, the preview dimensions and the accessible descriptions.
  Each preview links to the original figure even with JavaScript disabled.

### Project Page (TIGeR/index.html)
- Update project title and description
- Add paper information
- Upload demo videos
- Add experimental result images

### Styling (styles.css)
- The screen and print rules are in the same stylesheet. The project page has its own CSS.
- See [asset sources](assets/README.md) for font licenses and figure provenance.

## Tech Stack

- HTML5
- CSS3
- GitHub Pages
- Responsive Design

## License

MIT License for the site code. Fonts, logos and publication figures retain their respective licenses and ownership.
