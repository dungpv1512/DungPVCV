import type { Cv } from './types';

/**
 * ★ SINGLE SOURCE OF TRUTH for everything shown on the site.
 * Spec: openspec/specs/cv-content.
 *
 * - Edit content here only; the page, <head> metadata and JSON-LD are generated from it.
 * - Values such as years of experience, durations and counts are computed (src/data/derive.ts).
 * - Lines marked "✎ editorial" are site copy that is not in the PDF CV: review them freely.
 */
export const cv: Cv = {
  site: {
    url: 'https://vandung.cv/', // enables canonical, og:url and og:image ('' to disable)
    locale: 'en',
    themeColor: '#05050c',
    ogImage: 'og-image.png',
  },

  person: {
    name: 'Pham Van Dung',
    role: 'C# / .NET Developer',
    focus: 'Backend & Fullstack Engineering',
    location: {
      city: 'Hanoi',
      country: 'Vietnam',
      countryCode: 'VN',
      coordinates: '21.03° N · 105.85° E',
    },
    email: 'dungpv1512@gmail.com',
    phone: '+84 332 051 495',
    links: [
      // { label: 'GitHub', href: 'https://github.com/<username>' },
      // { label: 'LinkedIn', href: 'https://www.linkedin.com/in/<username>/' },
    ],
  },

  cvFile: {
    href: 'Pham_Van_Dung_CSharp_DotNet_CV.pdf',
    meta: 'PDF · 2 pages',
  },

  hero: {
    greeting: "Hello, world. I'm", // ✎ editorial
    taglinePrefix: 'I build', // ✎ editorial
    // ✎ editorial — short phrases taken from the CV, typed in a loop under the name.
    phrases: [
      'C#/.NET backend APIs',
      'Angular interfaces',
      'React components with Next.js',
      'workflow automation',
      'reusable application foundations',
      'deployment orchestration with Redis locks',
    ],
  },

  summary:
    'Software engineer with approximately six years of development experience, including an internship, across enterprise and digital transformation applications. Hands-on experience with C#/.NET, API development and SQL Server, backed by a strong DevOps background. On the frontend, strongest in Angular (11 to 20), with hands-on React and Next.js experience and quick ramp-up on React projects. Experienced in reusable application foundations, workflow automation, Redis-based distributed locking for deployment orchestration, performance optimization, mentoring and remote project delivery. Focused on C#/.NET backend and fullstack engineering.',

  codeCard: {
    fileName: 'Engineer.cs',
    namespace: 'Portfolio',
    stack: ['C#', '.NET', 'SQL Server', 'Redis', 'Angular', 'React', 'Docker'],
  },

  // ✎ editorial — section headings and leads.
  sections: {
    about: {
      nav: 'About',
      kicker: 'About',
      title: 'Backend-focused. *Fullstack-capable.* DevOps-minded.',
      lead: 'I turn business requirements into database designs, APIs and Angular interfaces, then ship them to development, staging and production.',
    },
    skills: {
      nav: 'Skills',
      kicker: 'Skills',
      title: 'A toolbox for *the whole stack*.',
      lead: 'From C# services, SQL Server and Redis to Angular and React interfaces and Docker deployments.',
    },
    experience: {
      nav: 'Experience',
      kicker: 'Experience',
      title: 'From frontend intern to *fullstack & DevOps*.',
      lead: 'Enterprise and digital-transformation products for companies and the public sector.',
    },
    projects: {
      nav: 'Projects',
      kicker: 'Selected projects',
      title: 'Things I have *helped build*.',
      lead: 'Workflow platforms, payment integrations, a 3D museum and international side projects.',
    },
    honors: {
      nav: 'Honors',
      kicker: 'Education & honors',
      title: 'Recognition *along the way*.',
      lead: 'Valedictorian of my programme, Best Employee of the Year twice and Best Mentor.',
    },
    contact: {
      nav: 'Contact',
      kicker: 'Contact',
      title: "Let's build something *reliable*.",
      lead: 'Have a C#/.NET backend or fullstack role or project in mind? I would be glad to talk.',
    },
  },

  skills: [
    {
      id: 'backend',
      title: 'Languages & backend',
      color: '#a78bfa',
      items: ['C#', '.NET Core', 'ASP.NET Core MVC', 'ASP.NET MVC', 'SQL', 'API development', 'OOP'],
    },
    {
      id: 'data',
      title: 'Data & integration',
      color: '#22d3ee',
      items: [
        'Microsoft SQL Server',
        'MySQL',
        'Redis (StackExchange.Redis)',
        'RabbitMQ',
        'Elasticsearch',
        'etcd',
        'Hangfire',
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      color: '#f472b6',
      // The PDF lists "React and Next.js (hands-on)" as one item; shown here as two chips.
      items: [
        'Angular (11, 17, 20; primary)',
        'React (hands-on)',
        'Next.js (hands-on)',
        'Optimizely CMS',
        'TypeScript',
        'JavaScript',
        'NG-ZORRO',
        'Bootstrap',
        'Kendo UI',
        'HTML5',
        'SCSS',
        'Tailwind CSS',
        'Three.js',
      ],
    },
    {
      id: 'devops',
      title: 'DevOps & testing',
      color: '#34d399',
      items: ['Docker', 'Portainer', 'Git', 'xUnit', 'Development, staging & production deployment'],
    },
    {
      id: 'practices',
      title: 'Engineering practices',
      color: '#fbbf24',
      inSphere: false,
      countAsTech: false,
      items: [
        'Reusable code foundations',
        'Workflow automation',
        'Distributed locking',
        'Performance optimization',
        'Requirements analysis',
        'Code review',
        'Documentation',
        'Mentoring',
        'AI-assisted engineering (Claude, Kiro)',
      ],
    },
  ],

  experience: [
    {
      company: 'iDAS',
      role: 'Fullstack Developer & DevOps',
      start: '2024-04',
      bullets: [
        'Develop and maintain C#/.NET backend APIs and Angular interfaces for eISO, including dynamic forms for workflow tasks, workflow planning, automated process execution and dynamic authorization.',
        'Build reusable application foundations that reduce repetitive implementation work and accelerate feature delivery across the development team.',
        'Implement automated deployment orchestration integrating Portainer and Nginx Proxy Manager; use Redis atomic locking with StackExchange.Redis to prevent overlapping deployment operations.',
        'Add a background service to periodically check deployment-lock timestamps and support the identification and cleanup of stale locks.',
        'Improve backend processing through caching and by reducing unnecessary iterations in business logic; improve frontend responsiveness through Angular change-detection and component-rendering optimization.',
        'Translate business requirements into database designs, APIs and UI features; deploy applications to development, staging and production environments using Docker and Portainer.',
        'Create project-specific coding rules, reusable AI skills and technical documentation for Claude and Kiro to support consistent development and code optimization.',
      ],
    },
    {
      company: 'BKHolding',
      role: 'Fullstack Developer & Frontend Team Leader',
      start: '2020-10',
      end: '2024-04',
      bullets: [
        'Progressed from frontend intern to fullstack developer, delivering Angular and .NET features for enterprise and public-sector applications.',
        'Contributed to Smart Work and researched packaging of reusable Angular code for project development.',
        'Developed payment integration APIs, documented interfaces and collaborated with frontend teams.',
        'Mentored interns, reviewed code, created Angular training materials, coordinated tasks with BA and QA teams, and deployed applications to test environments with Docker.',
      ],
    },
  ],

  projects: [
    {
      name: 'eISO',
      subtitle: 'Enterprise Workflow & Management Platform',
      period: '2024 – 2026',
      stack: ['.NET', 'Angular 20', 'TypeScript', 'SQL Server', 'Redis', 'Docker'],
      teamSize: 8,
      purpose:
        "Digitizes ISO-based management workflows for VEAM, EVNHCMC and Vinacomin's Vang Danh Coal Company.",
      contribution:
        'Developed backend APIs and Angular UI for dynamic forms and workflow tasks, workflow planning, automated execution and dynamic authorization. Contributed reusable foundations for configurable business processes.',
      featured: true,
    },
    {
      name: 'UCLA',
      subtitle: 'Software Development',
      period: 'Dec 2025 – Present',
      stack: ['Angular', 'ASP.NET Core MVC', 'Microsoft SQL Server'],
      purpose:
        'Supports university administrative workflows, including fund management and technology invention reporting.',
      contribution:
        'Develop and maintain features and resolve defects in Fund Management and Technology Invention Report modules.',
      client: 'University of California, Los Angeles',
      tags: ['Remote', 'Side project'],
      link: { label: 'ucla.edu', href: 'https://www.ucla.edu' },
    },
    {
      name: 'GECU',
      subtitle: 'Credit Union Website',
      period: '2025',
      stack: ['React', 'Next.js', 'Optimizely CMS'],
      purpose: 'Public website of GECU, a credit union in El Paso, Texas, with 400,000+ members.',
      contribution: 'Developed React UI components with Next.js and integrated them with Optimizely CMS.',
      tags: ['Remote', 'Side project'],
      link: { label: 'gecu.com', href: 'https://www.gecu.com' },
    },
    {
      name: 'Industracom',
      subtitle: 'Australian B2B Marketplace',
      period: '2023 – Nov 2025',
      stack: ['.NET Framework', 'ASP.NET MVC', 'SQL Server', 'JavaScript'],
      teamSize: 8,
      purpose: 'Connects Australian business buyers and suppliers through an online B2B marketplace.',
      contribution:
        'Built features and fixed defects across the customer portal, vendor dashboard and admin site.',
      tags: ['Side project'],
    },
    {
      name: 'Payment Gateway',
      subtitle: 'Vishipel',
      period: '2023',
      stack: ['.NET Core', 'Angular 11', 'SQL Server', 'Docker'],
      teamSize: 4,
      purpose: 'Provides a common interface for integrating online payments into business applications.',
      contribution:
        'Integrated Viettel Money and VNPay; developed backend APIs and the payment portal; documented APIs for frontend integration.',
    },
    {
      name: 'IT Helpdesk',
      subtitle: 'Vishipel',
      period: '2022 – 2023',
      stack: ['.NET Core', 'Angular 11', 'SQL Server', 'Docker'],
      teamSize: 4,
      purpose: 'Centralizes IT support requests and ticket tracking to coordinate issue resolution.',
      contribution:
        'Extended Smart Work for IT ticketing, coordinated tasks and deployed to test environments.',
    },
    {
      name: 'Smart Work',
      subtitle: 'Core Enterprise Product',
      period: '2021 – 2023',
      stack: ['.NET Core', 'Angular 11', 'SQL Server', 'Hangfire'],
      teamSize: 4,
      purpose:
        'Provides a reusable foundation for enterprise work management and business-specific applications.',
      contribution:
        'Developed UI and integrated backend APIs for data management; researched technologies and resolved core product defects.',
    },
    {
      name: 'Smart Museum',
      subtitle: 'Ninh Binh Museum',
      period: '2021',
      stack: ['Three.js', 'Angular 11', '.NET Core', 'SQL Server', 'Hangfire'],
      teamSize: 10,
      purpose:
        'Makes museum exhibits accessible online through digital collections and interactive 3D visualization.',
      contribution: 'Developed museum UI and API features, including a Three.js-based 3D artifact viewer.',
      link: { label: 'baotangtinh.ninhbinh.gov.vn', href: 'https://baotangtinh.ninhbinh.gov.vn' },
    },
  ],

  otherProjects: [
    { name: 'Smart File', description: 'Digital file management' },
    { name: 'Ecopark Tree Management', description: 'Green asset management' },
    { name: 'Tuyen Quang', description: 'Citizen activity management' },
    { name: 'Bac Giang Digital Library', description: 'Educational resources' },
    { name: 'Ninh Binh Newspaper', description: 'Online news' },
  ],

  projectFilters: ['Angular', 'React', 'Docker', 'Redis', 'Hangfire', 'Three.js'],

  highlightTerms: [
    'C#/.NET',
    'Angular',
    'React',
    'Next.js',
    '.NET',
    'eISO',
    'Smart Work',
    'reusable application foundations',
    'automated deployment orchestration',
    'Portainer',
    'Nginx Proxy Manager',
    'Redis atomic locking',
    'StackExchange.Redis',
    'background service',
    'caching',
    'change-detection',
    'Docker',
    'Claude',
    'Kiro',
    'payment integration APIs',
    'Mentored interns',
  ],

  education: [
    {
      school: 'Aptech International Programmer Training System',
      field: 'Information Technology',
      period: '2019 – 2022',
      distinction: 'Valedictorian (2022)',
      project: {
        name: 'A1-CLOTHES',
        year: '2019',
        description:
          'Clothing e-commerce website. Led a four-person team, designed database and UI, developed features and reviewed code.',
        stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'Bootstrap 4', 'JavaScript', 'jQuery'],
      },
    },
  ],

  honors: [
    { title: 'Valedictorian', year: '2022', context: 'Aptech · Information Technology' },
    { title: 'Best Employee of the Year', year: '2021' },
    { title: 'Best Employee of the Year', year: '2022' },
    { title: 'Best Mentor', year: '2023' },
  ],

  languages: [
    { name: 'Vietnamese', code: 'vi', level: 'Native' },
    { name: 'English', code: 'en', level: 'Technical documentation reading and writing' },
  ],

  ui: {
    skipToContent: 'Skip to content',
    backToTopBrand: 'back to top',
    sectionsNav: 'Sections',
    heroNav: 'Hello',
    techStack: 'Tech stack',
    motion: 'Motion',
    motionTurnOff: 'Turn animations off',
    motionTurnOn: 'Turn animations on',
    downloadCv: 'Download CV',
    viewProjects: 'View projects',
    getInTouch: 'Get in touch',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    current: 'Current',
    present: 'Present',
    scroll: 'Scroll',
    featured: 'Featured',
    purpose: 'Purpose',
    contribution: 'Contribution',
    client: 'Client',
    teamSize: '{n}-person team',
    allFilter: 'All',
    filterLabel: 'Filter projects by technology',
    projectShownOne: '1 project shown',
    projectsShownMany: '{n} projects shown',
    otherProjects: 'Other projects',
    education: 'Education',
    honors: 'Honors',
    languages: 'Languages',
    academicProject: 'Academic project',
    email: 'Email',
    phone: 'Phone',
    location: 'Location',
    resume: 'Résumé',
    copyEmail: 'Copy email address',
    copy: 'Copy',
    copied: 'Copied!',
    backToTop: 'Back to top',
    builtWith: 'Built with Three.js, TypeScript & Vite · specs in OpenSpec',
    sphereHint: 'Drag to spin · hover a group to highlight',
    codeCaption: 'A C# record that summarises the profile',
    stats: {
      years: 'Years of experience',
      projects: 'Projects',
      technologies: 'Technologies & tools',
      honors: 'Honors & awards',
    },
    duration: { year: 'yr', years: 'yrs', month: 'mo', months: 'mos' },
    boot: {
      command: 'dotnet run --project {project}',
      lines: [
        'Determining projects to restore...',
        'Restored {skillGroups} skill groups · {technologies} technologies',
        'Loaded {roles} roles · {projects} projects · {honors} honors',
        'Build succeeded. 0 Warning(s) 0 Error(s)',
        'info: Rendering the 3D scene with Three.js…',
      ],
      skip: 'Press any key to skip',
    },
  },
};
