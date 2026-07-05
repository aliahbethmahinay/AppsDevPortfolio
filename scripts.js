const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function renderProjects() {
  const projectsGrid = document.getElementById('projects-grid');

  if (!projectsGrid || typeof projects === 'undefined') {
    return;
  }

  for (let index = 0; index < projects.length; index += 1) {
    const project = projects[index];

    const card = document.createElement('article');
    card.className = 'project-card';

    const techTags = project.technologies
      .map((tech) => `<span>${tech}</span>`)
      .join('');

    card.innerHTML = `
      <img src="${project.image}" alt="${project.title}" />
      <div class="project-body">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tech-list">${techTags}</div>
        <div class="project-links">
          <a href="${project.github}" target="_blank" rel="noreferrer">GitHub</a>
          <a href="${project.demo}" target="_blank" rel="noreferrer">Demo</a>
        </div>
      </div>
    `;

    projectsGrid.appendChild(card);
  }
}

renderProjects();

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name')?.toString().trim() || 'A visitor';
    const email = formData.get('email')?.toString().trim() || 'No email provided';
    const message = formData.get('message')?.toString().trim() || 'No message';

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

    window.location.href = `mailto:aliahbethmahinay@gmail.com?subject=${subject}&body=${body}`;
    formStatus.textContent = 'Opening your email app with your message...';
    contactForm.reset();
  });
}

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
