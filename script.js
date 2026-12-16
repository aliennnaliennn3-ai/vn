// Header scroll state
const header = document.getElementById('site-header');
const onScroll = () => {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 10);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu');
    });
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu');
      toggle.focus();
    }
  });

  // Reset menu state when resizing to desktop
  let resizeTimer;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (window.innerWidth > 720) {
        navLinks.classList.remove('open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
      }
    }, 100);
  });
}

// Pledge interaction
const pledgeInputs = document.querySelectorAll('input[name="pledge"]');
const pledgeFeedback = document.getElementById('pledge-feedback');

function updatePledgeFeedback() {
  if (!pledgeFeedback) return;
  const count = Array.from(pledgeInputs).filter((i) => i.checked).length;
  if (count === 0) {
    pledgeFeedback.textContent = '';
  } else if (count === 1) {
    pledgeFeedback.textContent = 'Ótimo começo! Um gesto já faz diferença.';
  } else if (count < pledgeInputs.length) {
    pledgeFeedback.textContent = `Muito bom! Você assumiu ${count} compromissos com a água de Brasília.`;
  } else {
    pledgeFeedback.textContent = 'Incrível! Você abraçou todos os compromissos. Cada gota conta!';
  }
}

pledgeInputs.forEach((input) => input.addEventListener('change', updatePledgeFeedback));
