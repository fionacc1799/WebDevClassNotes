// Animation is enhancement only: the site works if the CDN is unavailable.
if (window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.timeline().from('.site-header', {y: -12, opacity: 0, duration: .4})
    .from('.page-title, .page-heading', {y: 12, opacity: 0, duration: .4});
  if (window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    const section = document.querySelector('.builder, #saved-outfits');
    if (section) gsap.from(section, {y: 16, opacity: 0, duration: .45,
      scrollTrigger: {trigger: section, start: 'top 92%', once: true}});
  }
}

// Interaction feedback: animate the icon, not the button's click target.
function animateFavorite(button) {
  if (!window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const heart = button.querySelector('svg');
  gsap.killTweensOf(heart);
  gsap.fromTo(heart, {scale: 1}, {
    scale: 1.3, duration: .16, repeat: 1, yoyo: true,
    ease: 'power2.out', clearProps: 'transform'
  });
}

let selectionAnimation = null;
let selectionObserver = null;
function clearSelectionAnimation() {
  if (selectionObserver) selectionObserver.disconnect();
  selectionObserver = null;
  if (!selectionAnimation) return;
  if (selectionAnimation.scrollTrigger) selectionAnimation.scrollTrigger.kill();
  selectionAnimation.kill();
  selectionAnimation = null;
}

function animateSelectedPiece(piece) {
  if (!window.gsap || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function play() {
    selectionAnimation = gsap.fromTo(piece, {scale: .72, opacity: .3, y: 18}, {
      scale: 1, opacity: 1, y: 0, duration: .5,
      ease: 'back.out(1.5)', clearProps: 'transform,opacity'
    });
  }
  // Wait until the newly selected thumbnail is on screen, including scrolling back up.
  if ('IntersectionObserver' in window) {
    selectionObserver = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        selectionObserver.disconnect();
        selectionObserver = null;
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play();
      }
    }, {threshold: .25});
    selectionObserver.observe(piece);
  } else play();
}

// Keep add-to-outfit feedback in view, even while browsing far below the builder.
let addedPieceTimeline = null;
let addedPieceTimer = null;
function showAddedPiece(item, count) {
  let notice = document.querySelector('#added-piece-notice');
  if (!notice) {
    notice = document.createElement('div');
    notice.id = 'added-piece-notice';
    notice.className = 'added-piece-notice';
    notice.setAttribute('role', 'status');
    notice.setAttribute('aria-live', 'polite');
    document.body.append(notice);
  }
  if (addedPieceTimeline) addedPieceTimeline.kill();
  clearTimeout(addedPieceTimer);
  notice.replaceChildren();
  const photo = itemImage(item);
  photo.loading = 'eager';
  const copy = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = 'Added to outfit';
  const detail = document.createElement('p');
  detail.textContent = item.name + ' · ' + count + ' selected';
  copy.append(title, detail);
  notice.append(photo, copy);
  notice.hidden = false;
  if (window.gsap) gsap.set(notice, {clearProps: 'all'});
  if (window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addedPieceTimeline = gsap.timeline({onComplete: function () { notice.hidden = true; }});
    addedPieceTimeline.fromTo(notice, {y: 50, opacity: 0, scale: .85},
      {y: 0, opacity: 1, scale: 1, duration: .6, ease: 'back.out(1.6)'});
    addedPieceTimeline.fromTo(photo, {scale: .5, rotation: -8},
      {scale: 1, rotation: 0, duration: .5, ease: 'back.out(1.8)'}, '<');
    addedPieceTimeline.to(notice, {y: 12, opacity: 0, duration: .25}, '+=3');
  } else {
    addedPieceTimer = setTimeout(function () { notice.hidden = true; }, 4000);
  }
}
