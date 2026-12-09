// Mobile menu toggle
const header = document.querySelector('header');
const menuBtn = header && header.querySelector('.menu-btn');
if (menuBtn) {
  const setOpen = (open) => {
    header.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setOpen(!header.classList.contains('open')));
  // Close the menu when a link in it is tapped, or when Escape is pressed.
  header.querySelectorAll('.nav a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('open')) { setOpen(false); menuBtn.focus(); }
  });
}

// Newsletter signup (Substack, linthouse.substack.com). The form posts to Substack's own
// sign-up address in the same tab, and Substack shows its welcome page. (Posting into a new
// tab breaks in some in-app browsers, which reopen the address without the form data: a 404.)
document.querySelectorAll('.signup-form').forEach((form) => {
  const btn = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', () => {
    btn.disabled = true;
    btn.textContent = 'Signing up…';
  });
  // Coming back with the Back button: let the visitor sign up again.
  window.addEventListener('pageshow', () => {
    btn.disabled = false;
    btn.textContent = 'Sign up';
  });
});

// "All works" gallery (publications.html): arrow buttons scroll one card at a time.
// The arrows only appear when there are more works than fit on screen.
document.querySelectorAll('.gallery').forEach((gallery) => {
  const nav = gallery.closest('section').querySelector('.gallery-nav');
  if (!nav) return;
  const [prev, next] = nav.querySelectorAll('.gallery-btn');
  const update = () => {
    const max = gallery.scrollWidth - gallery.clientWidth;
    nav.hidden = max <= 1;
    prev.disabled = gallery.scrollLeft <= 1;
    next.disabled = gallery.scrollLeft >= max - 1;
  };
  nav.querySelectorAll('.gallery-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = gallery.querySelector('.work');
      const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(gallery).columnGap || 0) : gallery.clientWidth;
      gallery.scrollBy({ left: step * Number(btn.dataset.dir), behavior: 'smooth' });
    });
  });
  gallery.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});

// Submission form (submit.html). The form posts to FormSubmit, which emails it
// with the attached file. This script only adds a descriptive subject line,
// sends visitors back here afterwards, and checks the 10MB size limit.
const form = document.getElementById('submit-form');
if (form) {
  const MAX_BYTES = 10 * 1024 * 1024; // FormSubmit's limit for all files combined
  const status = form.querySelector('.form-status');

  // After FormSubmit redirects back with ?sent=1, show the thank-you message.
  if (new URLSearchParams(location.search).has('sent')) {
    document.getElementById('sent').hidden = false;
    document.getElementById('sent').scrollIntoView();
  }

  // After submitting, FormSubmit returns visitors to the _next address set in submit.html
  // (the live lint.house page), even when testing from a local copy.

  form.addEventListener('submit', (e) => {
    const file = form.elements.attachment.files[0];
    if (file && file.size > MAX_BYTES) {
      e.preventDefault();
      status.textContent = `That file is ${(file.size / 1048576).toFixed(1)}MB. The limit is 10MB, so please send a smaller file or a link in the note.`;
      return;
    }
    const v = (n) => (form.elements[n].value || '').trim();
    form.elements._subject.value = `Submission: ${v('category')}: "${v('title')}" by ${v('name')}`;
    const btn = form.querySelector('button[type="submit"]');
    status.textContent = 'Sending… this can take up to a minute. Please keep this page open.';
    btn.disabled = true;
    // If the form service never answers, let the visitor try again or email instead.
    clearTimeout(form._slowTimer);
    form._slowTimer = setTimeout(() => {
      btn.disabled = false;
      status.innerHTML = 'This is taking longer than usual. You can wait a little longer, press Submit again, ' +
        'or email your work to <a class="link" href="mailto:linthousemag@gmail.com">linthousemag@gmail.com</a>.';
    }, 90000);
  });

  // If the visitor comes back with the browser's Back button, re-enable the form.
  window.addEventListener('pageshow', () => {
    form.querySelector('button[type="submit"]').disabled = false;
    status.textContent = '';
  });
}

// Workshop sign-up form (workshops.html): put the name in the email subject and show that
// it is sending. FormSubmit then returns visitors to workshops.html#signed-up.
const wsForm = document.getElementById('workshop-form');
if (wsForm) {
  wsForm.addEventListener('submit', () => {
    const name = (wsForm.elements['name'].value || '').trim();
    wsForm.elements['_subject'].value = `Workshop sign-up: Writing Obsession: ${name}`;
    wsForm.querySelector('button[type="submit"]').disabled = true;
    wsForm.querySelector('.form-status').textContent = 'Sending…';
  });
  // Coming back with the Back button: let the visitor send again.
  window.addEventListener('pageshow', () => {
    wsForm.querySelector('button[type="submit"]').disabled = false;
    wsForm.querySelector('.form-status').textContent = '';
  });
}
