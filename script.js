// Smooth behavior: close collapsed nav on link click and add active class
document.addEventListener("DOMContentLoaded", () => {
  // Collapse mobile navbar when clicking a link
  const navLinks = document.querySelectorAll('.nav-link');
  const bsCollapse = document.querySelector('#navCollapse');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      // collapse navbar on mobile if open
      const collapse = bootstrap.Collapse.getInstance(bsCollapse);
      if (collapse && window.getComputedStyle(document.querySelector('.navbar-toggler')).display !== 'none') {
        collapse.hide();
      }
    });
  });

  // Theme toggle: dark <-> light (keeps everything consistent but your content is same as resume)
  const themeToggle = document.getElementById('themeToggle');
  let light = false; // default dark

  themeToggle.addEventListener('click', () => {
    light = !light;
    if (light) {
      document.documentElement.style.setProperty('--bg-1', '#f7fbff');
      document.documentElement.style.setProperty('--bg-2', '#e9f2fb');
      document.documentElement.style.setProperty('--card-bg', 'rgba(10,20,30,0.04)');
      document.documentElement.style.setProperty('--muted', '#4b5563');
      document.body.style.color = '#0b1220';
      themeToggle.innerHTML = '<i class="fa fa-sun"></i>';
    } else {
      // restore dark
      document.documentElement.style.setProperty('--bg-1', '#0b1220');
      document.documentElement.style.setProperty('--bg-2', '#0f2430');
      document.documentElement.style.setProperty('--card-bg', 'rgba(255,255,255,0.03)');
      document.documentElement.style.setProperty('--muted', '#aab3be');
      document.body.style.color = '#e9f0f7';
      themeToggle.innerHTML = '<i class="fa fa-moon"></i>';
    }

    // ✅ Ensure Objective section stays white text
    const objective = document.getElementById('objective');
    if (objective) {
      objective.style.color = 'white';
      objective.style.textShadow = '1px 1px 2px rgba(0,0,0,0.8)';
    }
  });

  // Optional: add simple scrollspy-like behavior for nav active state
  const sections = document.querySelectorAll('section[id], header[id]');
  function onScroll(){
    const scrollPos = window.scrollY + 120; // offset to highlight correctly
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      const id = sec.getAttribute('id');
      const navItem = document.querySelector(`.nav-link[href="#${id}"]`);
      if (!navItem) return;
      if (scrollPos >= top && scrollPos < bottom) {
        navItem.classList.add('active');
      } else {
        navItem.classList.remove('active');
      }
    });
  }
  window.addEventListener('scroll', onScroll);
  onScroll();
});
