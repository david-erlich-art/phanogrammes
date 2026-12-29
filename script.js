"use strict";
// Masquage par chemin stable, indépendant des numéros d'affichage.
const masquesImages = new Set([
  'assets/works/lancry-hiver-final.jpg',
  'assets/works/printemps-final.jpg',
  'assets/works/chausey-final.jpg',
  'assets/works/bains-parisiens.jpg'
]);
function creerElement(tag, classe, texte) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texte != null) el.textContent = texte;
  return el;
}
function creerVignette(image, prioritaire = false) {
  const [src, legende] = image;
  const vendu = /(?:^|[\s—-])vendu(?:e)?\s*$/i.test(legende);
  const visible = legende.replace(/\s*[-—]\s*vendu(?:e)?\s*$/i, '').trim();
  const figure = creerElement('figure', 'work-image');
  const bouton = creerElement('button', 'image-button');
  bouton.type = 'button'; bouton.dataset.full = src; bouton.dataset.caption = visible;
  bouton.setAttribute('aria-label', `Agrandir : ${visible}${vendu ? ' (œuvre vendue)' : ''}`);
  const img = creerElement('img'); img.src = src; img.alt = visible;
  img.loading = prioritaire ? 'eager' : 'lazy';
  bouton.appendChild(img); figure.appendChild(bouton);
  if (vendu) {
    const marque = creerElement('span', 'sold-mark', 'vendu');
    marque.setAttribute('aria-label', 'Œuvre vendue');
    figure.classList.add('is-sold'); figure.appendChild(marque);
  }
  figure.appendChild(creerElement('figcaption', '', visible));
  return figure;
}
function ajouterOeuvre(oeuvre, parent, position) {
  const article = creerElement('article', 'work');
  const head = creerElement('div', 'work-header');
  head.appendChild(creerElement('span', 'work-number', String(position).padStart(2, '0')));
  const text = creerElement('div'); text.appendChild(creerElement('h3', '', oeuvre.titre));
  if (oeuvre.commentaire && oeuvre.commentaire.trim()) text.appendChild(creerElement('p', 'work-comment', oeuvre.commentaire));
  head.appendChild(text); article.appendChild(head);
  const images = creerElement('div', 'work-images');
  oeuvre.images.forEach((image, i) => {
    const figure = creerVignette(image, i === 0);
    if (oeuvre.images.length > 1 && i === 0) figure.classList.add('work-image-main');
    if (oeuvre.images.length === 1) figure.classList.add('work-image-single');
    images.appendChild(figure);
  });
  article.appendChild(images); parent.appendChild(article);
}
const galeriePhanogrammes = document.getElementById('phanogrammes-gallery');
const galerieAutres = document.getElementById('autres-gallery');
if (typeof oeuvres !== 'undefined') {
  const visibles = oeuvres.filter(o => !masquesImages.has(o.images[0]?.[0]) && !o.images[0]?.[0]?.startsWith('assets/autres/'));
  // Conserver l'ancien ordre visuel après les cinq premières séries.
  const ordre = ['Saint-Andéol','Richard-Lenoir, Paris','Sacré-Cœur, Paris','Jacques-Bonsergent, Paris','Porte de Vanves, Paris','Travaux sur le canal Saint-Martin, Paris','Cascade, Saint-Gervais-les-Bains','Vallon des Auffes, Marseille','Esztergom, Hongrie','Bac Ha, Vietnam','Autoportrait','Tunis','Abbesses, Paris','Saint-Vincent-de-Paul',"Château d'Eau, Paris",'Quai de Jemmapes, Paris'];
  const premiers = visibles.slice(0, 6);
  const restants = visibles.slice(6);
  const ordonnes = [...premiers, ...ordre.map(t => restants.find(o => o.titre === t)).filter(Boolean), ...restants.filter(o => !ordre.includes(o.titre))];
  ordonnes.forEach((o,i) => ajouterOeuvre(o, galeriePhanogrammes,i+1));
  const autres = typeof autresOeuvres !== 'undefined' ? autresOeuvres : oeuvres.filter(o => o.images[0]?.[0]?.startsWith('assets/autres/'));
  autres.forEach((o,i) => ajouterOeuvre(o, galerieAutres,i+1));
}
const lightbox = document.getElementById('lightbox');
const large = document.getElementById('large');
const caption = document.getElementById('caption');
document.addEventListener('click', e => {
  const bouton = e.target.closest('.image-button'); if (!bouton) return;
  large.src = bouton.dataset.full; large.alt = bouton.dataset.caption || '';
  caption.textContent = bouton.dataset.caption || '';
  if (typeof lightbox.showModal === 'function') lightbox.showModal();
});
document.getElementById('close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });
