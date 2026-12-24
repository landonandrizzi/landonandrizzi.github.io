# landonandrizzi.com

Plain HTML and CSS, no build step. Every push to the main branch updates the site.

- `index.html`: home page and work grid
- `contact.html`: contact page
- `style.css`: colors, fonts and layout
- `effects.js`: scroll effects (name blur, covers sliding up, contact details fading in)
- `images/`: photos and album covers (`work-01.jpg` and so on, in grid order)
- `landon-andrizzi-resume.pdf`: replace this file, keeping its name, to update the resume
- `about-3.html`: forwards the old Wix contact address to the new page

To add a release, save a square cover in `images/` and copy one of the `item` blocks inside `<div class="grid">` in `index.html`. The `credit` text is what shows on hover, and the `listen` links are the Spotify and Apple Music icons.

After changing `style.css` or `effects.js`, raise the `?v=` number in both pages so visitors get the new version.
