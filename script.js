(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const projectGrid = $('#projectGrid');
  const featuredContainer = $('#featuredProject');
  const countNode = $('#projectCount');
  const emptyState = $('#emptyState');
  const translations = {
    fr: {
      nav: ['Accueil', 'À propos', 'Compétences', 'Projets', 'Contact'],
      heroEyebrow: 'DATA ANALYST <span></span> DATA VISUALISATION',
      heroTitle: 'Transformer les données<br>en <em>insights pertinents.</em>',
      heroLead: 'Explorer, analyser et visualiser les données pour mieux comprendre ce qu’elles racontent.',
      heroPrimary: 'Découvrir les projets <span aria-hidden="true">↘</span>', heroSecondary: 'En savoir plus <span aria-hidden="true">→</span>',
      aboutEyebrow: 'À PROPOS', aboutTitle: 'La curiosité au service<br>de <em>la donnée.</em>',
      aboutText: 'J’aime explorer des jeux de données, comprendre les phénomènes qu’ils décrivent et rendre les résultats accessibles grâce à des visualisations claires.',
      aboutLink: 'Me connaître davantage <span aria-hidden="true">↗</span>',
      skillsEyebrow: 'COMPÉTENCES', skillsTitle: 'Des outils pour <em>explorer la donnée.</em>',
      skillDescriptions: ['Analyse, statistiques et visualisation', 'Visualisations de données interactives', 'Interfaces pour explorer les données', 'Interactions et visualisations web', 'Requêtes et manipulation de données', 'Rendre les données lisibles', 'Explorer et interpréter'],
      skillTitles: ['R', 'D3.js', 'React', 'JavaScript', 'SQL', 'Data visualisation', 'Analyse statistique'],
      featuredEyebrow: 'À DÉCOUVRIR', featuredTitle: 'Un projet, <em>au hasard.</em>', shuffle: 'Un autre projet <span aria-hidden="true">↻</span>',
      projectsEyebrow: 'PORTFOLIO', projectsTitle: 'Mes <em>projets.</em>', projectsIntro: 'Une sélection de travaux académiques et personnels.',
      filterAll: 'Tous', filterFormation: 'Formation', filterPersonal: 'Projets personnels', filtersAria: 'Filtrer les projets', subfiltersAria: 'Affiner les projets', nestedAria: 'Filtrer les projets TidyTuesday',
      contactEyebrow: 'CONTACT', contactTitle: 'Une idée à explorer ?', contactText: 'Discutons données, visualisation ou collaboration.', contactButton: 'Me contacter <span aria-hidden="true">↗</span>',
      footerNote: 'Analyse · Visualisation · Données',
      aboutImageAlt: 'Portrait de Fabien Haury', scrollLabel: 'Défiler vers la section À propos',
      anotherProject: 'Un autre projet', explore: 'Explorer le projet ↗', open: 'Ouvrir',
      featuredEmpty: 'La sélection de projets apparaîtra ici.', noProjects: 'Ajoute des projets dans les fichiers JSON pour alimenter cette sélection.',
      loadError: 'Les projets n’ont pas pu être chargés. Lance le site avec un serveur local (par exemple python -m http.server 8000).',
      noCategory: 'Aucun projet dans cette catégorie pour le moment.', allCourse: 'Tout le cursus', allPersonal: 'Tous les projets personnels', allCategories: 'Toutes les catégories',
      formation: 'FORMATION', personalProject: 'PROJET PERSONNEL', project: 'projet', projects: 'projets',
      languageButton: 'EN', languageLabel: 'Switch to English', dark: 'Activer le thème sombre', light: 'Activer le thème clair'
    },
    en: {
      nav: ['Home', 'About', 'Skills', 'Projects', 'Contact'],
      heroEyebrow: 'DATA ANALYST <span></span> DATA VISUALIZATION',
      heroTitle: 'Turning data into<br><em>meaningful insights.</em>',
      heroLead: 'Exploring, analysing and visualising data to better understand the stories behind it.',
      heroPrimary: 'Explore projects <span aria-hidden="true">↘</span>', heroSecondary: 'Learn more <span aria-hidden="true">→</span>',
      aboutEyebrow: 'ABOUT', aboutTitle: 'Curiosity in the service<br>of <em>data.</em>',
      aboutText: 'I enjoy exploring datasets, understanding the phenomena they describe, and making results accessible through clear visualisations.',
      aboutLink: 'Learn more about me <span aria-hidden="true">↗</span>',
      skillsEyebrow: 'SKILLS', skillsTitle: 'Tools to <em>explore data.</em>',
      skillDescriptions: ['Analysis, statistics and visualisation', 'Interactive data visualisations', 'Interfaces for data exploration', 'Web interactions and visualisations', 'Data querying and manipulation', 'Making data easy to read', 'Exploring and interpreting data'],
      skillTitles: ['R', 'D3.js', 'React', 'JavaScript', 'SQL', 'Data visualisation', 'Statistical analysis'],
      featuredEyebrow: 'FEATURED', featuredTitle: 'One project, <em>at random.</em>', shuffle: 'Another project <span aria-hidden="true">↻</span>',
      projectsEyebrow: 'PORTFOLIO', projectsTitle: 'My <em>projects.</em>', projectsIntro: 'A selection of academic and personal work.',
      filterAll: 'All projects', filterFormation: 'Coursework', filterPersonal: 'Personal projects', filtersAria: 'Filter projects', subfiltersAria: 'Refine projects', nestedAria: 'Filter TidyTuesday projects',
      contactEyebrow: 'CONTACT', contactTitle: 'Have an idea to explore?', contactText: 'Let’s talk data, visualisation or collaboration.', contactButton: 'Get in touch <span aria-hidden="true">↗</span>',
      footerNote: 'Analysis · Visualisation · Data',
      aboutImageAlt: 'Portrait of Fabien Haury', scrollLabel: 'Scroll to the About section',
      anotherProject: 'Another project', explore: 'Explore project ↗', open: 'Open',
      featuredEmpty: 'The featured project will appear here.', noProjects: 'Add projects to the JSON files to populate this selection.',
      loadError: 'Projects could not be loaded. Run the site with a local server (for example python -m http.server 8000).',
      noCategory: 'There are no projects in this category yet.', allCourse: 'All coursework', allPersonal: 'All personal projects', allCategories: 'All categories',
      formation: 'COURSEWORK', personalProject: 'PERSONAL PROJECT', project: 'project', projects: 'projects',
      languageButton: 'FR', languageLabel: 'Passer en français', dark: 'Enable dark theme', light: 'Enable light theme'
    }
  };
  let currentLanguage = (() => { try { return localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'fr'; } catch { return 'fr'; } })();
  const tr = key => translations[currentLanguage][key];

  function applyLanguage() {
    const t = translations[currentLanguage];
    document.documentElement.lang = currentLanguage;
    document.title = 'Fabien Haury — Data Analyst';
    const metaDescription = $('meta[name="description"]');
    if (metaDescription) metaDescription.content = currentLanguage === 'fr'
      ? 'Fabien Haury — Data Analyst. Analyse, visualisation et exploration de données.'
      : 'Fabien Haury — Data Analyst. Data analysis, visualisation and exploration.';
    $('.main-nav')?.setAttribute('aria-label', currentLanguage === 'fr' ? 'Navigation principale' : 'Main navigation');
    $('.brand')?.setAttribute('aria-label', currentLanguage === 'fr' ? 'Fabien Haury, accueil' : 'Fabien Haury, home');
    $('.footer-brand')?.setAttribute('aria-label', currentLanguage === 'fr' ? 'Fabien Haury, accueil' : 'Fabien Haury, home');
    const nav = $$('.main-nav a');
    nav.forEach((link, i) => { if (t.nav[i]) link.textContent = t.nav[i]; });
    const setHTML = (selector, value) => { const node = $(selector); if (node) node.innerHTML = value; };
    const setText = (selector, value) => { const node = $(selector); if (node) node.textContent = value; };
    setHTML('.hero-copy .eyebrow', t.heroEyebrow);
    setHTML('.hero-copy h1', t.heroTitle); setText('.hero-lead', t.heroLead);
    setHTML('.hero-actions .button-primary', t.heroPrimary); setHTML('.hero-actions .text-link', t.heroSecondary);
    setText('.about-copy .eyebrow', t.aboutEyebrow); setHTML('.about-copy h2', t.aboutTitle);
    setText('.about-copy > p:not(.eyebrow)', t.aboutText); setHTML('.about-copy .text-link', t.aboutLink);
    const aboutImg = $('.about-photo img'); if (aboutImg) aboutImg.alt = t.aboutImageAlt;
    setText('.skills .eyebrow', t.skillsEyebrow); setHTML('.skills h2', t.skillsTitle);
    $$('.skill-item h3').forEach((node, i) => { if (t.skillTitles[i]) node.textContent = t.skillTitles[i]; });
    $$('.skill-item p').forEach((node, i) => { if (t.skillDescriptions[i]) node.textContent = t.skillDescriptions[i]; });
    setText('.featured-section .eyebrow', t.featuredEyebrow); setHTML('.featured-section h2', t.featuredTitle); setHTML('#shuffleProject', t.shuffle);
    setText('.projects-section .eyebrow', t.projectsEyebrow); setHTML('.projects-section h2', t.projectsTitle); setText('.section-intro', t.projectsIntro);
    const filterButtons = $$('.filter-button');
    [t.filterAll, t.filterFormation, t.filterPersonal].forEach((label, i) => { if (filterButtons[i]) filterButtons[i].textContent = label; });
    $('.filter-bar')?.setAttribute('aria-label', t.filtersAria); $('#subfilterBar')?.setAttribute('aria-label', t.subfiltersAria); $('#nestedFilterBar')?.setAttribute('aria-label', t.nestedAria);
    setText('.contact-section .eyebrow', t.contactEyebrow); setText('.contact-section h2', t.contactTitle);
    setText('.contact-section > div > p:not(.eyebrow)', t.contactText); setHTML('.contact-section > .button', t.contactButton);
    setText('.footer-note', t.footerNote);
    const langButton = $('#languageToggle'); if (langButton) { langButton.textContent = t.languageButton; langButton.title = t.languageLabel; langButton.setAttribute('aria-label', t.languageLabel); }
    const themeButton = $('#themeToggle'); if (themeButton) themeButton.setAttribute('aria-label', document.body.classList.contains('dark-theme') ? t.light : t.dark);
    updateSubfilters(); renderProjects();
    if (featuredContainer.dataset.projectId) {
      const chosen = projects.find(project => project.id === featuredContainer.dataset.projectId);
      if (chosen) featuredContainer.replaceChildren(makeProjectCard(chosen, true));
    }
    if (!projects.length && featuredContainer.querySelector('.empty-state')) featuredContainer.querySelector('.empty-state').textContent = t.noProjects;
  }

  function extractGeneratedProjects(template, origin) {
    if (!template?.content) return [];
    return $$('.project-card', template.content).map((card, index) => {
      const link = $('.project-card-link', card);
      const image = $('.project-preview img', card);
      const section = card.closest(origin === 'formation' ? '.course-section' : '.personal-section');
      const sectionName = section?.querySelector(':scope > h3')?.textContent.trim() || '';
      const subsection = card.closest('.course-subsection');
      const subsectionName = subsection?.querySelector(':scope > h4, :scope > h5, :scope > h6')?.textContent.trim() || '';
      const courseName = sectionName;
      const topName = origin === 'personal' ? sectionName : '';
      return {
        id: `${origin}-generated-${index}`,
        name: text(card, 'h4'),
        description: text(card, '.project-description'),
        url: link?.getAttribute('href') || '#',
        image: image?.getAttribute('src') || '',
        languages: $$('.language-tag', card).map(tag => tag.textContent.trim()).filter(Boolean),
        origin,
        group: origin,
        subgroup: origin === 'formation'
          ? (/web foundation/i.test(courseName) ? 'React Foundation' : 'Main Course')
          : topName,
        sectionName: courseName || topName,
        subsectionName: origin === 'personal' ? subsectionName : ''
      };
    });
  }

  const text = (node, selector) => $(selector, node)?.textContent.trim() || '';

  function collectProjects(data, origin) {
    const collected = [];
    const visit = (sections, topSectionName = '') => {
      (sections || []).forEach(section => {
        const currentName = section.name || '';
        const topName = topSectionName || currentName;
        (section.projects || []).forEach(project => {
          const isCourse = origin === 'formation';
          collected.push({
            ...project,
            image: project.image || (['website', 'interactive'].includes(String(project.type || '').toLowerCase())
              ? `./Images/previews/${String(project.name || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.png`
              : ''),
            id: `${origin}-${collected.length}-${String(project.name || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
            origin,
            group: origin,
            subgroup: isCourse
              ? (/web foundation/i.test(currentName) ? 'React Foundation' : 'Main Course')
              : topName,
            detail: isCourse ? currentName.replace(/^Main course:\s*/i, '').replace(/^Web Foundation:\s*/i, '') : '',
            sectionName: isCourse ? currentName : topName,
            subsectionName: isCourse || currentName === topName ? '' : currentName
          });
        });
        if (section.subsections?.length) visit(section.subsections, topName);
      });
    };
    visit(data?.sections || []);
    return collected;
  }

  function makeProjectCard(project, featured = false) {
    const article = document.createElement('article');
    article.className = featured ? 'featured-project' : 'project-card-ui';
    const anchor = document.createElement('a');
    anchor.className = featured ? 'featured-image' : 'project-image';
    anchor.href = project.url || '#';
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.setAttribute('aria-label', `${tr('open')} ${project.name}`);
    if (project.image) {
      const img = document.createElement('img');
      img.src = project.image;
      img.alt = `${tr('open')} ${project.name}`;
      img.loading = 'lazy';
      img.addEventListener('error', () => {
        const fallback = document.createElement('span');
        fallback.className = 'image-fallback';
        fallback.textContent = project.languages?.[0] || 'DATA';
        anchor.replaceChildren(fallback);
      }, { once: true });
      anchor.append(img);
    } else {
      const fallback = document.createElement('span');
      fallback.className = 'image-fallback';
      fallback.textContent = project.languages?.[0] || 'DATA';
      anchor.append(fallback);
    }
    article.append(anchor);

    const body = document.createElement('div');
    body.className = featured ? 'featured-content' : 'project-card-content';
    const eyebrow = document.createElement('p');
    eyebrow.className = 'card-eyebrow';
    eyebrow.textContent = project.origin === 'formation'
      ? `${tr('formation')} · ${project.subgroup}`
      : `${tr('personalProject')} · ${project.subgroup}`;
    const title = document.createElement('h3');
    title.textContent = project.name || 'Projet sans titre';
    const description = document.createElement('p');
    description.className = 'card-description';
    description.textContent = project.description || '';
    const tags = document.createElement('div');
    tags.className = 'card-tags';
    (Array.isArray(project.languages) ? project.languages : []).forEach(language => {
      const tag = document.createElement('span');
      tag.textContent = language;
      tags.append(tag);
    });
    const action = document.createElement('a');
    action.className = featured ? 'button button-primary' : 'card-open';
    action.href = project.url || '#';
    action.target = '_blank';
    action.rel = 'noopener noreferrer';
    action.textContent = featured ? tr('explore') : '↗';
    if (!featured) action.setAttribute('aria-label', `${tr('open')} ${project.name}`);
    body.append(eyebrow, title, description, tags, action);
    article.append(body);
    return article;
  }

  let projects = [];
  let activeMain = 'all';
  let activeSub = 'all';
  let activeNested = 'all';

  function chooseFeatured(excludeId = '') {
    if (!projects.length) {
      featuredContainer.innerHTML = `<p class="empty-state">${tr('noProjects')}</p>`;
      return;
    }
    const candidates = projects.filter(project => project.id !== excludeId);
    const pool = candidates.length ? candidates : projects;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    featuredContainer.replaceChildren(makeProjectCard(chosen, true));
    featuredContainer.dataset.projectId = chosen.id;
  }

  function createFilterButton(label, value, active, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `subfilter-button${active ? ' is-active' : ''}`;
    button.textContent = label;
    button.setAttribute('aria-pressed', String(active));
    button.addEventListener('click', onClick);
    button.dataset.value = value;
    return button;
  }

  function updateSubfilters() {
    const wrap = $('#subfilterWrap');
    const bar = $('#subfilterBar');
    const nestedWrap = $('#nestedFilterWrap');
    const nestedBar = $('#nestedFilterBar');
    bar.replaceChildren();
    nestedBar.replaceChildren();
    nestedWrap.hidden = true;
    if (activeMain === 'formation') {
      wrap.hidden = false;
      ['all', 'React Foundation', 'Main Course'].forEach(value => {
        bar.append(createFilterButton(value === 'all' ? tr('allCourse') : value, value, activeSub === value, () => {
          activeSub = value; activeNested = 'all'; updateSubfilters(); renderProjects();
        }));
      });
    } else if (activeMain === 'personal') {
      wrap.hidden = false;
      ['all', 'TidyTuesday', 'Data Explorer'].forEach(value => {
        bar.append(createFilterButton(value === 'all' ? tr('allPersonal') : value, value, activeSub === value, () => {
          activeSub = value; activeNested = 'all'; updateSubfilters(); renderProjects();
        }));
      });
      if (activeSub === 'TidyTuesday') {
        nestedWrap.hidden = false;
        ['all', 'Data Analysis', 'Data Visualization'].forEach(value => {
          nestedBar.append(createFilterButton(value === 'all' ? tr('allCategories') : value, value, activeNested === value, () => {
            activeNested = value; updateSubfilters(); renderProjects();
          }));
        });
      }
    } else wrap.hidden = true;
  }

  function filteredProjects() {
    return projects.filter(project => {
      if (activeMain !== 'all' && project.group !== activeMain) return false;
      if (activeMain === 'formation' && activeSub !== 'all' && project.subgroup !== activeSub) return false;
      if (activeMain === 'personal' && activeSub !== 'all' && project.subgroup !== activeSub) return false;
      if (activeMain === 'personal' && activeSub === 'TidyTuesday' && activeNested !== 'all' && project.subsectionName !== activeNested) return false;
      return true;
    });
  }

  function renderProjects() {
    const visible = filteredProjects();
    projectGrid.replaceChildren(...visible.map(project => makeProjectCard(project)));
    countNode.textContent = `${visible.length} ${visible.length > 1 ? tr('projects') : tr('project')}`;
    emptyState.hidden = visible.length > 0;
  }

  $$('.filter-button').forEach(button => button.addEventListener('click', () => {
    activeMain = button.dataset.filter;
    activeSub = 'all'; activeNested = 'all';
    $$('.filter-button').forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    updateSubfilters(); renderProjects();
  }));

  $('#shuffleProject')?.addEventListener('click', () => chooseFeatured(featuredContainer.dataset.projectId || ''));
  $('#languageToggle')?.addEventListener('click', () => {
    currentLanguage = currentLanguage === 'fr' ? 'en' : 'fr';
    try { localStorage.setItem('portfolio-language', currentLanguage); } catch { }
    applyLanguage();
  });
  $('#themeToggle')?.addEventListener('click', () => {
    const dark = document.body.classList.toggle('dark-theme');
    $('#themeToggle').setAttribute('aria-pressed', String(dark));
    $('#themeToggle').setAttribute('aria-label', dark ? tr('light') : tr('dark'));
  });
  $('#menuToggle')?.addEventListener('click', () => {
    const nav = $('.main-nav');
    const open = nav.classList.toggle('is-open');
    $('#menuToggle').setAttribute('aria-expanded', String(open));
  });
  $$('.main-nav a').forEach(link => link.addEventListener('click', () => {
    $('.main-nav').classList.remove('is-open');
    $('#menuToggle')?.setAttribute('aria-expanded', 'false');
  }));

  async function init() {
    try {
      const generatedProjects = [
        ...extractGeneratedProjects($('#courseTemplate'), 'formation'),
        ...extractGeneratedProjects($('#personalTemplate'), 'personal')
      ];
      if (generatedProjects.length) {
        projects = generatedProjects;
      } else {
        const [courseResponse, personalResponse] = await Promise.all([
          fetch('./projects.json'), fetch('./personal-projects.json')
        ]);
        if (!courseResponse.ok || !personalResponse.ok) throw new Error('Impossible de charger les catalogues JSON.');
        const [courseData, personalData] = await Promise.all([courseResponse.json(), personalResponse.json()]);
        projects = [
          ...collectProjects(courseData, 'formation'),
          ...collectProjects(personalData, 'personal')
        ];
      }
    } catch (error) {
      console.error(error);
      featuredContainer.innerHTML = '<p class="empty-state">Les projets n’ont pas pu être chargés. Lance le site avec un serveur local (par exemple python -m http.server 8000).</p>';
    }
    updateSubfilters();
    renderProjects();
    chooseFeatured();
    applyLanguage();
  }

  init();
})();
