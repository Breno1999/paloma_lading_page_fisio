document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMenu = (forceClose = false) => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    const nextOpen = forceClose ? false : !isOpen;
    mobileMenu.classList.toggle('hidden', !nextOpen);
    iconOpen.classList.toggle('hidden', nextOpen);
    iconClose.classList.toggle('hidden', !nextOpen);
    menuBtn.setAttribute('aria-expanded', String(nextOpen));
  };

  menuBtn?.addEventListener('click', () => toggleMenu());
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMenu(true));
  });

  // 2. Scroll Reveal with IntersectionObserver
  const revealEls = document.querySelectorAll(
    '.reveal, .reveal-section, .reveal-left, .reveal-right, .reveal-scale'
  );
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Scroll Progress Bar, Active Nav Link & Subtle Hero Parallax
  const scrollProgressEl = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        if (scrollProgressEl && docHeight > 0) {
          const progress = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
          scrollProgressEl.style.width = `${progress}%`;
        }

        // Highlight active section link
        let currentId = '';
        sections.forEach((section) => {
          const top = section.offsetTop - 140;
          if (scrollY >= top) {
            currentId = section.getAttribute('id') || '';
          }
        });
        navLinks.forEach((link) => {
          const href = link.getAttribute('href');
          const isActive = href === `#${currentId}`;
          link.classList.toggle('text-sage', isActive);
          link.classList.toggle('font-semibold', isActive);
          link.classList.toggle('text-moss/80', !isActive);
        });

        // Hero Parallax
        if (!prefersReducedMotion && parallaxEls.length > 0 && scrollY < 900) {
          parallaxEls.forEach((el) => {
            const speed = parseFloat(el.dataset.parallax || '0');
            el.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
          });
        }

        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 4. Pilates Completo Interactive Tabs
  const pilatesData = {
    mat: {
      tag: 'Solo • Base do Método',
      title: 'Mat Pilates (Solo)',
      description:
        'Consciência corporal, controle respiratório e força do core. Utiliza o próprio peso corporal e a gravidade para construir estabilidade central, coordenação motora e fluidez nos movimentos.',
      benefits: ['Ativação profunda do core', 'Controle respiratório', 'Consciência postural'],
      illustration: `
        <svg viewBox="0 0 240 160" class="w-full h-full text-sage" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="24" y="118" width="192" height="14" rx="7" fill="#EBF2F0" stroke="currentColor" />
          <circle cx="72" cy="86" r="12" stroke="#C89B7B" />
          <path d="M84 92c22 6 44 10 68 8l38-18" />
          <path d="M100 96l-18 22" />
          <path d="M68 62c18-12 46-12 64 0" stroke="#C89B7B" stroke-dasharray="4 4" />
        </svg>
      `,
    },
    bola: {
      tag: 'Acessório • Neuromuscular',
      title: 'Bola Suíça',
      description:
        'Instabilidade controlada, propriocepção e equilíbrio neuromuscular. A superfície dinâmica desafia o recrutamento dos músculos estabilizadores profundos e torna o treino altamente adaptável.',
      benefits: ['Propriocepção articular', 'Equilíbrio neuromuscular', 'Descompressão lombar'],
      illustration: `
        <svg viewBox="0 0 240 160" class="w-full h-full text-sage" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="120" cy="94" r="42" fill="#EBF2F0" />
          <path d="M84 80c24 12 48 12 72 0" stroke="#C89B7B" />
          <path d="M82 106c26-10 50-10 76 0" stroke="#C89B7B" />
          <line x1="36" y1="136" x2="204" y2="136" stroke-opacity="0.35" />
        </svg>
      `,
    },
    reformer: {
      tag: 'Aparelho • Versatilidade',
      title: 'Reformer',
      description:
        'Versatilidade biomecânica com resistência de molas para fortalecimento e alongamento. O carrinho deslizante permite ajustar cargas com precisão milimétrica para reabilitação ou performance.',
      benefits: ['Resistência progressiva', 'Alinhamento axial', 'Força & alongamento'],
      illustration: `
        <svg viewBox="0 0 240 160" class="w-full h-full text-sage" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="28" y="96" width="184" height="16" rx="4" fill="#EBF2F0" />
          <line x1="40" y1="112" x2="40" y2="134" />
          <line x1="200" y1="112" x2="200" y2="134" />
          <rect x="64" y="84" width="76" height="12" rx="3" fill="#FFFFFF" stroke="#C89B7B" />
          <path d="M40 96V68c0-6 5-10 11-10h8" />
          <path d="M140 90h42" stroke="#C89B7B" stroke-dasharray="3 3" />
        </svg>
      `,
    },
    cadillac: {
      tag: 'Aparelho • Reabilitação',
      title: 'Cadillac (Trapézio)',
      description:
        'Reabilitação assistida, descompressão articular e exercícios suspensos. Sua estrutura tridimensional oferece suporte seguro para mobilidade assistida, tração suave e desafios avançados.',
      benefits: ['Reabilitação assistida', 'Descompressão articular', 'Exercícios suspensos'],
      illustration: `
        <svg viewBox="0 0 240 160" class="w-full h-full text-sage" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="44" y="34" width="152" height="72" rx="3" />
          <rect x="44" y="106" width="152" height="14" rx="3" fill="#EBF2F0" />
          <line x1="44" y1="120" x2="44" y2="136" />
          <line x1="196" y1="120" x2="196" y2="136" />
          <line x1="96" y1="34" x2="96" y2="66" stroke="#C89B7B" />
          <line x1="144" y1="34" x2="144" y2="66" stroke="#C89B7B" />
          <line x1="88" y1="66" x2="152" y2="66" stroke="#C89B7B" stroke-width="3" />
        </svg>
      `,
    },
    chair: {
      tag: 'Aparelho • Estabilidade',
      title: 'Chair (Cadeira)',
      description:
        'Estabilidade, força funcional de membros inferiores e controle postural. Com menor base de suporte e pedais independentes, exige precisão do centro de força e simetria corporal.',
      benefits: ['Força de membros inferiores', 'Estabilidade lombo-pélvica', 'Simetria funcional'],
      illustration: `
        <svg viewBox="0 0 240 160" class="w-full h-full text-sage" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="78" y="64" width="66" height="68" rx="6" fill="#EBF2F0" />
          <line x1="78" y1="64" x2="78" y2="34" />
          <line x1="144" y1="64" x2="144" y2="34" />
          <path d="M144 122l44-22" stroke="#C89B7B" stroke-width="3" />
          <line x1="60" y1="132" x2="196" y2="132" stroke-opacity="0.35" />
        </svg>
      `,
    },
    barrel: {
      tag: 'Aparelho • Coluna',
      title: 'Ladder Barrel',
      description:
        'Mobilidade de coluna, flexibilidade e extensão axial. Seu formato curvado acoplado ao espaldar favorece a abertura torácica, alongamentos profundos e fortalecimento sem sobrecarga.',
      benefits: ['Mobilidade da coluna', 'Extensão axial segura', 'Flexibilidade global'],
      illustration: `
        <svg viewBox="0 0 240 160" class="w-full h-full text-sage" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M52 130V42M84 130V42" />
          <line x1="52" y1="58" x2="84" y2="58" stroke="#C89B7B" />
          <line x1="52" y1="80" x2="84" y2="80" stroke="#C89B7B" />
          <line x1="52" y1="102" x2="84" y2="102" stroke="#C89B7B" />
          <path d="M108 130v-26a40 40 0 0 1 80 0v26Z" fill="#EBF2F0" />
          <line x1="40" y1="130" x2="200" y2="130" />
        </svg>
      `,
    },
  };

  const tabButtons = document.querySelectorAll('.pilates-tab');
  const panelEl = document.getElementById('pilates-panel');

  const renderPilatesPanel = (key) => {
    const item = pilatesData[key];
    if (!item || !panelEl) return;

    panelEl.innerHTML = `
      <div class="tab-panel-animate grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div class="lg:col-span-7 space-y-5">
          <span class="inline-block px-3.5 py-1 rounded-full bg-terracotta-light text-moss text-xs font-semibold tracking-wide">
            ${item.tag}
          </span>
          <h3 class="font-display font-bold text-2xl sm:text-3xl text-moss">
            ${item.title}
          </h3>
          <p class="text-base sm:text-lg text-moss/80 leading-relaxed">
            ${item.description}
          </p>
          <div class="flex flex-wrap gap-2.5 pt-2">
            ${item.benefits
              .map(
                (b) => `
                <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-sage/20 text-xs sm:text-sm font-medium text-sage">
                  <svg class="w-3.5 h-3.5 text-terracotta" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  ${b}
                </span>
              `
              )
              .join('')}
          </div>
        </div>
        <div class="lg:col-span-5 flex justify-center">
          <div class="w-full max-w-[300px] aspect-[3/2] bg-white rounded-2xl p-6 border border-moss/8 shadow-sm flex items-center justify-center">
            ${item.illustration}
          </div>
        </div>
      </div>
    `;
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.pilatesTab;
      tabButtons.forEach((b) => {
        const isSelected = b === btn;
        b.setAttribute('aria-selected', String(isSelected));
        if (isSelected) {
          b.className =
            'pilates-tab px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 bg-sage text-white shadow-sm';
        } else {
          b.className =
            'pilates-tab px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 bg-sand text-moss/80 hover:bg-sage-light hover:text-sage border border-moss/8';
        }
      });
      renderPilatesPanel(target);
    });
  });

  // Render initial tab
  renderPilatesPanel('mat');
});
